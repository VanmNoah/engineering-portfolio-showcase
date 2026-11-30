// Extracted from the portfolio PCB component. Accepts at least two finite points.
// Orthogonal input produces chamfered corners; this is decorative geometry.
export function trace(points){
 // Chamfer orthogonal corners using equal setbacks, producing 45 degree transitions.
 const out=[points[0]];
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],m=points[i],z=points[i+1];
  const before=Math.hypot(m.x-a.x,m.y-a.y),after=Math.hypot(z.x-m.x,z.y-m.y);
  if(!before||!after){out.push(m);continue}
  const r=Math.min(9,before*.32,after*.32);
  out.push({x:m.x+(a.x-m.x)*r/before,y:m.y+(a.y-m.y)*r/before},{x:m.x+(z.x-m.x)*r/after,y:m.y+(z.y-m.y)*r/after});
 }
 out.push(points[points.length-1]);
 return out.map((p,i)=>(i?'L':'M')+p.x.toFixed(3)+' '+p.y.toFixed(3)).join(' ');
}
