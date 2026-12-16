// Public synthetic dataset; no assignment data.
export const points = [
  {id:'A', x:1, y:1, label:1},
  {id:'B', x:3, y:1, label:1},
  {id:'C', x:2, y:3, label:-1},
  {id:'D', x:4, y:4, label:-1}
];
export const bestAngle = -90;
export const dot = (p,n) => p.x*n.x+p.y*n.y;
export function normal(angle) {
  const r=angle*Math.PI/180;
  const snap=x=>Math.abs(x)<1e-12?0:x;
  return {x:snap(Math.cos(r)),y:snap(Math.sin(r))};
}
export function inspect(data, angle, offset=0) {
  if (!Number.isFinite(angle)||!Number.isFinite(offset)||!data.some(p=>p.label===1)||!data.some(p=>p.label===-1)) throw new Error('Both classes and finite controls required');
  const n=normal(angle);
  const pos=data.filter(p=>p.label===1), neg=data.filter(p=>p.label===-1);
  const low=Math.min(...pos.map(p=>dot(p,n))), high=Math.max(...neg.map(p=>dot(p,n)));
  const center=(low+high)/2, threshold=center+offset, gap=low-high;
  const signed=data.map(p=>({...p,score:dot(p,n)-threshold,distance:p.label*(dot(p,n)-threshold)}));
  const minDist=Math.min(...signed.map(p=>p.distance));
  return {n,low,high,center,threshold,gap,minDist,valid:minDist>1e-10,points:signed,
    supports:data.filter(p=>Math.abs(dot(p,n)-(p.label===1?low:high))<1e-9).map(p=>p.id)};
}
export function canonical(model) {
  if(model.gap<=0) return null;
  const s=2/model.gap;
  return {w:[s*model.n.x,s*model.n.y],b:-s*model.center,width:model.gap};
}
export const xor = [{x:-1,y:-1,label:1},{x:1,y:1,label:1},{x:-1,y:1,label:-1},{x:1,y:-1,label:-1}];
export const lift=p=>({...p,z:p.x*p.y});
