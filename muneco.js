let HOT='#d4ff3a';
// Muñeco animado: esqueleto con ángulos reales. 0° = derecha, 90° = abajo, -90° = arriba.
const L={torso:92,thigh:72,shin:70,up:46,fore:44};
const rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI;
const go=(p,a,l)=>[p[0]+Math.cos(rad(a))*l,p[1]+Math.sin(rad(a))*l];
const back=(p,a,l)=>go(p,a+180,l);
const dirTo=(a,b)=>deg(Math.atan2(b[1]-a[1],b[0]-a[0]));
function ik(p,t,l1,l2,s){const d=Math.min(Math.hypot(t[0]-p[0],t[1]-p[1]),l1+l2-.5);const A=deg(Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))));const a1=dirTo(p,t)+s*A;const k=go(p,a1,l1);return[a1,dirTo(k,t)]}
function mix(a,b,k){if(Array.isArray(a))return a.map((v,i)=>mix(v,b[i],k));return a+(b-a)*k}
function pose(ex,k,bad){const A=ex.a,B=bad&&ex.no&&ex.no.p?{...ex.b,...ex.no.p}:ex.b,o={};
  for(const q of new Set([...Object.keys(A),...Object.keys(B)]))o[q]=mix(A[q]??(q==='c'?0:B[q]),B[q]??(q==='c'?0:A[q]),k);return o}
function solve(ex,p){
  const j={};const an=ex.an||'foot';let {t,lu,ll}=p;const at=[p.x,p.y];
  if(an==='foot'){j.ank=at;j.knee=back(at,ll,L.shin);j.hip=back(j.knee,lu,L.thigh)}
  else if(an==='knee'){j.knee=at;j.hip=back(at,lu,L.thigh)}
  else if(an==='sh')j.hip=back(at,t,L.torso);
  else j.hip=at;
  j.sh=go(j.hip,t,L.torso);
  if(p.nf)[lu,ll]=ik(j.hip,p.nf,L.thigh,L.shin,ex.lb||-1);
  j.knee=go(j.hip,lu,L.thigh);j.ank=go(j.knee,ll,L.shin);
  let fu=p.fu??lu,fl=p.fl??ll;
  if(p.ff)[fu,fl]=ik(j.hip,p.ff,L.thigh,L.shin,ex.lb||-1);
  j.knee2=go(j.hip,fu,L.thigh);j.ank2=go(j.knee2,fl,L.shin);
  let au=p.au??90,af=p.af??85;
  if(p.ha)[au,af]=ik(j.sh,p.ha,L.up,L.fore,ex.ab||1);
  j.el=go(j.sh,au,L.up);j.wr=go(j.el,af,L.fore);
  const bu=p.bu??au,bf=p.bf??af;j.el2=go(j.sh,bu,L.up);j.wr2=go(j.el2,bf,L.fore);
  j.t=t;j.lu=lu;j.ll=ll;j.fo=p.fo??0;j.fo2=p.fo2??j.fo;j.c=p.c||0;j.h=p.h??t;
  return j}
function between(a,b,c){let d=Math.abs(dirTo(b,a)-dirTo(b,c))%360;return d>180?360-d:d}
const JOINT={knee:['hip','knee','ank','Rodilla'],hip:['sh','hip','knee','Cadera'],elbow:['sh','el','wr','Codo'],arm:['hip','sh','el','Hombro'],body:['sh','hip','ank','Cuerpo en línea']};
const keyAngle=(ex,j)=>{const q=JOINT[ex.k];return Math.round(between(j[q[0]],j[q[1]],j[q[2]]))};
const target=ex=>ex.front?Math.round(ex.b.a1):keyAngle(ex,solve(ex,ex.b));
const f=n=>n.toFixed(1);
// cápsula que se afina: muslo, pantorrilla, brazos
function cap(a,r1,b,r2,fill){const g=rad(dirTo(a,b)),n=[-Math.sin(g),Math.cos(g)];
  return`<path fill="${fill}" d="M${f(a[0]+n[0]*r1)} ${f(a[1]+n[1]*r1)}L${f(b[0]+n[0]*r2)} ${f(b[1]+n[1]*r2)}A${r2} ${r2} 0 0 0 ${f(b[0]-n[0]*r2)} ${f(b[1]-n[1]*r2)}L${f(a[0]-n[0]*r1)} ${f(a[1]-n[1]*r1)}A${r1} ${r1} 0 0 0 ${f(a[0]+n[0]*r1)} ${f(a[1]+n[1]*r1)}Z"/>`}
const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const SK='#d99a6c',SK2='#a86d47',TOP='#ffffff',SH='#56565c',SH2='#3d3d42',HAIR='#2a1712';
const shoe=(p,a,c)=>`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a)})"><path fill="${c}" d="M-9-7Q-11 6-10 10H27Q31 10 29 5 26-1 15-3L8-8Z"/><path fill="#e8e8e8" d="M-10 7H29V10H-10Z"/></g>`;
function leg(h,k,a,fo,far){const s=far?SK2:SK,c=far?SH2:SH;return cap(k,11.5,a,7,s)+cap(h,17,k,11.5,s)+cap(h,18,lerp(h,k,.55),15.5,c)+shoe(a,fo,far?'#b9b9bd':'#fff')}
const arm=(s,e,w,far)=>cap(e,8,w,6,far?SK2:SK)+cap(s,10.5,e,8,far?SK2:SK)+`<circle cx="${f(w[0])}" cy="${f(w[1])}" r="7.5" fill="${far?SK2:SK}"/>`;
const bell=p=>`<g transform="translate(${f(p[0])} ${f(p[1])})"><circle r="13" fill="#e8e8e8"/><circle r="8" fill="#8d8d92"/><circle r="3" fill="#111"/></g>`;
const plate=(p,r=38)=>`<g transform="translate(${f(p[0])} ${f(p[1])})"><circle r="${r}" fill="#e8e8e8"/><circle r="${r*.72}" fill="#8d8d92"/><circle r="7" fill="#111"/></g>`;
const slab=(x,y,w,h=14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#3a3a3f"/><path d="M${x+14} ${y+h}V340M${x+w-14} ${y+h}V340" stroke="#3a3a3f" stroke-width="8"/>`;
const PROPS={
  wall:()=>`<rect x="-200" y="-40" width="338" height="380" fill="#2c2c30"/>`,
  bench:()=>slab(40,264,178),thrust:()=>slab(36,276,96),step:()=>slab(26,276,84),dip:()=>slab(40,274,96),
  chair:()=>slab(96,256,100)+`<rect x="100" y="140" width="14" height="120" rx="6" fill="#3a3a3f"/>`,
  curl:()=>slab(96,266,210),
  press:()=>`<path d="M28 196L112 312H160V340" fill="none" stroke="#3a3a3f" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>`,
  cable:()=>`<rect x="286" y="-10" width="16" height="350" fill="#3a3a3f"/><rect x="232" y="-10" width="70" height="12" rx="4" fill="#3a3a3f"/>`};
function hot(ex,j){let o='';const m=ex.m||[];
  const off=(a,b,s,q)=>{const g=rad(dirTo(a,b));return p=>[p[0]+Math.sin(g)*q*s,p[1]-Math.cos(g)*q*s]};
  const bar=(a,b,k1,k2,s,q,r)=>{const g=off(a,b,s,q);return cap(g(lerp(a,b,k1)),r,g(lerp(a,b,k2)),r*.75,HOT)};
  if(m.includes('quad'))o+=bar(j.hip,j.knee,.25,.85,1,6,6.5);
  if(m.includes('ham'))o+=bar(j.hip,j.knee,.28,.85,-1,6.5,6.5);
  if(m.includes('calf'))o+=bar(j.knee,j.ank,.12,.5,-1,4,5.5);
  if(m.includes('glute')){const g=off(j.hip,j.sh,1,7)([...j.hip]);o+=`<circle cx="${f(g[0])}" cy="${f(g[1])}" r="12.5" fill="${HOT}"/>`}
  if(m.includes('abs'))o+=bar(j.hip,j.sh,.2,.62,-1,9,6.5);
  if(m.includes('back'))o+=bar(j.hip,j.sh,.25,.9,1,10,6.5);
  if(m.includes('chest'))o+=bar(j.hip,j.sh,.7,.92,-1,9,8);
  return o}
function hotArm(ex,j){let o='';const m=ex.m||[];const n=(a,b,s,q,p)=>{const g=rad(dirTo(a,b));return[p[0]+Math.sin(g)*q*s,p[1]-Math.cos(g)*q*s]};
  if(m.includes('delt'))o+=`<circle cx="${f(j.sh[0])}" cy="${f(j.sh[1])}" r="9.5" fill="${HOT}"/>`;
  if(m.includes('bi'))o+=cap(n(j.sh,j.el,1,3,lerp(j.sh,j.el,.3)),5.5,n(j.sh,j.el,1,3,lerp(j.sh,j.el,.85)),4.5,HOT);
  if(m.includes('tri'))o+=cap(n(j.sh,j.el,-1,3,lerp(j.sh,j.el,.2)),5.5,n(j.sh,j.el,-1,3,lerp(j.sh,j.el,.8)),4.5,HOT);return o}
function head(p,h,who){ // la cara mira hacia el frente del cuerpo
  return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(h+90)})"><path d="M-6 6H6V-16H-6Z" fill="${SK2}"/><circle cy="-31" r="19" fill="${SK}"/>${who==='ella'?`<path fill="${HAIR}" d="M14-44A19 19 0 1 0-15-20Q-16-34 2-38 12-39 14-44Z"/><circle cx="-20" cy="-42" r="8" fill="${HAIR}"/>`:`<path fill="${HAIR}" d="M17-41A19 19 0 1 0-17-23Q-14-32-10-37 4-36 17-41Z"/><path fill="${HAIR}" d="M18-27Q17-12 2-12-6-13-9-20 2-16 8-21Z"/>`}<path d="M-18-38Q0-46 17-41L18-36Q0-41-19-32Z" fill="#e8e8e8"/><circle cx="10" cy="-30" r="2.2" fill="#1a0f0c"/></g>`}
function arc(a,b,c,val,col){const r=30,g1=dirTo(b,a);let d=dirTo(b,c)-g1;d=((d+540)%360)-180;const p1=go(b,g1,r),p2=go(b,g1+d,r),m=go(b,g1+d/2,54);
  return`<path d="M${f(b[0])} ${f(b[1])}L${f(p1[0])} ${f(p1[1])}A${r} ${r} 0 0 ${d>0?1:0} ${f(p2[0])} ${f(p2[1])}Z" fill="${col}" fill-opacity=".35" stroke="${col}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(${f(m[0])} ${f(m[1])})"><rect x="-25" y="-14" width="50" height="27" rx="9" fill="${col}"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#0b0b0b">${val}°</text></g>`}
function drawSide(ex,k,o){const p=pose(ex,k,o.bad),j=solve(ex,p);const tn=rad(j.t),bk=[Math.sin(tn),-Math.cos(tn)];
  const mid=lerp(j.hip,j.sh,.55),ctl=[mid[0]+bk[0]*j.c,mid[1]+bk[1]*j.c];const q=(w,c,s=0)=>`<path d="M${f(j.hip[0]+bk[0]*s)} ${f(j.hip[1]+bk[1]*s)}Q${f(ctl[0]+bk[0]*s)} ${f(ctl[1]+bk[1]*s)} ${f(j.sh[0]+bk[0]*s)} ${f(j.sh[1]+bk[1]*s)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  let s=(ex.pr||[]).filter(n=>PROPS[n]).map(n=>PROPS[n]()).join('');
  if(ex.w==='press'){const d=dirTo(j.hip,j.ank),c=go(j.ank,d,12);s+=`<g transform="translate(${f(c[0])} ${f(c[1])}) rotate(${f(d)})"><rect x="0" y="-44" width="14" height="88" rx="5" fill="#e8e8e8"/></g>`}
  if(ex.w==='cable')s+=`<path d="M${(ex.co||[244,2]).join(" ")}L${f(j.wr[0])} ${f(j.wr[1])}" stroke="#fff" stroke-width="3"/>`;
  if(ex.w==='bar')s+='';
  s+=arm(j.sh,j.el2,j.wr2,1)+leg(j.hip,j.knee2,j.ank2,j.fo2,1);
  if(ex.w==='hipbar')s+='';
  s+=head(j.sh,j.h,o.who)+q(36,TOP)+leg(j.hip,j.knee,j.ank,j.fo,0)+hot(ex,j);
  if(ex.w==='hipbar')s+=plate([j.hip[0]-bk[0]*22,j.hip[1]-bk[1]*22],27);
  if(ex.w==='bar')s+=plate(j.wr,ex.wr||36);
  if(ex.w==='bell2')s+=bell(j.wr2);
  s+=arm(j.sh,j.el,j.wr,0)+hotArm(ex,j);
  if(ex.w==='bell'||ex.w==='bell2')s+=bell(j.wr);
  if(ex.w==='mani')s+=`<path d="M${f(j.wr[0])} ${f(j.wr[1]-16)}v32" stroke="#e8e8e8" stroke-width="9" stroke-linecap="round"/>`;
  if(ex.w==='cable')s+=`<path d="M${f(j.wr[0]-12)} ${f(j.wr[1])}h24" stroke="#e8e8e8" stroke-width="8" stroke-linecap="round"/>`;
  if(ex.w==='roll'){s+=`<circle cx="${f(j.ank[0])}" cy="${f(j.ank[1]-0)}" r="11" fill="#e8e8e8"/>`}
  if(o.ang){const col=o.bad?'#ff5a45':HOT;if(ex.bk)s+=q(4,o.bad?'#ff5a45':'#ffffff',25);const z=JOINT[ex.k];s+=arc(j[z[0]],j[z[1]],j[z[2]],keyAngle(ex,j),col)}
  return s}
function drawFront(ex,k,o){const p=pose(ex,k,o.bad),sc=ex.seat?.3:1,cx=180,m=ex.m||[];
  const hy=ex.seat?250:(p.y??330)-L.thigh*Math.cos(rad(p.l1||0))-L.shin*Math.cos(rad(p.l2||0)),sy=hy-L.torso;let s='',wr=[];
  if(ex.seat)s+=`<rect x="130" y="262" width="100" height="14" rx="6" fill="#3a3a3f"/><path d="M180 276V340" stroke="#3a3a3f" stroke-width="12"/>`;
  for(const d of[-1,1]){const h=[cx+d*14,hy],kn=[h[0]+d*Math.sin(rad(p.l1||0))*L.thigh*(ex.seat?.9:1),hy+Math.cos(rad(p.l1||0))*L.thigh*sc],a=[kn[0]+d*Math.sin(rad(p.l2||0))*L.shin,kn[1]+Math.cos(rad(p.l2||0))*L.shin];
    s+=cap(kn,11.5,a,7,SK)+cap(h,17,kn,12,SK)+cap(h,17.5,lerp(h,kn,.55),15.5,SH)+`<ellipse cx="${f(a[0]+d*3)}" cy="${f(a[1]+4)}" rx="13" ry="8" fill="#fff"/>`;
    if(m.includes('quad'))s+=cap(lerp(h,kn,.4),7,lerp(h,kn,.85),5,HOT);if(m.includes('glute'))s+=cap(lerp(h,kn,.05),8,lerp(h,kn,.3),7,HOT)}
  s+=`<path d="M${cx-30} ${f(sy)}Q${cx-25} ${f(sy+50)} ${cx-18} ${f(hy+4)}H${cx+18}Q${cx+25} ${f(sy+50)} ${cx+30} ${f(sy)}Q${cx+20} ${f(sy-11)} ${cx} ${f(sy-11)}T${cx-30} ${f(sy)}Z" fill="${TOP}"/>`;
  if(m.includes('back'))s+=[-1,1].map(d=>cap([cx+d*21,sy+16],8,[cx+d*14,sy+58],5,HOT)).join('');
  if(m.includes('abs'))s+=cap([cx,sy+44],9,[cx,sy+78],8,HOT);
  s+=`<path d="M${cx-7} ${f(sy-6)}V${f(sy-22)}H${cx+7}V${f(sy-6)}Z" fill="${SK2}"/><circle cx="${cx}" cy="${f(sy-32)}" r="19" fill="${SK}"/><path fill="${HAIR}" d="M${cx-19} ${f(sy-32)}A19 19 0 0 1 ${cx+19} ${f(sy-32)}Q${cx+10} ${f(sy-42)} ${cx} ${f(sy-42)}T${cx-19} ${f(sy-32)}Z"/>${o.who==='ella'?`<circle cx="${cx}" cy="${f(sy-55)}" r="8" fill="${HAIR}"/>`:`<path fill="${HAIR}" d="M${cx-18} ${f(sy-28)}Q${cx-14} ${f(sy-12)} ${cx} ${f(sy-12)}T${cx+18} ${f(sy-28)}Q${cx+8} ${f(sy-21)} ${cx} ${f(sy-21)}T${cx-18} ${f(sy-28)}Z"/>`}<rect x="${cx-19}" y="${f(sy-43)}" width="38" height="6" rx="3" fill="#e8e8e8"/><circle cx="${cx-7}" cy="${f(sy-31)}" r="2.2"/><circle cx="${cx+7}" cy="${f(sy-31)}" r="2.2"/>`;
  let S,E;for(const d of[-1,1]){const h=[cx+d*30,sy+4],e=[h[0]+d*Math.sin(rad(p.a1))*L.up,h[1]+Math.cos(rad(p.a1))*L.up],w=[e[0]+d*Math.sin(rad(p.a2))*L.fore,e[1]+Math.cos(rad(p.a2))*L.fore];wr.push(w);if(d>0){S=h;E=e}
    s+=arm(h,e,w,0);if(m.includes('delt'))s+=`<circle cx="${f(h[0])}" cy="${f(h[1])}" r="9.5" fill="${HOT}"/>`;if(m.includes('bi'))s+=cap(lerp(h,e,.35),5.5,lerp(h,e,.85),4.5,HOT);if(ex.w==='bell')s+=`<g transform="translate(${f(w[0])} ${f(w[1])})"><rect x="-19" y="-5" width="38" height="10" rx="4" fill="#fff"/><rect x="-21" y="-11" width="11" height="22" rx="4" fill="#e8e8e8"/><rect x="10" y="-11" width="11" height="22" rx="4" fill="#e8e8e8"/></g>`}
  if(ex.w==='pull')s+=`<path d="M180-20V${f(wr[0][1])}" stroke="#fff" stroke-width="3"/><path d="M${f(wr[0][0]-16)} ${f(wr[0][1])}H${f(wr[1][0]+16)}" stroke="#e8e8e8" stroke-width="9" stroke-linecap="round"/>`;
  if(ex.w==='mani')s+=wr.map(w=>`<path d="M${f(w[0]-15)} ${f(w[1])}h30" stroke="#e8e8e8" stroke-width="9" stroke-linecap="round"/>`).join('');
  if(ex.w==='mid')s+=bell([180,sy+58]);
  if(o.ang)s+=arc([S[0],S[1]+60],S,E,Math.round(p.a1),o.bad?'#ff5a45':HOT);
  return s}
const draw=(ex,k,o={})=>(ex.front?drawFront:drawSide)(ex,k,o);
// movimiento: baja, pausa corta, vuelve, pausa corta
function phase(ms,ex){if(ex.iso)return 1;const T=ex.ms||2800,u=(ms%T)/T,e=x=>x*x*(3-2*x);return u<.42?e(u/.42):u<.52?1:u<.92?1-e((u-.52)/.4):0}

