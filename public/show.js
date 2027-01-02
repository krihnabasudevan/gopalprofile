(() => {
'use strict';
const canvas = document.getElementById('show-scene');
const stage = document.getElementById('cinematic');
const replay = document.getElementById('replay');
const launchStatus = document.getElementById('launch-status');
const fightCanvas = document.getElementById('fight-scene');
const fightCtx = fightCanvas && fightCanvas.getContext('2d');
if (!canvas || !stage) return;
const ctx = canvas.getContext('2d');
if (!ctx) return;
const sprite = new Image();
sprite.src = 'celebration-sprites.png';
let ready = false;
const atlas = {
  tank: [0, 116, 625, 373],
  rocket: [838, 0, 211, 620],
  blue: [0, 624, 627, 630],
  orange: [627, 624, 627, 630]
};
const tau = Math.PI*2;
const lerp = (a,b,p) => a+(b-a)*p;
const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x));
const smooth = x => { x=clamp(x); return x*x*(3-2*x); };
const noise = n => { const x=Math.sin(n*127.1+43.7)*43758.5453; return x-Math.floor(x); };
let W=0,H=0,dpr=1,clock=1.4,last=0,frame=0,visible=true,celebrationBursts=[];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let effectsOn = !document.body.classList.contains('effects-off') && !reduced.matches;
let fightWidth=0,fightHeight=0,fightDpr=1,fightTimer=0,fightFrame=0,fightStarted=0,fightY=.4;
function resizeFight(){
  if(!fightCanvas||!fightCtx)return;
  fightWidth=innerWidth;fightHeight=innerHeight;fightDpr=Math.min(2,devicePixelRatio||1);
  fightCanvas.width=Math.round(fightWidth*fightDpr);fightCanvas.height=Math.round(fightHeight*fightDpr);
  fightCtx.setTransform(fightDpr,0,0,fightDpr,0,0);
}
function clearFight(){if(fightCtx)fightCtx.clearRect(0,0,fightWidth,fightHeight);}
function drawFightCharacter(key,x,y,size,angle,alpha,flip){
  const source=atlas[key];fightCtx.save();fightCtx.globalAlpha=alpha;
  fightCtx.translate(x+size/2,y+size/2);fightCtx.rotate(angle);if(flip)fightCtx.scale(-1,1);
  fightCtx.shadowColor=key==='blue'?'#169cff':'#ff8c28';fightCtx.shadowBlur=size*.12;
  if(ready)fightCtx.drawImage(sprite,...source,-size/2,-size/2,size,size);
  fightCtx.restore();
}
function fightFlash(x,y,radius,alpha){
  if(alpha<=0)return;
  const glow=fightCtx.createRadialGradient(x,y,0,x,y,radius);
  glow.addColorStop(0,'rgba(255,255,230,.98)');glow.addColorStop(.25,'rgba(255,199,66,.85)');glow.addColorStop(1,'rgba(255,165,30,0)');
  fightCtx.save();fightCtx.globalAlpha=alpha;fightCtx.fillStyle=glow;fightCtx.beginPath();fightCtx.arc(x,y,radius,0,tau);fightCtx.fill();
  fightCtx.strokeStyle='#fff5bf';fightCtx.lineWidth=2;fightCtx.beginPath();fightCtx.arc(x,y,radius*.7,0,tau);fightCtx.stroke();
  for(let i=0;i<10;i++){
    const a=i*tau/10+fightStarted,x1=x+Math.cos(a)*radius*.42,y1=y+Math.sin(a)*radius*.42;
    fightCtx.beginPath();fightCtx.moveTo(x1,y1);fightCtx.lineTo(x+Math.cos(a)*radius,y+Math.sin(a)*radius);fightCtx.stroke();
  }
  fightCtx.restore();
}
function drawFight(now){
  fightFrame=0;
  if(!effectsOn||document.hidden||!fightCtx)return;
  const elapsed=(now-fightStarted)/1000,duration=3.3,size=Math.min(fightHeight*.25,fightWidth<600?150:215);
  clearFight();
  if(elapsed>=duration){scheduleFight(2200+Math.random()*4200);return;}
  const centerX=fightWidth*.5,centerY=fightHeight*fightY;
  const firstHit=smooth((elapsed-.72)/.18)*(1-smooth((elapsed-1.03)/.24));
  const secondHit=smooth((elapsed-1.72)/.18)*(1-smooth((elapsed-2.05)/.24));
  const approach=smooth(elapsed/.75);
  const spread=lerp(fightWidth*.56,size*.38,approach)+firstHit*size*.27+secondHit*size*.22;
  const jump=Math.sin(elapsed*5.5)*size*.045*Math.min(1,approach);
  const fade=Math.min(smooth(elapsed/.16),1-smooth((elapsed-2.83)/.45));
  const leftX=centerX-spread-size/2,rightX=centerX+spread-size/2;
  const tilt=(firstHit+secondHit)*.18;
  fightCtx.save();fightCtx.globalAlpha=fade*.55;fightCtx.strokeStyle='#40a9f5';fightCtx.lineWidth=3;fightCtx.lineCap='round';
  fightCtx.beginPath();fightCtx.moveTo(leftX+size*.13,centerY+size*.65-jump);fightCtx.lineTo(leftX-size*.18,centerY+size*.72-jump);fightCtx.stroke();
  fightCtx.strokeStyle='#f49738';fightCtx.beginPath();fightCtx.moveTo(rightX+size*.88,centerY+size*.65+jump);fightCtx.lineTo(rightX+size*1.18,centerY+size*.72+jump);fightCtx.stroke();fightCtx.restore();
  drawFightCharacter('blue',leftX,centerY-size*.5-jump,size,-tilt,fade,false);
  drawFightCharacter('orange',rightX,centerY-size*.5+jump,size,tilt,fade,false);
  fightFlash(centerX,centerY,size*(.23+Math.max(firstHit,secondHit)*.14),Math.max(firstHit,secondHit)*fade);
  fightFrame=requestAnimationFrame(drawFight);
}
function scheduleFight(delay=1800+Math.random()*4200){
  if(!effectsOn||document.hidden||fightTimer||fightFrame||!fightCtx)return;
  fightTimer=setTimeout(()=>{
    fightTimer=0;if(!effectsOn||document.hidden)return;
    fightStarted=performance.now();fightY=.17+Math.random()*.58;fightFrame=requestAnimationFrame(drawFight);
  },delay);
}
function pauseFight(){
  if(fightTimer){clearTimeout(fightTimer);fightTimer=0;}
  if(fightFrame){cancelAnimationFrame(fightFrame);fightFrame=0;}
  clearFight();
}
function resize(){
  const box=stage.getBoundingClientRect();
  W=Math.max(1,box.width);H=Math.max(1,box.height);dpr=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);render(clock);
}
function ellipse(x,y,rx,ry,color,alpha=1){
  if(rx<=0||ry<=0)return;
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color;
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);ctx.fill();ctx.restore();
}
function poly(points,fill,stroke,lineWidth=1){
  ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();}
}
function radial(x,y,r,colors,alpha=1){
  if(r<=0)return;
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  colors.forEach(([stop,color])=>g.addColorStop(stop,color));
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
}
function line(x1,y1,x2,y2,col,lw=1,alpha=1){
  ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();
}
function art(key,x,y,w,h,flip=false,angle=0,alpha=1){
  const a=atlas[key];ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(angle);
  if(flip)ctx.scale(-1,1);ctx.globalAlpha=alpha;
  if(ready)ctx.drawImage(sprite,...a,-w/2,-h/2,w,h);
  else{
    // Readable in the short period before the image finishes loading.
    ctx.fillStyle=key==='tank'?'#647b4d':key==='rocket'?'#f5f8ff':key==='blue'?'#3f8efa':'#ee8c36';
    ctx.fillRect(-w*.28,-h*.19,w*.56,h*.5);
  }
  ctx.restore();
}
function scenery(t,ground){
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#d8eeff');sky.addColorStop(.51,'#f8fbff');sky.addColorStop(.8,'#c5dbe4');sky.addColorStop(1,'#7899aa');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  radial(W*.52,H*.27,H*.7,[[0,'rgba(255,248,212,.95)'],[.6,'rgba(255,255,255,.4)'],[1,'rgba(255,255,255,0)']]);
  // Slow moving high cloud banks.
  for(let i=0;i<8;i++){
    const cx=((noise(i+20)*W+t*(3+i%3))%(W+180))-90;
    const cy=H*(.15+.18*noise(i+33));const r=35+noise(i+64)*55;
    ellipse(cx,cy,r,10,'#fff',.58);ellipse(cx-r*.38,cy-7,r*.55,13,'#fff',.55);
  }
  // Distant mountain ridge and lower valley; crisp cel-shaded perspective.
  let points=[[0,H*.69]];
  for(let i=0;i<19;i++) points.push([W*i/18,H*(.52+noise(i+7)*.16)]);
  points.push([W,H*.85],[0,H*.85]);poly(points,'#a8c5d7');
  points=[[0,H*.71]];
  for(let i=0;i<13;i++)points.push([W*i/12,H*(.62+noise(i+45)*.15)]);
  points.push([W,H*.89],[0,H*.89]);poly(points,'#819fac');
  const base=ctx.createLinearGradient(0,ground-16,0,H);
  base.addColorStop(0,'#9cb9be');base.addColorStop(.5,'#62818d');base.addColorStop(1,'#45646f');
  ctx.fillStyle=base;ctx.fillRect(0,ground-15,W,H);
  poly([[W*.36,ground-16],[W*.64,ground-16],[W*.92,H],[W*.08,H]],'#607985');
  line(0,ground-15,W,ground-15,'#dfeced',1.6,.75);
  line(0,ground+4,W,ground+4,'#47636e',1,.6);
  for(let i=0;i<12;i++){
    const x=i*W/12;line(x,H-3,x+W/28,H-3,'#b3ccd3',2,.55);
  }
  // Abstract launch platform.
  ctx.fillStyle='#576b77';ctx.fillRect(W*.5-40,ground-8,80,11);
  ellipse(W*.5,ground-8,44,5,'#b6c4c8',.7);
}
function smoke(x,y,age,r,seed,color='#f1f3ef'){
  if(age<0||age>1.6)return;
  const p=age/1.6;
  for(let i=0;i<9;i++){
    const side=(noise(seed+i)*2-1);
    const dx=side*(r*.24+p*r*(.55+noise(i+seed+3)*.8));
    const dy=-age*(20+noise(i+seed+8)*18);
    const rr=r*(.16+p*.26)*(0.75+noise(i+seed+4)*.45);
    ellipse(x+dx,y+dy,rr,rr*.75,color,(1-p)*.35);
  }
}
function impact(x,y,age,color,scale=1){
  if(age<0||age>1.15)return;
  const p=age/1.15,alpha=1-p;
  const size=(12+80*p)*scale;
  radial(x,y,size*1.1,[[0,'rgba(255,255,245,.99)'],[.18,'rgba(255,207,91,.87)'],[.5,color],[1,'rgba(255,255,255,0)']],Math.min(1,alpha*1.8));
  ctx.save();ctx.globalAlpha=alpha*.76;ctx.strokeStyle=color;ctx.lineWidth=Math.max(1,4*scale*(1-p));ctx.beginPath();ctx.arc(x,y,Math.max(2,p*89*scale),0,tau);ctx.stroke();ctx.restore();
  for(let i=0;i<20;i++){
    const a=i*tau/20+noise(i)*.23;const rr=size*(.65+noise(i+19)*.65);
    const xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;
    line(x+Math.cos(a)*rr*.7,y+Math.sin(a)*rr*.7,xx,yy,i%3?'#f7a630':'#fff8c1',2*scale,alpha);
    ellipse(xx,yy,Math.max(.6,scale*2.3*(1-p)),Math.max(.6,scale*2.3*(1-p)),color,alpha);
  }
}
function fireworkBurst(t){
  celebrationBursts=celebrationBursts.filter(b=>t-b.start<1.8);
  for(const b of celebrationBursts){
    const age=t-b.start,p=clamp(age/1.8),alpha=1-p,radius=10+p*Math.min(W,H)*.14;
    radial(b.x,b.y,radius,[[0,'#fff9df'],[.16,b.color],[.52,b.color+'55'],[1,b.color+'00']],alpha*.8);
    ctx.save();ctx.globalAlpha=alpha*.85;ctx.strokeStyle=b.color;ctx.lineWidth=2.5*(1-p);ctx.beginPath();ctx.arc(b.x,b.y,Math.max(1,radius*p),0,tau);ctx.stroke();ctx.restore();
    for(let i=0;i<28;i++){
      const a=i*tau/28+b.seed,reach=radius*(.68+noise(i+b.seed*100)*.36);
      const x=b.x+Math.cos(a)*reach,y=b.y+Math.sin(a)*reach;
      line(b.x+Math.cos(a)*reach*.55,b.y+Math.sin(a)*reach*.55,x,y,i%3?b.color:'#fff8cb',2*(1-p),alpha);
      ellipse(x,y,Math.max(.5,2.1*(1-p)),Math.max(.5,2.1*(1-p)),i%3?b.color:'#fff8cb',alpha);
    }
  }
}
function rocket(t,ground){
  const x=W*.5, mobile=W<600;
  const rh=Math.min(H*.57,mobile?160:207),rw=rh*211/620;
  // Three seconds on the pad, then a rising trajectory and a return in the next show loop.
  const start=2.7, lift=clamp((t-start)/5.3), travel=(H+rh*.48)*Math.pow(lift,1.48);
  const y=ground-12-rh-travel;
  if(t<start){launchStatus.textContent='ISRO-inspired launch · T−'+Math.max(1,Math.ceil(start-t));}
  else if(t<7.9){launchStatus.textContent='Liftoff! · ISRO-inspired';}
  else{launchStatus.textContent='Indian spaceflight tribute';}
  if(lift<1){
    if(t>start-.22){
      const nozzle=y+rh*.98;
      const flameLen=(29+Math.sin(t*88)*6+lift*35)*Math.min(1,(t-start+.22)*8);
      const flame=ctx.createLinearGradient(0,nozzle,0,nozzle+Math.max(1,flameLen));
      flame.addColorStop(0,'#fffdf0');flame.addColorStop(.26,'#fff49d');flame.addColorStop(.54,'#fd972b');flame.addColorStop(1,'#e44a2400');
      poly([[x-rw*.36,nozzle-4],[x-rw*.16,nozzle+flameLen*.68],[x,nozzle+flameLen],[x+rw*.14,nozzle+flameLen*.7],[x+rw*.35,nozzle-3]],flame);
      radial(x,nozzle,46,[[0,'#fff6b3'],[.3,'#ffc16699'],[1,'#ffab0000']],.8);
      for(let i=0;i<7;i++){
        const a=(t*2.1+i*.23)%1.6;
        const offset=Math.max(0,travel-a*110);
        smoke(x,Math.min(ground-2, nozzle+22+a*90),a,43+offset*.035,i*13,'#f8f8f6');
      }
      for(let i=0;i<5;i++)smoke(x,ground-9,(t-start+i*.31)%1.6,65,i+40,'#fff');
    } else {
      ellipse(x,ground-5,33,6,'#40565d',.24);
    }
    art('rocket',x-rw/2,y,rw,rh);
  }
}
function fighters(t,ground){
  const mobile=W<600;
  const size=Math.min(H*(mobile?.44:.56),W*(mobile?.40:.23));
  const cycle=2.65, phase=t%cycle;
  const dash=smooth((phase-.22)/.78)*(1-smooth((phase-1.07)/1.12));
  const recoil=smooth((phase-1.05)/.26)*(1-smooth((phase-1.31)/.62));
  const meet=W*.5;
  const leftOuter=mobile?W*.20:W*.28;
  const rightOuter=W-leftOuter;
  const approachLeft=meet-size*.34,approachRight=meet+size*.34;
  const x1=lerp(leftOuter,approachLeft,dash)-recoil*size*.12;
  const x2=lerp(rightOuter,approachRight,dash)+recoil*size*.12;
  const centerY=H*(mobile?.46:.39);
  const jump=Math.sin(dash*Math.PI)*size*.19;
  const y1=centerY-size*.5-jump+Math.sin(t*4)*size*.024;
  const y2=centerY-size*.5-jump-Math.sin(t*4)*size*.025;
  // Multilayer energy trails follow the original illustrated characters.
  if(dash>.12){
    const trail=40+dash*size*.3;
    for(let j=0;j<5;j++){
      line(x1-size*.26-trail*.53*j,y1+size*(.22+j*.10),x1-size*.2,y1+size*(.29+j*.10),'#2d9ce8',2+j*.38,.13+dash*.10);
      line(x2+size*.26+trail*.53*j,y2+size*(.19+j*.10),x2+size*.2,y2+size*(.24+j*.10),'#f18826',2+j*.38,.13+dash*.10);
    }
  }
  radial(x1,y1+size*.5,size*.65,[[0,'#42b5ff28'],[.65,'#22a8ff12'],[1,'#19a2ff00']],.8);
  radial(x2,y2+size*.5,size*.65,[[0,'#ffad3d33'],[.65,'#ff7e2212'],[1,'#ff7e2200']],.8);
  art('blue',x1-size/2,y1,size,size,false,-.09*dash-.2*recoil);
  art('orange',x2-size/2,y2,size,size,false,.09*dash+.2*recoil);
  // Energy clash at contact point: bright stylized impact and recoil, no injury.
  impact(meet,centerY-size*.12,phase-.98,'#ffd158',mobile?.65:1.05);
  if(phase>.98&&phase<1.55){
    const p=(phase-.98)/.57;
    for(let j=0;j<7;j++){
      const a=j*tau/7+phase*.6, len=size*(.22+p*.3);
      const mx=meet+Math.cos(a)*len*.35,my=centerY-size*.12+Math.sin(a)*len*.35;
      line(mx,my,meet+Math.cos(a)*len,centerY-size*.12+Math.sin(a)*len,j%2?'#43a7ed':'#eb9229',1.8,1-p);
    }
  }
}
function tanks(t,ground){
  const mobile=W<600,tw=Math.min(mobile?W*.43:W*.245,284),th=tw*373/625;
  const enter=smooth(t/1.65);
  const exit=1-smooth((t-10.85)/1.55);
  const travel=enter*exit;
  const outer=-tw*.56,inner=W*(mobile?.018:.045);
  const baseX=lerp(outer,inner,travel);
  const leftShots=[2.1,4.5,6.9,9.3];
  const rightShots=[3.2,5.6,8,10.25];
  const kick=shots=>shots.reduce((a,shot)=>a+Math.max(0,1-Math.abs(t-shot-.08)/.18)*tw*.055,0);
  const xL=baseX-kick(leftShots),xR=W-baseX-tw+kick(rightShots);
  const y=ground-th+4+Math.sin(t*7)*.7;
  ellipse(xL+tw*.50,ground+3,tw*.45,th*.15,'#213b48',.28);
  ellipse(xR+tw*.50,ground+3,tw*.45,th*.15,'#213b48',.28);
  if(travel<.99){
    for(let j=0;j<4;j++){
      const f=(t*.7+j*.26)%1;
      ellipse(xL+tw*.06-f*tw*.29,ground+2-f*14,tw*.07*(1+f),th*.08*(1+f),'#f1f3df',(1-f)*.48);
      ellipse(xR+tw*.94+f*tw*.29,ground+2-f*14,tw*.07*(1+f),th*.08*(1+f),'#f1f3df',(1-f)*.48);
    }
  }
  art('tank',xL,y,tw,th);art('tank',xR,y,tw,th,true);
  const leftMuzzle=xL+tw*.975,rightMuzzle=xR+tw*.025,muzzleY=y+th*.365;
  const shoot=(list,left)=>{
    const sx=left?leftMuzzle:rightMuzzle,ex=left?xR+tw*.19:xL+tw*.81;
    for(let i=0;i<list.length;i++){
      const d=t-list[i],duration=.78;
      if(d<0||d>duration+1.15)continue;
      if(d<.18)impact(sx,muzzleY,d,'#ffb53b',mobile?.24:.42);
      if(d<=duration){
        const p=d/duration,x=lerp(sx,ex,p),yy=muzzleY-Math.sin(p*Math.PI)*H*.075;
        const tx=lerp(sx,ex,Math.max(0,p-.10)),ty=muzzleY-Math.sin(Math.max(0,p-.10)*Math.PI)*H*.075;
        line(tx,ty,x,yy,'#f3a82e',mobile?3:5,.85);line(tx,ty,x,yy,'#fff4a8',mobile?1.2:2,1);
        radial(x,yy,12,[[0,'#fff'],[.3,'#ffed9e'],[1,'#ffa20000']]);
      }else{
        impact(ex,muzzleY,d-duration,'#ff9e30',mobile?.6:.87);
        smoke(ex,muzzleY+8,d-duration,25,i*25+(left?0:7),'#83909a');
      }
    }
  };
  shoot(leftShots,true);shoot(rightShots,false);
}
function render(t){
  if(W<=1||H<=1)return;
  const time=t%12.4,ground=H-25;
  ctx.clearRect(0,0,W,H);
  scenery(time,ground);
  fireworkBurst(t);
  rocket(time,ground);
  fighters(time,ground);
  tanks(time,ground);
}
function tick(now){
  frame=0;
  if(!effectsOn||!visible||document.hidden){last=0;return;}
  const delta=last?Math.min(.05,(now-last)/1000):0;last=now;
  clock+=delta;render(clock);frame=requestAnimationFrame(tick);
}
function start(){if(effectsOn&&visible&&!document.hidden&&!frame){last=0;frame=requestAnimationFrame(tick);}}
function setEnabled(on){
  effectsOn=on&&!reduced.matches;
  replay.disabled=!effectsOn;
  if(!effectsOn){if(frame)cancelAnimationFrame(frame);frame=0;last=0;render(clock);pauseFight();}else{start();scheduleFight();}
}
sprite.onload=()=>{ready=true;render(clock);start();};
sprite.onerror=()=>{console.warn('Celebration art could not load.');render(clock);};
if(sprite.complete&&sprite.naturalWidth){ready=true;}
replay.addEventListener('click',()=>{if(!effectsOn)return;clock=0;last=0;render(clock);start();});
window.addEventListener('festive-effects',ev=>setEnabled(ev.detail));
window.addEventListener('countdown-firework',ev=>{
  if(!effectsOn)return;
  const second=ev.detail?.second||0,count=second===10?3:second===1?2:1;
  const colors=['#f5b941','#37a8d7','#ee7080','#9b78df'];
  for(let i=0;i<count;i++){
    const spread=count===1?0:(i-(count-1)/2)*W*.13;
    celebrationBursts.push({x:W*(.18+noise(clock+second)*.64)+spread,y:H*(.11+noise(second+clock+7)*.18),start:clock,color:colors[(second+i)%colors.length],seed:noise(second+i+clock)*tau});
  }
  render(clock);
});
reduced.addEventListener('change',()=>setEnabled(!document.body.classList.contains('effects-off')));
document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden){start();scheduleFight();}else pauseFight();});
if('ResizeObserver' in window)new ResizeObserver(resize).observe(stage);else addEventListener('resize',resize);
addEventListener('resize',resizeFight);
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;if(visible)start();},{threshold:0}).observe(stage);
resize();resizeFight();setEnabled(effectsOn);
})();
