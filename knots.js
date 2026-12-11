/* Backcountry Kit - knot library: line-drawing renderer. Rope is drawn as a dark outline plus a coloured core.
   Crossings: the whole rope is drawn first, then each "over" strand is re-drawn on top so the under strand shows a clean gap. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const KN=window.KN={list:[],groups:{},add(k){this.list.push(k)}};
const COL={a:['#3a2512','#e7a23d','#f6cd85'],b:['#14304f','#4d93d8','#a6cdf0'],c:['#2c2c30','#9aa0aa','#d3d6dc'],g:['#1b3b1b','#6bb36b','#b5deb2']};
let probe=null;
function samples(d){
  if(!probe){const s=document.createElementNS(NS,'svg');s.setAttribute('width','1');s.setAttribute('height','1');s.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden';probe=document.createElementNS(NS,'path');s.appendChild(probe);document.body.appendChild(s)}
  probe.setAttribute('d',d);const L=probe.getTotalLength(),n=Math.max(2,Math.ceil(L/1.2)),out=[];
  for(let i=0;i<=n;i++){const p=probe.getPointAtLength(L*i/n);out.push([p.x,p.y])}return out}
const ad=(a,b)=>{let d=Math.abs(a-b)%180;return d>90?180-d:d};
function patchPts(pts,x,y,ang,R){
  let best=-1,bs=1e9;
  for(let i=1;i<pts.length-1;i++){const dx=pts[i][0]-x,dy=pts[i][1]-y,d=Math.hypot(dx,dy);if(d>7)continue;
    const t=Math.atan2(pts[i+1][1]-pts[i-1][1],pts[i+1][0]-pts[i-1][0])*180/Math.PI;
    const s=ang==null?d:d+ad(t,ang)*0.6;if(s<bs){bs=s;best=i}}
  if(best<0)return null;
  let lo=best,hi=best,acc=0;while(lo>0&&acc<R){acc+=Math.hypot(pts[lo][0]-pts[lo-1][0],pts[lo][1]-pts[lo-1][1]);lo--}
  acc=0;while(hi<pts.length-1&&acc<R){acc+=Math.hypot(pts[hi][0]-pts[hi+1][0],pts[hi][1]-pts[hi+1][1]);hi++}
  return pts.slice(lo,hi+1)}
const f1=n=>Math.round(n*10)/10;
const poly=a=>a.map(p=>f1(p[0])+','+f1(p[1])).join(' ');
function strokeSet(shape,c,w,cap,dash){ // shape = ['path',d] or ['poly',pts]
  const [o,f,h]=COL[c]||COL.a;const at=s=>s[0]==='path'?`<path d="${s[1]}" fill="none"`:`<polyline points="${poly(s[1])}" fill="none"`;
  const da=dash?` stroke-dasharray="${dash}"`:'';
  return at(shape)+` stroke="${o}" stroke-width="${w+4}" stroke-linecap="${cap}" stroke-linejoin="round"${da}/>`+
         at(shape)+` stroke="${f}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"${da}/>`+
         at(shape)+` stroke="${h}" stroke-width="${Math.max(2,w*0.38)}" stroke-linecap="${cap}" stroke-linejoin="round"${da}/>`}
const W0=10;
KN.arrow=(x1,y1,x2,y2,col)=>{const a=Math.atan2(y2-y1,x2-x1),s=7,c=col||'#c4321f';
  const p1=[x2-s*Math.cos(a-0.45),y2-s*Math.sin(a-0.45)],p2=[x2-s*Math.cos(a+0.45),y2-s*Math.sin(a+0.45)];
  return `<g stroke="${c}" fill="${c}" stroke-width="2.4" stroke-linecap="round"><line x1="${x1}" y1="${y1}" x2="${x2-2*Math.cos(a)}" y2="${y2-2*Math.sin(a)}"/><polygon points="${x2},${y2} ${f1(p1[0])},${f1(p1[1])} ${f1(p2[0])},${f1(p2[1])}" stroke="none"/></g>`};
KN.bar=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#9aa0aa" stroke="#2c2c30" stroke-width="2.4"/><rect x="${x+2.5}" y="${y+2.5}" width="${w>h?w-5:w*0.35}" height="${w>h?h*0.3:h-5}" rx="2" fill="#d3d6dc" opacity=".7"/>`;
KN.eye=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r||16}" fill="none" stroke="#2c2c30" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="${r||16}" fill="none" stroke="#b9bec8" stroke-width="3.2"/>`;
KN.label=(x,y,t,anc)=>`<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="8.5" font-weight="700" fill="#4a3a28" text-anchor="${anc||'middle'}">${t}</text>`;
function autoRanges(P,w){ // P=[[x,y,z]...]; returns [[lo,hi]...] of the OVER strand at each self-crossing
  const n=P.length,out=[],R=Math.max(8,w*1.5);
  const cum=[0];for(let i=1;i<n;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  for(let i=0;i<n-1;i++)for(let j=i+4;j<n-1;j++){
    const x1=P[i][0],y1=P[i][1],x2=P[i+1][0],y2=P[i+1][1],x3=P[j][0],y3=P[j][1],x4=P[j+1][0],y4=P[j+1][1];
    const d=(x2-x1)*(y4-y3)-(y2-y1)*(x4-x3);if(Math.abs(d)<1e-9)continue;
    const t=((x3-x1)*(y4-y3)-(y3-y1)*(x4-x3))/d,u=((x3-x1)*(y2-y1)-(y3-y1)*(x2-x1))/d;
    if(t<0||t>=1||u<0||u>=1)continue;
    const z1=P[i][2]+t*(P[i+1][2]-P[i][2]),z2=P[j][2]+u*(P[j+1][2]-P[j][2]);
    const k=z1>z2?i:j;let lo=k,hi=k;while(lo>0&&cum[k]-cum[lo]<R)lo--;while(hi<n-1&&cum[hi]-cum[k]<R)hi++;out.push([lo,hi])}
  return out}
KN.fig=function(f){
  const ropes=f.o.map(r=>{const w=r.w||W0;if(r.a3){r.d='M'+r.a3.map(p=>f1(p[0])+' '+f1(p[1])).join(' L');return {r,w,pts:r.a3,auto:autoRanges(r.a3,w)}}return {r,w,pts:samples(r.d)}});
  let s='<svg xmlns="'+NS+'" viewBox="0 0 240 170" role="img" aria-label="'+(f.cap||'knot drawing').replace(/"/g,'')+'">';
  if(f.u)s+=f.u;
  ropes.forEach(o=>{s+=strokeSet(['path',o.r.d],o.r.c||'a',o.w,o.r.cap||'round',o.r.dash)});
  ropes.forEach(o=>{if(o.auto)o.auto.forEach(rg=>{s+=strokeSet(['poly',o.pts.slice(rg[0],rg[1]+1)],o.r.c||'a',o.w,'butt')})});
  if(f.m)s+=f.m;
  (f.p||[]).forEach(p=>{const o=ropes[p[0]];const pp=patchPts(o.pts,p[1],p[2],p[3],p[4]||12);
    if(pp)s+=strokeSet(['poly',pp],o.r.c||'a',o.w,'butt');else s+='<!--patch miss '+p.join(',')+'-->'});
  if(f.x)s+=f.x;
  return s+'</svg>'};
})();
/* helpers for authoring: cr() turns a point list into a smooth path; tf() scales/offsets point lists */
(function(){
const KN=window.KN;
KN.cr=function(p){let d='M'+p[0][0]+' '+p[0][1];
  for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],e=p[Math.min(p.length-1,i+2)];
    const r=n=>Math.round(n*10)/10;
    d+=` C${r(b[0]+(c[0]-a[0])/6)} ${r(b[1]+(c[1]-a[1])/6)} ${r(c[0]-(e[0]-b[0])/6)} ${r(c[1]-(e[1]-b[1])/6)} ${c[0]} ${c[1]}`}
  return d};
KN.coil=function(x0,y,n,dx,r,dir,v){dir=dir||1;const o=[];
  for(let i=0;i<n;i++){const x=x0+dir*i*dx;
    o.push([x,y+r],[x+dir*dx*0.5,y-r],[x+dir*dx*0.72,y-r-2],[x+dir*dx*0.85,y+r+2])}
  return v?o.map(p=>[p[1],p[0]]):o};
KN.curve=function(fn,N,cx,cy,sx,sy,t0,ends,ext,spread,rt){rt=rt||0; // closed parametric knot -> open rope with two straight ends
  const P=[];for(let i=0;i<=N;i++){const t=t0+2*Math.PI*i/N,p=fn(t);{const X=sx*p[0],Y=sy*p[1];P.push([cx+X*Math.cos(rt)-Y*Math.sin(rt),cy+X*Math.sin(rt)+Y*Math.cos(rt),p[2]*9])}}
  const e=a=>{const dx=a[0]-cx,dy=a[1]-cy,l=Math.hypot(dx,dy)||1;return [dx/l,dy/l]};
  const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
  const a0=P[0],a1=P[N],d0=rot(e(a0),-spread),d1=rot(e(a1),spread),ex=[];
  for(let k=ext;k>=1;k--)ex.push([a0[0]+d0[0]*k*3,a0[1]+d0[1]*k*3,P[0][2]]);
  const ex2=[];for(let k=1;k<=ext;k++)ex2.push([a1[0]+d1[0]*k*3,a1[1]+d1[1]*k*3,P[N][2]]);
  return ex.concat(P,ex2)};
KN.trefoil=t=>[Math.sin(t)+2*Math.sin(2*t),Math.cos(t)-2*Math.cos(2*t),-Math.sin(3*t)];
KN.eight=t=>[(2+Math.cos(2*t))*Math.cos(3*t),(2+Math.cos(2*t))*Math.sin(3*t),Math.sin(4*t)];
KN.tf=(k,ox,oy)=>(p=>[Math.round((ox+k*p[0])*10)/10,Math.round((oy+k*p[1])*10)/10]);
})();
(function(){
const KN=window.KN,cr=KN.cr,L=KN.label,AR=KN.arrow;
/* ---------- Bowline ---------- */
const T=KN.tf(0.125,50,8),m=a=>a.map(T);
const bow=[[170,-90],[168,200],[160,380],[152,500],[165,630],[230,740],[330,810],[450,830],[570,790],[670,700],[730,570],[740,430],[690,310],[600,250],[500,235],[420,242],
 [330,262],[250,300],[160,350],[80,420],[0,520],[-90,650],[-200,800],[-240,960],[-190,1100],[-40,1170],[220,1175],[500,1110],[740,990],[860,860],[860,760],[790,670],
 [740,630],[650,540],[560,440],[480,350],[420,260],[370,190],[300,140],[240,100],[170,85],[100,75],[30,85],[-30,150],[-60,230],[-50,310],[10,375],[100,420],
 [200,445],[300,480],[400,545],[470,620],[520,720],[560,820],[620,900],[665,960]];
const pp=(i,x,y,a,R)=>{const q=T([x,y]);return [i,q[0],q[1],a,R]};
const bs1={cap:'Step 1: a small loop in the standing part, end laid on top of the crossing',s:1,
 o:[{d:cr([[130,172],[130,128],[130,100],[128,76],[116,56],[96,56],[86,72],[90,92],[106,106],[126,108],[146,106],[168,100],[196,92],[222,86]])}],
 p:[[0,130,108,-5,11]],x:L(122,160,'standing part','end')+L(222,76,'end')+L(104,80,'hole')};
const bs2={cap:'Step 2: the end comes up through the small loop from underneath',s:2,
 o:[{d:cr([[130,172],[130,128],[130,100],[128,76],[116,56],[96,56],[86,72],[90,92],[106,106],[126,108],[152,108],[178,120],[182,142],[160,158],[132,158],[106,152],[92,134],[96,118],[99,98],[100,76],[100,56],[100,34]])}],
 p:[[0,130,108,-5,11],[0,130,158,90,11],[0,100,104,20,11],[0,100,58,90,10]],x:L(100,24,'end')};
KN.add({id:'bowline',g:'camp',name:'Bowline',
 use:'A fixed loop that will not slip. Tie it around a tree, post or your waist.',
 info:['Holds well under steady load and is easy to untie, even after it has been loaded hard.','It can shake loose when the rope goes slack, so leave a long tail and add a stopper knot or a second hitch on the tail.','Not for life-safety work on its own. Climbers and rescuers back it up or use a figure-eight loop instead.'],
 steps:['Make a small loop (the "rabbit hole") in the standing part, an arm\'s length or more from the end. Lay the end across the standing part so it sits ON TOP at the crossing. The rope past the loop sets the size of your big loop.',
 'Bring the end up through the small loop from underneath (the rabbit comes up out of the hole).',
 'Take the end around behind the standing part (the rabbit goes around the tree).',
 'Bring the end back down through the same small loop (the rabbit goes back in the hole).',
 'Hold the loop and tail in one hand, pull the standing part with the other to snug it up. The tail should end up INSIDE the big loop. Leave a tail at least a hand-width long and back it up.'],
 figs:[{s:'final',cap:'Finished bowline: standing part at the top, big loop below, tail inside the loop',o:[{d:cr(m(bow))}],
   p:[pp(0,170,85,90,11),pp(0,155,355,151,12),pp(0,130,405,28,14),pp(0,412,248,56,10),pp(0,715,605,115,11),pp(0,560,795,160,13)]},bs1,bs2]});

/* ---------- Clove hitch (spar drawn horizontally) ---------- */
const TC=p=>[Math.round((38+0.38*p[0])*10)/10,Math.round((2+0.27*p[1])*10)/10],mc=a=>a.map(TC);
const Q=[[312,595],[305,500],[295,400],[286,260],[286,150],[295,92],[330,100],[358,160],[366,260],[358,350],[335,366],[305,310],[255,235],[205,165],[165,125],[142,145],[132,230],[138,340],[158,425],[188,436],[204,400],[200,320],[198,200],[204,100],[222,40],[250,12]];
const spar=KN.bar(10,50,220,46);
const cp=(i,x,y,a,R)=>{const q=TC([x,y]);return [i,q[0],q[1],a,R]};
const cpatch=[cp(0,286,230,90,32),cp(0,240,215,50,46),cp(0,200,250,90,32)];
KN.add({id:'clove',g:'camp',name:'Clove Hitch',
 use:'Quickly ties a rope to a post, pole or branch. Easy to adjust along the pole.',
 info:['Great for starting and ending lashings and for tying off to a pole when the pull is steady and in line with the knot.','It can work loose if the pull rocks or changes direction, or if the pole is slick. Add two half hitches on the tail for anything important.','Only for light, non-critical loads.'],
 steps:['Pass the rope around the pole, bringing the end back across the standing part (the rope running to your load).',
 'Wrap it around the pole a second time, just beside the first wrap, so the end crosses over the first wrap and forms an X in the middle.',
 'Tuck the end under the crossing so it lies between the pole and the second wrap, pointing the other way from the standing part.',
 'Pull both ends to snug the wraps against the pole. The two ends should leave on opposite sides of the X.'],
 figs:[{s:'final',cap:'Finished clove hitch on a pole: two turns with a diagonal crossing in the middle',o:[{d:cr(mc(Q))}],m:spar,p:cpatch,x:L(232,160,'standing part','end')+L(116,8,'end','end')},
  {s:1,cap:'Step 1: first turn around the pole',o:[{d:cr(mc(Q.slice(0,12)))}],m:spar,p:[cp(0,286,230,90,32)],x:L(232,160,'standing part','end')},
  {s:2,cap:'Steps 2-3: second turn over the first, end tucked under the crossing',o:[{d:cr(mc(Q.slice(0,22)))}],m:spar,p:cpatch.slice(0,2)}]});

/* ---------- Taut-line hitch ---------- */
function taut(final){
  const y=56,r=12,dx=17,pts=[[236,y],[150,y],[60,y],[29,y],[14,y+6],[10,y+22],[18,y+40],[34,y+46],[56,y+46],[80,y+42],[96,y+26]];
  const xs=final?[100,117,150]:[100,117];
  let cc=[];xs.forEach(x=>{cc=cc.concat(KN.coil(x,y,1,dx,r))});
  const lastD=cc[cc.length-1];cc.push([lastD[0]+12,lastD[1]+14]);
  const patches=[[0,29,y,0,13]];
  xs.forEach(x=>patches.push([0,x+dx*0.8,y,0,9]));
  xs.forEach(x=>patches.push([0,x+dx*0.25,y,Math.atan2(-2*r,dx*0.5)*180/Math.PI,11]));
  return {o:[{d:cr(pts.concat(cc))}],m:KN.bar(22,14,14,112),p:patches,x:L(29,140,'stake')+L(196,44,'to tent / load')+AR(205,76,232,76)}
}
KN.add({id:'tautline',g:'camp',name:'Taut-Line Hitch',
 use:'An adjustable loop for tent lines and tarp ridgelines. Slide it to tighten or loosen.',
 info:['It grips when the standing line is loaded and slides when you push it by hand.','Works best on rope with some grip. It can slip on slick, stiff cord, so add a turn if it creeps.','Do not use it for anything that holds a person.'],
 steps:['Pass the end around the stake, tree or tent ring and bring it back alongside the standing line (the part running to the tarp or tent).',
 'Wrap the end around the standing line and back through the loop you just made, then make a second wrap right beside it, still inside the loop.',
 'Move a little farther from the stake, outside the loop, and make one more wrap around the standing line the same direction. Tuck the end under that last wrap, like a clove hitch.',
 'Snug it up. To adjust, slide the whole hitch along the standing line: toward the stake to loosen, away from it to tighten.'],
 figs:[Object.assign({s:'final',cap:'Finished taut-line hitch: two turns close together and one outside them'},taut(true)),Object.assign({s:2,cap:'Step 2: two turns around the standing line, inside the loop'},taut(false))]});
})();
(function(){
const KN=window.KN,cr=KN.cr,L=KN.label,AR=KN.arrow;
/* ---------- Trucker's hitch ---------- */
const post=KN.bar(14,6,14,104);
const loopPts=[[236,36],[196,36],[172,38],[158,44],[144,56],[138,72],[146,84],[160,78],[167,62],[166,46],[160,34],[140,28],[100,28],[60,30],[34,30],[16,34],[11,50],[17,64],[30,68],[44,68],[80,68],[112,68],[136,68],[152,66],[172,66],[200,66],[230,66]];
KN.add({id:'trucker',g:'camp',name:"Trucker's Hitch",
 use:'Cranks a rope tight (about 3 to 1 pull) for ridgelines, tarps and loads.',
 info:['Gives you a built-in pulley: the pull you put on the free end is roughly tripled at the load.','Do not overtighten light tarp grommets, stakes or a vehicle load. You can pull hard enough to break things.','Tie it off with two half hitches. It is not a life-safety knot.'],
 steps:['Tie the rope off to a solid first anchor. Then, partway along the rope, make a twist so it forms a small loop (a slip loop or an overhand loop).',
 'Take the free end around the second anchor (post, tree or tie-down point) and bring it back toward the loop.',
 'Pass the free end through the small loop. This loop is now your pulley.',
 'Pull the free end back toward the first anchor. Each pull draws the rope tight. Keep tension on it.',
 'While holding the tension, tie off the free end around the doubled rope with two half hitches.'],
 figs:[{s:'final',cap:"Trucker's hitch: rope around the post, back through the small loop, pulled tight",o:[{d:cr(loopPts)}],m:post,
   p:[[0,21,30,0,13],[0,167,38,80,10],[0,139,67,95,11],[0,166,66,0,11]],x:L(22,128,'post','middle')+L(232,26,'fixed end','end')+AR(190,82,226,82)+L(208,96,'pull','middle')+L(152,100,'small loop','middle')},
  {s:1,cap:'Step 1: a twist makes a small loop in the rope',o:[{d:cr([[236,92],[196,92],[168,92],[142,86],[124,66],[130,48],[148,42],[162,56],[160,80],[148,94],[120,100],[60,102],[8,100]])}],p:[[0,143,91,135,10]],x:L(130,34,'small loop','middle')}]});
})();
(function(){
const KN=window.KN,cr=KN.cr,L=KN.label,AR=KN.arrow;
const eye=KN.eye(36,86,18),HOOK=eye;
/* line through the eye, doubled back: standing line (lower) and tail (upper) */
const ringP=[[0,50,94,0,12],[0,50,78,0,12]];
/* ---- Improved clinch ---- */
function clinch(n,tail){
  const y=94,r=9,dx=9,x0=90,pts=[[236,94],[120,94],[70,94],[48,94],[28,94],[12,92],[6,86],[12,80],[28,78],[48,78],[70,78],[80,82],[84,90]];
  let cc=KN.coil(x0,y,n,dx,r);const last=cc[cc.length-1];
  cc.push(tail==='back'?[last[0]-14,last[1]-8]:[last[0]+12,last[1]+12]);
  const pt=[...ringP];
  for(let i=0;i<n;i++){pt.push([0,x0+i*dx+dx*0.8,y,0,8])}
  for(let i=0;i<n;i++){pt.push([0,x0+i*dx+dx*0.25,y,Math.atan2(-2*r,dx*0.5)*180/Math.PI,9])}
  pt.push([0,84,94,0,8]);
  return {o:[{d:cr(pts.concat(cc))}],m:eye,p:pt,x:L(36,126,'hook eye','middle')+L(190,112,'standing line','middle')}
}
KN.add({id:'clinch',g:'fish',name:'Improved Clinch',
 use:'Ties line to a hook, lure or swivel. Reliable on mono and fluorocarbon.',
 info:['Use about 5 wraps on light line (under 10 lb) and 3 to 4 on heavier line so it can cinch down without binding.','Always wet it before you pull it tight so friction does not weaken it. Do not use it with braid, because it slips on braid.','Trim the tail close, but leave a little so it cannot slip. Test it with a firm pull before you fish.'],
 steps:['Thread about 6 inches of line through the hook eye.',
 'Double the line back alongside itself and wrap the end around the standing line 5 times, working away from the eye.',
 'Pass the end back through the small loop next to the eye, between the eye and the first wrap.',
 'Then pass it through the big loop that this just made.',
 'Wet the knot, hold the end and standing line, and pull slowly so the wraps cinch down against the eye. Trim the tail.'],
 figs:[{s:'final',cap:'Improved clinch cinched: five tight wraps and the tail pointing back',...clinch(5,'out')},
  {s:2,cap:'Steps 1-2: line through the eye, five wraps around the standing line',...clinch(5,'back')}]});

/* ---- Uni knot ---- */
function uni(n,tight){
  const cy=86,r=14,dx=tight?7:10,x0=tight?66:98;
  const pts=[[236,94],[130,94],[70,94],[48,94],[28,94],[12,92],[6,86],[12,80],[28,78],[48,78],[tight?56:80,78]];
  let cc=KN.coil(x0,cy,n,dx,r);const last=cc[cc.length-1];cc.push([last[0]+12,last[1]+10]);
  const pt=[...ringP];
  for(let i=0;i<n;i++)pt.push([0,x0+i*dx+dx*0.25,cy,Math.atan2(-2*r,dx*0.5)*180/Math.PI,12]);
  return {o:[{d:cr(pts.concat(cc))}],m:eye,p:pt,x:L(36,126,'hook eye','middle')+L(190,112,'standing line','middle')}
}
KN.add({id:'uni',g:'fish',name:'Uni Knot',
 use:'A strong, simple knot for hooks and lures. Also joins two lines.',
 info:['Adjustable: you can slide it down snug or leave a loop for lures that need to swing freely. It also works for tying line onto the spool of a reel.','Use 4 to 6 wraps. Fewer on heavy line, more on thin line. On braid, add an extra wrap or two.','Wet the line before you tighten it and test it before you fish.'],
 steps:['Thread the line through the eye and double it back along the standing line, with about 6 inches of tail.',
 'Make a loop (like a circle) with the tail, laying it down over the two lines.',
 'Wrap the tail around both lines and through the loop 4 to 6 times, moving away from the eye.',
 'Wet the knot and pull the tail to snug the wraps together.',
 'Pull the standing line to slide the knot down against the eye. Trim the tail.'],
 figs:[{s:'final',cap:'Uni knot slid down to the eye',...uni(5,true)},{s:3,cap:'Step 3: wraps around both lines, before snugging',...uni(5,false)}]});

/* ---- Palomar ---- */
const tre=KN.trefoil;
KN.add({id:'palomar',g:'fish',name:'Palomar Knot',
 use:'Very strong and simple. A top choice for braided line.',
 info:['The strongest easy knot, and it works well with braid.','You must pass the loop over the lure, so it is awkward with big treble-hook baits.','Wet it, pull it down slowly, and test it.'],
 steps:['Double about 8 to 12 inches (20 to 30 cm) of line and pass the loop (the bight) through the hook eye.',
 'Tie a loose overhand knot with the doubled line, with the hook hanging in the loop. Do not twist the two strands around each other.',
 'Pass the loop over the whole hook or lure so the line hangs from the eye.',
 'Wet the knot and pull the standing line and tail slowly so it cinches against the eye. Trim the tail.'],
 figs:[{s:'final',cap:'Palomar knot cinched on the eye: a tight overhand knot of doubled line',
   o:[{a3:KN.curve(tre,200,98,86,13,13,Math.PI*0.5,0,14,0.5,-Math.PI/2),w:12,c:'a'}],m:KN.eye(64,86,13),p:[],x:L(64,116,'hook eye','middle')},
  {s:2,cap:'Step 2: loose overhand knot in the doubled line, hook eye inside the loop',
   o:[{a3:KN.curve(tre,200,130,86,16,16,Math.PI*0.5,0,14,0.55,-Math.PI/2),w:12,c:'a'}],m:KN.eye(80,86,15),p:[],x:L(80,120,'hook eye','middle')}]});
})();

(function(){
const KN=window.KN,cr=KN.cr,L=KN.label;
/* ---- Double Uni (fallback drawing, used only if no Commons image exists) ---- */
function duni(){
  const ya=70,yb=104,r=13,dx=11,n=4,xa0=112,xb0=94;
  const A=[[6,ya],[60,ya],[96,ya],[104,78],[106,100],[xa0,117]].concat(KN.coil(xa0,yb,n,dx,r)).concat([[xa0+n*dx+8,yb+r+14]]);
  const B=[[236,yb],[160,yb],[120,yb],[98,yb-2],[92,92],[xb0,83]].concat(KN.coil(xb0,ya,n,dx,r,-1)).concat([[xb0-n*dx-8,ya+r+14]]);
  const pt=[[1,106,yb,0,10]];const fa=Math.atan2(-2*r,dx*0.5)*180/Math.PI;
  for(let i=0;i<n;i++){const xa=xa0+i*dx,xb=xb0-i*dx;
    pt.push([1,xa+dx*0.8,yb,0,9],[0,xb-dx*0.8,ya,0,9]);
    pt.push([0,xa+dx*0.25,yb,fa,11],[1,xb-dx*0.25,ya,-fa+180,11])}
  return {o:[{d:cr(A)},{d:cr(B),c:'b'}],p:pt,x:L(30,56,'line 1','middle')+L(210,126,'line 2','middle')}
}
KN.add({id:'doubleuni',g:'fish',name:'Double Uni',
 use:'Joins two lines, for example braid main line to a fluorocarbon leader, or to repair a break.',
 info:['Also called the uni-to-uni knot. It is two uni knots, one tied in each line around the other, pulled together.','Good for lines of similar size. If one line is much thicker, use more wraps on the thinner line.','On braid use about twice as many wraps as on mono. Wet both knots before you slide them together, and test the join with a firm pull.'],
 steps:['Overlap the ends of the two lines by about 6 inches (15 cm), pointing in opposite directions.',
 'With the end of line 1, make a loop back along both lines and wrap the end around both lines and through the loop 4 to 6 times (about twice as many on braid). Pull that end to snug the first knot, but do not slide it yet.',
 'Do the same with the end of line 2, wrapping it around both lines in the same way, facing the other direction.',
 'Wet both knots. Pull the two standing lines apart so the two knots slide together and press against each other.',
 'Pull each end snug, then trim both tag ends close.'],
 figs:[Object.assign({s:'final',cap:'Double uni (own drawing): two uni knots, one on each line, pulled together'},duni())]});

/* ---- Surgeon's Loop ---- */
KN.add({id:'surgloop',g:'fish',name:"Surgeon's Loop",
 use:'A quick fixed loop for snap-on rigs, droppers and leader connections.',
 info:['Tied like a surgeon\'s knot but with the line doubled, so it uses more line than most loops and is a bit bulky.','Strong and quick. Great for making a loop at the end of a line or leader to connect to another loop.'],
 steps:['Double the end of the line to make a loop of the size you want.',
 'Tie an overhand knot with the doubled line, but do not pull it tight.',
 'Pass the doubled end through the knot a second time, the same way, so it is a double overhand knot.',
 'Wet the knot and pull the loop, the standing line and the doubled end to tighten it evenly. Trim the tag.'],
 figs:[{s:'final',cap:"Surgeon's loop (own drawing)",o:[{d:cr([[120,-6],[120,40],[120,70]])}]}]});
})();
(function(){
const KN=window.KN,cr=KN.cr,L=KN.label,AR=KN.arrow;
const NOTE='Snares and traps are illegal or restricted in much of California. Use these only in a true emergency, and check local rules.';
/* ---- Slip knot (running noose) ---- */
const nz=[[120,-6],[120,30],[120,62],[104,78],[82,96],[78,122],[98,146],[132,150],[158,130],[160,104],[146,86]];
const nzc=KN.coil(66,120,2,16,-11,1,true);
KN.add({id:'slip',g:'snare',name:'Slip Knot (Running Noose)',
 use:'A loop that tightens when you pull the standing line. Also useful for hanging and hauling.',
 info:['The loop tightens under load and the knot can jam. In a real noose you pull the free end to cinch the loop, and the knot slides along the standing line.','Check local laws before using any noose for trapping.'],
 steps:['Make a loop at the end of the rope, as big as you want the noose to be. Leave about 6 inches of tail.',
 'Bring the tail back around the standing line, in the shape of an overhand knot that is tied around the standing line (the tail goes around it, then through its own loop).',
 'Snug the small knot up against the standing line.',
 'Pull the standing line: the knot slides and the loop closes. Slide the knot back the other way to open the loop again.'],
 note:NOTE,
 figs:[{s:'final',cap:'Running noose: a loop, with the end tied around the standing line so the knot slides',
   o:[{d:cr(nz.concat([[130,84],[122,92]]).concat(nzc.map(p=>[p[0]+0,p[1]-6])).concat([[110,150]]))}],
   p:[[0,120,98,90,16]],x:L(134,14,'standing line','start')+L(100,166,'loop (noose)','middle')}]});

/* ---- Timber hitch ---- */
const log=KN.bar(10,76,226,40);
const tp=[[4,34],[50,34],[100,34],[114,40],[120,56],[120,90],[120,122],[124,138],[138,140],[148,124],[148,96],[148,64],[142,50],[124,44],[110,44],[100,43]];
const tcl=KN.coil(94,34,3,-12,9,1,false);
KN.add({id:'timber',g:'snare',name:'Timber Hitch',
 use:'Ties a rope to a log or pole so you can drag or haul it. Quick to tie and quick to untie.',
 info:['Holds only while the rope is under tension and the pull is along the log. It can come loose when the rope goes slack.','For dragging a log a long way, add a half hitch near the front of the log first.','Not for anything that holds a person.'],
 steps:['Pass the rope around the log or pole and bring the end back toward the standing line.',
 'Take the end around the standing line (the rope running to you) once, so it makes a loop around the standing line.',
 'Now twist the end around the part of rope between the log and the loop you just made, wrapping it around itself at least 3 times (5 or more on slick synthetic rope), working away from the log.',
 'Pull the standing line to tighten. The wraps bite and the log holds as long as there is tension.'],
 figs:[{s:'final',cap:'Timber hitch: rope around the log with the end wrapped three times around the rope',
   o:[{d:cr(tp.concat(tcl.slice(0,tcl.length)).concat([[tcl[tcl.length-1][0]-10,tcl[tcl.length-1][1]+12]]))}],m:log,
   p:[[0,120,100,90,26],[0,121,43,0,9]].concat([0,1,2].flatMap(i=>{const x=94-i*12;return [[0,x-0.8*12,34,0,9],[0,x-0.25*12,34,-Math.atan2(-18,-6)*180/Math.PI+180,11]]})),x:L(6,24,'standing line','start')+L(190,134,'log','middle')+L(200,62,'rope around the log','middle')}]});

/* ---- Two half hitches ---- */
const rail=KN.bar(10,14,220,34);
const hc=KN.coil(84,126,2,16,-11,1,true);
KN.add({id:'halfhitches',g:'snare',name:'Two Half Hitches',
 use:'Ties a rope to a post, ring or branch. Fast, strong and easy to undo.',
 info:['A solid, all-around hitch. Good for tying a line to a stake or a tree.','Pull each half hitch snug and keep them close together.','Leave a long tail, or finish with a stopper knot, if it will be loaded for a long time.'],
 steps:['Pass the rope around the post, rail or branch and bring the end back alongside the standing line.',
 'Take the end around the standing line and back through the loop you just made. Pull it snug. This is the first half hitch.',
 'Make a second half hitch the same way, a little above the first, in the same direction.',
 'Snug both hitches against each other and leave a short tail.'],
 figs:[{s:'final',cap:'Two half hitches on a rail: the end wraps the standing line twice',
   o:[{d:cr([[126,176],[126,120],[126,70],[126,44],[126,28],[116,8],[100,12],[96,30],[96,52],[100,66]].concat(hc).concat([[hc[hc.length-1][0]+8,hc[hc.length-1][1]+14]]))}],
   m:rail,p:[[0,126,32,90,22]].concat([0,1].flatMap(i=>{const y=84+i*16;return [[0,126,y+0.8*16,90,9],[0,126,y+0.25*16,Math.atan2(8,22)*180/Math.PI,11]]})),x:L(134,170,'standing line','start')}]});
})();
(function(){
const KN=window.KN,cr=KN.cr,L=KN.label,AR=KN.arrow;
/* ---- Figure-eight (stopper, traced from the standard diagram, own geometry) ---- */
const T8=p=>[Math.round((12+0.26*p[0])*10)/10,Math.round((2+0.26*p[1])*10)/10];
const E8=[[70,115],[120,160],[180,215],[260,295],[340,380],[400,440],[470,490],[540,535],[600,545],[670,520],[730,470],[762,400],[748,320],[700,255],[640,222],[580,228],[520,255],[470,300],[430,340],[380,395],[330,430],[270,448],[215,440],[160,410],[120,350],[100,280],[118,210],[165,160],[230,130],[310,135],[390,185],[440,235],[500,300],[560,375],[620,440],[680,495],[740,540],[800,585],[835,605]].map(T8);
const h8=(x,y,a,R)=>{const q=T8([x,y]);return [0,q[0],q[1],a,R]};
const P8=[h8(142,188,40,16),h8(355,405,145,16),h8(478,285,50,15),h8(690,498,45,15)];
KN.add({id:'fig8',g:'rescue',name:'Figure-Eight Follow-Through',
 use:'The standard climbing and rescue loop for tying in to a harness or an anchor.',
 info:['Strong, easy to check by eye, and it does not jam as badly as a bowline after hard loading.','Dress it neatly so the strands lie parallel and do not cross inside the knot.','Leave a tail of at least 6 inches (about 15 cm), or longer for your gear. Check it every time before you load it.'],
 steps:['Leave a long tail. Make a bight (a doubled section) in the rope, about an arm\'s length from the end and bigger than the loop you want.',
 'Tie a plain figure-eight knot in the rope a good way back from the end. This is the first half of the knot.',
 'Pass the end through the harness tie-in points or around your anchor.',
 'Trace the rope back through the figure-eight, following exactly the same path in the opposite direction, so each strand lies alongside the one already there.',
 'Dress the knot so all strands are parallel, then pull on all four strands to tighten it. Check the tail length.'],
 note:'Not a substitute for climbing instruction. Life-safety knots should be checked by a trained person before they are loaded.',
 figs:[{s:'final',cap:'Finished figure-eight follow-through: the second strand lies alongside the first (shown as a doubled rope)',o:[{d:cr(E8),w:15,c:'a'},{d:cr(E8),w:3,c:'c'}],
   p:P8.concat(P8.map(p=>[1].concat(p.slice(1)))),x:L(8,24,'to harness / anchor','start')+L(232,160,'standing line + tail','end')},
  {s:2,cap:'Step 2: a plain figure-eight knot tied first, with the end free',o:[{d:cr(E8)}],p:P8,x:L(8,24,'end','start')+L(232,160,'standing line','end')}]});

/* ---- Double fisherman's ---- */
function dfm(n,loose){
  const ya=70,yb=104,r=13,dx=13,g=loose?10:0;
  const xa0=110+g,xb0=90-g;
  const A=[[6,ya],[60,ya],[96,ya],[104+g/2,78],[106+g/2,100],[xa0,117]].concat(KN.coil(xa0,yb,n,dx,r)).concat([[xa0+n*dx+8,yb+r+14]]);
  const B=[[236,yb],[160,yb],[120,yb],[98,yb-2],[92-g/2,92],[xb0,83]].concat(KN.coil(xb0,ya,n,dx,r,-1)).concat([[xb0-n*dx-8,ya+r+14]]);
  const pt=[[1,106+g/2,yb,0,10]];
  const fa=Math.atan2(-2*r,dx*0.5)*180/Math.PI;
  for(let i=0;i<n;i++){const xa=xa0+i*dx,xb=xb0-i*dx;
    pt.push([1,xa+dx*0.8,yb,0,9],[0,xb-dx*0.8,ya,0,9]);
    pt.push([0,xa+dx*0.25,yb,fa,11],[1,xb-dx*0.25,ya,-fa+180,11])}
  return {o:[{d:cr(A)},{d:cr(B),c:'b'}],p:pt,x:L(30,56,'rope 1','middle')+L(210,126,'rope 2','middle')}
}
KN.add({id:'dfisher',g:'rescue',name:"Double Fisherman's",
 use:'Joins two rope ends, or closes a cord into a loop (for a prusik loop or sling).',
 info:['Very secure and hard to loosen after heavy loading. It can be hard to untie, which is why climbers use it for permanent loops and slings.','Leave tails of at least 3 inches (7 cm), or about 10 times the rope diameter.','Check every time before you load it.'],
 steps:['Lay the two rope ends side by side, overlapping about a foot, pointing opposite ways.',
 'With the end of rope 1, wrap around rope 2 twice (a double overhand), then pass the end back through the wraps and pull it snug.',
 'Do the same with the end of rope 2 around rope 1, in the same direction.',
 'Pull each standing rope so the two knots slide together and touch.',
 'Dress it so the wraps are neat and parallel. Check the tails.'],
 note:'Not a substitute for climbing instruction. Life-safety knots should be checked by a trained person before they are loaded.',
 figs:[{s:'final',cap:"Double fisherman's: two double-wrapped knots, one on each rope, snugged together",...dfm(2,false)},{s:2,cap:'Steps 2-3: each end wraps twice around the other rope',...dfm(2,true)}]});

/* ---- Prusik ---- */
function prusik(){
  const x=100,r=16,y0=34,dy=18,n=3,c=KN.coil(y0,x,n,dy,r,1,true);
  const y1=y0+n*dy+4;
  const path=[[x-34,y1+60],[x-32,y1+20],[x-20,y0-2]].concat(c).concat([[x+12,y1+4],[x+34,y1+26],[x+32,y1+62],[x+4,y1+80],[x-24,y1+76],[x-34,y1+60]]);
  const pt=[];
  const fa=Math.atan2(dy*0.5,-2*r)*180/Math.PI;
  for(let i=0;i<n;i++)pt.push([0,x,y0+i*dy+dy*0.25,fa,13]);
  return {o:[{d:cr(path),c:'b',w:8},{d:'M100 -6 L100 176',c:'a',w:13}],p:pt,x:L(100,166,'main rope','start').replace('x="100"','x="112"')+L(150,y1+66,'cord loop','start')}
}
KN.add({id:'prusik',g:'rescue',name:'Prusik Hitch',
 use:'A sliding friction knot. It grips the main rope when loaded and slides when you release it. Used for ascending and for backing up a rappel.',
 info:['The cord must be noticeably thinner than the main rope (typically 5 to 7 mm cord on an 8 to 11 mm rope), and made of soft, grippy material.','Count on testing: it can slip on icy, wet or slick rope. Use 3 wraps, more if it slips.','Never trust it as your only connection. Back it up with another independent system.'],
 steps:['Take a closed loop of cord (joined with a double fisherman\'s). Lay the loop behind the main rope.',
 'Bring the loop\'s bend around the main rope and pass the cord through its own loop. This is the starting wrap.',
 'Wrap the cord around the main rope 2 more times, passing through the loop each time. You should see 3 neat, parallel wraps.',
 'Dress the wraps so they lie flat and do not cross.',
 'Test it: load it slowly, then loosen it by hand. It should grip hard under load and slide when unloaded.'],
 note:'Not a substitute for climbing instruction. Life-safety knots should be checked by a trained person before they are loaded.',
 figs:[{s:'final',cap:'Prusik hitch: three wraps of cord around the main rope, loop hanging below',...prusik()}]});
})();
/* Commons images (Wikimedia Commons). Credits are listed on the About screen. */
(function(){
const C=(f,file,author,lic,kind)=>({f:'knots-img/'+f,file,author,lic,kind:kind||'diagram'});
const M={
 bowline:{fin:C('bowline.svg','Bowline (standard).svg','Hella; derivative work by Tescobar','CC BY-SA 3.0'),
   steps:[{after:5,img:C('bowline-steps.png','Bowline in four steps.png','Luis Dantas','CC BY-SA 3.0'),cap:'Tying the bowline in four steps (1 to 4). The rabbit-hole method.'}]},
 clove:{fin:C('clove.svg','Mastworp.svg','Sawims (Dutch Wikipedia)','Public domain')},
 tautline:{fin:C('tautline.jpg','Taut Line Hitch Final.jpg','Wikimedia Commons contributor (no author listed)','CC BY-SA 3.0','photo'),
   steps:[{after:3,img:C('tautline-steps.jpg','Taut Line Hitch HowTo.jpg','Wikimedia Commons contributor (no author listed)','CC BY-SA 3.0','photo'),cap:'Left: rope around the stake. Right: the finished taut-line hitch.'}]},
 trucker:{fin:C('trucker.jpg',"Truckers' Hitch With Simple Slip Knot.jpg",'Cobanyastigi','CC0','photo')},
 clinch:{fin:C('clinch.jpg','Barb. 02 Verbesserter Clinchknoten.jpg','Der Barbar','CC BY-SA 4.0','photo')},
 uni:{fin:C('uni-steps.jpg','Uni knot.jpg','Snapper G','CC BY-SA 3.0','diagram'),finCap:'Uni knot, step by step, top to bottom. The bottom picture is the finished knot.'},
 palomar:{fin:C('palomar-steps.jpg','PalomarKnotSequence.jpg','Vaughan Pratt','CC BY-SA 3.0','photo'),finCap:'Palomar knot, step by step. Top row left to right, then bottom row: the bottom right picture is the finished knot.'},
 slip:{fin:C('slip.svg','Slipsteek.svg','Sawims (Dutch Wikipedia)','Public domain')},
 timber:{fin:C('timber.png','Timber Hitch (PSF).png','Pearson Scott Foresman','Public domain')},
 halfhitches:{fin:C('halfhitches.svg','Dubbelehalvesteek.svg','Sawims (Dutch Wikipedia)','Public domain')},
 fig8:{fin:C('fig8.jpg','FigureOfEightLoop.jpg','Wikimedia Commons / English Wikipedia contributor','CC BY-SA 3.0','photo')},
 dfisher:{fin:C('dfisher.svg',"Double Fisherman's knot.svg",'Wikimedia Commons contributor (no author listed)','Public domain')},
 surgloop:{fin:C('surgeonloop.svg',"Surgeon's Loop knot.svg",'Wikimedia Commons contributor (no author listed)','Public domain'),finCap:"Surgeon's loop, step by step, top to bottom. The bottom picture is the finished loop."},
 prusik:{fin:C('prusik.jpg','Prusik knot.jpg','Bibliothèque nationale de France (gallica.bnf.fr)','CC0','diagram')}};
KN.img=M;
KN.list.forEach(k=>{k.pic=M[k.id]||null});
})();
