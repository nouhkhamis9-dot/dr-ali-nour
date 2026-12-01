/* Dr. Ali Nour — site server.
   Serves the customer site at / and the admin panel at /admin, and proxies all
   data access to Supabase. Secrets live only in environment variables. */
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {SUPABASE_URL,SUPABASE_KEY,ADMIN_EMAIL,ADMIN_PASSWORD,SESSION_SECRET}=process.env;
for(const k of ['SUPABASE_URL','SUPABASE_KEY','ADMIN_EMAIL','ADMIN_PASSWORD','SESSION_SECRET'])
  if(!process.env[k]){console.error('missing env var: '+k);process.exit(1)}
const PORT=+(process.env.PORT||3000),PUB=path.join(__dirname,'public');
const SH={apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY};
async function sb(p,o={}){
  const r=await fetch(SUPABASE_URL+p,{method:o.method||'GET',headers:{...SH,'Content-Type':'application/json',...(o.headers||{})},body:o.body});
  const t=await r.text();
  if(!r.ok){const e=new Error(t||r.statusText);e.status=r.status;throw e}
  return t?JSON.parse(t):null}
/* admin session: HMAC-signed cookie, survives restarts */
const sig=v=>crypto.createHmac('sha256',SESSION_SECRET).update(v).digest('base64url');
const COOKIE='dn_sess';
function setSession(res){const p=String(Date.now()+7*864e5);res.setHeader('Set-Cookie',`${COOKIE}=${p}.${sig(p)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${7*86400}; Secure`)}
function clearSession(res){res.setHeader('Set-Cookie',`${COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0; Secure`)}
function authed(req){const m=(req.headers.cookie||'').match(new RegExp(COOKIE+'=([^;]+)'));if(!m)return false;const i=m[1].lastIndexOf('.');if(i<0)return false;const p=m[1].slice(0,i),s=m[1].slice(i+1);return sig(p)===s&&+p>Date.now()}
/* helpers */
const J=(res,code,obj,extra)=>{const b=Buffer.from(JSON.stringify(obj));res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...SEC,...(extra||{})});res.end(b)};
const SEC={'X-Content-Type-Options':'nosniff','X-Frame-Options':'SAMEORIGIN','Referrer-Policy':'strict-origin-when-cross-origin'};
function readBody(req,lim){return new Promise((res,rej)=>{let n=0;const c=[];req.on('data',d=>{n+=d.length;if(n>lim){rej(Object.assign(new Error('too large'),{status:413}));req.destroy()}else c.push(d)});req.on('end',()=>{if(!c.length)return res({});try{res(JSON.parse(Buffer.concat(c).toString()))}catch(e){rej(Object.assign(e,{status:400}))}});req.on('error',rej)})}
const RL=new Map(); // light per-IP throttle for public POSTs
function throttled(req){const ip=(req.headers['x-forwarded-for']||'').split(',')[0].trim()||req.socket.remoteAddress||'?';const now=Date.now();const a=(RL.get(ip)||[]).filter(t=>now-t<600e3);a.push(now);RL.set(ip,a);return a.length>30}
const clean=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n;
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.woff2':'font/woff2','.webp':'image/webp','.ico':'image/x-icon','.json':'application/json'};
function serve(req,res,pn){
  let p=decodeURIComponent(pn);
  if(p==='/')p='/index.html';
  if(p==='/admin'){res.writeHead(301,{Location:'/admin/'});return res.end()}
  if(p==='/admin/')p='/admin/index.html';
  if(p.endsWith('/'))p+='index.html';
  const f=path.normalize(path.join(PUB,p));
  if(!f.startsWith(PUB))return J(res,403,{error:'forbidden'});
  fs.readFile(f,(e,d)=>{if(e)return J(res,404,{error:'not found'});
    const t=MIME[path.extname(f).toLowerCase()]||'application/octet-stream';
    res.writeHead(200,{'Content-Type':t,'Cache-Control':(t.startsWith('text/html')||t.startsWith('text/css')||t.includes('javascript'))?'no-cache':'public,max-age=86400',...SEC});res.end(d)})}
const rowOf=b=>({id:b.id,data:b,bdate:b.date||null,btime:b.time||null,status:'new',created:typeof b.created==='number'?b.created:Date.now()});
http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://x'),pn=u.pathname;
  try{
    if(pn==='/api/health')return J(res,200,{ok:true});
    if(pn==='/api/site'&&req.method==='GET'){
      const r=await sb('/rest/v1/site?id=eq.1&select=data');
      return J(res,200,(r&&r[0]&&r[0].data)||{})}
    if(pn==='/api/slots'&&req.method==='GET'){
      return J(res,200,await sb('/rest/v1/rpc/taken_slots',{method:'POST',body:'{}'}))}
    if(pn==='/api/bookings'&&req.method==='POST'){
      if(throttled(req))return J(res,429,{error:'rate limited'});
      const {b}=await readBody(req,100e3);
      if(!b||typeof b!=='object'||!clean(b.id,40)||!/^[a-z0-9]+$/i.test(b.id))return J(res,400,{error:'bad booking'});
      if(!clean(b.name,100)||!clean(b.phone,30))return J(res,400,{error:'missing fields'});
      if(b.date&&!(/^\d{4}-\d{2}-\d{2}$/.test(b.date)&&/^\d{2}:\d{2}$/.test(b.time||'')))return J(res,400,{error:'bad slot'});
      const row=rowOf(b);row.data={...b,status:'new'};
      try{await sb('/rest/v1/bookings',{method:'POST',body:JSON.stringify(row),headers:{Prefer:'return=minimal'}})}
      catch(e){if(String(e.message).includes('23505'))return J(res,409,{error:'taken'});throw e}
      return J(res,200,{ok:true})}
    if(pn==='/api/admin/login'&&req.method==='POST'){
      const {email,password}=await readBody(req,10e3);
      const ok=typeof email==='string'&&typeof password==='string'
        &&crypto.timingSafeEqual(Buffer.from(email.padEnd(200)),Buffer.from(String(ADMIN_EMAIL).padEnd(200)))
        &&crypto.timingSafeEqual(Buffer.from(password.padEnd(200)),Buffer.from(String(ADMIN_PASSWORD).padEnd(200)));
      if(!ok)return J(res,401,{error:'bad credentials'});
      setSession(res);return J(res,200,{ok:true})}
    if(pn==='/api/admin/logout'&&req.method==='POST'){clearSession(res);return J(res,200,{ok:true})}
    if(pn.startsWith('/api/admin/')){
      if(!authed(req))return J(res,401,{error:'auth'});
      if(pn==='/api/admin/me')return J(res,200,{ok:true});
      if(pn==='/api/admin/bookings'&&req.method==='GET'){
        const r=await sb('/rest/v1/bookings?select=data,status&order=created.desc');
        return J(res,200,r.map(x=>({...x.data,status:x.status})))}
      if(pn==='/api/admin/site'&&req.method==='POST'){
        const {data}=await readBody(req,3e6);
        if(!data||typeof data!=='object')return J(res,400,{error:'bad data'});
        await sb('/rest/v1/site?on_conflict=id',{method:'POST',body:JSON.stringify({id:1,data,updated_at:new Date().toISOString()}),headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
        return J(res,200,{ok:true})}
      if(pn==='/api/admin/bookings-upsert'&&req.method==='POST'){
        const {rows}=await readBody(req,1e6);
        if(!Array.isArray(rows)||rows.some(r=>!r||!clean(r.id,40)||typeof r.data!=='object'))return J(res,400,{error:'bad rows'});
        if(rows.length)await sb('/rest/v1/bookings?on_conflict=id',{method:'POST',body:JSON.stringify(rows),headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
        return J(res,200,{ok:true})}
      if(pn==='/api/admin/booking-delete'&&req.method==='POST'){
        const {id}=await readBody(req,10e3);
        if(!clean(id,40))return J(res,400,{error:'bad id'});
        await sb('/rest/v1/bookings?id=eq.'+encodeURIComponent(id),{method:'DELETE'});
        return J(res,200,{ok:true})}
      if(pn==='/api/admin/upload'&&req.method==='POST'){
        const {data64}=await readBody(req,9e6);
        if(!clean(data64,8e6))return J(res,400,{error:'bad image'});
        const buf=Buffer.from(data64,'base64');
        if(buf.length>6e6||buf.length<200)return J(res,400,{error:'bad image size'});
        const p='u/'+Date.now().toString(36)+crypto.randomBytes(3).toString('hex')+'.jpg';
        const r=await fetch(SUPABASE_URL+'/storage/v1/object/img/'+p,{method:'POST',headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY,'Content-Type':'image/jpeg','x-upsert':'true'},body:buf});
        if(!r.ok)throw new Error('storage: '+await r.text());
        return J(res,200,{url:SUPABASE_URL+'/storage/v1/object/public/img/'+p})}
      return J(res,404,{error:'not found'})}
    if(pn.startsWith('/api/'))return J(res,404,{error:'not found'});
    if(req.method!=='GET'&&req.method!=='HEAD')return J(res,405,{error:'method'});
    return serve(req,res,pn);
  }catch(e){console.error(pn,e.status||'',String(e.message).slice(0,300));return J(res,e.status===413?413:500,{error:'server'})}
}).listen(PORT,()=>console.log('listening on '+PORT));
