import * as T from 'three';
const material = color=>new T.MeshStandardMaterial({color,roughness:.7});
export function createScene(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
 const scene=new T.Scene();
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,5000);camera.position.z=2000;
 scene.add(new T.HemisphereLight(0xffffff,0x537a69,2));
 const light=new T.DirectionalLight(0xfff3dd,3);light.position.set(-300,700,1200);scene.add(light);
 const head=new T.Group();scene.add(head);
 const red=material('#b83d32'),white=material('#f7f2e4'),gold=material('#cfa75f');
 const add=(parent,geometry,mat,x=0,y=0,z=0)=>{const mesh=new T.Mesh(geometry,mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh;};
 const hat=new T.Group();head.add(hat);hat.position.set(0,.58,-.12);
 const geo=new T.ConeGeometry(.52,.9,40,16, true),pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++){const y=pos.getY(i)+.45;pos.setX(i,pos.getX(i)+.38*y*y);pos.setY(i,pos.getY(i)-.12*y*y);}
 geo.computeVertexNormals();add(hat,geo,red,0,.4,0);
 const brim=add(hat,new T.TorusGeometry(.45,.095,12,48),white);brim.rotation.x=Math.PI/2;brim.scale.z=.7;
 add(hat,new T.SphereGeometry(.13,20,16),white,.29,.78,0);
 const beard=new T.Group();head.add(beard);
 for(let i=0;i<30;i++){const a=i/29*Math.PI;const x=Math.cos(a)*.41,y=-.12-Math.sin(a)*.48;const m=add(beard,new T.SphereGeometry(.12,12,10),white,x,y,.25);m.scale.y=1.2;}
 for(const sign of [-1,1]){const m=add(beard,new T.SphereGeometry(.17,16,12),white,sign*.15,-.08,.43);m.scale.set(1,.4,.5);}
 const hair=new T.Group();head.add(hair);
 for(const sign of [-1,1])for(let i=0;i<10;i++){add(hair,new T.TorusGeometry(.1,.045,10,16),white,sign*(.43+.03*Math.sin(i)),.48-i*.085,-.04);}
 const glasses=new T.Group();head.add(glasses);glasses.position.set(0,.16,.47);
 for(const x of [-.22,.22])add(glasses,new T.TorusGeometry(.17,.015,8,32),gold,x,0,0);
 add(glasses,new T.BoxGeometry(.12,.018,.018),gold);
 const cloud=new T.Group();scene.add(cloud);const gray=material('#89948f');
 for(let i=0;i<7;i++)add(cloud,new T.SphereGeometry(.2,12,10),gray,(i-3)*.17,Math.sin(i*2)*.07,0);
 // Occlusion: hide objects behind the head while retaining the camera image.
 const occluder=add(head,new T.SphereGeometry(1,32,24),new T.MeshBasicMaterial({colorWrite:false}),0,.05,-.28);
 occluder.scale.set(.46,.64,.4);occluder.renderOrder=-1;
 let width=1,height=1;
 return {
  resize(w,h){width=w;height=h;renderer.setSize(w,h,false);camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();},
  draw(face,costume,level,time){
   head.visible=!!face;cloud.visible=!!face&&level>.01;
   if(face){head.position.set(face.x-width/2,height/2-face.y,0);head.scale.setScalar(face.size);head.rotation.set(0,0,-face.roll);
    if(face.matrix){const mat=new T.Matrix4().fromArray(face.matrix);const q=new T.Quaternion();mat.decompose(new T.Vector3(),q,new T.Vector3());head.quaternion.copy(q);}
    hat.rotation.z=level*.26;hat.scale.setScalar(1+level*.15);
    beard.visible=costume==='pere'&&level<.55;hair.visible=costume==='mere'&&level<.55;glasses.visible=level<.55;
    cloud.position.set(face.x-width/2,height/2-Math.max(face.size*.23,face.y-face.size*1.35)+Math.sin(time*2)*4,-800);cloud.scale.setScalar(face.size*(.8+.2*level));
   }
   renderer.render(scene,camera);
  },
  dispose(){renderer.dispose();scene.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose();});}
 };
}
