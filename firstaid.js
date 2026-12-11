/* Backcountry Kit - First Aid & CPR library. Plain-language guides with simple line drawings (inline SVG).
   Content is original wording based on AHA 2025 CPR/ECC guidelines and the 2024 AHA/American Red Cross first aid guidelines. */
(function(){
'use strict';
window.FA={art:{},topics:[],cpr:null,sources:null};
})();
/* Line drawings: ink outlines, white fill, red = action/danger, blue = water/cold, amber = gear. Viewbox 320x200. */
(function(){
'use strict';
const INK='#23232a',RED='#d23a26',BLUE='#2f7fd0',AMB='#e9a21c',SKIN='#fff';
const A=window.FA.art;
const svg=(label,inner)=>`<svg viewBox="0 0 320 200" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g fill="#fff" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" font-family="Arial,Helvetica,sans-serif">${inner}</g></svg>`;
// outlined "tube" limbs: draw all outlines first, then all white fills so joints merge cleanly
const tubes=list=>list.map(([d,w])=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+6}"/>`).join('')+list.map(([d,w,c])=>`<path d="${d}" fill="none" stroke="${c||'#fff'}" stroke-width="${w}"/>`).join('');
const head=(x,y,r=16)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const arrow=(x1,y1,x2,y2,c=RED)=>{const a=Math.atan2(y2-y1,x2-x1),s=11,p1=[x2-s*Math.cos(a-.5),y2-s*Math.sin(a-.5)],p2=[x2-s*Math.cos(a+.5),y2-s*Math.sin(a+.5)];
  return `<g stroke="${c}" fill="${c}"><line x1="${x1}" y1="${y1}" x2="${x2-4*Math.cos(a)}" y2="${y2-4*Math.sin(a)}" stroke-width="4"/><polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" stroke-width="1"/></g>`};
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||13}" font-weight="700" fill="${o.c||INK}" stroke="none">${s}</text>`;
const TL=(x,y,lines,o={})=>lines.map((l,i)=>T(x,y+i*(o.lh||15),l,o)).join('');
const xmark=(cx,cy,r=26)=>`<g stroke="${RED}" stroke-width="5" fill="none"><circle cx="${cx}" cy="${cy}" r="${r}"/><line x1="${cx-r*.7}" y1="${cy-r*.7}" x2="${cx+r*.7}" y2="${cy+r*.7}"/></g>`;
const ground=(y=178)=>`<line x1="10" y1="${y}" x2="310" y2="${y}" stroke-width="2.5" stroke="#8a8272"/>`;
const wound=(x,y,rx=11,ry=7)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${RED}" stroke="#8c1f10" stroke-width="2"/>`;
Object.assign(A,{svg,tubes,head,arrow,T,TL,xmark,ground,wound,INK,RED,BLUE,AMB});

/* ---- CPR ---- */



/* ---- Bleeding ---- */


/* ---- Choking ---- */


/* ---- Burns ---- */

/* ---- Fractures ---- */
A.splint=()=>svg('A forearm held straight on a rigid board splint with two wraps, one above and one below the break, not on it',
  `<rect x="30" y="118" width="200" height="22" rx="5" fill="#d9c9a0"/>`+
  tubes([['M36 100 L226 100',34]])+`<path d="M226 84 Q258 80 274 96 Q276 116 258 120 L226 116 Z"/>`+
  `<polyline points="124,84 132,96 120,104 134,114" fill="none" stroke="${RED}" stroke-width="4"/>`+
  `<rect x="66" y="80" width="18" height="52" rx="4" fill="${AMB}"/><rect x="182" y="80" width="18" height="52" rx="4" fill="${AMB}"/>`+
  T(75,68,'Wrap',{s:12,c:INK})+T(191,68,'Wrap',{s:12})+T(128,68,'Break',{s:12,c:RED})+
  arrow(128,36,128,60,RED)+
  T(160,168,'Board reaches past the joint above and below',{s:11.5})+T(160,185,'Tie ABOVE and BELOW the break, never on it',{s:11.5,c:RED}));

/* ---- Sprain ---- */
A.ankleRice=()=>svg('Lower leg propped on a pillow with an ice pack wrapped over a sprained ankle',
  ground(182)+
  `<rect x="50" y="140" width="120" height="38" rx="16" fill="#e6f0ff"/>`+
  tubes([['M24 118 L128 118',32]])+`<path d="M136 96 L194 126 L186 142 L136 138 Z"/>`+
  `<rect x="114" y="88" width="46" height="44" rx="10" fill="#bfe0ff" stroke="${BLUE}"/><line x1="122" y1="100" x2="152" y2="100" stroke-width="2" stroke="${BLUE}"/><line x1="122" y1="112" x2="152" y2="112" stroke-width="2" stroke="${BLUE}"/>`+
  `<path d="M96 100 Q104 128 98 136 M86 100 Q94 128 88 136" fill="none" stroke="#888" stroke-width="2"/>`+
  T(236,48,'Cold pack in a cloth',{s:12})+T(236,62,'10-20 min at a time',{s:12})+`<line x1="200" y1="68" x2="160" y2="92" stroke-width="2"/>`+
  T(236,128,'Snug wrap,',{s:12})+T(236,142,'not tight',{s:12})+
  T(236,166,'Raise above heart',{s:12,c:BLUE}));

/* ---- Shock ---- */
A.shockFeet=()=>svg('A person lying flat on their back with feet raised on a backpack and a blanket over them',
  ground(172)+
  `<rect x="214" y="132" width="52" height="40" rx="14" fill="#cdd9c0"/><path d="M226 132 q14 -10 28 0" fill="none" stroke-width="2.5"/>`+
  tubes([['M62 152 L168 152',34],['M168 152 L238 130',22]])+head(40,152,17)+
  `<path d="M70 132 Q120 118 176 136 L176 168 Q120 176 70 168 Z" fill="#fde7b0"/><path d="M92 140 q10 -6 20 0 M122 142 q10 -6 20 0" fill="none" stroke-width="2"/>`+
  T(160,40,'Lie flat. If no injury and no pain,',{s:12.5})+T(160,56,'raise the feet 6-12 in (15-30 cm)',{s:12.5})+
  arrow(236,92,236,118,BLUE)+T(160,84,'Keep them warm',{s:12.5,c:RED}));

/* ---- Hypothermia ---- */

/* ---- Heat ---- */

/* ---- Snakebite ---- */

A.snakeDont=()=>{const tile=(x,label,icon)=>`<g transform="translate(${x} 20)"><rect x="0" y="0" width="68" height="100" rx="8" fill="#fff"/>${icon}${xmark(34,48,28)}${T(34,118,label,{s:12,c:RED})}</g>`;
  return svg('Four things not to do after a snakebite: no cutting, no sucking, no tourniquet, no ice',
  tile(10,'No cutting',`<path d="M12 70 L40 24 L48 30 L26 74 Z" fill="#dfe6ea"/><rect x="22" y="66" width="12" height="20" rx="3" transform="rotate(25 28 76)" fill="#6b4a2b"/>`)+
  tile(88,'No sucking',`<path d="M12 48 Q34 28 56 48 Q34 72 12 48 Z" fill="#f3a39a"/><line x1="12" y1="48" x2="56" y2="48" stroke-width="2.5"/>`)+
  tile(166,'No tourniquet',`<rect x="20" y="20" width="28" height="64" rx="10" fill="#fff"/><rect x="14" y="44" width="40" height="12" rx="3" fill="${AMB}"/>`)+
  tile(244,'No ice',`<rect x="14" y="30" width="38" height="38" rx="6" fill="#cfe8ff" stroke="${BLUE}"/><line x1="22" y1="40" x2="34" y2="40" stroke="${BLUE}" stroke-width="3"/>`)+
  T(160,160,'Get to a hospital. Antivenom is the treatment.',{s:12.5})+T(160,180,'Call 911.',{s:14,c:RED}))};

/* ---- Allergic reaction ---- */

/* ---- Wound cleaning + blister ---- */



/* ---- revised drawings (second pass) ---- */
A.cprHands=()=>svg('Adult chest from the front with both hands stacked on the center of the chest',
  tubes([['M120 72 L102 150',22],['M200 72 L218 150',22],['M134 120 L132 190',40],['M186 120 L188 190',40]])+
  `<path d="M108 64 Q160 50 212 64 L206 146 Q160 158 114 146 Z"/>`+head(160,28,17)+
  `<line x1="160" y1="68" x2="160" y2="146" stroke-dasharray="6 5" stroke-width="2.5"/>`+
  `<line x1="118" y1="90" x2="202" y2="90" stroke="${BLUE}" stroke-dasharray="3 5" stroke-width="2.5"/>`+
  `<rect x="136" y="106" width="48" height="26" rx="12" transform="rotate(-8 160 119)"/><rect x="142" y="98" width="48" height="26" rx="12" transform="rotate(-8 166 111)"/>`+
  `<circle cx="164" cy="113" r="5" fill="${RED}" stroke="none"/>`+
  T(14,86,'Between the',{s:12,a:'start'})+T(14,100,'nipples',{s:12,a:'start'})+`<line x1="62" y1="92" x2="116" y2="92" stroke-width="2"/>`+
  T(312,56,'Heel of hand on',{s:12,a:'end'})+T(312,70,'lower half of',{s:12,a:'end'})+T(312,84,'breastbone',{s:12,a:'end'})+`<line x1="262" y1="90" x2="176" y2="110" stroke-width="2"/>`+
  T(312,150,'Other hand on top',{s:12,a:'end'})+`<line x1="262" y1="144" x2="190" y2="124" stroke-width="2"/>`);
A.cprSide=()=>svg('Side view: rescuer kneeling beside the person with straight arms pushing straight down on the chest',
  ground(176)+
  tubes([['M62 152 L180 152',32],['M180 152 L296 152',22]])+head(40,152,17)+
  tubes([['M112 62 L168 100',32],['M168 100 L150 162',26],['M150 164 L206 168',16],['M112 62 L110 132',14]])+head(98,36,15)+
  `<rect x="96" y="128" width="30" height="14" rx="6"/>`+
  arrow(70,70,70,118)+T(14,60,'Push down',{s:12,a:'start',c:RED})+
  T(312,40,'Arms straight,',{s:12,a:'end'})+T(312,54,'shoulders over hands',{s:12,a:'end'})+
  T(312,100,'2 in (5 cm) deep',{s:13,a:'end',c:RED})+T(312,116,'100-120 a minute',{s:12,a:'end',c:RED})+
  T(160,196,'Let the chest come back up each time',{s:12}));
A.cprInfant=()=>svg('Infant chest from the front with two fingers on the center of the chest just below the nipple line',
  tubes([['M130 96 L106 134',16],['M190 96 L214 134',16],['M146 142 L146 190',22],['M174 142 L174 190',22]])+
  `<path d="M122 82 Q160 72 198 82 L190 144 Q160 154 130 144 Z"/>`+head(160,52,22)+
  `<line x1="130" y1="104" x2="190" y2="104" stroke="${BLUE}" stroke-dasharray="3 5" stroke-width="2.5"/>`+
  tubes([['M160 120 L184 84',11],['M171 122 L196 88',11]])+`<rect x="180" y="52" width="34" height="42" rx="12" transform="rotate(35 197 73)"/>`+
  `<circle cx="165" cy="118" r="4" fill="${RED}" stroke="none"/>`+
  arrow(268,40,222,74)+T(268,26,'Push down',{s:12,a:'middle',c:RED})+T(312,150,'about 1.5 in (4 cm)',{s:12,a:'end',c:RED})+
  T(14,100,'Just below the',{s:12,a:'start'})+T(14,114,'nipple line',{s:12,a:'start'})+`<line x1="74" y1="108" x2="130" y2="106" stroke-width="2"/>`+
  T(14,166,'2 fingers',{s:12,a:'start'})+T(14,180,'(or 2 thumbs)',{s:12,a:'start'}));
A.bleedPress=()=>svg('A hand pressing a thick pad of cloth firmly onto a wound on the forearm',
  tubes([['M30 144 L215 134',40],['M215 134 L262 128',34]])+wound(130,131,14,8)+
  `<rect x="104" y="108" width="52" height="40" rx="6"/><line x1="104" y1="118" x2="156" y2="118" stroke-width="2"/><line x1="104" y1="128" x2="156" y2="128" stroke-width="2"/>`+
  tubes([['M130 20 L130 96',30]])+`<rect x="106" y="84" width="48" height="26" rx="12"/>`+
  arrow(92,52,118,86)+arrow(168,52,142,86)+
  T(186,32,'Press HARD and',{s:12.5,a:'start'})+T(186,47,'keep pressing.',{s:12.5,a:'start'})+
  T(186,72,'Soaked through?',{s:12.5,a:'start'})+T(186,87,'Add more cloth',{s:12.5,a:'start'})+T(186,102,'on top.',{s:12.5,a:'start'})+
  T(160,192,'Do not lift the cloth to peek',{s:12.5,c:RED}));
A.tourniquet=()=>svg('A leg with a wound and a tourniquet strap with a twist rod placed above the wound, between the wound and the body',
  tubes([['M24 134 L296 134',56]])+wound(212,124,13,9)+
  `<rect x="120" y="98" width="26" height="72" rx="4" fill="${AMB}"/><line x1="124" y1="106" x2="142" y2="106" stroke-width="2"/><line x1="124" y1="116" x2="142" y2="116" stroke-width="2"/><line x1="124" y1="126" x2="142" y2="126" stroke-width="2"/>`+
  `<line x1="133" y1="98" x2="168" y2="58" stroke-width="6"/><circle cx="170" cy="56" r="7" fill="${AMB}"/>`+
  `<line x1="146" y1="174" x2="212" y2="174" stroke="${RED}" stroke-width="3"/><line x1="146" y1="168" x2="146" y2="180" stroke="${RED}" stroke-width="3"/><line x1="212" y1="168" x2="212" y2="180" stroke="${RED}" stroke-width="3"/>`+
  T(180,193,'2-3 in (5-8 cm)',{s:12,c:RED})+
  T(14,22,'Tourniquet goes',{s:12.5,a:'start'})+T(14,37,'ABOVE the wound',{s:12.5,a:'start',c:RED})+
  arrow(70,66,26,66,'#555')+T(14,86,'toward the body',{s:11.5,a:'start'})+
  T(250,86,'Wound',{s:12.5})+`<line x1="230" y1="92" x2="216" y2="112" stroke-width="2"/>`);
A.backBlows=()=>svg('Person leaning forward while a helper hits them between the shoulder blades with the heel of the hand',
  ground(188)+
  tubes([['M52 188 L54 124',24],['M54 124 L62 70',34]])+head(66,42,16)+
  tubes([['M150 188 L156 130',24],['M172 188 L168 132',24],['M160 128 L214 100',36],['M214 108 L230 156',12]])+head(240,96,16)+
  tubes([['M70 78 L120 102 L172 112',13]])+`<circle cx="182" cy="113" r="11"/>`+
  arrow(132,66,172,100)+
  T(232,26,'5 firm blows between',{s:12.5,c:RED})+T(232,41,'the shoulder blades',{s:12.5,c:RED})+
  T(274,172,'Lean them',{s:12})+T(274,186,'forward',{s:12}));
A.abdThrusts=()=>svg('A helper standing behind a person with arms around the waist and a fist above the belly button, thrusting in and up',
  ground(188)+
  tubes([['M84 188 L88 128',24],['M106 188 L104 128',24],['M92 126 L92 68',36]])+head(92,40,16)+
  tubes([['M142 188 L142 130',22],['M164 188 L162 130',22],['M152 130 L152 72',42]])+head(152,44,17)+
  tubes([['M100 78 Q140 92 176 110',12],['M100 90 Q138 106 174 120',12]])+
  `<circle cx="180" cy="114" r="11" fill="${AMB}"/>`+
  `<line x1="156" y1="132" x2="196" y2="132" stroke="${BLUE}" stroke-dasharray="3 5" stroke-width="2.5"/>`+
  arrow(250,160,206,122)+T(268,70,'Pull IN',{s:13,c:RED})+T(268,86,'and UP',{s:13,c:RED})+
  T(262,176,'Fist just above',{s:12})+T(262,190,'the belly button',{s:12}));
A.burnCool=()=>svg('A hand and forearm held under cool running water from a faucet',
  `<rect x="190" y="14" width="86" height="22" rx="6"/><path d="M200 36 L200 52 L170 52 L170 62" fill="none" stroke="${INK}" stroke-width="12"/><path d="M200 36 L200 52 L170 52 L170 62" fill="none" stroke="#fff" stroke-width="6"/>`+
  [158,170,182].map(x=>`<line x1="${x}" y1="70" x2="${x-2}" y2="108" stroke="${BLUE}" stroke-width="4"/>`).join('')+
  tubes([['M20 150 L120 138',34]])+`<path d="M120 124 Q132 112 168 114 Q206 116 212 132 Q208 150 168 154 Q132 156 120 150 Z"/>`+
  [128,142,156,170,184].map(x=>`<line x1="${x}" y1="${x<150?118:122}" x2="${x+4}" y2="150" stroke-width="2" stroke="#999"/>`).join('')+
  `<path d="M140 170 q10 -8 20 0 t20 0 t20 0" fill="none" stroke="${BLUE}" stroke-width="4"/><path d="M130 184 q10 -8 20 0 t20 0 t20 0 t20 0" fill="none" stroke="${BLUE}" stroke-width="4"/>`+
  T(256,92,'Cool running',{s:12.5,c:BLUE})+T(256,107,'water',{s:12.5,c:BLUE})+T(256,128,'10+ minutes',{s:13,c:BLUE})+
  `<g transform="translate(26 20)">${xmark(26,22,20)}<rect x="12" y="10" width="28" height="24" rx="4" fill="#cfe8ff"/></g>`+T(52,84,'No ice',{s:12,c:RED}));
A.hypoWrap=()=>svg('A person lying on an insulating pad, wrapped in a blanket and foil layer, with head covered',
  `<rect x="20" y="146" width="280" height="14" rx="5" fill="#cfd4cf"/>`+
  tubes([['M62 130 L230 130',34]])+head(44,128,17)+`<path d="M28 124 Q44 100 60 124 Z" fill="${RED}"/>`+
  `<path d="M54 98 Q150 80 250 104 L250 150 Q150 160 54 150 Z" fill="#dfe6ea"/>`+
  [78,108,138,168,198,228].map((x,i)=>`<line x1="${x}" y1="${100-i%2*2}" x2="${x-6}" y2="150" stroke-width="1.8" stroke="#8a97a0"/>`).join('')+
  `<g stroke="${AMB}" stroke-width="3"><line x1="120" y1="64" x2="120" y2="78"/><line x1="113" y1="71" x2="127" y2="71"/><line x1="190" y1="58" x2="190" y2="70"/><line x1="184" y1="64" x2="196" y2="64"/></g>`+
  T(14,34,'Cover head',{s:12,a:'start'})+`<line x1="40" y1="42" x2="44" y2="98" stroke-width="2"/>`+
  T(308,30,'Dry layers + wind/foil wrap',{s:12,a:'end'})+T(160,184,'Insulate from the ground',{s:12}));
A.heatCool=()=>svg('A person lying down with wet cloths or cold packs at the neck, armpits and groin',
  tubes([['M118 78 L84 128',18],['M202 78 L236 128',18],['M146 120 L142 186',26],['M174 120 L178 186',26]])+
  `<path d="M120 70 Q160 58 200 70 L194 128 Q160 138 126 128 Z"/>`+head(160,40,17)+
  [[160,64],[121,84],[199,84],[160,130]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#bfe0ff" stroke="${BLUE}" stroke-width="3"/>`).join('')+
  T(64,60,'Neck',{s:12,a:'end'})+`<line x1="68" y1="56" x2="146" y2="62" stroke-width="2"/>`+
  T(64,86,'Armpits',{s:12,a:'end'})+`<line x1="68" y1="84" x2="108" y2="86" stroke-width="2"/>`+
  T(64,134,'Groin',{s:12,a:'end'})+`<line x1="68" y1="130" x2="146" y2="132" stroke-width="2"/>`+
  T(280,50,'Wet cloths,',{s:12,c:BLUE})+T(280,65,'cold packs',{s:12,c:BLUE})+T(280,80,'and FAN',{s:12,c:BLUE})+
  T(280,140,'Cold water',{s:12,c:BLUE})+T(280,155,'bath to the',{s:12,c:BLUE})+T(280,170,'neck is best',{s:12,c:BLUE}));
A.snakeLimb=()=>svg('A bitten forearm held still at heart level with two puncture marks, a ring being removed and the swelling edge marked',
  tubes([['M26 122 L200 122',40]])+`<path d="M200 102 Q238 98 262 108 Q268 128 252 140 L200 142 Z"/>`+
  `<circle cx="112" cy="116" r="4.5" fill="${RED}" stroke="none"/><circle cx="124" cy="120" r="4.5" fill="${RED}" stroke="none"/>`+
  `<path d="M146 100 Q160 122 146 144" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="5 4"/>`+
  `<ellipse cx="236" cy="124" rx="5" ry="12" fill="none" stroke="${AMB}" stroke-width="5"/>`+
  arrow(272,70,244,104,AMB)+T(296,56,'Take off rings',{s:12,a:'end'})+
  T(112,90,'Bite marks',{s:12})+`<line x1="116" y1="94" x2="116" y2="108" stroke-width="2"/>`+
  T(165,172,'Mark the swelling edge + time',{s:12,c:RED})+
  T(14,28,'Keep still,',{s:12.5,a:'start'})+T(14,43,'at heart level',{s:12.5,a:'start'}));
A.epiThigh=()=>svg('An epinephrine auto-injector pressed straight into the middle of the outer thigh',
  tubes([['M24 138 L296 138',72]])+
  `<ellipse cx="150" cy="126" rx="46" ry="16" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="5 4"/>`+
  `<rect x="136" y="12" width="28" height="12" rx="3" fill="${BLUE}"/><rect x="136" y="24" width="28" height="64" rx="6"/><rect x="138" y="88" width="24" height="24" rx="3" fill="${AMB}"/>`+
  `<line x1="143" y1="40" x2="157" y2="40" stroke-width="2"/><line x1="143" y1="50" x2="157" y2="50" stroke-width="2"/>`+
  T(312,34,'Blue end up',{s:12,a:'end',c:BLUE})+T(312,50,'Orange tip',{s:12,a:'end',c:'#b87400'})+T(312,64,'to the thigh',{s:12,a:'end',c:'#b87400'})+
  arrow(250,96,172,114)+T(14,46,'Outer middle',{s:12,a:'start'})+T(14,61,'of the thigh',{s:12,a:'start'})+`<line x1="60" y1="68" x2="112" y2="118" stroke-width="2"/>`+
  T(160,190,'Push firmly until it clicks. Hold. Clothes are OK.',{s:12}));
A.woundRinse=()=>svg('A scraped forearm being rinsed with a stream of clean water',
  tubes([['M24 150 L270 134',40]])+`<path d="M110 132 Q130 122 156 130 Q166 142 150 150 Q126 154 112 146 Z" fill="${RED}" stroke="#8c1f10" stroke-width="2"/>`+
  `<path d="M226 22 Q226 44 196 50 L150 56" fill="none" stroke="${INK}" stroke-width="12"/><path d="M226 22 Q226 44 196 50 L150 56" fill="none" stroke="#fff" stroke-width="6"/>`+
  `<path d="M150 60 Q148 92 138 122" fill="none" stroke="${BLUE}" stroke-width="5"/><path d="M158 62 Q158 92 150 120" fill="none" stroke="${BLUE}" stroke-width="3"/>`+
  T(14,40,'Soap on the skin',{s:12,a:'start'})+T(14,55,'around it only',{s:12,a:'start'})+
  T(268,58,'Rinse with lots',{s:12})+T(268,73,'of clean water',{s:12})+T(268,88,'until the dirt',{s:12})+T(268,103,'is gone',{s:12}));
A.blisterRing=()=>svg('A blister with a doughnut-shaped foam pad around it and tape over the top',
  `<rect x="8" y="16" width="196" height="168" rx="46" fill="#f6e3cf"/>`+
  `<ellipse cx="106" cy="100" rx="64" ry="58" fill="#e4c9a0"/><ellipse cx="106" cy="100" rx="38" ry="34" fill="#f6e3cf"/>`+
  `<ellipse cx="106" cy="100" rx="22" ry="18" fill="#fff8f0"/><path d="M92 94 Q100 86 112 90" fill="none" stroke="#bbb" stroke-width="2.5"/>`+
  `<rect x="22" y="86" width="168" height="28" rx="3" fill="#fff" fill-opacity=".72" stroke-dasharray="6 5"/>`+
  T(266,46,'Foam pad with',{s:12})+T(266,60,'a hole cut out',{s:12})+`<line x1="214" y1="64" x2="150" y2="68" stroke-width="2"/>`+
  T(266,110,'Tape over',{s:12})+T(266,124,'the top',{s:12})+`<line x1="214" y1="104" x2="180" y2="100" stroke-width="2"/>`+
  T(266,164,'Blister stays',{s:12,c:RED})+T(266,178,'unpopped',{s:12,c:RED}));
})();
/* Content. All wording is original; based on AHA 2025 CPR/ECC guidelines and 2024 AHA/American Red Cross first aid guidelines.
   fig:'name' under a step shows that drawing right after the step. */
(function(){
'use strict';
const FA=window.FA;
FA.banner='Not a substitute for training. Call 911 if you can. Take a Red Cross or AHA class.';

FA.cpr={id:'cpr',name:'Adult CPR (hands-only)',
 use:'For a teen or adult who is not responding and is not breathing normally. Gasping does not count as breathing.',
 steps:[
  {t:'Check that the scene is safe. Tap their shoulders and shout "Are you OK?" No answer, and no breathing or only gasping? Treat it as cardiac arrest.'},
  {t:'Call 911 now, or point at one person and tell them to call 911 and bring an AED. Alone with a phone: put it on speaker and keep going. Do not hang up until the operator says so.'},
  {t:'Lay them on their back on a firm, flat surface. Kneel beside their chest.'},
  {t:'Put the heel of one hand on the center of the chest, on the lower half of the breastbone. Put your other hand on top and lock your fingers together.',fig:'cprHands'},
  {t:'Lock your elbows and put your shoulders right over your hands. Push straight down hard, at least 2 inches (5 cm) but no deeper than about 2.4 inches (6 cm). Push 100 to 120 times a minute: the big beat button just below keeps the pace.',fig:'cprSide',metro:true},
  {t:'Let the chest rise all the way back up after each push. Do not lean on it.'},
  {t:'Do not stop. When an AED arrives, turn it on and follow its voice prompts. Keep pushing while the pads go on. If someone else is there, swap every 2 minutes so your pushes stay strong.'},
  {t:'Stop only if: the person clearly wakes up (moves, breathes normally), EMS takes over, the scene becomes unsafe, or you are too worn out to continue.'}],
 donts:['Do not stop to check for a pulse. Start pushing.','Do not worry about cracking sounds. Ribs can break during good CPR. Keep going.','Do not pause for more than about 10 seconds.','Do not push on the ribs or the soft belly. Stay on the center of the chest.','Do not give them food or drink.'],
 help:['This is always a 911 emergency. Call first, then push.','Use an AED as soon as you can get one. You cannot hurt someone who needs it.'],
 sections:[
  {h:'Rescue breaths (trained people only)',items:['If you are trained and willing: after every 30 pushes, give 2 breaths. Tilt the head back, lift the chin, pinch the nose, and seal your mouth over theirs.','Give each breath for about 1 second. Give only enough air to make the chest visibly rise. Do not blow hard.','Keep pauses under 10 seconds. Use a face shield or mask if you have one.','Not trained or not willing? Hands-only CPR is the right choice. Pushing alone is much better than doing nothing.','Breaths matter most for drowning, a choking collapse, and children. Give them if you can.','If you suspect an opioid overdose and have naloxone (Narcan), give it as the 911 operator tells you, and keep doing CPR.']},
  {h:'Children and infants: what is different',fig:'cprInfant',items:['Child = about 1 year old to puberty. Infant = under 1 year. Children and babies usually stop breathing first, so breaths matter. Give 30 pushes, then 2 small breaths, if you can. If you cannot, pushing alone is better than nothing.','Alone and did not see them collapse? Do 2 minutes of CPR first, then call 911. If you have a phone, use speaker and call right away while you start.','Same speed: 100 to 120 pushes a minute. Push down about one-third of the chest depth: about 2 in (5 cm) for a child, about 1.5 in (4 cm) for an infant.','Child: one or two hands on the lower half of the breastbone. Infant: two fingers in the center of the chest just below the nipple line. Two rescuers can instead wrap their hands around the infant and push with both thumbs.','Infant breaths: cover the baby\'s mouth and nose with your mouth. Give small puffs, just enough to see the chest rise.','AED: use child or infant pads if there are any. If there are only adult pads, use them, but the two pads must not touch each other.']}]};

const T=FA.topics;
T.push({id:'bleeding',name:'Severe Bleeding',art:['bleedPress','tourniquet'],
 use:'Blood is spurting, soaking through cloth, pooling on the ground, or will not stop.',
 steps:[
  {t:'Call 911 (or send someone, or use speaker). Put on gloves if you have them. A plastic bag over your hand works if you do not.'},
  {t:'Uncover the wound. Press hard right on it with a clean cloth, gauze, or your bare hand. Use both hands and lean your weight in.',fig:'bleedPress'},
  {t:'Do not lift the cloth to look. If blood soaks through, add more cloth on top and keep pressing.'},
  {t:'Deep wound and you have gauze (best if it is made to stop bleeding)? Push the gauze right into the wound, down to where the blood is coming from, then press hard on top until help takes over.'},
  {t:'Arm or leg bleeding that pressure will not stop, or you cannot stay there pressing: use a tourniquet. A made-for-purpose strap is best. Put it 2 to 3 inches (5-8 cm) above the wound, between the wound and the body, and never on a joint. Tighten until the bleeding stops. It will hurt, and that is expected.',fig:'tourniquet'},
  {t:'Write down the time the tourniquet went on and tell EMS. Leave it on.'},
  {t:'When bleeding is under control, wrap a firm pressure bandage over the cloth. Lay the person down, keep them warm, and watch for shock.'}],
 donts:['Do not take off a soaked cloth. Add more on top.','Do not pull out a knife, glass, or other stuck object. Pack cloth around it and hold it still.','Do not loosen or remove a tourniquet. Only EMS or a hospital should.','Do not rely on pressure points or just raising the limb. Press right on the wound.','Do not use a tourniquet on the neck, chest, or belly. Use packing and pressure there.','Do not wait for help to start. Pressure first.'],
 help:['Call 911 for any severe bleeding.','Pale, cold, clammy skin, fast breathing, confusion, or sleepiness mean they are going into shock.','Bleeding that soaks through several layers or does not slow in a few minutes.']});

T.push({id:'choking',name:'Choking (Adult)',art:['backBlows','abdThrusts'],
 use:'Someone cannot cough, speak, or breathe. They may grab their throat, make no sound, or turn blue. If they can cough hard or talk, let them cough and stay with them.',
 steps:[
  {t:'Ask "Are you choking?" If they cannot speak or cough, call 911 or send someone. Alone: put the phone on speaker and keep going.'},
  {t:'Lean them forward. Hit them firmly between the shoulder blades with the heel of your hand, 5 times. Hold their chest with your other arm.',fig:'backBlows'},
  {t:'Next give 5 abdominal thrusts. Stand behind them and wrap your arms around the waist. Make a fist and put it just above the belly button, thumb side in. Grab the fist with your other hand and pull sharply in and up.',fig:'abdThrusts'},
  {t:'Keep alternating 5 back blows and 5 thrusts until the object comes out or the person stops responding.'},
  {t:'If they become limp and unresponsive: lower them to the ground, make sure 911 is called, and start CPR with chest pushes. Look in the mouth before any breaths, and take out an object only if you can see it.'},
  {t:'Even after it comes out, they should get checked by a doctor. Thrusts can cause injury.'}],
 donts:['Do not hit the back if they are coughing hard. Let them cough.','Do not sweep your finger blindly in the mouth. You can push the object deeper.','Do not give water or food while they are choking.','Do not leave them alone afterwards.'],
 help:['Call 911 for any severe choking, even if it clears.','Trouble breathing, a lasting cough, throat pain, or trouble swallowing after it clears.'],
 sections:[{h:'Special cases',items:['Pregnant or very large person: give chest thrusts instead of belly thrusts. Put your fist on the center of the breastbone and pull straight back.','Alone and choking: lean hard over a chair back or counter edge and push your belly into it. Or use your own fist.','Babies under 1: 5 back blows face-down along your forearm, then 5 chest thrusts with two fingers. No belly thrusts for babies.']}]});

T.push({id:'burns',name:'Burns',art:['burnCool'],
 use:'Burns from fire, hot water or steam, hot metal, or sun. Chemical and electrical burns are different: call 911.',
 steps:[
  {t:'Get away from the heat. Put out flames: stop, drop, and roll. Take off rings, watches, and tight clothes near the burn before it swells. Leave anything stuck to the skin.'},
  {t:'Cool the burn with cool or cold running water for at least 10 minutes. No running water? Use a clean, cool, damp cloth.',fig:'burnCool'},
  {t:'Keep the rest of the body warm. Someone with a large burn can get cold quickly.'},
  {t:'Cover the burn loosely with a clean, dry, non-stick dressing or a clean cloth.'},
  {t:'Leave blisters alone. Over-the-counter pain relief is fine if the person can take it. Follow the label.'}],
 donts:['Do not use ice or ice water. It can hurt the skin more.','Do not pop blisters.','Do not put butter, oil, toothpaste, or home remedies on a burn.','Do not pull off clothing stuck to the skin.','Do not use fluffy cotton or sticky tape on the burn.'],
 help:['Burns on the face, neck, hands, feet, groin, or over a joint.','Blistered or broken skin over a large area, or skin that looks white, leathery, or charred.','Trouble breathing, or you were in smoke.','Any chemical or electrical burn.','Burns on a baby, a child, or an older adult.']});

T.push({id:'fractures',name:'Broken Bones & Splinting',art:['splint'],
 use:'Pain, swelling, odd shape, or cannot use the arm or leg. A bone may be sticking out.',
 steps:[
  {t:'Call 911 for a serious injury: heavy bleeding, a bone through the skin, or any injury to the neck, back, head, hip, or thigh. Do not move someone with a possible neck or back injury unless they are in danger.'},
  {t:'Stop bleeding first. Press around the wound, not on a bone sticking out. Cover open wounds with a clean dressing.'},
  {t:'Hold the limb still. Do not straighten it or push anything back in.'},
  {t:'If help is far away and you must move them, splint the limb the way you found it. Use something stiff and padded: a board, a stick, a folded sleeping pad, a rolled jacket. It should reach past the joint above and below the break.',fig:'splint'},
  {t:'Tie it with cloth strips above and below the break, firm but not tight. Never tie over the break itself.'},
  {t:'Check fingers or toes before and after: color, warmth, feeling. If they turn pale or blue, go numb, or tingle, loosen the ties right away and get help.'},
  {t:'Arm: put it in a sling or tie it against the chest. Put a cold pack wrapped in cloth on the area, up to 20 minutes at a time.'}],
 donts:['Do not try to straighten a bent limb or push a bone back.','Do not test it by walking on it or moving it.','Do not tie the splint over the break.','Do not pull a splint so tight that the fingers or toes change color.','Do not give anything to eat or drink if it looks serious. They may need surgery.'],
 help:['A bone through the skin or heavy bleeding.','The hand or foot is blue, pale, cold, or numb.','The injury is to the neck, back, head, hip, or thigh.','The limb is badly bent, or the person feels faint or confused.']});

T.push({id:'sprains',name:'Sprains & Strains',art:['ankleRice'],
 use:'A twisted ankle, knee, or wrist. It is swollen and sore, but you can still feel and move it.',
 steps:[
  {t:'Stop using it. Sit or lie down and rest the joint.'},
  {t:'Put a cold pack on it: a bag of ice and water is best, wrapped in a thin cloth. Leave it on 10 to 20 minutes, then take it off for a while. Repeat every hour or two.',fig:'ankleRice'},
  {t:'Wrap it with an elastic bandage. Snug, not tight. Check the toes or fingers: they should stay warm and pink with normal feeling.'},
  {t:'Raise it above the level of your heart when you can.'},
  {t:'Rest it for a day or two. Start gentle movement when the pain allows.'}],
 donts:['Do not put ice right on the skin. Use a cloth.','Do not use heat on it at first. Cold works better.','Do not keep walking on a badly painful ankle.','Do not wrap it so tight that toes or fingers go numb, tingle, or turn pale.'],
 help:['You cannot take 4 steps, or you feel pain right on a bone.','The joint looks bent or out of place.','Numb, blue, or cold foot or hand.','Fever, spreading redness, or no improvement after a few days.']});

T.push({id:'shock',name:'Shock',art:['shockFeet'],
 use:'The body is not getting enough blood flow after bleeding, a bad injury, a severe burn, or an allergic reaction. Look for pale, cold, clammy skin, fast breathing, a weak fast pulse, dizziness, confusion, or anxiety.',
 steps:[
  {t:'Call 911. Shock can get worse fast.'},
  {t:'Treat the cause. Stop any bleeding first.'},
  {t:'Lay them down on their back. If there is no injury and it does not hurt, raise the feet 6 to 12 inches (15-30 cm). If they have head, neck, back, or leg injuries, or trouble breathing, leave them as they are.',fig:'shockFeet'},
  {t:'Keep them warm. Put a coat or blanket under and over them, but do not overheat them.'},
  {t:'Loosen tight clothing. Stay with them, speak calmly, and watch their breathing.'},
  {t:'If they pass out but are breathing, roll them onto their side. If they stop breathing normally, start CPR.'}],
 donts:['Do not give food or drink.','Do not raise the feet if it causes pain or if the legs, hips, back, or head may be hurt.','Do not let them stand up or walk around.','Do not leave them alone.'],
 help:['Always. Shock is an emergency, so call 911.']});

T.push({id:'hypothermia',name:'Hypothermia (Too Cold)',art:['hypoWrap'],
 use:'Shivering, clumsy hands, slurred speech, confusion, or sleepiness in the cold or wet. In a severe case, the shivering stops and they cannot respond.',
 steps:[
  {t:'Get them out of the wind and wet. Move them gently into shelter. Handle them softly and keep them lying flat.'},
  {t:'Call 911 if you can, especially if they are confused, sleepy, or cannot take their own wet clothes off.'},
  {t:'Take off wet clothes (cut them off if needed) and dry the skin.'},
  {t:'Insulate them from the cold ground with a pad, pack, or branches. Wrap them in dry blankets or a sleeping bag. Cover the head and neck. Put a plastic or foil wrap on the outside as a wind and wet layer.',fig:'hypoWrap'},
  {t:'Add heat: warm (not hot) water bottles or heat packs wrapped in cloth on the chest, armpits, and groin. Check the skin often for burns.'},
  {t:'If they are awake and can swallow, give a warm, sweet drink. Keep watching their breathing. If they stop breathing normally, start CPR and keep going until help arrives.'}],
 donts:['Do not give alcohol or caffeine.','Do not rub or massage their arms and legs.','Do not put them in a hot bath or hold a heat source right on bare skin.','Do not give anything by mouth if they are drowsy or unresponsive.','Do not let a very cold person walk around or leave them alone.'],
 help:['Confusion, slurred speech, or cannot walk straight.','Shivering stops, or the body feels stiff.','Unresponsive, or skin that is blue, gray, or frozen.','You cannot warm them up quickly.']});

T.push({id:'heat',name:'Heat Exhaustion vs Heat Stroke',art:['heatCool'],
 use:'Hot weather or hard work in the heat. Heat exhaustion is serious. Heat stroke can kill, and it is a 911 emergency.',
 sections:[
  {h:'Heat exhaustion (sick but thinking clearly)',items:['Heavy sweating, cool and clammy skin','Headache, dizziness, nausea, cramps, tired and weak','Thinking is clear']},
  {h:'HEAT STROKE = CALL 911',danger:true,items:['Confused, acting strange, slurred speech, or seizure','Passing out or not responding','Skin hot to the touch (may be dry or sweaty)','Temperature above 104 F (40 C)']}],
 steps:[
  {t:'Move them to shade or air conditioning. Stop all activity. Have them lie down and take off extra clothing.'},
  {t:'Heat exhaustion: cool them with wet cloths, a spray bottle, and a fan. Have them sip cool water or a sports drink. They should feel better within about 30 minutes. If not, get medical help.'},
  {t:'Heat stroke: call 911 first. Then cool them as fast as you can. Best is a cold-water bath up to the neck, like a tub or a cold stream. Otherwise use wet sheets, cold packs on the neck, armpits, and groin, spray, and a fan.',fig:'heatCool'},
  {t:'Keep cooling until help arrives. Stay with them and watch their breathing.'}],
 donts:['Do not give drinks to someone who is confused, vomiting, or passing out.','Do not give alcohol or caffeine.','Do not wait and "see if it passes" if they are confused or hot to the touch.','Do not give fever medicine. It does not help heat stroke.','Do not leave them alone.'],
 help:['Any confusion, seizure, passing out, or very hot skin.','Vomiting and they cannot keep fluids down.','No improvement after about 30 minutes of cooling.']});

T.push({id:'snakebite',name:'Snakebite',art:['snakeLimb','snakeDont'],
 use:'Bitten, or maybe bitten, by a snake. In California, treat any rattlesnake bite or any bite from a snake you cannot identify as venomous.',
 steps:[
  {t:'Move away from the snake, calmly. Do not try to catch, kill, or pick it up. If it is safe, take a quick photo to show the doctor.'},
  {t:'Call 911 right away. Antivenom at a hospital is the real treatment. Out of signal: send someone for help, or get to a hospital the fastest safe way.'},
  {t:'Keep the person calm and as still as you can. Walking and panic spread venom faster. Carry or help them if they must move.'},
  {t:'Keep the bitten arm or leg still, at about heart level or a little lower. Do not raise it.',fig:'snakeLimb'},
  {t:'Take off rings, watches, and tight clothes before swelling starts.'},
  {t:'Gently wash the bite with soap and water if you have them. Cover it loosely with a clean, dry bandage.'},
  {t:'Mark the edge of the swelling with a pen and write the time. Check it again later and mark again. Doctors use this.'},
  {t:'Watch their breathing. Treat for shock if they look pale or faint. Start CPR if they stop breathing normally.'}],
 donts:['Do NOT cut the bite.','Do NOT suck out venom with your mouth or a suction kit.','Do NOT put a tourniquet or tight band on the limb.','Do NOT use ice or cold packs.','Do NOT use electric shock.','Do not wrap it tightly with a pressure bandage after a rattlesnake bite.','Do not give alcohol, caffeine, or aspirin or ibuprofen. Do not wait for symptoms before calling.'],
 help:['Always, for every bite from a venomous or unknown snake.','Spreading swelling, severe pain, nausea, tingling, weakness, blurred vision, trouble breathing, or fainting.'],
 figAfterDonts:'snakeDont'});

T.push({id:'allergy',name:'Allergic Reaction & EpiPen',art:['epiThigh'],
 use:'After a food, sting, or medicine: hives, swollen lips, face or tongue, a tight throat, wheezing, trouble breathing, vomiting, or feeling faint. Trouble breathing, a swollen throat, or faintness means a severe reaction (anaphylaxis).',
 steps:[
  {t:'Severe signs? Use epinephrine (EpiPen or similar) right away. Do not wait. Call 911.'},
  {t:'Get their auto-injector. If they cannot do it, help them. Pull off the blue safety cap. The orange tip is the needle end. Keep your thumb and fingers off that end.'},
  {t:'Press the orange tip firmly into the middle of the outer thigh, straight in, at a right angle. It works through clothing. Push until it clicks, and hold it in for the time on the label (EpiPen: 3 seconds).',fig:'epiThigh'},
  {t:'Have them lie flat with legs raised. If breathing is hard, let them sit up. If they vomit, roll them onto their side. Do not let them stand or walk.'},
  {t:'Write down the time. No better after 5 to 10 minutes and help is not there? Give a second injection if they have one.'},
  {t:'Even if they feel fine, they must go to the ER. The reaction can come back. If they stop breathing normally, start CPR.'}],
 donts:['Do not wait to see if it gets worse.','Do not give an antihistamine (like Benadryl) instead of epinephrine for a severe reaction.','Do not put your thumb on the needle end.','Do not let them stand up, walk, or go to sleep alone.','Do not give food or drink if breathing is hard.'],
 help:['Always call 911 for a severe reaction, even after the injection and even if they feel better.','Trouble breathing, a swollen throat or tongue, faintness, or the reaction coming back.']});

T.push({id:'wounds',name:'Wound Cleaning & Blisters',art:['woundRinse','blisterRing'],
 use:'Scrapes, small cuts, and blisters from boots. For heavy bleeding, see Severe Bleeding.',
 steps:[
  {t:'Wash your hands or put on gloves. Press gently with a clean cloth until the bleeding stops. Small cuts stop in a few minutes.'},
  {t:'Rinse the wound with lots of clean, running water until no dirt is left. Wash the skin around it with soap. Soap does not need to get into the wound.',fig:'woundRinse'},
  {t:'Pick out loose dirt with clean tweezers. Do not dig.'},
  {t:'Pat dry. Put on a thin layer of antibiotic ointment if you have it, and cover with a clean bandage.'},
  {t:'Change the bandage each day, or any time it gets wet or dirty. Watch for infection.'}],
 sections:[{h:'Blisters',fig:'blisterRing',items:['Hot spot on your foot? Stop and cover it with tape or a blister pad before a blister forms. Change wet socks.','Blister already there? Leave it. Cut a foam pad with a hole in the middle, put it around the blister, and tape over the top.','Broken blister: wash gently, leave the skin flap in place, add ointment, and cover.']}],
 donts:['Do not use hydrogen peroxide, iodine, or rubbing alcohol in the wound. They can hurt healing skin.','Do not pop a blister.','Do not close a deep or dirty wound with tape or glue.','Do not scrub hard.'],
 help:['A deep or gaping cut, or bleeding that does not stop after 10 minutes of firm pressure.','Animal or human bite, or a deep puncture. Check when your last tetanus shot was (every 10 years, 5 for dirty wounds).','You cannot get all the dirt out.','Infection signs: spreading redness, warmth, swelling, pus, red streaks, or fever.']});

FA.sourceList=[
 ['2025 AHA Guidelines for CPR and ECC, Part 7: Adult Basic Life Support (hands-only CPR, rate, depth, choking, breaths)','https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support'],
 ['2025 AHA/AAP Guidelines, Part 6: Pediatric Basic Life Support (child and infant CPR)','https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support'],
 ['AHA, Updated CPR guidelines tackle choking response (Oct 2025 announcement: 5 back blows and 5 abdominal thrusts)','https://newsroom.heart.org/news/updated-cpr-guidelines-tackle-choking-response-opioid-related-emergencies-and-a-revised-chain-of-survival'],
 ['2024 AHA and American Red Cross Guidelines for First Aid, Part 8 (bleeding, tourniquets, burns, shock, heat, hypothermia, snakebite, anaphylaxis, wounds)','https://cpr.heart.org/en/resuscitation-science/first-aid-guidelines/first-aid'],
 ['American Red Cross: Venomous Snake Bites','https://www.redcross.org/take-a-class/resources/learn-first-aid/venomous-snake-bites'],
 ['American Red Cross: How to Apply a Tourniquet','https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet'],
 ['Mayo Clinic and MedlinePlus: Snakebites first aid (cross-check)','https://www.mayoclinic.org/first-aid/first-aid-snake-bites/basics/art-20056681'],
 ['EpiPen official use instructions (device handling)','https://www.epipen.com/epipen-for-anaphylaxis/using-your-epipen']];
})();
/* Screens: topic list, topic detail, CPR page with 110 bpm beat button, About sources. Mounted from index.html route #/fa/<id>. */
(function(){
'use strict';
const FA=window.FA,A=FA.art;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const CAP={cprHands:'HAND POSITION',cprSide:'BODY POSITION AND DEPTH',cprInfant:'INFANT: TWO FINGERS',bleedPress:'DIRECT PRESSURE',tourniquet:'TOURNIQUET PLACEMENT',backBlows:'BACK BLOWS',abdThrusts:'ABDOMINAL THRUSTS',burnCool:'COOL THE BURN',splint:'SPLINT',ankleRice:'COLD, WRAP, RAISE',shockFeet:'POSITION FOR SHOCK',hypoWrap:'WARM UP SLOWLY',heatCool:'COOL THE BODY',snakeLimb:'BITTEN LIMB',snakeDont:'DO NOT DO THESE',epiThigh:'EPINEPHRINE AUTO-INJECTOR',woundRinse:'RINSE THE WOUND',blisterRing:'BLISTER DOUGHNUT PAD'};
const CSS=`.fabanner{margin:10px 0 0;padding:10px 12px;font:700 13px var(--pk);line-height:1.4;color:#fcfcfc;background:#a01000;box-shadow:inset 0 0 0 3px #fcfcfc,inset 0 0 0 5px #3b1606;text-align:center}
.fahead{font:700 12px var(--pk);letter-spacing:.06em;text-transform:uppercase;margin:18px 0 0;padding:6px 10px;color:#000;background:#f8b800;box-shadow:2px 2px 0 #7c3c00}
.fahead.red{background:#f83800;color:#fff;box-shadow:2px 2px 0 #7c1000}.fahead.blue{background:#5c94fc;box-shadow:2px 2px 0 #1a3c8c}.fahead.grn{background:#58d854;box-shadow:2px 2px 0 #005800}
.falist{margin:8px 0 0;padding:0 0 0 20px;font:700 13.5px var(--pk);color:#fcfcfc;line-height:1.45}.falist li{margin-bottom:6px}
.falist.dont{list-style:none;padding:0}.falist.dont li{position:relative;padding-left:24px}.falist.dont li:before{content:"X";position:absolute;left:0;top:0;color:#f83800;font-weight:900}
.falist.help li::marker{color:#f8b800}
.fametro{margin:14px 0 0;padding:10px;box-shadow:inset 0 0 0 3px #fcfcfc,inset 0 0 0 5px #3b1606;background:#140600;text-align:center}
.fabeat{display:block;width:100%;min-height:128px;border:0;border-radius:0;cursor:pointer;font:900 22px var(--pk);letter-spacing:.04em;color:#000;background:#f8b800;box-shadow:inset 0 0 0 4px #7c3c00;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.fabeat small{display:block;font:700 13px var(--pk);letter-spacing:0;margin-top:6px}
.fabeat.run{background:#58d854;box-shadow:inset 0 0 0 4px #005800}.fabeat.flash{background:#fcfcfc;box-shadow:inset 0 0 0 4px #f83800}
.fameter{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font:700 13px var(--pk);color:#fcfcfc}
.fasnd{margin-top:8px;width:100%;padding:10px;border:0;border-radius:0;background:#000;color:#fcfcfc;font:700 13px var(--pk);box-shadow:inset 0 0 0 2px #fcfcfc;cursor:pointer}
.fasw{font:700 12px var(--pk);color:#f8b800;margin-top:6px;min-height:16px}
.kfig svg text{pointer-events:none}`;
function css(){if(document.getElementById('fa-css'))return;const s=document.createElement('style');s.id='fa-css';s.textContent=CSS;document.head.appendChild(s)}
const fig=n=>`<div class="kfig"><div class="kc">${CAP[n]||''}</div>${A[n]()}</div>`;
const banner=()=>`<div class="fabanner" role="note">${esc(FA.banner)}</div>`;
const list=(a,c)=>`<ul class="falist ${c||''}">${a.map(i=>'<li>'+esc(i)+'</li>').join('')}</ul>`;

function metro(){return `<div class="fametro"><button class="fabeat" id="fabeat" aria-live="polite">START THE BEAT<small>110 pushes a minute. Push when it flashes.</small></button>
 <div class="fameter"><span>Beats: <b id="fan">0</b></span><span>Time: <b id="fat">0:00</b></span></div>
 <button class="fasnd" id="fasnd">Sound: ON (tap to switch)</button><div class="fasw" id="fasw"></div></div>`}
function bindMetro(view){
  const btn=view.querySelector('#fabeat'),sn=view.querySelector('#fasnd'),nEl=view.querySelector('#fan'),tEl=view.querySelector('#fat'),sw=view.querySelector('#fasw');
  if(!btn)return ()=>{};
  const BPM=110,IV=60000/BPM;let on=false,sound=true,t0=0,n=0,times=[],timer=null,ctx=null,lock=null,fl=null;
  function click(){if(!sound)return;try{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=n%2?880:1040;g.gain.setValueAtTime(.0001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.4,ctx.currentTime+.005);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.09);
    o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.1)}catch(e){}}
  function beat(){n++;times.push(performance.now());nEl.textContent=n;click();btn.classList.add('flash');clearTimeout(fl);fl=setTimeout(()=>btn.classList.remove('flash'),110);
    const s=Math.floor((performance.now()-t0)/1000);tEl.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    sw.textContent=(s>=120&&Math.floor(s/120)>0&&s%120<4)?'2 minutes: swap pushers if you can.':'';
    const next=t0+n*IV;timer=setTimeout(beat,Math.max(0,next-performance.now()))}
  function start(){on=true;n=0;times=[];t0=performance.now();btn.classList.add('run');btn.innerHTML='PUSH ON THE FLASH<small>Tap here to stop</small>';
    try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>{lock=l;if(!on)l.release()}).catch(()=>{})}catch(e){}
    if(sound){try{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();ctx.resume&&ctx.resume().catch(()=>{})}catch(e){}}
    beat()}
  function stop(){on=false;clearTimeout(timer);clearTimeout(fl);btn.classList.remove('run','flash');btn.innerHTML='START THE BEAT<small>110 pushes a minute. Push when it flashes.</small>';try{lock&&lock.release();lock=null}catch(e){}}
  btn.onclick=()=>on?stop():start();
  sn.onclick=()=>{sound=!sound;sn.textContent='Sound: '+(sound?'ON':'OFF (flash only)')+' (tap to switch)'};
  FA._metro={get beats(){return n},get times(){return times},get on(){return on},bpm:BPM};
  return ()=>{stop();try{ctx&&ctx.close().catch(()=>{})}catch(e){}ctx=null;FA._metro=null};
}

function sectionHtml(s){return `<div class="fahead ${s.danger?'red':'blue'}">${esc(s.h)}</div>${s.fig?fig(s.fig):''}${list(s.items)}`}
function render(t,isCpr){
  let h=banner()+`<div class="pxh" style="font-size:18px;margin-top:12px">${esc(t.name)}</div><p class="kuse">${esc(t.use)}</p>`;
  if(t.id==='heat')h+=t.sections.map(sectionHtml).join('');
  h+=(isCpr?`<button class="fasnd" id="fajump" style="margin-top:10px">Jump to the 110 beat button</button>`:'')+`<div class="ladder" aria-hidden="true"></div><div class="fahead grn">What to do</div>`;
  t.steps.forEach((s,i)=>{h+=`<div class="kstep"><div class="n">${i+1}</div><p>${esc(s.t)}</p></div>`;if(s.metro)h+=metro();if(s.fig)h+=fig(s.fig)});
  h+=`<div class="fahead red">Do NOT</div>${list(t.donts,'dont')}`;
  if(t.figAfterDonts)h+=fig(t.figAfterDonts);
  h+=`<div class="fahead">Get help now if</div>${list(t.help,'help')}`;
  if(t.sections&&t.id!=='heat')h+=t.sections.map(sectionHtml).join('');
  return h+`<p class="note">${esc(FA.banner)} Written in plain words from published AHA and Red Cross guidance. See About for sources.</p>`;
}

function mount(id,ctx){
  css();const {view,hdr,backBtn}=ctx;backBtn.classList.add('on');
  if(id==='cpr'){hdr.textContent='CPR';view.innerHTML=render(FA.cpr,true);const j=view.querySelector('#fajump');if(j)j.onclick=()=>{const b=view.querySelector('#fabeat');b&&b.scrollIntoView({block:'center'})};return bindMetro(view)}
  const t=FA.topics.find(x=>x.id===id);
  if(t){hdr.textContent='First Aid';view.innerHTML=render(t);return ()=>{}}
  hdr.textContent='First Aid';
  view.innerHTML=banner()+`<div class="pxh" style="font-size:18px;margin-top:12px">First Aid</div><p class="kuse">Tap a topic. Every page has steps, what NOT to do, and when to call 911. For a person who is not breathing, open CPR.</p><div class="ladder" aria-hidden="true"></div><div class="list" id="falist"></div>`;
  const L=view.querySelector('#falist');
  const mk=(name,use,svg,hash)=>{const b=document.createElement('button');b.className='row-item';
    b.innerHTML='<span class="ic"><span class="kthumb"></span></span><span><span class="nm"></span><span class="ds"></span></span><span class="tag live">Open</span>';
    b.querySelector('.nm').textContent=name;b.querySelector('.ds').textContent=use;b.querySelector('.kthumb').innerHTML=svg;b.onclick=()=>{location.hash=hash};L.appendChild(b)};
  mk('CPR (not breathing)','Hands-only CPR with a 110 beat-per-minute button.',A.cprHands(),'#/fa/cpr');
  FA.topics.forEach(t=>mk(t.name,t.use.split(/(?<=[.!?])\s/)[0],A[t.art[0]](),'#/fa/'+t.id));
  return ()=>{};
}
FA.mount=mount;
FA.sources=function(){
  return `<div class="panel" id="fasources"><h3>First aid &amp; CPR sources</h3><p class="body">The First Aid and CPR pages are written in plain words from the guidance below. The text and line drawings are original to this app. They are not a replacement for a class: take a Red Cross or AHA course.</p><div class="kcredits">${FA.sourceList.map(([n,u])=>`<div><b>${esc(n)}</b><br><a href="${u}" target="_blank" rel="noopener">${esc(u)}</a></div>`).join('')}</div></div>`;
};
})();
