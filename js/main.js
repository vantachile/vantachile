(()=>{
'use strict';
/* false = animations ALWAYS play (even if the OS has "reduce animations" on - the usual reason a PC showed none).
   true  = respect the OS accessibility setting and show a static page for those visitors. */
const OBEY_REDUCED_MOTION=false;
const $=(s,e=document)=>e.querySelector(s),RM=OBEY_REDUCED_MOTION&&matchMedia('(prefers-reduced-motion:reduce)').matches,body=document.body,
esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
P=window.PROJECTS||[],J=window.JOURNEY||[],S=window.SKILLS||[];
if(RM)document.documentElement.classList.add('rm');
/* run f once the tab is actually on screen (background tabs pause animations, the intro would be skipped) */
const whenVisible=(f,max=15000)=>{let d=0;const run=()=>{if(d)return;d=1;document.removeEventListener('visibilitychange',chk);f()},chk=()=>{if(!document.hidden)run()};if(!document.hidden)return run();document.addEventListener('visibilitychange',chk);setTimeout(run,max)};

/* ROCKET INTRO: controlled 4.2s descent, percent tied to altitude, hard 9s fallback */
function intro(done){
 const box=$('#intro'),cv=$('#rk'),pc=$('#pct');let fin=0;
 const end=()=>{if(fin)return;fin=1;box.classList.add('out');setTimeout(()=>{box.remove();done()},RM?0:900)};
 setTimeout(end,9000);
 if(RM){pc.textContent='100%';return end()}
 try{
  const x=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let W,H;
  const rs=()=>{W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr};rs();addEventListener('resize',rs);
  const st=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()*1.6+.3,Math.random()*6]);
  let ps=[],t0=0,boom=0,flash=0,ring=0;
  const blast=t=>{boom=t;flash=1;for(let i=0;i<160;i++){const a=Math.random()*6.283,v=(Math.random()*9+2)*dpr;ps.push({x:W/2,y:H*.82,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-3*dpr,l:1,r:(Math.random()*3+1)*dpr,c:Math.random()<.35?'198,255,0':'235,235,235',g:1})}};
  const loop=t=>{
   if(fin)return;if(!t0)t0=t;
   const k=Math.min((t-t0)/4200,1),e=k*k*(3-2*k)*.35+k*.65,gy=H*.82,cy=-H*.12+(gy-60*dpr+H*.12)*e;
   pc.textContent=Math.round(k*100)+'%';
   x.fillStyle='#000';x.fillRect(0,0,W,H);
   st.forEach(s=>{x.fillStyle='rgba(255,255,255,'+(.3+.5*Math.abs(Math.sin(t/700+s[3])))+')';x.fillRect(s[0]*W,s[1]*H*.8,s[2]*dpr,s[2]*dpr)});
   x.fillStyle='#16171a';x.fillRect(0,gy,W,H-gy);x.fillStyle='#c9ccd1';x.fillRect(0,gy,W,dpr);
   if(!boom){
    for(let i=0;i<2;i++)ps.push({x:W/2+(Math.random()-.5)*14*dpr,y:cy-52*dpr,vx:(Math.random()-.5)*dpr,vy:-Math.random()*1.2*dpr,l:1,r:(Math.random()*7+4)*dpr,c:'160,165,172',g:0});
    x.save();x.translate(W/2,cy);x.scale(dpr,dpr);
    x.fillStyle='#c6ff00';x.beginPath();x.moveTo(-9,-42);x.lineTo(9,-42);x.lineTo(0,-66-Math.random()*26);x.fill();
    x.fillStyle='#d9dce1';x.beginPath();x.moveTo(0,60);x.quadraticCurveTo(22,20,18,-42);x.lineTo(-18,-42);x.quadraticCurveTo(-22,20,0,60);x.fill();
    x.fillStyle='#8d9096';x.beginPath();x.moveTo(18,-8);x.lineTo(34,-54);x.lineTo(18,-42);x.moveTo(-18,-8);x.lineTo(-34,-54);x.lineTo(-18,-42);x.fill();
    x.fillStyle='#050505';x.beginPath();x.arc(0,8,7,0,6.3);x.fill();x.restore();
    if(k>=1)blast(t);
   }
   ps=ps.filter(p=>p.l>0);
   ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.l-=p.g?0.016:0.012;if(p.g)p.vy+=.15*dpr;x.fillStyle='rgba('+p.c+','+Math.max(p.l,0)*(p.g?1:.35)+')';x.beginPath();x.arc(p.x,p.y,Math.max(p.r*(p.g?p.l:2-p.l),.1),0,6.3);x.fill()});
   if(boom){ring+=14*dpr;x.strokeStyle='rgba(255,255,255,'+Math.max(1-ring/(W*.6),0)+')';x.lineWidth=3*dpr;x.beginPath();x.ellipse(W/2,gy,ring,ring*.22,0,0,6.3);x.stroke();
    if(flash>0){x.fillStyle='rgba(255,255,255,'+flash+')';x.fillRect(0,0,W,H);flash-=.025}
    if(t-boom>1100)return end()}
   requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
 }catch(e){console.error(e);end()}
}

/* GRAFFITI WALL: stroke draw, fill, then paint speckle */
function wall(){
 const t=$('#tag');t.classList.add('draw');if(RM)return;
 const s=$('#wall'),n='http://www.w3.org/2000/svg';
 for(let i=0;i<50;i++){const c=document.createElementNS(n,'circle');c.setAttribute('cx',Math.random()*1000);c.setAttribute('cy',50+Math.random()*220);c.setAttribute('r',Math.random()*2.4+.4);c.setAttribute('class','dot');c.style.animationDelay=(3+Math.random()*2)+'s';s.append(c)}
}

/* TITLE FIT: scales the big name so it always fits the screen, whatever font the device has (Android has no Impact) */
function fit(){
 const hero=$('#hero'),h=$('h1',hero),s=h&&h.firstElementChild;if(!s)return;let q=0;
 const run=()=>{q=0;h.style.fontSize='100px';
  const cs=getComputedStyle(hero),avail=hero.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),w=s.offsetWidth;
  if(w>0&&avail>0)h.style.fontSize=Math.min(300,Math.floor(avail/w*980)/10)+'px'};
 run();addEventListener('resize',()=>{if(!q){q=1;requestAnimationFrame(run)}});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);
}

function cursor(){
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const c=$('#cur');let x=0,y=0,tx=0,ty=0;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;c.style.opacity=1});
 (function f(){x+=(tx-x)*.2;y+=(ty-y)*.2;c.style.transform='translate('+x+'px,'+y+'px)';requestAnimationFrame(f)})();
 document.addEventListener('pointerover',e=>c.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button'))));
}

/* FLOATING CARDS + ENVELOPE */
function projects(){
 const f=$('#field'),ov=$('#env'),L=$('#ltr'),mail=$('.mail'),d=[];let busy=0;
 P.forEach((p,i)=>{
  const c=document.createElement('button');c.type='button';c.className='card s'+(i%5)+' w'+(i%4);
  c.style.setProperty('--r',((i*37%9)-4)+'deg');c.style.marginTop=(i%3)*26+'px';
  c.innerHTML='<i>'+String(i+1).padStart(2,'0')+'</i><em>'+esc(p.cat)+' · '+esc(p.year)+'</em><h3>'+esc(p.title)+'</h3><p>'+esc(p.blurb)+'</p>';
  c.onclick=()=>show(i,c);f.append(c);d.push(.05+(i%5)*.035);
 });
 const cs=[...f.children];let q=0;
 const par=()=>{q=0;const m=innerHeight/2;cs.forEach((c,i)=>{const r=c.getBoundingClientRect();if(r.bottom<-400||r.top>innerHeight+400)return;const y=-(r.top+r.height/2-(c._y||0)-m)*d[i];c._y=y;c.style.setProperty('--y',y.toFixed(1)+'px')})};
 if(!RM){addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(par)}},{passive:true});addEventListener('resize',par);par()}
 const fill=i=>{
  const p=P[i],n=Math.max(0,Math.min(10,Math.round(p.score||0)));
  L.innerHTML='<button class="x" type="button" aria-label="Close letter">×</button>'+(p.demo?'<small>FICTIONAL DEMO CASE — sample scenario and illustrative feedback, not a real client testimonial</small>':'')+
  '<h3>'+esc(p.title)+'</h3><h4>'+esc(p.cat)+' · '+esc(p.year)+'</h4>'+
  '<h5>How it started</h5><p>'+esc(p.a)+'</p><h5>How I built it</h5><p>'+esc(p.b)+'</p><h5>What changed</h5><p>'+esc(p.c)+'</p>'+
  '<h5>Stack</h5><p>'+esc(p.stack)+'</p><h5>Client</h5><p>'+esc(p.client)+'</p><h5>Review</h5><p><q>'+esc(p.quote)+'</q></p>'+
  '<div class="stars" role="img" aria-label="'+n+' out of 10">'+'★'.repeat(n)+'☆'.repeat(10-n)+' <span>'+n+'/10</span></div>';
  L.scrollTop=0;$('.x',L).onclick=close;
 };
 function show(i,c){
  if(busy)return;busy=1;fill(i);
  const r=c.getBoundingClientRect(),g=c.cloneNode(true);g.classList.add('ghost');
  Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0});
  document.body.append(g);ov.classList.add('dim');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.transform='translate('+(innerWidth/2-r.left-r.width/2)+'px,'+(innerHeight/2-r.top-r.height/2)+'px) scale(1.25)'}));
  setTimeout(()=>{g.style.opacity=0;ov.classList.add('show');mail.focus()},RM?0:700);
  setTimeout(()=>g.remove(),1300);
 }
 function close(){
  ov.classList.remove('read');
  setTimeout(()=>{ov.classList.remove('opened','show','dim');busy=0},RM?0:650);
 }
 mail.onclick=()=>{ov.classList.add('opened');setTimeout(()=>{ov.classList.add('read');const x=$('.x',L);if(x)x.focus()},RM?0:750)};
 ov.addEventListener('click',e=>{if(e.target===ov&&ov.classList.contains('read'))close()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&busy&&ov.classList.contains('dim'))close()});
}

/* SCROLL UNROLL */
function journey(){
 const w=$('#paper'),sc=$('#scr');
 w.innerHTML=J.map((j,i)=>'<article class="ch"><b>'+String(i+1).padStart(2,'0')+'</b><div><h3>'+esc(j[0])+'</h3><p>'+esc(j[1])+'</p>'+(j[2]?'<ul>'+j[2].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'</div></article>').join('');
 const cs=[...w.children];let q=0;
 const upd=()=>{
  q=0;const r=sc.getBoundingClientRect(),p=RM?1:Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(r.height+innerHeight*.1)));
  sc.style.setProperty('--p',p.toFixed(3));
  cs.forEach(c=>c.classList.toggle('on',RM||c.offsetTop<p*sc.offsetHeight-60));
  body.classList.toggle('aged',r.top<innerHeight*.6&&r.bottom>innerHeight*.2);
 };
 addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
}

function skills(){
 const u=$('#sk');
 u.innerHTML=S.map((s,i)=>'<li><button type="button" aria-expanded="false"><span>'+esc(s[0])+'</span><small>'+String(i+1).padStart(2,'0')+'</small></button><p>'+esc(s[1])+'</p></li>').join('');
 const set=li=>[...u.children].forEach(l=>{const on=l===li&&!l.classList.contains('on');l.classList.toggle('on',on);$('button',l).setAttribute('aria-expanded',on)});
 const hov=matchMedia('(hover:hover)').matches;
 [...u.children].forEach(l=>{$('button',l).onclick=()=>set(l);if(hov)l.onmouseenter=()=>{if(!l.classList.contains('on'))set(l)}});
}

[fit,cursor,projects,journey,skills].forEach(f=>{try{f()}catch(e){console.error(e)}});
const go=()=>{body.classList.remove('pre');wall()};
whenVisible(()=>{try{intro(go)}catch(e){console.error(e);const i=$('#intro');if(i)i.remove();go()}});
})();
