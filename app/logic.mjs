export function coverPoint(p, width, height, vw, vh) {
 const scale = Math.max(width/vw,height/vh);
 return {x:p.x*vw*scale+(width-vw*scale)/2,y:p.y*vh*scale+(height-vh*scale)/2};
}
export const smooth=(value,target,dt,tau=.15)=>value+(target-value)*(1-Math.exp(-dt/tau));
export function nextMood(previous,smile,frown,sensitivity){
 const threshold=.65-.5*sensitivity/100;
 // A grimace must be deliberate. At sensitivity 50: enter at 72.5%, leave below 54.4%.
 const grimaceThreshold=.85-.25*sensitivity/100;
 if (frown >= grimaceThreshold) return 'grincheux';
 if (previous==='grincheux' && frown >= grimaceThreshold*.75) return previous;
 if (smile >= threshold) return 'noel';
 if (previous==='noel' && smile >= threshold*.75) return previous;
 return 'neutre';
}
export function scores(result){
 const s=Object.fromEntries((result.faceBlendshapes?.[0]?.categories??[]).map(x=>[x.categoryName,x.score]));
 return {smile:((s.mouthSmileLeft??0)+(s.mouthSmileRight??0))/2,frown:Math.max(((s.browDownLeft??0)+(s.browDownRight??0))/2,s.mouthPucker??0,((s.mouthFrownLeft??0)+(s.mouthFrownRight??0))/2)};
}
