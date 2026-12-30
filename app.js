(() => {
'use strict';
const $ = id => document.getElementById(id);
const dateParts = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'});
const getIndianDate = now => Object.fromEntries(dateParts.formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,Number(x.value)]));
const targetFor = year => new Date(Date.UTC(year-1,11,31,18,30,0));
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let enabled = !reduce.matches, age = 0, raf = 0, lastTime=0, modalYear=0, dialogPreview=false, currentYear = 0;
const colors=['#e6a329','#0fa88b','#e95e77','#5196d4','#9c7ce4'];
for(let i=0;i<52;i++){ const light=document.createElement('i');light.style.animationDelay=(i%7*.25)+'s';$('lights').append(light); }
function setEffects(on){enabled=on;document.body.classList.toggle('effects-off',!on);window.dispatchEvent(new CustomEvent('festive-effects',{detail:on}));$('toggle').setAttribute('aria-pressed',String(on));if(on&&!raf){lastTime=0;raf=requestAnimationFrame(draw);}else if(!on){ctx.clearRect(0,0,w,h);}}
$('toggle').onclick=()=>setEffects(!enabled);
const canvas=$('effects'),ctx=canvas.getContext('2d');
let w=0,h=0,flakes=[],particles=[],burstUntil=0;
function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:w<600?45:86},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.5,v:Math.random()*.5+.2,phase:Math.random()*6.28,opacity:Math.random()*.55+.15}));}
addEventListener('resize',resize);resize();
function firework(x,y){const hue=colors[Math.random()*colors.length|0];for(let i=0;i<64;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.5;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,decay:.009+Math.random()*.012,r:1+Math.random()*1.5,color:hue});}}
function confetti(){if(!enabled||reduce.matches)return;burstUntil=performance.now()+3800;firework(w*.20,h*.30);firework(w*.78,h*.28);firework(w*.53,h*.14);for(let i=0;i<100;i++){particles.push({x:w/2,y:h*.3,vx:(Math.random()-.5)*11,vy:-2-Math.random()*7,life:1,decay:.006+Math.random()*.004,r:2+Math.random()*3,color:colors[i%colors.length],confetti:true});}}
function draw(t){if(!enabled){raf=0;return;} const dt=lastTime?Math.min((t-lastTime)/16.67,3):1;lastTime=t;age+=dt;ctx.clearRect(0,0,w,h);
  if(!document.body.classList.contains('offseason') || $('greeting').open){for(const f of flakes){f.y+=f.v*dt;f.x+=Math.sin(age*.011+f.phase)*.19*dt;if(f.y>h+4){f.y=-4;f.x=Math.random()*w;}ctx.globalAlpha=f.opacity;ctx.fillStyle='#9ac2e3';ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,2*Math.PI);ctx.fill();}}
  if(t<burstUntil && Math.random()<.035*dt)firework(w*(.12+Math.random()*.76),h*(.1+Math.random()*.42));
  for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.confetti?.09:.035)*dt;p.vx*=Math.pow(.985,dt);p.life-=p.decay*dt;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;if(p.confetti){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(age*.09+p.x);ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);ctx.restore();}else{ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}}
  particles=particles.filter(p=>p.life>0);ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
}
if(enabled){raf=requestAnimationFrame(draw);}setEffects(enabled);
let pointer={x:0,y:0,seen:false}; const fine=matchMedia('(pointer:fine)');
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!enabled||!fine.matches||reduce.matches)return;pointer.x=e.clientX;pointer.y=e.clientY;pointer.seen=true;$('cursor').style.transform='translate('+pointer.x+'px,'+pointer.y+'px)';$('cursor').style.opacity='1';},{passive:true});
document.addEventListener('pointerleave',()=>{$('cursor').style.opacity='0';});
const greeting=$('greeting');
function showGreeting(year,preview){if(greeting.open){if(!preview){$('preview-label').hidden=true;dialogPreview=false;}return;}modalYear=year;dialogPreview=preview;$('greeting-year').textContent=year;$('preview-label').hidden=!preview;document.body.classList.add('previewing');greeting.showModal();confetti();}
$('preview').onclick=()=>showGreeting(currentYear,true);
$('close-greeting').onclick=()=>greeting.close();
$('celebrate').onclick=()=>{greeting.close();confetti();};
greeting.addEventListener('close',()=>{document.body.classList.remove('previewing');});
greeting.addEventListener('click',e=>{if(e.target===greeting)greeting.close()});
function rememberGreeting(year){try{if(localStorage.getItem('gkb-newyear-'+year))return false;localStorage.setItem('gkb-newyear-'+year,'shown');return true;}catch{return modalYear!==year||dialogPreview;}}
let priorMode='',lastCountdownBurstSecond=-1;
function tick(now = new Date()){
 const {year,month,day}=getIndianDate(now);
 const celebrating=month===1&&day<=5;
 const festive=celebrating||(month===12&&day>=20);
 const seasonYear=celebrating?year:year+1;currentYear=seasonYear;
 document.body.classList.toggle('offseason',!festive);
 $('copyright').textContent=year;
 $('year-art').textContent=seasonYear;
 const mode=celebrating?'celebrating':festive?'countdown':'offseason';
 if(mode!==priorMode){
  $('season-label').innerHTML=celebrating?'✦ &nbsp; HAPPY NEW YEAR <span id="year-art">'+year+'</span> &nbsp; ✦':'✦ &nbsp; THE COUNTDOWN TO <span id="year-art">'+seasonYear+'</span> &nbsp; ✦';
  $('countdown-title').textContent=celebrating?'Happy New Year '+year+'!':seasonYear+' begins in';
  $('countdown-description').textContent=celebrating?'Wishing you an extraordinary year ahead.':'January 1, '+seasonYear+' · Midnight in India';
  $('countdown').querySelector('.live').innerHTML=celebrating?'✦ &nbsp; A NEW YEAR BEGINS':'<span></span> LIVE COUNTDOWN · IST';
  $('countdown').querySelector('.numbers').hidden=celebrating;
  $('countdown').querySelector('.numbers').style.display=celebrating?'none':'flex';
  document.querySelector('.cursor-santa').textContent=celebrating?'🎉':'🎅';
  priorMode=mode;
 }
 const diff=Math.max(0,Math.ceil((targetFor(seasonYear).getTime()-now.getTime())/1000));
 const vals=[Math.floor(diff/86400),Math.floor(diff%86400/3600),Math.floor(diff%3600/60),diff%60];
 ['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(vals[i]).padStart(2,'0'));
 if(diff>0&&diff<=10&&diff!==lastCountdownBurstSecond&&enabled&&!reduce.matches)window.dispatchEvent(new CustomEvent('countdown-firework',{detail:{second:diff}}));
 lastCountdownBurstSecond=diff<=10?diff:-1;
 if(celebrating&&rememberGreeting(year))showGreeting(year,false);
}
tick();setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
})();
