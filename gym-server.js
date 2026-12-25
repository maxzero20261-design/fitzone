#!/usr/bin/env node
/* خادم الجيم المرجعي لتطبيق كوتش — بدون مكتبات (Node 18+)
   تشغيل:  ADMIN_TOKEN=سر-قوي GYM_NAME="جيم النيل" PUBLIC_APP=https://app.example.com \
           LAN_URL=http://192.168.1.10:8787 NET_URL=https://gym.example.com node gym-server.js
   - الأعضاء بياخدوا لينك تفعيل (#gym=...) يتحول لـ QR تطبعه أو تبعته.
   - التطبيق بيعرض QR بيتجدد كل 30 ثانية: COACH1:<code>:<window>:<mac>  والبوابة بتتحقق عبر POST /admin/verify.
   - النقاط بتتبعت من الجهاز ومبتتحققش منها (نفس مبدأ الدوري)، والسيرفر بيحط حدود قصوى بس.
   - الأرينا: ألعاب جماعية لحظية (سباق تكرارات / تحدي ثبات / فرق) على شبكة الجيم، والسيرفر هو الحكم. */
const http=require("http"),fs=require("fs"),crypto=require("crypto");
const E=process.env,PORT=+E.PORT||8787,ADMIN=E.ADMIN_TOKEN||"",GYM=E.GYM_NAME||"الجيم",APP=E.PUBLIC_APP||"",DBF=E.DB_FILE||"gym-data.json",U1=E.LAN_URL||"",U2=E.NET_URL||"";
if(!ADMIN||ADMIN.length<8){console.error("لازم ADMIN_TOKEN (8 حروف على الأقل)");process.exit(1)}
let db={members:{}};try{db=JSON.parse(fs.readFileSync(DBF,"utf8"))}catch(e){}
const save=()=>fs.writeFileSync(DBF,JSON.stringify(db));
const b64u=b=>Buffer.from(b).toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const rnd=n=>b64u(crypto.randomBytes(n));
const eq=(a,b)=>{a=Buffer.from(String(a));b=Buffer.from(String(b));return a.length===b.length&&crypto.timingSafeEqual(a,b)};
const pub=c=>crypto.createHash("sha256").update(c).digest("hex").slice(0,8);
const hits=new Map();
function limited(ip,k,ms){const key=ip+k,t=Date.now();if(t-(hits.get(key)||0)<ms)return true;hits.set(key,t);if(hits.size>5000)hits.clear();return false}
function send(res,code,obj){res.writeHead(code,{"Content-Type":"application/json; charset=utf-8","Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Allow-Methods":"GET,POST,DELETE,OPTIONS","Access-Control-Allow-Private-Network":"true","Cache-Control":"no-store"});res.end(JSON.stringify(obj))}
function body(req){return new Promise((ok,no)=>{let s="";req.on("data",d=>{s+=d;if(s.length>4096){no(new Error("big"));req.destroy()}});req.on("end",()=>{try{ok(s?JSON.parse(s):{})}catch(e){no(e)}})})}
const bearer=req=>(req.headers.authorization||"").replace(/^Bearer\s+/i,"");
const member=req=>{const t=bearer(req);return t&&Object.values(db.members).find(m=>eq(m.tok,t))};
const isAdmin=req=>eq(bearer(req),ADMIN);
function mac(tok,code,w){return crypto.createHmac("sha256",tok).update(code+":"+w).digest("hex").slice(0,10)}

/* ===== الأرينا: ألعاب جماعية على شبكة الجيم (نقطة الاتصال) =====
   - الغرف في الذاكرة بس (مش بتتخزن)، والنقاط بتتحفظ في ملف الجيم.
   - السيرفر هو الحكم: بيحسب الوقت وبيحط حدود على التقدّم (مفيش غش بالأرقام الكبيرة). */
/* تقديم التطبيق نفسه من سيرفر الجيم (اختياري): STATIC_DIR=/path/to/app
   بيخلّي الأعضاء يفتحوا التطبيق من واي فاي الجيم (http://192.168.x.x:8787) من غير إنترنت.
   ملحوظة: من غير https المتصفح بيمنع الميكروفون والـservice worker، فالعدّ بالصوت مش هيشتغل على العنوان ده. */
const STATIC=E.STATIC_DIR?require("path").resolve(E.STATIC_DIR):"",MIME={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".png":"image/png",".woff2":"font/woff2",".svg":"image/svg+xml",".css":"text/css; charset=utf-8"};
function serveStatic(req,res,p){if(!STATIC||req.method!=="GET")return false;const path=require("path");let rel;try{rel=decodeURIComponent(p)}catch(e){return false}
  if(rel==="/")rel="/index.html";if(!/^\/(index\.html|en\.js|sw\.js|manifest\.json|apple-touch-icon\.png|icon-[\w-]+\.png|fonts\/[\w.-]+\.woff2)$/.test(rel))return false;
  const f=path.resolve(STATIC,"."+rel);if(f!==STATIC&&!f.startsWith(STATIC+path.sep))return false;
  try{const st=fs.statSync(f);if(!st.isFile())return false;res.writeHead(200,{"Content-Type":MIME[path.extname(f).toLowerCase()]||"application/octet-stream","Cache-Control":"no-cache","Content-Length":st.size});fs.createReadStream(f).pipe(res);return true}catch(e){return false}}
const GAMES=new Map(),GTYPES={reps:{max:180000,cap:3},hold:{max:300000,cap:1}};
const gnow=()=>Date.now();
function gcode(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ";let c;do{c="";for(let i=0;i<4;i++)c+=A[crypto.randomInt(A.length)]}while(GAMES.has(c));return c}
function gstate(g){
  const t=gnow();
  if(g.status==="countdown"&&t>=g.startAt)g.status="live";
  if(g.status==="live"){const all=g.players.length&&g.players.every(p=>p.done);if(all||t>=g.startAt+g.max)gend(g)}
  return g}
function gend(g){
  if(g.status==="ended")return;g.status="ended";g.endedAt=gnow();
  const key=p=>g.type==="reps"?[-(p.done&&p.v>=g.target?1:0),p.done&&p.v>=g.target?p.ft:1e12,-p.v]:[-p.v];
  const cmp=(a,b)=>{const x=key(a),y=key(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]-y[i];return 0};
  g.players.sort(cmp);
  if(g.teams){g.tot=[0,0];g.players.forEach(p=>{g.tot[p.team]+=p.v});g.win=g.tot[0]===g.tot[1]?-1:(g.tot[0]>g.tot[1]?0:1)}
  g.players.forEach((p,i)=>{
    const m=db.members[p.code];if(!m)return;
    let pts=p.v>0?5:0;
    if(g.teams){if(g.win===p.team&&p.v>0)pts=25}
    else if(p.v>0)pts=[30,20,10][i]||5;
    p.pts=pts;m.arena=m.arena||{};const a=m.arena[g.w]=m.arena[g.w]||{p:0,g:0,w:0};
    a.p+=pts;a.g++;if(pts>=25||(!g.teams&&i===0&&p.v>0))a.w++;
  });save();
}
function gview(g,me){
  gstate(g);const t=gnow();
  return {id:g.id,type:g.type,title:g.title,target:g.target,teams:g.teams,status:g.status,startAt:g.startAt||0,max:g.max,now:t,host:g.host===me.code?1:0,
    tot:g.tot||null,win:g.win==null?null:g.win,
    players:g.players.map((p,i)=>({id:pub(p.code),n:p.n,e:p.e,team:p.team,v:p.v,done:p.done?1:0,ft:p.ft||0,pts:p.pts||0,me:p.code===me.code?1:0}))}
}
function gclean(){const t=gnow();for(const [k,g] of GAMES){if(t-g.created>45*60000||(g.status==="ended"&&t-g.endedAt>5*60000))GAMES.delete(k)}}
const lim=new Map();
function plimit(code,ms){const t=gnow();if(t-(lim.get(code)||0)<ms)return true;lim.set(code,t);if(lim.size>2000)lim.clear();return false}
async function arena(req,res,u,p,m){
  gclean();const mm=/^\/api\/v1\/arena\/([A-Z]{4})(?:\/(join|leave|start|progress))?$/.exec(p);
  if(p==="/api/v1/arena/new"&&req.method==="POST"){
    if(plimit(m.code+"n",1500))return send(res,429,{error:"slow"});
    const b=await body(req),type=GTYPES[b.type]?b.type:"reps";
    if(GAMES.size>=30)return send(res,429,{error:"full"});
    if([...GAMES.values()].some(g=>g.host===m.code&&g.status!=="ended"))return send(res,409,{error:"hosting"});
    const g={id:gcode(),type,title:String(b.title||"").slice(0,30)||"تحدي",target:type==="reps"?Math.max(3,Math.min(200,Math.floor(+b.target)||20)):0,teams:b.teams?1:0,
      status:"lobby",created:gnow(),startAt:0,max:GTYPES[type].max,host:m.code,w:/^\d{4}-\d{2}-\d{2}$/.test(b.w||"")?b.w:"",players:[]};
    g.players.push({code:m.code,n:String(b.n||m.name||"عضو").slice(0,20),e:String(b.e||"💪").slice(0,4),team:0,v:0,done:0,ft:0});
    GAMES.set(g.id,g);return send(res,200,{id:g.id});
  }
  if(p==="/api/v1/arena/list")return send(res,200,{now:gnow(),games:[...GAMES.values()].map(g=>gstate(g)).filter(g=>g.status!=="ended").map(g=>({id:g.id,type:g.type,title:g.title,target:g.target,teams:g.teams,status:g.status,n:g.players.length,host:g.players[0]&&g.players[0].n}))});
  if(p==="/api/v1/arena/board"){
    const w=u.searchParams.get("w")||"",rows=[];
    for(const mb of Object.values(db.members)){const a=(mb.arena||{})[w];if(a)rows.push({id:pub(mb.code),n:(mb.scores&&mb.scores[w]&&mb.scores[w].n)||mb.name||"عضو",e:(mb.scores&&mb.scores[w]&&mb.scores[w].e)||"💪",p:a.p,g:a.g,w:a.w,me:mb.code===m.code?1:0})}
    rows.sort((a,b)=>b.p-a.p||b.w-a.w);return send(res,200,{rows:rows.slice(0,30),now:gnow()});
  }
  if(!mm)return send(res,404,{error:"nf"});
  const g=GAMES.get(mm[1]);if(!g)return send(res,404,{error:"gone"});gstate(g);
  const act=mm[2],me=g.players.find(x=>x.code===m.code);
  if(!act&&req.method==="GET")return send(res,200,gview(g,m));
  if(act==="join"&&req.method==="POST"){
    if(g.status!=="lobby")return send(res,409,{error:"started"});
    if(!me){if(g.players.length>=12)return send(res,409,{error:"full"});const b=await body(req);
      const n0=g.players.filter(x=>x.team===0).length,n1=g.players.length-n0;
      g.players.push({code:m.code,n:String(b.n||m.name||"عضو").slice(0,20),e:String(b.e||"💪").slice(0,4),team:g.teams?(n0<=n1?0:1):0,v:0,done:0,ft:0})}
    return send(res,200,gview(g,m));
  }
  if(act==="leave"&&req.method==="POST"){
    if(g.status==="lobby"||g.status==="ended"){g.players=g.players.filter(x=>x.code!==m.code);if(!g.players.length)GAMES.delete(g.id);else if(g.host===m.code)g.host=g.players[0].code}
    return send(res,200,{ok:1});
  }
  if(act==="start"&&req.method==="POST"){
    if(g.host!==m.code)return send(res,403,{error:"host"});if(g.status!=="lobby")return send(res,409,{error:"started"});
    g.status="countdown";g.startAt=gnow()+5000;return send(res,200,gview(g,m));
  }
  if(act==="progress"&&req.method==="POST"){
    if(!me)return send(res,403,{error:"notin"});
    if(plimit(m.code+"p",120))return send(res,429,{error:"slow"});
    if(g.status!=="live")return send(res,200,gview(g,m));
    const b=await body(req),el=(gnow()-g.startAt)/1000;
    if(!me.done){
      let v=Math.max(0,Math.floor(+b.v)||0);
      if(g.type==="reps")v=Math.min(v,g.target,Math.floor(el*GTYPES.reps.cap)+1);
      else v=Math.min(v,Math.floor(el)+1,Math.floor(g.max/1000));
      me.v=Math.max(me.v,v);
      if(g.type==="reps"&&me.v>=g.target){me.done=1;me.ft=Math.round(gnow()-g.startAt)}
      if(g.type==="hold"&&b.done){me.done=1;me.ft=Math.round(gnow()-g.startAt)}
    }
    return send(res,200,gview(g,m));
  }
  return send(res,405,{error:"method"});
}

http.createServer(async(req,res)=>{
  const u=new URL(req.url,"http://x"),p=u.pathname,ip=req.socket.remoteAddress;
  try{
    if(req.method==="OPTIONS")return send(res,204,{});
    if(p==="/api/v1/ping")return send(res,200,{ok:1,gym:GYM,t:Date.now()});
    if(p==="/api/v1/score"&&req.method==="POST"){
      const m=member(req);if(!m)return send(res,401,{error:"auth"});
      if(limited(ip,"score",3000))return send(res,429,{error:"slow"});
      const b=await body(req),n=(x,max)=>Math.max(0,Math.min(max,Math.floor(+x)||0));
      if(!/^\d{4}-\d{2}-\d{2}$/.test(b.w||""))return send(res,400,{error:"week"});
      m.name=String(b.n||m.name).slice(0,20);m.scores=m.scores||{};
      m.scores[b.w]={n:m.name,e:String(b.e||"💪").slice(0,4),p:n(b.p,1600),t:n(b.t,99999),s:n(b.s,99),st:n(b.st,9999),b:n(b.b,999),ts:Date.now()};
      m.seen=Date.now();save();return send(res,200,{ok:1});
    }
    if(p==="/api/v1/board"){
      const me=member(req);if(!me)return send(res,401,{error:"auth"});
      const w=u.searchParams.get("w")||"",rows=[];
      for(const m of Object.values(db.members)){const s=(m.scores||{})[w];if(s)rows.push({id:pub(m.code),n:s.n,e:s.e,p:s.p,t:s.t,s:s.s,st:s.st,b:s.b,a:((m.arena||{})[w]||{}).p||0,me:m.code===me.code?1:0})}
      rows.sort((a,b)=>b.p-a.p||b.t-a.t);return send(res,200,{rows:rows.slice(0,50),gym:GYM});
    }
    if(p.startsWith("/api/v1/arena/")){const m=member(req);if(!m)return send(res,401,{error:"auth"});return await arena(req,res,u,p,m)}
    if(p==="/api/v1/me"&&req.method==="DELETE"){
      const m=member(req);if(!m)return send(res,401,{error:"auth"});m.scores={};m.name="";m.arena={};save();return send(res,200,{ok:1});
    }
    if(p.startsWith("/admin/")){
      if(!isAdmin(req))return send(res,401,{error:"admin"});
      if(limited(ip,"adm",150))return send(res,429,{error:"slow"});
      if(p==="/admin/members"&&req.method==="POST"){
        const b=await body(req),code="M"+rnd(6).replace(/[-_]/g,"x").toUpperCase(),tok=rnd(24),name=String(b.name||"").slice(0,30);
        db.members[code]={code,tok,name,created:Date.now(),scores:{}};save();
        const pay=b64u(JSON.stringify({v:1,c:code,k:tok,g:GYM,n:name,u1:U1,u2:U2}));
        return send(res,200,{code,name,link:(APP||"")+"#gym="+pay});
      }
      if(p==="/admin/members"&&req.method==="GET")return send(res,200,{members:Object.values(db.members).map(m=>({code:m.code,name:m.name,seen:m.seen||0}))});
      if(p.startsWith("/admin/members/")&&req.method==="DELETE"){delete db.members[p.split("/").pop()];save();return send(res,200,{ok:1})}
      if(p==="/admin/verify"&&req.method==="POST"){
        const q=String((await body(req)).qr||"").split(":");
        if(q[0]!=="COACH1"||!db.members[q[1]])return send(res,200,{ok:0,reason:"unknown"});
        const m=db.members[q[1]];if(!q[2])return send(res,200,{ok:0,reason:"static-not-allowed"});
        const now=Math.floor(Date.now()/30000),w=+q[2];
        if(!(Math.abs(now-w)<=1)||!eq(mac(m.tok,m.code,w),q[3]||""))return send(res,200,{ok:0,reason:"expired-or-bad"});
        m.lastCheckin=Date.now();save();return send(res,200,{ok:1,code:m.code,name:m.name});
      }
    }
    if(serveStatic(req,res,p))return;
    send(res,404,{error:"nf"});
  }catch(e){send(res,400,{error:"bad"})}
}).listen(PORT,()=>console.log("gym server on :"+PORT));
