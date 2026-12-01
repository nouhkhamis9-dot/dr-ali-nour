/* Data layer: talks to this site's own Node server (/api). The server holds the
   Supabase keys; nothing secret ships to the browser. */
const DEFAULTS={
 settings:{whatsapp:'',phoneShow:'01X XXXX XXXX',address:'أسيوط - مصر',hours:'من 10 صباحا إلى 9 مساء',start:'10:00',end:'21:00',step:60,closed:[5],days:14,facebook:'',followers:'80K'},
 home:{tag:'أسيوط - لياقة وعلاج طبيعي',a:'جسمك يستاهل',accent:'علاج حقيقي',b:'مش مسكنات',sub:'ماساج علاجي، علاج طبيعي، حجامة وحمام مغربي مع الأستاذ الدكتور علي نور. أسعار معلنة، وحجز في دقيقة.',btn1:'احجز جلستك',btn2:'شوف الأسعار',chip3:'أستاذ التدريب الرياضي',galTitle:'شوف جلسات العلاج',ctaTitle:'جاهز تبدأ؟ احجز جلستك دلوقتي',ctaSub:'الحجز بيوصل على واتساب'},
 services:[
  {id:'s1',ic:'a',name:'ماساج علاجي',desc:'جلسة لتخفيف الشد العضلي والآلام',price:250,dur:60,img:'img/massage.jpg',pub:true},
  {id:'s2',ic:'b',name:'ماساج تايلاندي',desc:'تمدد وضغط لاسترخاء كامل للجسم',price:400,dur:90,img:'img/thai.jpg',pub:true},
  {id:'s3',ic:'c',name:'حجامة',desc:'جلسة حجامة بأدوات معقمة',price:150,dur:40,img:'img/cupping.jpg',pub:true},
  {id:'s4',ic:'d',name:'حمام مغربي',desc:'تنظيف وتقشير وتدليك',price:300,dur:75,img:'img/stones.jpg',pub:true},
  {id:'s5',ic:'e',name:'علاج طبيعي',desc:'تقييم وخطة علاج للإصابات',price:200,dur:45,img:'img/physio.jpg',pub:true},
  {id:'s6',ic:'f',name:'باقات العرايس',desc:'باقة متكاملة قبل الفرح',price:900,dur:0,img:'img/spa.jpg',pub:true}],
 courses:[
  {id:'c1',name:'ماساج',price:1000,hours:'20 ساعة',img:'img/massage2b.jpg',pts:['تدريب عملي','شهادة بعد الانتهاء','مقاعد محدودة'],pub:true},
  {id:'c2',name:'حجامة',price:800,hours:'12 ساعة',img:'img/cupping3.jpg',pts:['تدريب عملي','شهادة بعد الانتهاء','مقاعد محدودة'],pub:true},
  {id:'c3',name:'كينزيولوجي',price:1000,hours:'16 ساعة',img:'img/kinesio.jpg',pts:['تدريب عملي','شهادة بعد الانتهاء','مقاعد محدودة'],pub:true}],
 gallery:[
  {id:'g1',img:'img/massage.jpg',cap:'ماساج علاجي',cat:'ماساج',pub:true},
  {id:'g2',img:'img/cupping2.jpg',cap:'جلسة حجامة',cat:'حجامة',pub:true},
  {id:'g3',img:'img/physio.jpg',cap:'علاج طبيعي',cat:'علاج طبيعي',pub:true},
  {id:'g4',img:'img/stones.jpg',cap:'ماساج بالأحجار',cat:'ماساج',pub:true},
  {id:'g5',img:'img/trainer.jpg',cap:'تدريب ولياقة',cat:'لياقة',pub:true},
  {id:'g6',img:'img/cupping4.jpg',cap:'حجامة',cat:'حجامة',pub:true},
  {id:'g7',img:'img/stretch.jpg',cap:'تمارين إطالة',cat:'لياقة',pub:true},
  {id:'g8',img:'img/sportsm.jpg',cap:'ماساج رياضي',cat:'ماساج',pub:true},
  {id:'g9',img:'img/physio3.jpg',cap:'تأهيل إصابات',cat:'علاج طبيعي',pub:true},
  {id:'g10',img:'img/thai.jpg',cap:'ماساج تايلاندي',cat:'ماساج',pub:true}],
 about:{tag:'تعرّف على الدكتور',h1:'أ.د. علي نور',h1b:'علم الحركة في خدمة جسمك',sub:'أستاذ التدريب الرياضي وعلوم الحركة بكلية علوم الرياضة جامعة أسيوط، واستشاري الاستشفاء والإصابات والتأهيل الرياضي.',
  credsTitle:'خبرة أكاديمية وعملية',creds:[{k:'PROF.',t:'أستاذ التدريب الرياضي وعلوم الحركة',d:'بكلية علوم الرياضة، جامعة أسيوط'},{k:'REHAB',t:'استشاري الاستشفاء والإصابات',d:'والتأهيل الرياضي'},{k:'FIT',t:'المدير الفني لمركز اللياقة البدنية',d:'بكلية علوم الرياضة، جامعة أسيوط'}],
  who:'الدكتور علي نور',whoP:['أ.د. علي نور أستاذ التدريب الرياضي وعلوم الحركة بجامعة أسيوط، ويعمل في مجال الإصابات والتأهيل الرياضي.','بيقدم ماساج علاجي، علاج طبيعي، حجامة، وحمام مغربي، وكمان كورسات قصيرة بشهادات لمن يريد تعلم المهنة.'],whoImg:'img/rehab.jpg',
  stepsTitle:'إزاي بنشتغل معاك',steps:[{t:'تقييم',d:'نفهم حالتك ومكان الألم قبل أي جلسة.'},{t:'علاج',d:'جلسات مناسبة لحالتك، من ماساج وعلاج طبيعي وغيرها.'},{t:'متابعة',d:'نتابع تحسنك ونعدل الخطة معاك.'}],
  show:{creds:true,who:true,steps:true,cta:true}},
 bookings:[]
};
const clone=o=>JSON.parse(JSON.stringify(o));
function merge(d,s){for(const k in s){if(s[k]&&typeof s[k]==='object'&&!Array.isArray(s[k])&&d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k]))merge(d[k],s[k]);else d[k]=s[k]}return d}
const api={
 async req(path,o={}){
  const r=await fetch(path,{method:o.method||'GET',headers:o.body?{'Content-Type':'application/json'}:undefined,body:o.body,credentials:'same-origin'});
  const t=await r.text();
  if(!r.ok){const e=new Error(t||r.statusText);e.status=r.status;throw e}
  return t?JSON.parse(t):null}
};
let CACHE=null,QUEUE=Promise.resolve(),AUTH=false;
const rowOf=b=>({id:b.id,data:b,bdate:b.date||null,btime:b.time||null,status:b.status||'new',created:b.created||Date.now()});
const Store={
 load(){return merge(clone(DEFAULTS),clone(CACHE||{}))},
 async init(){
  try{CACHE=await api.req('/api/site')}catch(e){CACHE=CACHE||{}}
  if(window.IS_ADMIN){try{await api.req('/api/admin/me');AUTH=true;await Store.pull()}catch(e){AUTH=false}}
  else{try{const t=await api.req('/api/slots');CACHE.bookings=t.map((x,i)=>({id:'t'+i,date:x.bdate,time:x.btime,status:'new'}))}catch(e){CACHE.bookings=[]}}
 },
 async pull(){CACHE.bookings=await api.req('/api/admin/bookings')},
 /* customer: send a booking or message. Fails with .status 409 when the slot was just taken */
 async addBooking(b){await api.req('/api/bookings',{method:'POST',body:JSON.stringify({b})})},
 async refreshSlots(){const t=await api.req('/api/slots');CACHE.bookings=t.map((x,i)=>({id:'t'+i,date:x.bdate,time:x.btime,status:'new'}))},
 /* admin auth (server session cookie) */
 authed(){return AUTH},
 async login(email,pw){await api.req('/api/admin/login',{method:'POST',body:JSON.stringify({email,password:pw})});AUTH=true;await Store.pull()},
 async logout(){try{await api.req('/api/admin/logout',{method:'POST',body:'{}'})}catch(e){}AUTH=false},
 /* admin write: updates the in-memory copy now, saves to the server in the background */
 update(fn){
  const old=Store.load(),d=Store.load();fn(d);CACHE=d;
  const {bookings:ob,...oc}=old,{bookings:nb,...nc}=d;
  QUEUE=QUEUE.then(async()=>{
   try{
    if(JSON.stringify(oc)!==JSON.stringify(nc))await api.req('/api/admin/site',{method:'POST',body:JSON.stringify({data:nc})});
    const om=new Map(ob.map(b=>[b.id,JSON.stringify(b)])),nm=new Map(nb.map(b=>[b.id,b]));
    const up=nb.filter(b=>om.get(b.id)!==JSON.stringify(b));
    if(up.length)await api.req('/api/admin/bookings-upsert',{method:'POST',body:JSON.stringify({rows:up.map(rowOf)})});
    for(const b of ob)if(!nm.has(b.id))await api.req('/api/admin/booking-delete',{method:'POST',body:JSON.stringify({id:b.id})});
   }catch(e){toast('تعذر الحفظ على الخادم: '+(e.status===401?'انتهت الجلسة، سجّل الدخول من جديد':'تأكد من الإنترنت'),1);if(e.status===401){Store.logout();setTimeout(()=>location.reload(),1500)}}
  });
  return true},
 upload:async blob=>{const data64=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]);fr.onerror=rej;fr.readAsDataURL(blob)});const r=await api.req('/api/admin/upload',{method:'POST',body:JSON.stringify({data64})});return r.url},
 uid(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICO={a:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',b:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',c:'<path d="M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z"/>',d:'<path d="M4 14h16v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM7 14V6a2 2 0 0 1 4 0"/>',e:'<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.500-7 10-7 10z"/>',f:'<path d="M12 3l2.600 5.600 6 .8-4.400 4.200 1.100 6L12 16.700 6.700 19.600l1.100-6L3.400 9.400l6-.8z"/>'};
const fmtDate=(d,o)=>new Intl.DateTimeFormat('ar-EG-u-nu-latn',o||{weekday:'long',day:'numeric',month:'long'}).format(d);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const t12=t=>{let[h,m]=t.split(':').map(Number);const ap=h>=12?'م':'ص';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap};
/* image upload helper: resize in the browser so the saved data stays small */
function readImage(file,max=1000){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const r=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(async b=>{try{res(await Store.upload(b))}catch(e){toast('تعذر رفع الصورة',1);rej(e)}},'image/jpeg',.82)};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
function toast(m,bad){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.className='show'+(bad?' bad':'');clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2600)}
/* theme */
(function(){let th=null;try{th=localStorage.getItem('th')}catch(e){}document.documentElement.dataset.theme=new URLSearchParams(location.search).get('theme')||th||'light'})();
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('th',t)}catch(e){}}
/* Silk-cloth theme wipe, matching the academy platform: the screen is snapshotted
   into a fixed overlay that keeps the OLD theme (CSS vars re-scope under the
   wrapper's own data-theme), then a curved mask drags it toward the top-right
   corner like a silk cloth, with soft fold ridges and a shadow ahead of the edge.
   Underneath, the page has already flipped and cross-fades (.55s) to the new theme. */
function toggleTheme(){
 var old=document.documentElement.dataset.theme==='dark'?'dark':'light';
 setTheme(old==='dark'?'light':'dark');
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 try{silkWipe(old)}catch(e){}
}
function silkWipe(oldTheme){
 var prev=document.querySelector('.dn-rig');if(prev)prev.remove();
 var W=window.innerWidth,H=window.innerHeight,sy=window.scrollY||0;
 var rig=document.createElement('div');rig.className='dn-rig';rig.setAttribute('aria-hidden','true');
 rig.style.cssText='position:fixed;left:0;top:0;width:'+W+'px;height:'+H+'px;z-index:9999;pointer-events:none;transform-origin:0 100%;will-change:transform';
 var shadow=document.createElement('div');shadow.style.cssText='position:absolute;inset:0;pointer-events:none';
 var wrap=document.createElement('div');wrap.className='dn-old';wrap.setAttribute('data-theme',oldTheme);wrap.setAttribute('aria-hidden','true');
 wrap.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px;overflow:hidden';
 var st=document.createElement('style');st.textContent='.dn-old,.dn-old *{animation:none!important;transition:none!important;caret-color:transparent!important}';
 var clone=document.body.cloneNode(true);
 clone.querySelectorAll('button,a,input,select,textarea').forEach(function(e){e.setAttribute('tabindex','-1')});
 /* sticky/fixed bars stay where the viewport shows them, not where the document puts them */
 var liveAll=document.body.querySelectorAll('*'),clAll=clone.querySelectorAll('*'),pin=[],i;
 for(i=0;i<liveAll.length;i++){var pp=getComputedStyle(liveAll[i]).position;if(pp==='sticky'||pp==='fixed')pin.push(i)}
 pin.forEach(function(i){var r=liveAll[i].getBoundingClientRect(),c=clAll[i];c.style.position='absolute';c.style.top=(r.top+sy)+'px';c.style.left=r.left+'px';c.style.width=r.width+'px';c.style.height=r.height+'px';c.style.margin='0'});
 clone.style.transform='translateY('+(-sy)+'px)';clone.style.width='100%';
 var liveC=document.body.querySelectorAll('canvas'),clC=clone.querySelectorAll('canvas');
 for(i=0;i<clC.length;i++){var lc=liveC[i];if(!lc)continue;clC[i].width=lc.width;clC[i].height=lc.height;try{clC[i].getContext('2d').drawImage(lc,0,0)}catch(e){}}
 var pleat=document.createElement('div');pleat.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:9';
 var pleat2=document.createElement('div');pleat2.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:9';
 wrap.appendChild(st);wrap.appendChild(clone);wrap.appendChild(pleat);wrap.appendChild(pleat2);
 rig.appendChild(shadow);rig.appendChild(wrap);document.body.appendChild(rig);
 /* Cloth geometry (as the academy site): grip far up-right, trailing edge a gently
    curved arc; folds are two families of soft radial ridges, tinted to the brand. */
 var ANG=40*Math.PI/180,ux=Math.sin(ANG),uy=-Math.cos(ANG);
 var L=Math.abs(W*ux)+Math.abs(H*uy);
 var CX=ux*L*1.6,CY=H+uy*L*1.6;
 var corners=[[0,0],[W,0],[0,H],[W,H]].map(function(c){return Math.hypot(c[0]-CX,c[1]-CY)});
 var dmin=Math.min.apply(null,corners),dmax=Math.max.apply(null,corners);
 var FW=L*0.10,R0=dmin-FW-4,R1=dmax+4;
 var kk=[.024,.057,.099,.15,.216,.3],ww=[.014,.018,.022,.028,.034,.04],amp=[1,.9,.8,.68,.56,.44];
 var lat=L*0.3,C2X=CX-uy*lat,C2Y=CY+ux*lat;
 function ridges(cx,cy,rm,sc,env,tilt){
  var st2=[],j,rho,w,a;
  for(j=0;j<kk.length;j++){
   rho=rm+kk[j]*L*(1+tilt*0.6);w=ww[j]*L;a=amp[j]*env*sc;
   st2.push(['rgba(0,0,0,0)',rho-w],['rgba(46,18,4,'+(0.20*a).toFixed(3)+')',rho-w*0.25],['rgba(255,255,255,'+(0.17*a).toFixed(3)+')',rho+w*0.35],['rgba(255,255,255,0)',rho+w]);
  }
  return 'radial-gradient(circle at '+cx.toFixed(1)+'px '+cy.toFixed(1)+'px,'+st2.map(function(x){return x[0]+' '+x[1].toFixed(1)+'px'}).join(',')+')';
 }
 function sstep(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
 function ease(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2}
 function render(q){
  var r0=R0+(R1-R0)*q,rm=r0+FW*0.5;
  var g='radial-gradient(circle at '+CX.toFixed(1)+'px '+CY.toFixed(1)+'px,rgba(0,0,0,0) '+r0.toFixed(1)+'px,rgba(0,0,0,.5) '+(r0+FW*0.45).toFixed(1)+'px,#000 '+(r0+FW).toFixed(1)+'px)';
  wrap.style.webkitMaskImage=g;wrap.style.maskImage=g;
  var s=1-0.36*Math.pow(q,1.6),k=s-1;
  rig.style.transform='matrix('+(1+k*ux*ux).toFixed(5)+','+(k*ux*uy).toFixed(5)+','+(k*ux*uy).toFixed(5)+','+(1+k*uy*uy).toFixed(5)+',0,0)';
  var env=sstep(0.02,0.14,q)*(1-sstep(0.93,1,q))*(1+1.1*(1-s)/0.36);
  pleat.style.backgroundImage=ridges(CX,CY,rm,1,env,0);
  pleat2.style.backgroundImage=ridges(C2X,C2Y,Math.hypot(rm,lat),0.55,env,0.35);
  var sa=0.30*sstep(0.02,0.12,q)*(1-sstep(0.9,1,q));
  shadow.style.background='radial-gradient(circle at '+CX.toFixed(1)+'px '+CY.toFixed(1)+'px,rgba(40,14,2,0) '+(rm-FW*0.5-L*0.2).toFixed(1)+'px,rgba(40,14,2,'+sa.toFixed(3)+') '+(rm-FW*0.1).toFixed(1)+'px,rgba(40,14,2,'+sa.toFixed(3)+') '+(rm+FW).toFixed(1)+'px)';
 }
 var DUR=2800,t0=null;
 render(0);
 function frame(now){
  if(t0===null)t0=now;
  var p=Math.min(1,(now-t0)/DUR),q=ease(Math.pow(p,1.1));
  render(q);
  if(p<1){requestAnimationFrame(frame)}else{rig.remove()}
 }
 requestAnimationFrame(frame);
}
const TG='<button class="tg tgx" aria-label="theme" onclick="toggleTheme()"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg></button>';
