'use strict';
// Живой образец стиля: не правила игры, а проверка движения и вида.
const W = 450, H = 800, Q = new URLSearchParams(location.search);
const wrap = document.getElementById('wrap'), cv = document.getElementById('cv'), bg = document.getElementById('bg');
const g = cv.getContext('2d');
const COL = { F:['#39a0ff','#1c5fc4'], I:['#5fd068','#2a8a46'], R:['#ffb52e','#d1741a'], S:['#ff5a5f','#b92748'], T:['#a96bff','#6533c0'] };
const INK = '#1d1830';
const STY = {
  a:{ k:170, c:15, card:'#fff3dc', edge:'#6b4a3a', field:'card' },
  b:{ k:330, c:13, card:'#fbfaf5', edge:'#2a2a38', field:'card' },
  c:{ k:250, c:15, card:'#fdf4e3', edge:'#3a2c58', field:'token' },
};
let V = 'c', S = STY.c, now = 0, scale = 1, busy = false, epoch = 0, sound = true;
const ptr = { x:W/2, y:H/2, down:false };

// ---------- звук
let ac = null;
function tone(f0, f1, d, type = 'sine', vol = .12) {
  if (!sound || !ac) return;
  const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime;
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
  a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.0008, t + d);
  o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d);
}
const sfx = { pick:()=>tone(420,620,.08,'triangle',.07), fly:()=>tone(240,720,.18,'sine',.05), thud:()=>{tone(150,48,.2,'sine',.3);tone(900,200,.05,'square',.03);},
  hop:()=>tone(320,860,.14,'triangle',.1), grab:()=>{tone(700,180,.16,'sawtooth',.06);}, merge:n=>[0,1,2].forEach(i=>setTimeout(()=>tone(300*(1+n*.15)*(1+i*.26),420*(1+n*.15)*(1+i*.26),.16,'triangle',.09),i*70)), clack:()=>{tone(1300,240,.07,'square',.07);tone(120,60,.15,'sine',.2);} };

// ---------- пружины
class Sp { constructor(v){ this.v=v; this.t=v; this.d=0; }
  step(dt,k,c){ this.d += ((this.t-this.v)*k - this.d*c)*dt; this.v += this.d*dt; }
  set(v){ this.v=this.t=v; this.d=0; } }
let uid = 0;
class Card {
  constructor(l, x, y, up = true) { this.id=uid++; this.l=l; this.x=new Sp(x); this.y=new Sp(y); this.r=new Sp(0); this.s=new Sp(1);
    this.f=new Sp(up?1:-1); this.n=1; this.z=0; this.lift=new Sp(0); this.tok=new Sp(0);
    this.cx=new Sp(0); this.cy=new Sp(0); this.sq=new Sp(0); this.cr=new Sp(0); this.mood='idle'; this.ph=Math.random()*9; this.look=null; this.alpha=1; }
  step(dt) { const {k,c}=S; this.x.step(dt,k,c*1.5); this.y.step(dt,k,c*1.5);
    const lean=Math.max(-.35,Math.min(.35,this.x.d*.0005)); const rt=this.r.t; this.r.t=rt+lean; this.r.step(dt,k,c); this.r.t=rt;
    this.s.step(dt,k,c); this.f.step(dt,150,19); this.lift.step(dt,k,c*1.3); this.tok.step(dt,150,17);
    for (const q of [this.cx,this.cy,this.cr]) q.step(dt,k,c*1.25); this.sq.step(dt,320,11); }
}
const st = { hand:[], me:[], op:[], disc:[], odisc:[], deck:[], fx:[], tokens:[], shake:new Sp(0), shy:new Sp(0), face:{mood:'idle',sq:new Sp(0),t:0} };
const all = () => [...st.odisc,...st.disc,...st.op,...st.me,...st.hand];
const wait = ms => { const e=epoch; return new Promise((ok,no)=>{ const t0=now; const f=()=> e!==epoch?no('stop'):(now-t0)*1000>=ms?ok():waits.push(f); waits.push(f); }); };
let waits = [];

function slotX(i, n) { return W/2 + (i-(n-1)/2)*Math.min(84, 400/n); }
const Y = { op:238, me:432, hand:640 };
function layout() {
  st.op.forEach((c,i)=>{ c.x.t=slotX(i,st.op.length); c.y.t=Y.op; c.r.t=0; c.s.t=.86; });
  st.me.forEach((c,i)=>{ c.x.t=slotX(i,st.me.length); c.y.t=Y.me; c.r.t=0; c.s.t=.86+.035*(c.n-1); });
  const n=st.hand.length;
  st.hand.forEach((c,i)=>{ const u=i-(n-1)/2, h=hover===c&&!busy; c.x.t=W/2+u*Math.min(78,370/n); c.y.t=Y.hand+u*u*3.2-(h?34:0); c.r.t=h?0:u*.055; c.s.t=h?1.22:1; });
}
let hover = null;
function reset() {
  epoch++; waits=[]; busy=false; hover=null; Object.assign(st,{hand:[],me:[],op:[],disc:[],odisc:[],fx:[],tokens:[],won:false}); st.face.mood='idle';
  st.deck=[...'TSRIFSTSIRFS'];
  for (const l of 'SISTF') st.hand.push(new Card(l,W+60,H-150));
  for (const l of 'RS') st.me.push(new Card(l,-60,Y.me)); for (const l of 'FTRI') st.op.push(new Card(l,W+60,Y.op));
  for (const c of [...st.me,...st.op]) c.tok.set(S.field==='token'?1:0);
  layout();
}

// ---------- частицы
function burst(x,y,col,n=14,pow=210){ for(let i=0;i<n;i++){ const a=Math.random()*6.28,p=pow*(.4+Math.random()*.7); st.fx.push({x,y,vx:Math.cos(a)*p,vy:Math.sin(a)*p*.7-60,l:0,d:.45+Math.random()*.35,r:2+Math.random()*5,col:Array.isArray(col)?col[i%col.length]:col,k:V==='b'?'sq':'o'}); } }
function ring(x,y,col){ st.fx.push({x,y,vx:0,vy:0,l:0,d:.38,r:20,col,k:'ring'}); }

// ---------- сценки
async function play(card) {
  if (busy||!st.hand.includes(card)) return; busy=true; hover=null;
  try {
    st.hand.splice(st.hand.indexOf(card),1); extra.push(card); sfx.fly();
    card.z=50; card.x.t=W/2; card.y.t=545; card.r.t=0; card.s.t=1.5; card.lift.t=26; card.mood='grin'; st.face.mood='worry'; layoutHand(); await wait(430);
    const twin=st.me.find(c=>c.l===card.l); let host=card;
    if (twin) { card.x.t=twin.x.t; card.y.t=Y.me; } else { extra=extra.filter(c=>c!==card); st.me.push(card); layout(); }
    if (S.field==='token') card.tok.t=1;
    card.s.t=.86; card.y.d=-300; await wait(170); card.lift.t=0; await wait(110);
    sfx.thud(); st.shake.d+=V==='b'?260:150; card.sq.d-=7; ring(card.x.t,Y.me+30,COL[card.l][0]); burst(card.x.t,Y.me+34,V==='a'?['#fff','#dcefff']:[COL[card.l][0],'#fff'],14);
    for (const c of st.me) if (c!==card) c.sq.d-=3;
    await wait(170);
    if (twin) { twin.n++; host=twin; card.dead=true; sfx.merge(twin.n); twin.sq.d+=11; twin.mood='grin'; burst(twin.x.v,Y.me,[COL[card.l][0],'#fff','#ffe27a'],22,280); layout(); await wait(430); }
    host.z=40; await wait(120); await EFFECT[card.l](host); host.z=0; host.mood='idle'; host.look=null;
    st.face.mood='idle'; while (st.hand.length<5) await draw();
    if (!st.won && new Set(st.me.map(c=>c.l)).size===5) { st.won=true; await wait(250); st.face.mood='worry';
      for (const l of 'FIRST') { const c=st.me.find(q=>q.l===l); c.mood='grin'; c.cy.d=-900; c.sq.d+=6; tone(330*(1+'FIRST'.indexOf(l)*.2),495*(1+'FIRST'.indexOf(l)*.2),.22,'triangle',.12); burst(c.x.v,c.y.v-20,[COL[l][0],'#fff','#ffe27a'],16,260); await wait(150); }
      for (const c of st.me) c.cy.d=-1100; burst(W/2,Y.me-30,['#ffe27a','#fff','#ff5a5f','#39a0ff','#5fd068'],60,420); st.shake.d+=180; await wait(900); st.me.forEach(c=>c.mood='idle'); }
    await wait(120);
  } catch(e) { if(e!=='stop') throw e; return; }
  busy=false; layout(); if(autoplay) next();
}
function layoutHand(){ const keep=busy; layout(); }
async function draw(){ if(!st.deck.length) st.deck=[...'SFTRIS']; const c=new Card(st.deck.shift(),W-40,552,false); c.s.set(.6); st.hand.push(c); sfx.pick(); layout(); c.f.t=1; await wait(230); }
async function hopTo(c,x,y,ms=360){ c.cx.t=x-c.x.v; c.cy.t=y-c.y.v; c.cy.d=-900; sfx.hop(); await wait(ms); c.sq.d-=6; }
async function home(c){ c.cx.t=0; c.cy.t=0; c.cy.d=-700; sfx.hop(); await wait(320); c.sq.d-=6; }
const EFFECT = {
  async S(c){ const v=st.op.reduce((a,b)=>!a||b.n>=a.n?b:a,null); if(!v) return shrug(c);
    c.mood='sly'; c.look=v; c.cr.t=-.15; await wait(320); v.mood='scared'; v.look=c;
    await hopTo(c,v.x.v-22,v.y.v+14,390); sfx.grab(); v.mood='scared'; st.face.mood='angry'; st.face.sq.d-=6; st.shake.d+=120; burst(v.x.v,v.y.v,['#fff','#ffd34d'],10,170);
    for(let i=0;i<3;i++){ v.r.d+=i%2?-7:7; c.cr.d+=i%2?5:-5; await wait(85); }
    v.z=45; v.lift.t=16; v.tok.t=0; const dx=W-42,dy=128; v.x.t=dx; v.y.t=dy; v.s.t=.52; v.r.t=.25; c.cx.t=dx-46-c.x.v; c.cy.t=dy+22-c.y.v; sfx.fly(); await wait(380);
    v.lift.t=0; v.mood='sad'; st.op=st.op.filter(o=>o!==v); st.odisc.push(v); v.z=0; sfx.thud(); burst(dx,dy+14,'#fff',8,120); layout(); c.mood='grin'; await wait(260); await home(c); c.cr.t=0; await wait(260); },
  async I(c){ c.mood='grin'; c.sq.d-=5; await wait(150); c.sq.d+=9; burst(c.x.v,c.y.v-30,['#8df08f','#d8ffb0'],12,150); tone(300,900,.3,'sine',.08); await wait(220); await draw(); await wait(150); },
  async R(c){ const v=st.disc.pop(); if(!v) return shrug(c); st.hand.push(v); v.s.t=1; v.f.t=1; layout(); await hopTo(c,60,560); await home(c); },
  async F(c){ await toss(c,'lock',W/2-54); }, async T(c){ await toss(c,'trap',W/2+54); },
};
async function shrug(c){ c.mood='sad'; c.cr.d+=5; await wait(160); c.cr.d-=9; burst(c.x.v,c.y.v-40,'#cfd0da',6,70); await wait(420); }
async function toss(c,kind,x){ c.mood='sly'; c.sq.d-=6; await wait(200); c.sq.d+=8; sfx.hop();
  const o={kind,x:new Sp(c.x.v),y:new Sp(c.y.v-40),r:new Sp(-4),s:new Sp(.3)}; o.x.t=x; o.y.t=150; o.r.t=0; o.s.t=1; o.y.d=-500; st.tokens=st.tokens.filter(q=>q.kind!==kind); st.tokens.push(o);
  await wait(420); sfx.clack(); st.shake.d+=130; st.face.mood='angry'; st.face.sq.d-=5; ring(x,152,COL[c.l][0]); burst(x,152,[COL[c.l][0],'#fff'],12,160); await wait(430); }

// ---------- рисование существ
const SHAPE = {
  F:p=>{p.moveTo(.55,-.8);p.lineTo(-.42,-.8);p.lineTo(-.42,.8);p.moveTo(-.42,.02);p.lineTo(.34,.02);},
  I:p=>{p.moveTo(-.4,-.8);p.lineTo(.4,-.8);p.moveTo(0,-.8);p.lineTo(0,.8);p.moveTo(-.4,.8);p.lineTo(.4,.8);},
  R:p=>{p.moveTo(-.45,.8);p.lineTo(-.45,-.8);p.lineTo(.05,-.8);p.bezierCurveTo(.72,-.8,.72,.08,.05,.08);p.lineTo(-.45,.08);p.moveTo(.05,.08);p.lineTo(.52,.8);},
  S:p=>{p.moveTo(.5,-.6);p.bezierCurveTo(.25,-1,-.55,-.95,-.5,-.42);p.bezierCurveTo(-.45,.1,.55,-.1,.52,.42);p.bezierCurveTo(.5,.98,-.35,.95,-.52,.55);},
  T:p=>{p.moveTo(-.62,-.8);p.lineTo(.62,-.8);p.moveTo(0,-.8);p.lineTo(0,.8);},
};
// Сколько пар глаз, столько карт: по одному месту на каждую сросшуюся карту.
const EYES = { F:[[-.26,-.8],[-.42,-.25],[.06,.02],[-.42,.36],[-.42,.8]], I:[[0,-.72],[0,-.3],[0,.1],[0,.48],[0,.84]], R:[[-.24,-.8],[.42,-.36],[-.45,-.15],[-.45,.45],[.36,.52]], S:[[-.02,-.8],[-.44,-.42],[.05,-.03],[.46,.4],[-.06,.8]], T:[[0,-.8],[0,-.32],[0,.08],[0,.46],[0,.82]] };
function eyes(x,y,e,c,main){
  const bl=((now*1.0+c.ph)%3.4)<.11&&c.mood==='idle'; let lx,ly; const o=c.look;
  const wx=c.x.v+c.cx.v, wy=c.y.v+c.cy.v; const tx=o?o.x.v:ptr.x, ty=o?o.y.v:ptr.y; const d=Math.hypot(tx-wx,ty-wy)||1; lx=(tx-wx)/d*e*.38; ly=(ty-wy)/d*e*.38;
  for(const s of [-1,1]){ const ex=x+s*e*1.02, big=c.mood==='scared'?1.22:1;
    g.fillStyle='#fff'; g.strokeStyle=INK; g.lineWidth=Math.max(1.4,e*.2); g.beginPath(); g.ellipse(ex,y,e*big,bl?e*.12:e*1.12*big,0,0,7); g.fill(); g.stroke(); if(bl) continue;
    g.fillStyle=INK; g.beginPath(); g.arc(ex+lx,y+ly,e*(c.mood==='scared'?.32:.52),0,7); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.arc(ex+lx+e*.16,y+ly-e*.18,e*.17,0,7); g.fill();
    if(main&&(c.mood==='sly'||c.mood==='grin'&&c.l==='S')){ g.lineWidth=e*.42; g.lineCap='round'; g.beginPath(); g.moveTo(ex-e,y-e*(s<0?1.25:.7)); g.lineTo(ex+e,y-e*(s<0?.7:1.25)); g.stroke(); } }
}
function critter(c,R){
  const [hi,lo]=COL[c.l], b=Math.sin(now*2.4+c.ph)*.025, sq=c.sq.v*.22+b, n=c.n, th=R*(.44+.012*n);
  g.save(); g.translate(0,R*.95); g.scale(1-sq*.8,1+sq); g.translate(0,-R*.95); g.rotate(c.cr.v);
  g.lineCap='round'; g.lineJoin='round'; const air=Math.min(1,Math.hypot(c.cx.v,c.cy.v)/60), run=Math.sin(now*22)*air;
  g.strokeStyle=INK; g.lineWidth=R*.1;
  for(const s of [-1,1]){ const fx=c.l==='F'?-R*.42:0; g.save(); g.translate(fx,0); g.beginPath(); g.moveTo(s*R*.2,R*.8); g.lineTo(s*R*(.26+.08*air),R*(1.08+s*run*.14)); g.stroke(); g.fillStyle=INK; g.beginPath(); g.ellipse(s*R*(.32+.08*air),R*(1.1+s*run*.14),R*.17,R*.09,0,0,7); g.fill(); g.restore();
    const up=c.mood==='grin'||c.mood==='scared'?-.5:.22; const x0=c.l==='T'||c.l==='I'?.12:.42; g.beginPath(); g.moveTo(s*R*x0,R*.1); g.quadraticCurveTo(s*R*.8,R*.1,s*R*.88,R*(up+run*.1*s)); g.lineWidth=R*.2; g.stroke(); g.strokeStyle=hi; g.lineWidth=R*.09; g.stroke(); g.strokeStyle=INK; g.fillStyle=hi; g.lineWidth=R*.06; g.beginPath(); g.arc(s*R*.88,R*(up+run*.1*s),R*.1,0,7); g.fill(); g.stroke(); g.lineWidth=R*.1; }
  const path=new Path2D(), q={moveTo:(x,y)=>path.moveTo(x*R,y*R),lineTo:(x,y)=>path.lineTo(x*R,y*R),bezierCurveTo:(...a)=>path.bezierCurveTo(...a.map(v=>v*R))}; SHAPE[c.l](q);
  g.strokeStyle=INK; g.lineWidth=th+R*.17; g.stroke(path);
  const gr=g.createLinearGradient(0,-R,0,R); gr.addColorStop(0,hi); gr.addColorStop(1,lo); g.strokeStyle=V==='b'?hi:gr; g.lineWidth=th; g.stroke(path);
  if(V!=='b'){ g.save(); g.translate(-th*.13,-th*.17); g.strokeStyle='#ffffff55'; g.lineWidth=th*.2; g.stroke(path); g.restore(); }
  prop(c.l,R,hi,lo);
  const sites=EYES[c.l]; for(let i=n-1;i>=0;i--) eyes(sites[i][0]*R,sites[i][1]*R,R*(n>1?.145:.19),c,i===0);
  if(n===1) mouth((c.l==='F'?-.42:c.l==='R'?-.45:sites[0][0])*R,(sites[0][1]+.36)*R,R,c);
  g.restore();
}
function mouth(x,y,R,c){ g.strokeStyle=INK; g.lineWidth=R*.07; g.beginPath(); if(c.mood==='grin'||c.mood==='sly'){ g.fillStyle='#fff'; g.moveTo(x-R*.18,y-R*.04); g.quadraticCurveTo(x,y+R*.24,x+R*.2,y-R*.07); g.closePath(); g.fill(); g.stroke(); } else if(c.mood==='scared'){ g.fillStyle=INK; g.ellipse(x,y+R*.03,R*.09,R*.13,0,0,7); g.fill(); } else if(c.mood==='sad'){ g.arc(x,y+R*.12,R*.12,3.6,5.8); g.stroke(); } else { g.arc(x,y-R*.03,R*.11,.4,2.7); g.stroke(); } }
function prop(l,R,hi,lo){ g.strokeStyle=INK; g.lineWidth=R*.07;
  if(l==='S'){ g.fillStyle=INK; g.beginPath(); g.ellipse(-.02*R,-.8*R,R*.52,R*.24,0,0,7); g.fill(); }
  if(l==='I'){ for(const s of [-1,1]){ g.save(); g.translate(0,-R); g.rotate(s*(.75+Math.sin(now*2)*.08)); g.fillStyle=s<0?'#8ff089':'#58c95f'; g.beginPath(); g.ellipse(0,-R*.26,R*.13,R*.27,0,0,7); g.fill(); g.stroke(); g.restore(); } }
  if(l==='F'){ g.fillStyle='#ffd34d'; g.beginPath(); g.moveTo(-R*.62,-R*1.02); g.lineTo(-R*.62,-R*1.3); g.lineTo(-R*.32,-R*1.12); g.lineTo(-R*.1,-R*1.36); g.lineTo(R*.12,-R*1.12); g.lineTo(R*.4,-R*1.3); g.lineTo(R*.4,-R*1.02); g.closePath(); g.fill(); g.stroke(); }
  if(l==='R'){ g.fillStyle='#fff'; g.beginPath(); g.roundRect(-R*.5,-R*1.32,R*.76,R*.32,R*.1); g.fill(); g.stroke(); g.fillStyle='#ff5a5f'; g.fillRect(-R*.17,-R*1.26,R*.1,R*.2); g.fillRect(-R*.22,-R*1.21,R*.2,R*.1); }
  if(l==='T'){ g.fillStyle='#6b4a3a'; g.beginPath(); g.ellipse(0,-R*1.02,R*.56,R*.12,0,0,7); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-R*.3,-R*1.38,R*.6,R*.36,R*.1); g.fill(); g.stroke(); g.fillStyle='#ffd34d'; g.fillRect(-R*.27,-R*1.13,R*.54,R*.08); }
}
// ---------- карта
const CW=86, CH=122;
function rr(x,y,w,h,r){ g.beginPath(); g.roundRect(x,y,w,h,r); }
function drawCard(c){
  const f=c.f.v, up=f>0, tok=Math.max(0,Math.min(1,c.tok.v)), lift=c.lift.v, sc=c.s.v*(1+lift*.004);
  g.save(); g.globalAlpha=c.alpha; g.translate(c.x.v,c.y.v);
  g.save(); g.translate(lift*.35,8+lift*1.1); g.rotate(c.r.v); g.scale(sc,sc); g.fillStyle=`rgba(8,6,24,${.34-lift*.005})`; if(tok<.5){ rr(-CW/2*Math.abs(f),-CH/2,CW*Math.abs(f),CH,12); g.fill(); } g.restore();
  g.translate(0,-lift); g.rotate(c.r.v); g.scale(sc,sc);
  // наклон карты к пальцу
  if(hover===c&&!busy){ const kx=(ptr.x-c.x.v)/70, ky=(ptr.y-c.y.v)/90; g.transform(1-Math.abs(kx)*.05,ky*.05,-kx*.07,1,0,0); }
  g.save(); g.scale(Math.max(.03,Math.abs(f)),1);
  if(tok<1){ g.save(); g.globalAlpha=1-tok; g.scale(1-tok*.3,1-tok*.3); for(let i=c.n-1;i>=1;i--){ g.fillStyle=COL[c.l][1]; g.strokeStyle=S.edge; g.lineWidth=2.5; rr(-CW/2,-CH/2-i*7,CW,CH,12); g.fill(); g.stroke(); } up?face(c):back(); g.restore(); }
  if(tok>0&&up){ g.save(); g.globalAlpha=tok; pad(c); g.restore(); }
  g.restore();
  if(up){ g.save(); g.scale(Math.max(.03,Math.abs(f)),1); g.translate(c.cx.v/sc,c.cy.v/sc+(tok>.5?-6:2)); if(Math.hypot(c.cx.v,c.cy.v)>12){ g.fillStyle='#08061855'; g.beginPath(); g.ellipse(4,46,26,8,0,0,7); g.fill(); } critter(c,(29+tok*5)*(1+(c.n-1)*.05)); g.restore(); }
  g.restore();
}
function face(c){ const [hi,lo]=COL[c.l];
  g.fillStyle=S.card; g.strokeStyle=S.edge; g.lineWidth=V==='a'?5:3; rr(-CW/2,-CH/2,CW,CH,12); g.fill(); g.stroke();
  if(V==='b'){ g.fillStyle=hi; g.font='900 19px "Arial Rounded MT Bold",system-ui'; g.textAlign='center'; g.textBaseline='middle'; for(const s of [1,-1]){ g.save(); g.scale(s,s); g.fillText(c.l,-CW/2+13,-CH/2+15); g.restore(); } const sh=(now*.35+c.ph*.1)%2.4-0.7; g.save(); rr(-CW/2+2,-CH/2+2,CW-4,CH-4,10); g.clip(); g.fillStyle=hi+'22'; g.beginPath(); g.moveTo(sh*CW-30,-CH/2); g.lineTo(sh*CW,-CH/2); g.lineTo(sh*CW-40,CH/2); g.lineTo(sh*CW-70,CH/2); g.fill(); g.restore(); return; }
  g.save(); rr(-CW/2+7,-CH/2+7,CW-14,CH-14,V==='a'?20:8); g.clip(); const gr=g.createLinearGradient(0,-CH/2,0,CH/2); gr.addColorStop(0,hi+'55'); gr.addColorStop(1,hi+'cc'); g.fillStyle='#fff'; g.fillRect(-CW/2,-CH/2,CW,CH); g.fillStyle=gr; g.fillRect(-CW/2,-CH/2,CW,CH);
  g.fillStyle='#ffffff88'; g.beginPath(); g.arc(Math.sin(now*.6+c.ph)*6,-12,33,0,7); g.fill(); g.fillStyle=lo+'aa'; g.beginPath(); g.ellipse(0,CH/2-6,58,22,0,0,7); g.fill(); g.restore();
  g.lineWidth=2.5; rr(-CW/2+7,-CH/2+7,CW-14,CH-14,V==='a'?20:8); g.stroke(); }
function back(){ g.fillStyle=V==='a'?'#4d6fa8':V==='b'?'#e0394f':'#4b3488'; g.strokeStyle='#fff8ea'; g.lineWidth=5; rr(-CW/2,-CH/2,CW,CH,12); g.fill(); g.stroke(); g.strokeStyle='#ffffff77'; g.lineWidth=3; for(let i=0;i<4;i++){ g.beginPath(); g.arc(0,0,8+i*10,now*.4+i,now*.4+i+4.6); g.stroke(); } }
function pad(c){ const [hi,lo]=COL[c.l]; for(let i=c.n;i>=1;i--){ const y=40+(i-1)*10; g.fillStyle=INK; g.beginPath(); g.ellipse(0,y+4,39,13,0,0,7); g.fill(); g.fillStyle=i%2?hi:lo; g.beginPath(); g.ellipse(0,y,37,11,0,0,7); g.fill(); } g.fillStyle='#ffffff44'; g.beginPath(); g.ellipse(-5,38,24,5,0,0,7); g.fill(); }

// ---------- соперник, жетоны, поле
function drawFace(){ const f=st.face; g.save(); g.translate(W/2,58+Math.sin(now*1.6)*2.5); const sq=f.sq.v*.12; g.scale(1-sq,1+sq);
  const base=V==='a'?'#5a7fb8':V==='b'?'#22233a':'#6a4bb0'; g.fillStyle=base; g.strokeStyle=INK; g.lineWidth=5; g.beginPath(); g.moveTo(-92,60); g.bezierCurveTo(-100,-66,100,-66,92,60); g.closePath(); g.fill(); g.stroke();
  for(const s of [-1,1]){ g.beginPath(); g.moveTo(s*46,-26); g.lineTo(s*74,-58); g.lineTo(s*78,-4); g.closePath(); g.fill(); g.stroke(); }
  const t=st.hand.includes(hover)?hover:null, tx=t?t.x.v:ptr.x, ty=t?t.y.v:ptr.y, d=Math.hypot(tx-W/2,ty-58)||1, lx=(tx-W/2)/d*8, ly=(ty-58)/d*7;
  for(const s of [-1,1]){ g.fillStyle='#fff'; g.beginPath(); g.ellipse(s*31,2,21,f.mood==='worry'?25:20,0,0,7); g.fill(); g.stroke(); g.fillStyle=INK; g.beginPath(); g.arc(s*31+lx,2+ly,f.mood==='worry'?7:10,0,7); g.fill(); g.lineWidth=8; g.lineCap='round'; g.beginPath(); const a=f.mood==='angry'?9:f.mood==='worry'?-8:2; g.moveTo(s*12,-24+a); g.lineTo(s*50,-24-a); g.stroke(); g.lineWidth=5; }
  g.beginPath(); if(f.mood==='angry'){ g.arc(0,54,16,3.7,5.7); } else if(f.mood==='worry'){ g.ellipse(0,40,7,9,0,0,7); g.fillStyle=INK; g.fill(); } else { g.moveTo(-14,38); g.quadraticCurveTo(4,50,18,34); } g.stroke(); g.restore(); }
function drawToken(o){ g.save(); g.translate(o.x.v,o.y.v); g.rotate(o.r.v); g.scale(o.s.v,o.s.v); g.strokeStyle=INK; g.lineWidth=4; g.lineJoin='round'; if(o.kind==='lock'){ g.lineWidth=12; g.beginPath(); g.arc(0,-9,11,3.14,0); g.stroke(); g.strokeStyle='#cfe6ff'; g.lineWidth=5; g.stroke(); g.strokeStyle=INK; g.lineWidth=4; g.fillStyle=COL.F[0]; rr(-20,-10,40,32,8); g.fill(); g.stroke(); g.fillStyle=INK; g.beginPath(); g.arc(0,3,5,0,7); g.fill(); g.fillRect(-2,4,4,10); } else { g.fillStyle=COL.T[0]; for(const s of [-1,1]){ g.beginPath(); g.moveTo(s*28,12); for(let i=0;i<4;i++){ g.lineTo(s*(26-i*7),-14+i*2); g.lineTo(s*(22-i*7),2); } g.lineTo(0,14); g.closePath(); g.fill(); g.stroke(); } g.fillStyle='#ffd34d'; g.beginPath(); g.ellipse(0,14,12,6,0,0,7); g.fill(); g.stroke(); } g.restore(); }
function pile(x,y,n){ for(let i=0;i<n;i++){ g.save(); g.translate(x,y-i*2.5); g.scale(.5,.5); back(); g.restore(); } }
function field(){
  if(V==='a'){ const hill=(y,c,a,sp)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(0,H); for(let x=0;x<=W;x+=15) g.lineTo(x,y+Math.sin(x*.013+sp+(ptr.x-W/2)*.0004*a)*a); g.lineTo(W,H); g.fill(); };
    const s=g.createLinearGradient(0,0,0,H); s.addColorStop(0,'#274a86'); s.addColorStop(.45,'#79b9d8'); s.addColorStop(1,'#d8f0f2'); g.fillStyle=s; g.fillRect(0,0,W,H); g.fillStyle='#fff4c9'; g.beginPath(); g.arc(374,58,24,0,7); g.fill(); hill(120,'#5c97c4',22,0); hill(165,'#8cc6de',14,2.4);
    for(let i=0;i<9;i++){ const x=(i*61+14)%W,y=150+(i*37%28); g.fillStyle='#35608f'; for(let k=0;k<3;k++){ g.beginPath(); g.moveTo(x,y-46+k*13); g.lineTo(x-13-k*4,y-20+k*14); g.lineTo(x+13+k*4,y-20+k*14); g.fill(); } }
    hill(192,'#c9e9f0',8,1); hill(345,'#e4f6f6',7,4); hill(560,'#8a5a44',4,1); g.fillStyle='#6f4536'; g.fillRect(0,590,W,H); g.fillStyle='#a87355'; for(let i=0;i<6;i++) g.fillRect(i*80-10,566,72,9);
    g.fillStyle='#fff'; for(let i=0;i<36;i++){ const x=(i*97+Math.sin(now+i)*14+now*8)%W, y=(i*53+now*(18+i%5*7))%560; g.globalAlpha=.75; g.beginPath(); g.arc(x,y,1.3+i%3,0,7); g.fill(); } g.globalAlpha=1; }
  if(V==='c'){ g.save(); g.fillStyle='#150f2caa'; g.strokeStyle='#ffffff2e'; g.lineWidth=2; rr(12,172,W-24,346,30); g.fill(); g.stroke(); g.setLineDash([3,10]); g.beginPath(); g.moveTo(44,340); g.lineTo(W-44,340); g.stroke(); g.restore(); }
  if(V==='b'){ g.fillStyle='#0003'; rr(14,178,W-28,122,14); g.fill(); rr(14,372,W-28,122,14); g.fill(); }
}
// ---------- текучий фон
const gl=bg.getContext('webgl'); let U={};
if(gl){ const sh=(t,s)=>{ const o=gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t,px,e;uniform vec3 A,B,C;
  void main(){vec2 u=floor(gl_FragCoord.xy/px)*px;u=(u-.5*r)/r.y;float l=length(u),a=atan(u.y,u.x)+2.2*exp(-l*2.)+t*.07;u=vec2(cos(a),sin(a))*l*5.;
  for(int i=0;i<5;i++){float f=float(i);u+=vec2(sin(u.y*1.25+t*.45+f*1.7),cos(u.x*1.15-t*.38+f*2.1))*.72;}
  float v=.5+.5*sin(u.x+u.y*.7),w=smoothstep(.72,.98,.5+.5*sin(u.y*1.3-u.x*.4));vec3 c=mix(A,B,smoothstep(.15,.85,v));c=mix(c,C,w*.55+e*.25);c*=1.-l*l*.75;gl_FragColor=vec4(c,1.);}`));
  gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p,0,'a'); gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0); for(const k of ['r','t','px','e','A','B','C']) U[k]=gl.getUniformLocation(p,k); }
function drawBg(){ if(!gl||V==='a') return; gl.viewport(0,0,bg.width,bg.height); gl.uniform2f(U.r,bg.width,bg.height); gl.uniform1f(U.t,now*(V==='b'?1.25:.55)); gl.uniform1f(U.px,V==='b'?bg.height/230:1); gl.uniform1f(U.e,Math.min(1,Math.abs(st.shake.v)*.06));
  const P=V==='b'?[[.05,.27,.25],[.09,.47,.38],[.86,.2,.32]]:[[.13,.09,.3],[.3,.16,.5],[.95,.48,.4]]; gl.uniform3f(U.A,...P[0]); gl.uniform3f(U.B,...P[1]); gl.uniform3f(U.C,...P[2]); gl.drawArrays(gl.TRIANGLES,0,3); }

// ---------- цикл
function step(dt){ now+=dt; const w=waits; waits=[]; for(const f of w) f(); for(const c of [...all(),...extra]) c.step(dt); extra=extra.filter(c=>!c.dead);
  for(const o of st.tokens) for(const k of ['x','y','r','s']) o[k].step(dt,190,16); st.shake.step(dt,420,13); st.face.sq.step(dt,300,10);
  for(const p of st.fx){ p.l+=dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=420*dt; p.vx*=.97; if(p.k==='ring') p.vy=0; } st.fx=st.fx.filter(p=>p.l<p.d); }
let extra=[];
function render(){ drawBg(); g.setTransform(scale,0,0,scale,0,0); g.clearRect(0,0,W,H); g.save(); g.translate(0,st.shake.v*.55); field(); drawFace();
  for(const o of st.tokens) drawToken(o); pile(W-40,552,5);
  const list=[...new Set([...all(),...extra])].sort((a,b)=>(a.z+(a===hover?30:0))-(b.z+(b===hover?30:0))); for(const c of list) drawCard(c);
  for(const p of st.fx){ const u=p.l/p.d; g.globalAlpha=1-u; if(p.k==='ring'){ g.strokeStyle=p.col; g.lineWidth=7*(1-u); g.beginPath(); g.ellipse(p.x,p.y,24+u*52,12+u*24,0,0,7); g.stroke(); } else { g.fillStyle=p.col; const r=p.r*(1-u*.6); if(p.k==='sq') g.fillRect(p.x-r,p.y-r,r*2,r*2); else { g.beginPath(); g.arc(p.x,p.y,r,0,7); g.fill(); } } g.globalAlpha=1; } g.restore(); }
let last=0; const manual=Q.has('manual');
function frame(t){ let dt=Math.min(.05,(t-last)/1000); last=t; while(dt>0){ const d=Math.min(dt,1/120); step(d); dt-=d; } render(); requestAnimationFrame(frame); }

// ---------- управление
function hit(x,y){ if(busy) return null; for(let i=st.hand.length-1;i>=0;i--){ const c=st.hand[i], s=c.s.v; if(Math.abs(x-c.x.v)<CW/2*s&&Math.abs(y-c.y.v)<CH/2*s+(c===hover?20:0)) return c; } return null; }
const pos=e=>{ const b=cv.getBoundingClientRect(); ptr.x=(e.clientX-b.left)/b.width*W; ptr.y=(e.clientY-b.top)/b.height*H; };
const wake=()=>{ if(!ac){ try{ ac=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(ac&&ac.state==='suspended') ac.resume(); };
cv.addEventListener('pointermove',e=>{ pos(e); if(e.pointerType==='touch'&&!ptr.down) return; const h=hit(ptr.x,ptr.y); if(h!==hover&&!busy){ hover=h; if(h){ sfx.pick(); h.r.d+=2.5; } layout(); } });
cv.addEventListener('pointerdown',e=>{ wake(); autoplay=false; pos(e); ptr.down=true; if(!busy){ hover=hit(ptr.x,ptr.y); layout(); } });
cv.addEventListener('pointerup',e=>{ pos(e); ptr.down=false; const h=hit(ptr.x,ptr.y); if(h&&h===hover) play(h); else if(!busy){ hover=null; layout(); } });
cv.addEventListener('pointercancel',()=>{ ptr.down=false; hover=null; });
let autoplay=false; const order=['S','T','S','I','F']; let oi=0;
function next(){ if(!autoplay) return; if(oi>=order.length){ autoplay=false; return; } const c=st.hand.find(q=>q.l===order[oi])||st.hand[0]; oi++; play(c); }
function demo(){ wake(); reset(); autoplay=true; oi=0; const e=epoch; wait(700).then(()=>{ if(e===epoch) next(); }).catch(()=>{}); }
function setV(v){ V=STY[v]?v:'c'; S=STY[V]; bg.style.visibility=V==='a'?'hidden':'visible'; document.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===V)); autoplay=false; reset(); }
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{ wake(); setV(b.dataset.v); });
document.getElementById('demo').onclick=demo; const sb=document.getElementById('snd'); sb.classList.add('on'); sb.onclick=()=>{ wake(); sound=!sound; sb.classList.toggle('on',sound); };
function size(){ const h=innerHeight,w=Math.min(innerWidth,h*W/H),hh=w*H/W,d=Math.min(3,devicePixelRatio||1); wrap.style.width=w+'px'; wrap.style.height=hh+'px'; wrap.style.top=(h-hh)/2+'px'; cv.width=w*d; cv.height=hh*d; bg.width=w*d; bg.height=hh*d; scale=w*d/W; }
addEventListener('resize',size); size(); setV(Q.get('v')||'c'); if(Q.has('demo')) demo();
window.lab={ st, play, demo, setV, get busy(){return busy;}, get auto(){return autoplay;}, get now(){return now;}, async tick(ms){ for(let i=0;i<ms*.12;i++){ step(1/120); for(let k=0;k<6;k++) await null; } render(); }, render };
if(!manual) requestAnimationFrame(t=>{ last=t; frame(t); });
