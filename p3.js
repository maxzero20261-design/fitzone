v class="c"><div style="display:flex;gap:10px;align-items:center"><span style="font-size:1.8rem">'+esc(g.i)+'</span><div style="flex:1"><b>'+esc(g.t||"هدية")+'</b>'+(g.d?'<p class="m" style="margin:2px 0">'+esc(g.d)+'</p>':'')+'<span class="m">'+agoT(g.ts)+(g.x&&!g.c?' · ينتهي '+new Date(g.x).toLocaleDateString(LANG==="en"?"en":"ar-EG"):'')+'</span></div></div><div style="margin-top:8px">'+(g.c?'<span class="chip ok">✓ تم الاستلام</span>':ex?'<span class="chip">انتهت</span>':'<button class="p" data-a="gfc" data-x="'+esc(g.id)+'">استلام</button>')+'</div></div>'});return o}
function adSlot(){if(!ses||(ses.ph!=="r"&&ses.ph!=="f"))return"";var C=window.COACH_CFG||{},L=window.COACH_ADS||[],a=L.length?L[((ses.rn||1)-1+(D.n||0))%L.length]:null,h=a&&+a.h>=50?Math.min(280,+a.h):100,inner;
if(a&&a.iframe&&/^https:\/\//i.test(a.iframe))inner='<iframe src="'+esc(a.iframe)+'" title="إعلان" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" style="height:'+h+'px"></iframe>';
else if(a&&a.html)inner=String(a.html);
else if(a&&a.img&&/^(https:\/\/|data:image\/)/i.test(a.img)){var im='<img width="320" height="'+h+'" decoding="async" src="'+esc(a.img)+'" alt="'+esc(a.alt||"إعلان")+'" loading="lazy">';inner=a.href&&/^https:\/\//i.test(a.href)?'<a href="'+esc(a.href)+'" target="_blank" rel="noopener noreferrer sponsored">'+im+'</a>':im}
else if(C.adPlaceholder!==false)inner='<span class="adp">مساحة إعلانية (320×100)</span>';else return"";
return'<div class="ads" style="height:'+h+'px" role="complementary" aria-label="إعلان" style="min-height:'+h+'px"><span class="adl">إعلان</span>'+inner+'</div>'}
function navL(){Array.from($("nav").children).forEach(function(b,i){b.querySelector("span").textContent=T(TABS[i][1])})}
var TABS=[["h","الرئيسية"],["l","التمارين"],["n","التغذية"],["u","بياناتي"]];
TABS.forEach(function(t){var b=document.createElement("button");b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICO[t[0]]+'</svg><span>'+t[1]+'</span>';b.dataset.v=t[0];b.onclick=function(){view=t[0]==="h"&&ses&&ses.ph!=="d"?"s":t[0];draw()};$("nav").appendChild(b)});
var lastV=null;
function applyTheme(){var t=(D&&D.th)||"d",r=document.documentElement;if(t==="a")r.removeAttribute("data-theme");else r.setAttribute("data-theme",t==="l"?"light":"dark");var mt=document.querySelector("meta[name=theme-color]");if(mt){var dk2=t==="d"||(t==="a"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);mt.setAttribute("content",dk2?"#1c1f23":"#e9ebed")}}
function draw(){(D.myx||[]).forEach(myReg);applyTheme();muUI();gpSync();applyLang();navL();tbRender();
var sy=window.pageYOffset||0,ch=lastV!==view,fa=document.activeElement,fk=(fa&&fa.dataset&&fa.dataset.a&&fa.dataset.x!==undefined)?[fa.dataset.a,fa.dataset.x]:null;lastV=view;
Array.from($("nav").children).forEach(function(b){b.classList.toggle("on",b.dataset.v===(view==="s"?"h":view==="mn"?"n":view))});
var ph="";if(view==="s"&&ses)ph=(ses.ph==="w"||ses.ph==="tm")?"w":(ses.ph==="r"||ses.ph==="f")?"r":"";
document.body.setAttribute("data-ph",ph);document.body.classList.add("hm");
$("app").className=ch?"an":"";
$("app").innerHTML=emo(T((saveErr?'<div class="warn">⚠ مقدرناش نحفظ بياناتك على الجهاز (المساحة ممتلئة أو التخزين مقفول). صدّر نسخة احتياطية من «بياناتي» دلوقتي.</div>':"")+{h:vHome,s:vSes,c:vCal,l:vLib,n:vNut,mn:vMenu,u:vMe,nf:vNot,gf:vGf,ar:vArena,on:vOnb}[view]()));wire();
window.scrollTo(0,ch?0:sy);
if(fk&&!ch){var n=document.querySelector('#app [data-a="'+fk[0]+'"][data-x="'+fk[1]+'"]');if(n)try{n.focus({preventScroll:true})}catch(e){}}sesSave()}
function wire(){kb();rcBind();pgDraw();rmBind();Array.from(document.querySelectorAll("[data-a]")).forEach(function(b){b.onclick=function(){A[b.dataset.a](b.dataset.x)}});var k=$("kg");if(k)k.oninput=function(){ses.kg=parseFloat(k.value)||0};var q=$("fr");if(q)q.oninput=function(){ses.fr=parseInt(q.value)||0};var ls=$("ls");if(ls)ls.oninput=function(){lq=ls.value;$("ll").innerHTML=T(libList());wire()};var sn=$("sn");if(sn)sn.oninput=function(){ses.note=sn.value};mbind();b3fx()}
function blocked(){var p=D.p;return!p||p.age<18||p.risk.some(function(r){return r!=="ed"})}
function ndn(){if(!D.days||!D.days.length)return"";var t=new Date().getDay(),i,x;for(i=1;i<=7;i++){x=(t+i)%7;if(D.days.indexOf(x)>=0){var f=DAYS.filter(function(d){return d[0]===x})[0];return f?f[1]:""}}return""}
function wkData(){var d=new Date(),s0=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7),o=[],i,x,k;for(i=0;i<7;i++){x=new Date(s0.getFullYear(),s0.getMonth(),s0.getDate()+i);k=dk(x);o.push({dow:x.getDay(),done:!!D.log[k],plan:D.days.indexOf(x.getDay())>=0,td:k===dk(),past:k<dk()})}return o}
function strk(){var n=0,d=new Date(),i,x,k;for(i=0;i<400;i++){x=new Date(d.getFullYear(),d.getMonth(),d.getDate()-i);k=dk(x);if(D.log[k])n++;else if(D.days.indexOf(x.getDay())>=0&&i>0)break}return n}
var DLT={6:"س",0:"ح",1:"ن",2:"ث",3:"ر",4:"خ",5:"ج"};
function barSvg(wd){var n=Math.min(6,Math.max(1,D.days.length||1)),dn=wd.filter(function(x){return x.done}).length,nt=wd.some(function(x){return x.td&&x.plan&&!x.done}),
P=[["#ff5b3d",20,96],["#5b9cff",17,88],["#f5c33b",14,80],["#3dcf8e",11,70],["#f2efe9",8,58],["#8a9199",6,46]],g="",x=222,i;
for(i=0;i<n;i++){var p=P[i],w=p[1],h=p[2],y=60-h/2,fl=i<dn,nx=i===dn&&nt;
[x,340-x-w].forEach(function(rx){g+=fl?'<rect x="'+rx+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+p[0]+'" stroke="rgba(0,0,0,.3)" stroke-width="1"/><rect x="'+(rx+2)+'" y="'+(y+4)+'" width="'+Math.max(2,w/4)+'" height="'+(h-8)+'" rx="1.5" fill="#fff" opacity=".3"/>':'<rect x="'+rx+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="none" stroke="'+(nx?"var(--t)":"var(--l2)")+'" stroke-width="'+(nx?2:1.5)+'"'+(nx?"":' stroke-dasharray="4 3"')+'/>'});x+=w+3}
return'<svg class="brbl" viewBox="0 0 340 120" role="img" aria-label="'+dn+' / '+n+'"><defs><pattern id="knl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#9aa1a9"/><rect width="2" height="4" fill="#767e87"/></pattern></defs><rect x="6" y="56" width="328" height="8" rx="4" fill="url(#knl)"/><rect x="212" y="52" width="10" height="16" rx="2" fill="#6e757d"/><rect x="118" y="52" width="10" height="16" rx="2" fill="#6e757d"/>'+g+'<rect x="'+x+'" y="48" width="7" height="24" rx="2" fill="#6e757d"/><rect x="'+(333-x)+'" y="48" width="7" height="24" rx="2" fill="#6e757d"/></svg>'}
function vHome(){
var h=new Date().getHours(),gr=h<12?"صباح الخير":h<17?"أهلًا بيك":"مساء الخير",
top='<div class="m">'+gr+'</div>',
hl='<h1 class="hl">جاهز تبني قوتك؟</h1>';
if(!D.p)return top+hl+'<div class="c"><p>قبل أول جلسة محتاج بيانات صحية قصيرة (مرة واحدة بس).</p><button class="p big" data-a="go" data-x="on">ابدأ الإعداد</button></div>';
if(blocked())return top+'<h1>الجلسات</h1><div class="warn">بياناتك بتقول إن الأفضل تستشير دكتور قبل ما تبدأ أي تمرين. التطبيق بيقلل المخاطر بس مش بيشخّص ومش بديل عن الدكتور. تقدر تعدّل بياناتك من "بياناتي".</div>';
var wd=wkData(),pn=D.days.length||1,dn=wd.filter(function(x){return x.done}).length,pct=Math.min(100,Math.round(dn/pn*100)),done=D.log[dk()],pd=D.days.indexOf(new Date().getDay())>=0,run=ses&&ses.ph!=="d",
b=build(),tr=tdR(b),n=b.steps.filter(function(x){return x.k==="e"}).length;
var o=top+'<div class="top">'+hl+'</div>';
o+='<div class="tw"><svg class="bg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="none" stroke="var(--work)" stroke-width="16" opacity=".9"/><circle cx="100" cy="100" r="68" fill="none" stroke="var(--l2)" stroke-width="2"/><circle cx="100" cy="100" r="48" fill="none" stroke="var(--l)" stroke-width="2"/><circle cx="100" cy="100" r="16" fill="var(--bg)" stroke="var(--l2)" stroke-width="3"/></svg><div class="twc"><div>'+
(done?'<span class="chip ok">✓ اتمرنت النهارده</span>':pd?'<span class="chip">📅 يوم تمرين</span>':'<span class="chip">📅 أقرب يوم: '+ndn()+'</span>')+'</div><h2>'+TY[b.ty].n+'</h2><div class="m">'+D.goals.map(function(g){return GL[g].i+" "+GL[g].n}).join(" · ")+'</div><div class="m">⏱ '+Math.round(b.plan/60)+' دقيقة · 📶 مبتدئ · '+n+' تمارين</div>'+(tr.length?'<div class="m">العضلات: '+tr.map(function(r){return RG[r].n}).join("، ")+'</div>':'')+
'<div class="twb"><button class="st" data-a="'+(run?"rs":"og")+'">'+(run?"كمّل الجلسة":"ابدأ التمرين")+' ◀</button>'+(run?'':'<button class="qk" data-a="start">⚡ بدء سريع</button>')+'</div></div></div>';
if(!done&&!pd)o+='<p class="m">النهارده مش يوم تمرين في جدولك. أقرب يوم ليك '+ndn()+' — أو ابدأ دلوقتي لو حابب.</p>';
o+=injCard()+(dl()?'<div class="warn" style="border-color:var(--gold);background:var(--soft)">🌿 <b>أسبوع تخفيف:</b> مجموعات أقل ونفس الأوزان علشان الجسم يتعافى. ماتزوّدش الحمل الأسبوع ده.</div>':'')+(recWarn?'<div class="warn">اتمرنت نفس العضلات إمبارح. الأفضل راحة أو كارديو خفيف.</div>':'');
if(inj().length)o+='<p class="m">بنتجنب التمارين اللي بتضغط على: '+inj().map(function(x){return AR[x]}).join("، ")+'</p>';
o+='<div class="c wkc"><div class="wp"><div><h2>التقدم الأسبوعي</h2><div class="m"><bdi dir="ltr">'+dn+' / '+D.days.length+'</bdi> تمارين مكتملة</div></div><b class="pct">'+pct+'%</b></div>'+barSvg(wd)+'<div class="wd">'+
wd.map(function(x){return'<div class="'+(x.done?"d ":"")+(x.td?"t ":"")+(x.plan&&!x.done&&!x.past?"pl":"")+'"><i>'+(x.done?"✓":"")+'</i><b style="font-weight:600">'+DLT[x.dow]+'</b></div>'}).join("")+'</div></div>';
o+=rdCard()+rtCard();if(rmOn()||rmSoon())o+=rmCard();
return o+bkNudge()+gpHome()+bdHome()+lgHome()+muHome()+wtCard()+'<p class="m">خطة الأسبوع: '+wkPlan()+'</p>'}
function vCal(){return'<div id="calx">'+vCal0()+'</div>'+vProg()}
function vCal0(){
var y=cm.getFullYear(),m=cm.getMonth(),off=(new Date(y,m,1).getDay()+1)%7,dim=new Date(y,m+1,0).getDate(),td=dk(),pre=y+"-"+String(m+1).padStart(2,"0");
var o='<h2 style="margin:16px 0 6px;font-size:1.2rem">السجلات والتقويم</h2><div class="c"><div class="calh"><button data-a="cm" data-x="-1">›</button><b>'+MN[m]+' '+y+'</b><button data-a="cm" data-x="1">‹</button></div><div class="cg">';
"س ح ن ث ر خ ج".split(" ").forEach(function(d){o+='<div class="dh">'+d+'</div>'});
for(var i=0;i<off;i++)o+='<span></span>';
for(i=1;i<=dim;i++){var d=new Date(y,m,i),k=dk(d),lg=D.log[k],pl=D.days.indexOf(d.getDay())>=0,c,ic;
if(lg){c="done";ic="✓"}else if(pl){c=k<td?"miss":"plan";ic=k<td?"·":"•"}else{c="rest";ic="💤"}
o+='<button class="cd '+c+(k===td?" td":"")+'" data-a="sd" data-x="'+k+'"><span>'+i+'</span><i>'+ic+'</i></button>'}
var ks=Object.keys(D.log).filter(function(k){return k.indexOf(pre)===0}),mins=0;ks.forEach(function(k){mins+=D.log[k].m||0});
o+='</div><div class="lg"><span class="a">اتمرنت</span><span class="c">يوم تمرين جاي</span><span class="b">راحة</span></div></div>';
o+='<div class="c"><h2>الشهر ده</h2><div class="g g3" style="text-align:center"><div class="m">جلسات<br><b style="font-size:1.4rem;color:var(--o)">'+ks.length+'</b></div><div class="m">دقايق تمرين<br><b style="font-size:1.4rem;color:var(--a)">'+mins+'</b></div><div class="m">أيام راحة أسبوعيًا<br><b style="font-size:1.4rem;color:var(--a)">'+(7-D.days.length)+'</b></div></div></div>';
if(sel){var l=D.log[sel],sd=new Date(sel+"T12:00:00"),pl2=D.days.indexOf(sd.getDay())>=0;
o+='<div class="c"><h2>'+sel+'</h2>'+(l?'<p>✓ اتمرنت'+(l.ss&&l.ss.length>1?' <b>'+l.ss.length+'</b> جلسات':'')+' · '+(l.m||0)+' دقيقة · الأهداف: '+(l.g||[]).map(function(g){return GL[g]?GL[g].n:g}).join("، ")+'</p>'+(l.ss&&l.ss.length?l.ss.map(function(z,i){var zn=(z.ty&&(TY[z.ty]||TYL[z.ty]))?(TY[z.ty]||TYL[z.ty]).n:"جلسة";return '<p class="m">'+(l.ss.length>1?"جلسة "+(i+1)+": ":"")+zn+" · "+(z.m||0)+' دقيقة'+(z.f?" · ⚡ فشل "+z.f.k+"/"+z.f.t:"")+(z.nt?'<br>📝 '+esc(z.nt):"")+'</p>'}).join(""):(l.nt?'<p class="m">📝 '+esc(l.nt)+'</p>':'')):pl2?'<p>يوم تمرين في جدولك'+(sel<td?" ومااتسجلش فيه تمرين.":".")+'</p>':'<p>😴 يوم راحة في جدولك.</p>')+'</div>'}
return o}
var lq="";
var TGB=["neck","serr","cuff","rhomb","obl","forearm","hipf","tib","traps"],
TGX={bx:/ضغط عادي|ضغط مائل|ضغط بلس|مع دفعة|عقلة|أرجحة|قطع الخشب|لف|كرنش جانبي|كرنش دراجة|سحب بار مع|سحب دمبل|بيربيز|ركبة|قفز|مشي بحمل|هز الكتف|السمانة|ثني الرسغ|فرد الرسغ|بكرة طبية/,
tn:/السمانة|مقدمة القدم|الرسغ|ثني عكسي|مشي بحمل|رقبة ثابتة|بلانك|جلسة الحيطة|دوران خارجي|سحب كابل ناحية|ديد ليفت برجل|ثني الرجل بالانزلاق|الجلوت/,
lg:/برجل واحدة|رجل واحدة|بلغاري|طلوع|اندفاع|محارة|مطاط|رفع الرجل للجنب|ركلة خلفية|دوران خارجي|ضغط بلس|ضم لوحي|فتح خلفي|سحب كابل ناحية|رفع الدراعين على شكل|مقدمة القدم|رقبة ثابتة|إبعاد|مشي جانبي|ديد ليفت برجل/};
function tagsOf(k){var e=X[k],p=pr(k),n=e.n,r=[];
if(TGB.indexOf(p)>=0||TGX.bx.test(n))r.push(["bx","🥊 عضلات ملاكمة"]);
if(TGX.tn.test(n))r.push(["tn","🧵 تقوية أوتار"]);
if(TGX.lg.test(n))r.push(["lg","🔗 تقوية أربطة"]);
if(p==="abs"||p==="obl"||p==="lowback")r.push(["co","🎯 كور"]);
if(!p)r.push(["cd","❤️ كارديو"]);
return r}
var MU={list:[],cur:-1,err:0,bad:{},msg:""},AU=new Audio(),MIME={mp3:"audio/mpeg",m4a:"audio/mp4",aac:"audio/aac",wav:"audio/wav",ogg:"audio/ogg",opus:"audio/ogg",flac:"audio/flac",weba:"audio/webm"};AU.preload="auto";
function muR(){if(md&&md.t==="mu")dm(true);muUI()}
function muDB(cb){if(!window.indexedDB){cb(null);return}var r;try{r=indexedDB.open("coach-music",1)}catch(e){cb(null);return}r.onupgradeneeded=function(){r.result.createObjectStore("s",{keyPath:"id"})};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}
function muLoad(cb){muDB(function(db){if(!db){cb&&cb();return}db.transaction("s").objectStore("s").getAll().onsuccess=function(e){MU.list.forEach(function(x){URL.revokeObjectURL(x.url)});MU.list=e.target.result.sort(function(a,b){return a.id-b.id}).map(function(q){return{id:q.id,name:q.name,size:q.size,url:URL.createObjectURL(q.blob)}});cb&&cb()}})}
function muAdd(files){var fs=Array.from(files||[]).filter(function(f){return/^audio\//.test(f.type)||/\.(mp3|m4a|aac|wav|ogg|opus|flac|weba)$/i.test(f.name)});if(!fs.length){MU.msg="مفيش ملفات صوت في اللي اخترته.";muR();return}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
  muDB(function(db){if(!db){MU.msg="التخزين مش متاح في المتصفح ده (ممكن يكون وضع التصفح الخاص).";muR();return}var t=db.transaction("s","readwrite"),o=t.objectStore("s"),b=Date.now();
    fs.forEach(function(f,i){var ex=(f.name.split(".").pop()||"").toLowerCase(),ty=/^audio\//.test(f.type)?f.type:(MIME[ex]||"audio/mpeg");o.put({id:b+i,name:f.name.replace(/\.[^.]+$/,""),size:f.size,blob:new Blob([f],{type:ty})})});
    t.oncomplete=function(){MU.msg="";muLoad(function(){draw();muR()})};t.onerror=function(){MU.msg="مقدرناش نحفظ الأغاني (المساحة ممتلئة؟).";muR()}})}
function muDel(id){muDB(function(db){if(!db)return;var t=db.transaction("s","readwrite");t.objectStore("s").delete(id);t.oncomplete=function(){var was=MU.cur>=0&&MU.list[MU.cur]&&MU.list[MU.cur].id===id;muLoad(function(){if(was)muStop();draw();muR()})}})}
function muPlay(i){var n=MU.list.length;if(!n)return;MU.cur=(i+n)%n;AU.src=MU.list[MU.cur].url;AU.volume=D.mu.vol;var p=AU.play();if(p&&p.catch)p.catch(function(){muUI()});muUI();
  if("mediaSession"in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:MU.list[MU.cur].name,artist:"Coach"});navigator.mediaSession.setActionHandler("nexttrack",function(){muNext(1)});navigator.mediaSession.setActionHandler("previoustrack",function(){muNext(-1)});navigator.mediaSession.setActionHandler("play",function(){AU.play()});navigator.mediaSession.setActionHandler("pause",function(){AU.pause()})}catch(e){}}}
function muNext(d){var n=MU.list.length;if(!n)return;if(D.mu.shuf&&n>1){var j;do{j=Math.floor(Math.random()*n)}while(j===MU.cur);muPlay(j)}else muPlay(MU.cur+(d||1))}
function muStop(){AU.pause();AU.removeAttribute("src");MU.cur=-1;MU.err=0;muUI()}
function muAuto(){if(!D.mu.auto||!MU.list.length||(MU.cur>=0&&!AU.paused))return;muPlay(D.mu.shuf?Math.floor(Math.random()*MU.list.length):0)}
AU.onended=function(){MU.err=0;muNext(1)};
var FD=0;function muFade(){clearInterval(FD);var t0=Date.now(),ms=2200;AU.volume=0;FD=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms),tg=VC.vol!=null?Math.min(D.mu.vol,.25):D.mu.vol;AU.volume=Math.max(0,Math.min(1,tg*k*k*(3-2*k)));if(k>=1){clearInterval(FD);FD=0}},50)}
AU.addEventListener("loadstart",function(){if(!AU.paused)AU.volume=0});AU.addEventListener("play",muFade);AU.addEventListener("pause",function(){clearInterval(FD);FD=0});
var VZ={ctx:null,an:null,data:null,ok:0,fail:0,sm:[],hist:[],ht:0,mt:0,msg:"",mi:0,T:0},VM={w:["💪 كمّل، لسه فيك طاقة","🔥 آخر تكرار هو اللي بيفرق","⚡ ركّز على الأداء","🏆 كل مجموعة بتقرّبك لهدفك"],r:["😮‍💨 خد نفسك وجهّز للمجموعة الجاية","🎯 ركّز على التمرين الجاي","💧 اشرب مية لو محتاج"]};
function vzHas(){return MU.list.length>0||MU.cur>=0}
function vzShow(){return D.mu.viz!==0&&vzHas()}
function vzPre(){return vzShow()?'<div class="rw rwv"><canvas id="vz" class="vz" aria-hidden="true"></canvas>':'<div class="rw">'}
function vzBar(){if(!vzHas())return"";return'<div class="vzb">'+(D.mu.viz===0?"":'<canvas id="vzh" width="240" height="40" aria-hidden="true"></canvas><span id="vzm" class="m"></span><span id="vzs" class="m"></span>')+(D.mu.viz===0?"":'<button data-a="vzf" class="vzt">'+(D.mu.fx===0?"✨ تأثيرات":"🌙 هادئ")+'</button>')+'<button data-a="mvz" class="vzt" aria-label="مخطط الموسيقى">'+(D.mu.viz===0?"📊 إظهار مخطط الموسيقى":"✕")+'</button></div>'}
function vzCtx(){if(VZ.ctx||VZ.fail)return VZ.ctx;try{var C=window.AudioContext||window.webkitAudioContext;if(!C){VZ.fail=1;return null}VZ.ctx=new C()}catch(e){VZ.fail=1}return VZ.ctx}
function vzTry(){if(VZ.ok||VZ.fail||D.mu.viz===0||AU.paused||!VZ.ctx)return;var c=VZ.ctx;if(c.state==="suspended"){c.resume&&c.resume();return}if(c.state!=="running")return;
try{var src=c.createMediaElementSource(AU),an=c.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.35;src.connect(an);an.connect(c.destination);VZ.an=an;VZ.data=new Uint8Array(an.frequencyBinCount);VZ.ok=1}catch(e){VZ.fail=1}}
["pointerdown","touchend","keydown"].forEach(function(ev){document.addEventListener(ev,function(){if(D.mu.viz===0||!vzHas())return;vzCtx();if(VZ.ctx&&VZ.ctx.state==="suspended"&&VZ.ctx.resume)VZ.ctx.resume()},{passive:true})});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&VZ.ctx&&VZ.ok&&VZ.ctx.state==="suspended"&&VZ.ctx.resume)VZ.ctx.resume()});
function vzDraw(cv,t){var g=cv.getContext&&cv.getContext("2d");if(!g)return;var S=264,dpr=window.devicePixelRatio||1,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(cv.width!==Math.round(S*dpr)){cv.width=Math.round(S*dpr);cv.height=Math.round(S*dpr)}
g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,S,S);
var w=ses&&(ses.ph==="w"||ses.ph==="tm"),col=(getComputedStyle(document.body).getPropertyValue(w?"--work":"--rest")||"").trim()||(w?"#d9480f":"#1d63d8");
vzTry();var pl=!!(VZ.ok&&!AU.paused&&MU.cur>=0&&VZ.ctx&&VZ.ctx.state==="running"),bass=0,lv=0,K=32,v=[],k,j,fx=pl&&!rm&&D.mu.fx!==0;
if(pl){VZ.an.getByteFrequencyData(VZ.data);for(k=0;k<K;k++){var lo=Math.floor(Math.pow(k/K,2)*120)+1,hi=Math.max(lo+1,Math.floor(Math.pow((k+1)/K,2)*120)+1),a=0;for(j=lo;j<hi;j++)a+=VZ.data[j];v[k]=a/(hi-lo)/255;lv+=v[k]}
lv/=K;bass=(VZ.data[0]+VZ.data[1]+VZ.data[2]+VZ.data[3])/1020}
var bh=VZ.bh||(VZ.bh=[]),av=0;if(fx){bh.push(bass);if(bh.length>45)bh.shift()}else{bh.length=0;VZ.bs=0}bh.forEach(function(q){av+=q});av=bh.length?av/bh.length:0;VZ.bs=(VZ.bs||0)*.55+bass*.45;
var beat=fx&&bass>.1&&bass>av*1.12+.03&&t-(VZ.bt||0)>340;
if(beat){VZ.bt=t;VZ.pulse=1;(VZ.rip=VZ.rip||[]).push(t);if(VZ.rip.length>3)VZ.rip.shift()}
VZ.pulse=(VZ.pulse||0)*.86;var pu=VZ.pulse;
for(k=0;k<K;k++){var tg=pl?v[k]:.05;VZ.sm[k]=Math.max(tg,(VZ.sm[k]||0)*.86)}
var N=64,r0=100,c=S/2,i,x,m,ang,L,cc;g.lineCap="round";
if(fx&&VZ.rip){VZ.rip.forEach(function(ts,n){var age=t-ts;if(age>700)return;g.globalAlpha=(1-age/700)*.55;g.lineWidth=2.5;g.strokeStyle="hsl("+((t/18+n*70)%360)+",95%,62%)";g.shadowBlur=0;g.beginPath();g.arc(c,c,r0-6+age/700*40,0,Math.PI*2);g.stroke()})}
g.lineWidth=3.5;
for(i=0;i<N;i++){m=i<K?i:N-1-i;x=VZ.sm[m];ang=-Math.PI/2+(i+.5)/N*2*Math.PI;L=(3+Math.pow(Math.min(1,x*1.15),.9)*30)*(1+pu*.3);
cc=fx?"hsl("+((i/N*300+t/22)%360)+",95%,"+Math.round(55+pu*12)+"%)":col;g.strokeStyle=cc;g.shadowColor=cc;g.shadowBlur=pl?6+bass*14:0;g.globalAlpha=pl?.4+Math.min(1,x)*.6:.3;
g.beginPath();g.moveTo(c+Math.cos(ang)*r0,c+Math.sin(ang)*r0);g.lineTo(c+Math.cos(ang)*(r0+L),c+Math.sin(ang)*(r0+L));g.stroke()}
g.globalAlpha=1;g.shadowBlur=0;
var rw=cv.parentNode,rg=$("rg");
if(fx){var hh=(t/18)%360,rc="hsl("+hh+",95%,"+Math.round(56+pu*10)+"%)";if(rg)rg.style.stroke=rc;if(rw&&rw.style){rw.style.transform="scale("+(1+pu*.06+VZ.bs*.04).toFixed(3)+")";rw.style.filter="drop-shadow(0 0 "+Math.round(4+pu*10)+"px "+rc+")"}VZ.st=1}
else if(VZ.st){if(rg)rg.style.stroke="";if(rw&&rw.style){rw.style.transform="";rw.style.filter=""}VZ.st=0}
if(t-VZ.ht>400){VZ.ht=t;VZ.hist.push(pl?Math.min(1,lv*2.2):0);if(VZ.hist.length>30)VZ.hist.shift()}
var hc=$("vzh"),hg=hc&&hc.getContext&&hc.getContext("2d");if(hg){hg.clearRect(0,0,240,40);VZ.hist.forEach(function(q,n){var h=Math.max(3,q*38);hg.fillStyle=fx?"hsl("+((n*12+t/30)%360)+",90%,58%)":col;hg.globalAlpha=.45+q*.55;hg.fillRect(n*8+1,40-h,5,h)});hg.globalAlpha=1}
if(t-VZ.mt>9000||!VZ.msg){VZ.mt=t;var A2=w?VM.w:VM.r;VZ.msg=A2[VZ.mi++%A2.length]}
var vm=$("vzm");if(vm){var tx=T(VZ.msg);if(vm.textContent!==tx)vm.textContent=tx}
var vs=$("vzs");if(vs){var sx="";if(!AU.paused&&MU.cur>=0&&!pl)sx=VZ.fail?"⚠ المتصفح ده مش بيدعم تحليل الإيقاع":"⏳ المس الشاشة مرة علشان يبدأ تحليل الإيقاع";sx=T(sx);if(vs.textContent!==sx)vs.textContent=sx}}
function vzLoop(t){requestAnimationFrame(vzLoop);if(document.hidden||t-VZ.T<33)return;VZ.T=t;var cv=$("vz");if(cv)vzDraw(cv,t)}
requestAnimationFrame(vzLoop);
var VC={on:0,bm:0,b:null,rec:null,cnt:0,pend:0,key:"",seen:{},said:{},lc:0,sp:0,sq:0,sid:0,vol:null,err:"",note:"",hl:"",live:0,lph:"",pr:"",un:0},
NW={"واحد":1,"وحد":1,"احد":1,"احدي":1,"واحده":1,"وحده":1,"اتنين":2,"اثنين":2,"اثنان":2,"اتنان":2,"تنين":2,"تلاته":3,"ثلاثه":3,"تلات":3,"ثلاث":3,"اربعه":4,"اربع":4,"خمسه":5,"خمس":5,"سته":6,"ست":6,"سبعه":7,"سبع":7,"تمانيه":8,"ثمانيه":8,"تمنيه":8,"تمان":8,"ثمان":8,"ثماني":8,"تسعه":9,"تسع":9,"عشره":10,"عشر":10,"حداشر":11,"احداشر":11,"حداشير":11,"اتناشر":12,"اثناشر":12,"اطناشر":12,"تلتاشر":13,"تلاتاشر":13,"تلطاشر":13,"اربعتاشر":14,"اربعطاشر":14,"خمستاشر":15,"خمسطاشر":15,"ستاشر":16,"سطاشر":16,"سبعتاشر":17,"سبعطاشر":17,"تمنتاشر":18,"تمانتاشر":18,"ثمانتاشر":18,"تسعتاشر":19,"تسعطاشر":19,"عشرين":20,"عشرون":20,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20},
PH={ar:{start:["يلا! ابدأ التمرين!","ابدأ التمرين بقوة!","يلا يا بطل، ابدأ التمرين!","جاهز؟ يلا ابدأ التمرين!"],mid:["استمر","كمّل كده","أنت بتعمل كويس"],last:["آخر تكرارين، ركّز","قربت، شد حيلك"],done:["أحسنت","ممتاز","شغل عالي، أحسنت"],rest:["استرح","استرح شوية"],rest2:["أحسنت، استرح"],idle:["يلا كمّل","ما تقفش، كمّل"],fail:["كمّل لحد ما متقدرش"],test:["تمام، هتسمعني من دلوقتي"]},
en:{start:["Let's go! Start the exercise!","Start the exercise, full power!"],mid:["Keep going","Nice pace"],last:["Final reps, focus","Almost there"],done:["Great job","Well done"],rest:["Rest","Take a rest"],rest2:["Great job, rest now"],idle:["Come on, keep going"],fail:["Keep going until you can't"],test:["Okay, you will hear me from now on"]}};
function vcI(){if(!D.vc)D.vc={voice:1,auto:1,v2:1};else if(!D.vc.v2){D.vc.voice=1;D.vc.v2=1}}
function VP(k){return(PH[LANG==="en"?"en":"ar"][k])}
function vcPk(a){return a[Math.floor(Math.random()*a.length)]}
function vcTok(tr){return String(tr).replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-1776}).toLowerCase().replace(/[^\u0621-\u064Aa-z0-9\s]/g," ").trim().split(/\s+/).filter(Boolean)}
function vcNum(t){return/^\d{1,2}$/.test(t)?+t:(NW[t]||0)}
function vcSR(){return window.SpeechRecognition||window.webkitSpeechRecognition}
function vcMode(){vcI();return D.vc.mode==="b"||!vcSR()?"b":"s"}
function vcVoice(){try{var p=LANG==="en"?"en":"ar",vs=speechSynthesis.getVoices?speechSynthesis.getVoices():[],m=vs.filter(function(x){return x.lang&&x.lang.toLowerCase().replace("_","-").indexOf(p)===0});return m.filter(function(x){return/eg/i.test(x.lang)})[0]||m[0]||null}catch(e){return null}}
function vcNoAr(){try{if(LANG==="en"||!window.speechSynthesis||!speechSynthesis.getVoices)return false;var vs=speechSynthesis.getVoices();return vs.length>0&&!vs.some(function(x){return x.lang&&x.lang.toLowerCase().indexOf("ar")===0})}catch(e){return false}}
function vcDuck(on){if(on){if(AU&&!AU.paused&&VC.vol==null){VC.vol=1;if(!FD)AU.volume=Math.min(AU.volume,.25)}}else if(VC.vol!=null){VC.vol=null;if(!FD)AU.volume=D.mu.vol}}
function vcSay(t,force,o){o=o||{};vcI();if(!force&&!D.vc.voice)return;if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
var go=function(){try{var u=new SpeechSynthesisUtterance(t),vv=vcVoice(),id=++VC.sid;u.lang=vv?vv.lang:(LANG==="en"?"en-US":"ar-SA");if(vv)u.voice=vv;u.rate=o.r||1.05;u.pitch=o.p||1;u.volume=1;VC.sp=1;vcDuck(1);
var fin=function(){if(id!==VC.sid||!VC.sp)return;VC.sp=0;VC.sq=Date.now()+500;vcDuck(0)};u.onend=fin;u.onerror=fin;setTimeout(fin,6000);if(speechSynthesis.resume)speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){VC.sp=0;vcDuck(0)}};
try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,90)}else go()}catch(e){}}
function vcShow(st){var isF=st.fl&&ses.s===st.sets,n=$("vcn");if(n)n.innerHTML='<bdi dir="ltr">'+VC.cnt+(isF?"":" / "+st.reps)+'</bdi>';if(isF){ses.fr=VC.cnt;var fi=$("fr");if(fi)fi.value=VC.cnt||""}}
function vcKey(){if(!ses||ses.ph!=="w")return 0;var st=ses.steps[ses.i],k=ses.i+":"+ses.s+":"+(st&&st.id);if(VC.key===k)return 0;VC.key=k;VC.cnt=0;VC.pend=0;VC.said={};VC.lc=Date.now();VC.seen={};if(VC.on&&VC.rec){try{VC.rec.abort()}catch(e){}}if(st&&st.id)vcSay(vcPk(VP("start")),0,{r:1.12,p:1.3});return 1}
function vcCount(st){VC.cnt++;VC.lc=Date.now();var isF=st.fl&&ses.s===st.sets,R=st.reps,key=VC.key,sd=VC.said,say=function(id,a){if(sd[id])return;sd[id]=1;vcSay(vcPk(a))};vcShow(st);try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}
if(isF){if(VC.cnt>=R-1)say("f",VP("fail"));return}
if(R>=6&&VC.cnt===Math.ceil(R/2))say("m",VP("mid"));if(R>=6&&VC.cnt===R-2)say("l",VP("last"));
if(VC.cnt>=R){say("d",VP("done"));VC.pr=key;if(!sd.fin){sd.fin=1;if(!D.vc||D.vc.auto!==0)setTimeout(function(){if(ses&&ses.ph==="w"&&VC.key===key)A.ds()},D.vc&&D.vc.voice?1700:900)}}}
function vcRes(e){if(!ses||ses.ph!=="w")return;var st=ses.steps[ses.i];if(!st||!st.id||!X[st.id]||X[st.id].u)return;vcKey();
var ls=e.results[e.results.length-1];if(ls&&ls[0]){VC.hl=T("🎧 سمعت: ")+ls[0].transcript;var h=$("vcH");if(h)h.textContent=VC.hl}
for(var i=e.resultIndex;i<e.results.length;i++){var tk=vcTok(e.results[i][0].transcript),c=VC.seen[i]||0,j;for(j=c;j<tk.length;j++){var n=vcNum(tk[j]);if(!n)continue;if(n===VC.cnt+1){VC.pend=0;vcCount(st)}else if(VC.pend&&n===VC.pend+1){VC.cnt=VC.pend;VC.pend=0;vcCount(st)}else if(n===VC.cnt+2)VC.pend=n}VC.seen[i]=tk.length}}
function vcBurst(){if(VC.sp||Date.now()<VC.sq||!ses||ses.ph!=="w")return;var st=ses.steps[ses.i];if(!st||!st.id||!X[st.id]||X[st.id].u)return;vcKey();VC.hl=T("🎙 نبرة صوت رقم ")+(VC.cnt+1);var h=$("vcH");if(h)h.textContent=VC.hl;vcCount(st)}
var VCS=[{c:.62,m:3.2},{c:.5,m:2.6},{c:.4,m:2.1}];
function vcPitch(t){var N=t.length,M=N>>1,x=new Float32Array(M),i,k,m=0,r0=0;for(i=0;i<M;i++){x[i]=t[i*2]-128;m+=x[i]}m/=M;for(i=0;i<M;i++){x[i]-=m;r0+=x[i]*x[i]}if(r0<M*3)return 0;
var l0=60,l1=Math.min(M-2,330),best=0,dip=0,cs=[];for(k=l0;k<=l1;k++){var r=0,e1=0,e2=0;for(i=0;i<M-k;i++){r+=x[i]*x[i+k];e1+=x[i]*x[i];e2+=x[i+k]*x[i+k]}var c=r/Math.sqrt(e1*e2+1e-9);if(!dip){if(c<0)dip=1}else if(c>best)best=c}return best}
function vcBurstTick(){var b=VC.b;if(!b)return;var now=Date.now();b.an.getByteFrequencyData(b.f);b.an.getByteTimeDomainData(b.t);vcI();var sn=VCS[D.vc.sens==null?1:D.vc.sens]||VCS[1],sr=(b.ac&&b.ac.sampleRate)||48000,bh=sr/b.an.fftSize,N=b.f.length,i,lo=Math.max(1,Math.round(300/bh)),hi=Math.min(N-1,Math.round(3400/bh)),h0=Math.min(N-1,Math.round(4500/bh)),h1=Math.min(N-1,Math.round(10000/bh)),es=0,eh=0,n1=0,n2=0;
for(i=lo;i<=hi;i++){es+=b.f[i];n1++}for(i=h0;i<=h1;i++){eh+=b.f[i];n2++}es=n1?es/n1/255:0;eh=n2?eh/n2/255:0;
var mu=!AU.paused&&MU.cur>=0,thr=Math.max(.1,b.fl*sn.m)*(mu?1.8:1),c=es>thr?vcPitch(b.t):0,v=es>thr&&c>=sn.c&&eh<es*.85;
if(!v)b.fl=Math.max(.02,es<b.fl?es:b.fl+(es-b.fl)*.01);
var lb=$("vcl");if(lb)lb.style.width=Math.round(Math.min(1,es/(thr*2))*100)+"%";var vi=$("vcV");if(vi)vi.textContent=v?T("🗣 صوت بشري"):"—";
if(v){b.miss=0;b.vf++;if(!b.hi)b.hi=now;if(!b.fired&&b.vf>=3&&now-b.hi>=90&&now-b.lt>450&&now-b.t0>800){b.fired=1;b.lt=now;vcBurst()}}else if(++b.miss>=4){b.hi=0;b.vf=0;b.fired=0;b.miss=0}}
function vcUpd(){var e=$("vcs");if(e)e.textContent=T(vcStat())}
function vcBurstStart(){var C=window.AudioContext||window.webkitAudioContext;if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)||!C){VC.err="nomic";VC.on=0;vcUpd();return}
VC.on=1;VC.bm=1;VC.live=0;navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(function(stm){if(!VC.on||!VC.bm){stm.getTracks().forEach(function(t){t.stop()});return}
var ac=new C(),src=ac.createMediaStreamSource(stm),an=ac.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.2;src.connect(an);VC.b={ac:ac,stm:stm,an:an,f:new Uint8Array(an.frequencyBinCount),t:new Uint8Array(an.fftSize),fl:.03,hi:0,lt:0,fired:0,vf:0,miss:0,t0:Date.now(),tm:setInterval(vcBurstTick,40)};if(ac.state==="suspended"&&ac.resume)ac.resume();VC.live=1;vcUpd()}).catch(function(){VC.on=0;VC.bm=0;VC.err="not-allowed";draw()})}
function vcStartS(){vcI();if(!D.vc.ok){var okc=false;try{okc=window.confirm(T("التعرّف على الكلام بيبعت صوتك لخدمة المتصفح (جوجل في كروم) علشان يتحوّل لنص. موافق؟ لو لأ هنشغّل وضع النبرات اللي بيشتغل على جهازك من غير ما يبعت أي صوت."))}catch(e){}if(!okc){D.vc.mode="b";save();vcBurstStart();return}D.vc.ok=1;save()}
try{var SR=vcSR(),r=new SR();r.lang=LANG==="en"?"en-US":"ar-EG";r.continuous=true;r.interimResults=true;r.maxAlternatives=1;r.onstart=function(){VC.seen={};VC.live=1;vcUpd()};r.onresult=vcRes;
r.onerror=function(e){var c=e.error||"";if(c==="no-speech"||c==="aborted")return;VC.err=c;if(c==="not-allowed"||c==="service-not-allowed"||c==="audio-capture"){vcStop();draw();return}
if(c==="network"||c==="language-not-supported"){vcStop();VC.err="";VC.note="التعرّف على الكلام مش متاح دلوقتي (إنترنت أو لغة)، فاتحوّلنا لوضع النبرات.";vcBurstStart();draw()}};
r.onend=function(){VC.live=0;if(VC.on&&VC.rec===r)setTimeout(function(){if(VC.on&&VC.rec===r){try{r.start()}catch(x){}}},350)};
VC.rec=r;VC.on=1;VC.live=0;VC.seen={};r.start()}catch(e){VC.on=0;VC.rec=null;VC.err="start"}}
function vcStart(){VC.err="";VC.note="";VC.hl="";if(vcMode()==="b")vcBurstStart();else vcStartS()}
function vcStop(){VC.on=0;VC.live=0;var r=VC.rec;VC.rec=null;if(r){try{r.onend=null;r.onerror=null;r.stop()}catch(e){}}var b=VC.b;VC.b=null;VC.bm=0;if(b){clearInterval(b.tm);try{b.stm.getTracks().forEach(function(t){t.stop()})}catch(e){}try{b.ac.close()}catch(e){}}}
function vcStat(){vcI();var m=vcMode(),o=[];if(window.isSecureContext===false)o.push("⚠ الميكروفون بيشتغل بس على رابط https (أو localhost). افتح التطبيق من رابط آمن.");
if(VC.err==="not-allowed"||VC.err==="service-not-allowed"||VC.err==="audio-capture"||VC.err==="nomic")o.push("الميكروفون مقفول أو مش متاح. اسمح بيه من إعدادات المتصفح وجرّب تاني.");
if(VC.note)o.push(VC.note);
if(VC.bm)o.push(VC.live?"🟢 وضع النبرات شغّال: بيعدّ بس صوت الإنسان (مش التصفيق أو الحديد أو الضجيج). كل رقم تقوله بصوت واضح = تكرار، من غير إنترنت. الموسيقى العالية بتلخبط، فخلّيها واطية أو استخدم سماعات.":"⏳ بيشغّل الميكروفون... وافق على الإذن لو ظهر.");
else if(VC.on)o.push(VC.live?"🟢 الميكروفون شغّال: قول واحد، اتنين، تلاتة... مع كل تكرار. الأحسن موسيقى واطية أو سماعات.":"⏳ بيشغّل الميكروفون... وافق على الإذن لو ظهر.");
else o.push(m==="b"?"اضغط 🎤 وعدّ بصوتك: كل رقم = تكرار (من غير إنترنت).":"اضغط 🎤 وعدّ بصوتك مع كل تكرار. (بيحتاج إنترنت، والصوت بيتعالج عن طريق خدمة المتصفح.)");
if(!vcSR())o.push("متصفحك مش بيدعم التعرّف على الكلام، فبنستخدم وضع النبرات.");
if(D.vc.voice&&vcNoAr())o.push("⚠ جهازك مفيهوش صوت عربي للتعليق الصوتي. نزّل صوت عربي من إعدادات النطق (Text-to-speech).");return o.join(" ")}
var vcOpen=0;
function vcCard(st,isF){var e=X[st.id];if(!e||e.u)return"";vcI();vcKey();var c=D.vc,m=vcMode(),sv=VC.on||VC.err||VC.note,stt='<p class="m" id="vcs" style="margin:6px 0 0">'+vcStat()+'</p>';
return'<div class="vcc"><div class="vcr"><div class="vcq"><span class="m">عدّاد التكرارات</span><b id="vcn"><bdi dir="ltr">'+VC.cnt+(isF?"":" / "+st.reps)+'</bdi></b></div><div class="vcb"><button data-a="vcp" data-x="-1" aria-label="−">−</button><button data-a="vcp" data-x="1" aria-label="+">+</button><button class="mic'+(VC.on?" on":"")+'" data-a="vcm" aria-label="'+(VC.on?"إيقاف العدّ":"العدّ بالصوت")+'">'+ico("mic",22)+'</button></div></div>'
+(VC.bm?'<div class="bar" style="margin-top:8px"><i id="vcl" style="width:0"></i></div><span id="vcV" class="m">—</span>':"")
+(VC.on?'<p class="m" id="vcH" style="margin:6px 0 0;min-height:1.4em">'+esc(VC.hl||"")+'</p>':"")+(sv?stt:"")
+'<button class="lnk" data-a="vco">'+(vcOpen?"إخفاء إعدادات الصوت":"إعدادات الصوت")+'</button>'
+(vcOpen?'<div class="vcp"><button data-a="vcv"'+(c.voice?' class="on"':"")+'>🔊 التعليق '+(c.voice?"شغّال":"مقفول")+'</button><button data-a="vca"'+(c.auto!==0?' class="on"':"")+'>⏭ إنهاء تلقائي</button><button data-a="vct">▶ جرّب الصوت</button>'+(VC.bm?'<button data-a="vcse">الحساسية: '+["صارمة","عادية","عالية"][c.sens==null?1:c.sens]+'</button>':"")+'<button data-a="vcmo" style="grid-column:1/-1">'+(m==="b"?"الوضع: عدّ النبرات (من غير إنترنت) · اضغط للتبديل لعدّ الكلام":"الوضع: عدّ الكلام (أرقام) · اضغط للتبديل لعدّ النبرات")+'</button></div>'+(sv?"":stt):"")+'</div>'}
document.addEventListener("pointerdown",function(){if(VC.un||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;VC.un=1;try{var u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}catch(e){}},{passive:true});
setInterval(function(){var ph=ses?ses.ph:"";if(VC.on&&(!ses||ph==="d"||ph==="x"))vcStop();if(ses&&ph==="w"){vcKey();var st=ses.steps[ses.i];if(VC.on&&D.vc&&D.vc.voice&&st&&st.id&&X[st.id]&&!X[st.id].u&&Date.now()-VC.lc>14000){VC.lc=Date.now();vcSay(vcPk(VP("idle")))}}
if(VC.lph!==ph){if(ph==="r"&&D.vc&&D.vc.voice&&VC.key)vcSay(vcPk(VP(VC.pr===VC.key?"rest2":"rest")),0,{r:.95});VC.lph=ph}},250);
AU.onerror=function(){var q=MU.list[MU.cur];if(q)MU.bad[q.id]=1;if(++MU.err<MU.list.length)muNext(1);else{AU.removeAttribute("src");MU.cur=-1;MU.err=0;muR()}};
AU.onplaying=function(){var q=MU.list[MU.cur];if(q)delete MU.bad[q.id];MU.err=0};AU.onplay=AU.onpause=function(){muUI()};
function muCtl(){return'<button data-a="mpv" data-x="-1" aria-label="السابق">⏮</button><button data-a="mpp" class="p" aria-label="تشغيل / إيقاف">'+(MU.cur>=0&&!AU.paused?"⏸":"▶")+'</button><button data-a="mpv" data-x="1" aria-label="التالي">⏭</button><button data-a="mst" aria-label="إيقاف">⏹</button><span class="mpn">🎵 '+esc(MU.cur>=0&&MU.list[MU.cur]?MU.list[MU.cur].name:"موسيقى")+'</span>'}
function muUI(){var mp=$("mp");if(!mp){mp=document.createElement("div");mp.id="mp";mp.onclick=function(e){var b=e.target.closest&&e.target.closest("[data-a]");if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.x)};document.body.appendChild(mp)}
  var inS=!!(ses&&ses.ph!=="d"),on=MU.cur>=0||(inS&&(MU.list.length||D.mu.links.length));if(inS&&ses.ph==="x"&&!AU.paused)AU.pause();document.body.classList.toggle("mpv",on);mp.hidden=!on;
  var h=MU.list.length?muCtl():'<button data-a="mpl2">🎵 افتح قايمتك</button>',np=$("mnp");if(on)mp.innerHTML=LANG==="en"?T(h):h;
  if(np){var h2=MU.cur>=0?muCtl():"";np.innerHTML=LANG==="en"?T(h2):h2;np.hidden=!h2}}
function muHome(){var n=MU.list.length,m=D.mu;return'<div class="c"><div class="mh"><h2 style="margin:0">🎵 موسيقى التمرين</h2><button data-a="muo">إدارة</button></div><p class="m" style="margin:6px 0 0">'+(n?n+" أغنية · "+(m.auto?"بتشتغل تلقائيًا مع بداية الجلسة":"التشغيل التلقائي مقفول"):"ضيف أغانيك المفضلة وهتشتغل مع بداية كل جلسة.")+'</p></div>'}
function mMu(){var m=D.mu,tot=0,o='<div class="mh"><h2 style="margin:0">🎵 موسيقى التمرين</h2><button data-a="mx" aria-label="إغلاق">✕</button></div><div id="mnp" class="c" style="display:flex;gap:6px;align-items:center" hidden></div><div class="c"><p class="m">ضيف أغاني من ملفات موبايلك أو جهازك. بتتحفظ على الجهاز ده بس (مش في النسخة الاحتياطية) وبتشتغل من غير نت. استخدم ملفات تملكها.</p><button class="p big" data-a="mfp">➕ ضيف أغاني</button>'+(MU.msg?'<div class="warn">'+MU.msg+'</div>':'');
  MU.list.forEach(function(q,i){tot+=q.size||0;o+='<div class="chr"><b>'+esc(q.name)+'</b><div class="m">'+(q.size/1048576).toFixed(1)+' MB</div>'+(MU.bad[q.id]?'<div class="warn">⚠ الملف ده مش مدعوم على جهازك (جرّب mp3 أو m4a).</div>':'')+'<div class="g g2"><button data-a="mpl" data-x="'+i+'">▶</button><button data-a="mdl" data-x="'+q.id+'">مسح</button></div></div>'});
  if(!MU.list.length)o+='<p class="m">مفيش أغاني لسه.</p>';else o+='<p class="m">المساحة المستخدمة: '+(tot/1048576).toFixed(1)+' MB</p>';
  o+='<div class="g g2" style="margin-top:8px"><button data-a="mau" class="'+(m.auto?"on":"")+'">تشغيل تلقائي: '+(m.auto?"شغّال":"قافل")+'</button><button data-a="msh" class="'+(m.shuf?"on":"")+'">ترتيب عشوائي: '+(m.shuf?"شغّال":"قافل")+'</button></div><div class="g g2" style="margin-top:8px"><button data-a="mvl" data-x="-1">🔉</button><button data-a="mvl" data-x="1">🔊</button></div><p class="m">الصوت: '+Math.round(m.vol*100)+'%</p></div>';
  o+='<div class="c"><h2>روابط قوايمك (يوتيوب، سبوتيفاي…)</h2><p class="m">الروابط بتتفتح في تطبيقها أو تبويب جديد، ومبتتحكمش فيها من التطبيق.</p><input id="mlu" type="url" dir="ltr" placeholder="لصق الرابط هنا" style="width:100%;margin:4px 0"><input id="mln" placeholder="اسم القايمة (اختياري)" style="width:100%;margin:4px 0"><button data-a="mlk">ضيف رابط</button><p class="m" id="mlm"></p>';
  m.links.forEach(function(l,i){o+='<div class="chr"><b>'+esc(l.n||l.u)+'</b><div class="g g2"><a class="vl" href="'+esc(l.u)+'" target="_blank" rel="noopener">افتح</a><button data-a="mlx" data-x="'+i+'">مسح</button></div></div>'});
  return o+'</div>'}
/* league */
var LGE=["💪","🔥","⚡","🦁","🐯","🚀","🏃","🎯"],LGP=null;
function wkS(k){var d=new Date(k+"T12:00:00");return dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7))}
function lgCalc(){var wk=wkS(dk()),tot=0,wp=0,ws=0,bw=0,cw=0;
  Object.keys(D.log).forEach(function(k){var l=D.log[k],n=0;Object.keys(l.x||{}).forEach(function(i){n+=+l.x[i]||0});var q=Math.min(150,50+2*Math.min(n,50));tot+=q;if(wkS(k)===wk){wp+=q;ws++}});
  Object.keys(D.bd).forEach(function(k){var ch=k.indexOf("ch:")===0,v=ch?100:30;tot+=v;if(wkS(D.bd[k])===wk){if(ch)cw+=v;else bw+=v}});
  wp+=Math.min(150,bw)+Math.min(200,cw);if(D.days.length&&ws>=D.days.length)wp+=20;return{wk:wk,p:wp,t:tot,s:ws}}
function lgCard(){var c=lgCalc(),m=D.lg.me;return{v:1,id:m.id,n:m.n,e:m.e,l:D.lg.code||"",w:c.wk,p:c.p,t:c.t,s:c.s,st:strk(),b:Object.keys(D.bd).length,ts:Date.now()}}
function lgEnc(c){return btoa(unescape(encodeURIComponent(JSON.stringify(c)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function lgDec(t){try{t=String(t).trim();var i=t.indexOf("lg=");if(i>=0)t=t.slice(i+3);t=t.replace(/[^A-Za-z0-9_\-]/g,"").replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";var c=JSON.parse(decodeURIComponent(escape(atob(t))));
  if(!c||c.v!==1||typeof c.id!=="string"||typeof c.n!=="string"||!c.id)return null;c.id=c.id.slice(0,12);c.n=c.n.slice(0,20);c.e=LGE.indexOf(c.e)>=0?c.e:"💪";["p","t","s","st","b"].forEach(function(k){c[k]=Math.max(0,Math.min(99999,+c[k]||0))});if(c.p>1600)return null;c.w=String(c.w||"").slice(0,10);c.l=String(c.l||"").slice(0,20);c.ts=+c.ts||0;return c}catch(e){return null}}
function lgAdd(c){var L=D.lg;if(!c)return"الكود مش صالح.";if(c.id===L.me.id)return"ده كودك أنت.";if(L.code&&c.l!==L.code)return"الكود ده من دوري تاني.";if(!L.code&&c.l&&!Object.keys(L.mem).length)L.code=c.l;else if(!L.code&&c.l)return"الكود ده من دوري تاني.";var o=L.mem[c.id];if(o&&o.ts>c.ts)return"عندك نسخة أحدث من نتيجته.";L.mem[c.id]=c;save();return"اتضاف: "+c.n}
function lgRows(){var wk=wkS(dk()),me=lgCalc(),L=D.lg,r=[{me:1,n:L.me.n||"أنت",e:L.me.e,p:me.p,t:me.t,s:me.s,st:strk(),b:Object.keys(D.bd).length,cur:1}];
  Object.keys(L.mem).forEach(function(k){var c=L.mem[k],cur=c.w===wk;r.push({id:k,n:c.n,e:c.e,p:cur?c.p:0,t:c.t,s:cur?c.s:0,st:c.st,b:c.b,cur:cur,ts:c.ts})});
  r.sort(function(a,b){return b.p-a.p||b.t-a.t});return r}

var GPEND=null,GB=null,GBT=0,GST="",GBASE="",GMIX=0;
function gClean(u){u=String(u||"").trim();return/^https?:\/\/[^\s"'<>]{3,120}$/.test(u)?u.replace(/\/+$/,""):""}
function gymHash(){var m=/^#gym=(.+)$/.exec(location.hash);if(!m)return;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
  try{var t=m[1].replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";var c=JSON.parse(decodeURIComponent(escape(atob(t))));
    if(c&&c.v===1&&typeof c.c==="string"&&typeof c.k==="string"&&c.c.length<=40&&c.k.length<=80){GPEND={c:c.c,k:c.k,g:String(c.g||"").slice(0,40),n:String(c.n||"").slice(0,30),u1:gClean(c.u1),u2:gClean(c.u2)};md={t:"gm"};dm()}}catch(e){}}
function gFetch(path,opt){var g=D.gym,urls=[g.u1,g.u2].filter(Boolean),i=0,sec=location.protocol==="https:";opt=opt||{};
  function nx(){if(i>=urls.length)return Promise.reject(new Error("none"));var u=urls[i++];
    if(sec&&/^http:/.test(u)&&!/^http:\/\/(localhost|127\.0\.0\.1)/.test(u)){GMIX=1;return nx()}
    var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},i<urls.length?2500:7000);
    return fetch(u+path,{method:opt.method||"GET",headers:{"Content-Type":"application/json","Authorization":"Bearer "+g.tok},body:opt.body,signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm);if(!r.ok)throw new Error("http");GBASE=u;return r.json()}).catch(function(){clearTimeout(tm);return nx()})}
  return nx()}
function gymSync(quiet){var g=D.gym;if(!g||!g.on)return Promise.resolve();var c=lgCard();GST="sync";GMIX=0;if(!quiet&&md)dm(true);
  return gFetch("/api/v1/score",{method:"POST",body:JSON.stringify({v:1,w:c.w,n:c.n,e:c.e,p:c.p,t:c.t,s:c.s,st:c.st,b:c.b})}).then(function(){return gFetch("/api/v1/board?w="+encodeURIComponent(c.w))}).then(function(r){GB=r.rows||[];GBT=Date.now();GST="ok";if(md&&(md.t==="lg"||md.t==="gm"))dm(true)}).catch(function(){GST="err";if(md&&(md.t==="lg"||md.t==="gm"))dm(true)})}
function gymAuto(){if(D.gym&&D.gym.on)setTimeout(function(){gymSync(true)},800)}
function gStat(){if(GST==="sync")return"جاري الاتصال…";if(GST==="err")return(GMIX?"المتصفح بيمنع الاتصال بعنوان http من صفحة https. ":"")+"مقدرتش أوصل للسيرفر. اتأكد إنك على واي فاي الجيم أو عندك إنترنت.";
  if(GBASE)return(GBASE===D.gym.u1?"📶 متصل بشبكة الجيم":"🌐 متصل عن بعد")+(GBT?" · آخر تحديث "+new Date(GBT).toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"}):"");return"لسه ما اتصلتش."}
function gHmac(k,m){if(!(window.crypto&&crypto.subtle))return Promise.resolve(null);var e=new TextEncoder();return crypto.subtle.importKey("raw",e.encode(k),{name:"HMAC",hash:"SHA-256"},false,["sign"]).then(function(key){return crypto.subtle.sign("HMAC",key,e.encode(m))}).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return("0"+x.toString(16)).slice(-2)}).join("").slice(0,10)}).catch(function(){return null})}
function gPayload(){var g=D.gym,w=Math.floor(Date.now()/30000);return gHmac(g.tok,g.id+":"+w).then(function(m){return m?"COACH1:"+g.id+":"+w+":"+m:"COACH1:"+g.id})}
function gQr(){var el=$("gqr");if(!el||!D.gym)return;gPayload().then(function(t){var e2=$("gqr");if(!e2)return;var q=qrcode(0,"M");q.addData(t);q.make();e2.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});e2.setAttribute("data-p",t);var tt=$("gqt");if(tt)tt.textContent=t.split(":").length>3?"الكود بيتجدد كل 30 ثانية، فسكرين شوت قديم مش هيشتغل.":"كود ثابت (المتصفح مش بيدعم التشفير هنا). افتح التطبيق على HTTPS علشان الكود يتجدد."})}
setInterval(function(){if(md&&md.t==="gm"&&D.gym&&D.gym.on&&!GPEND)gQr()},5000);
window.addEventListener("hashchange",gymHash);
function gymHomeLine(){var g=D.gym;if(!g||!g.on)return"";return'<div class="g g3" style="margin-top:8px"><button class="p" data-a="gmo">🏋️ بطاقة الجيم (QR)</button><button data-a="ar">🎮 الأرينا</button><button data-a="gms">تحديث الترتيب</button></div>'}
function lgHome(){return lgHome0().replace(/<\/div>$/,gymHomeLine()+"</div>")}
function gymBoardCard(){var g=D.gym;if(!g||!g.on)return"";if(!GB&&GST!=="sync"&&GST!=="err")setTimeout(function(){gymSync(true)},50);
  var md3=["🥇","🥈","🥉"],o='<div class="c"><div class="mh"><h2 style="margin:0">🏋️ ترتيب '+esc(g.gn||"الجيم")+'</h2><button data-a="gms">تحديث</button></div><p class="m">'+gStat()+'</p>';
  (GB||[]).slice(0,20).forEach(function(x,i){o+='<div class="chr"'+(x.me?' style="border-color:var(--a)"':'')+'><div class="mh"><b>'+(md3[i]||(i+1)+".")+' '+esc(x.e)+' '+esc(x.n||"عضو")+'</b><b>'+(+x.p||0)+' نقطة'+(x.a?' · أرينا '+x.a:'')+'</b></div><div class="m">جلسات: '+(+x.s||0)+' · ستريك: '+(+x.st||0)+' · شارات: '+(+x.b||0)+'</div></div>'});
  return o+(GB&&!GB.length?'<p class="m">لسه محدش شارك نتيجة الأسبوع ده.</p>':'')+'</div>'}
var ARN={ping:0,base:"",room:"",st:null,list:null,board:null,tab:"g",off:0,err:"",net:0,v:0,hs:0,pt:0,iv:0,sel:{type:"reps",ex:"ضغط",tg:20,teams:0},busy:0};
function aUrls(){var g=D.gym||{},a=[];[GBASE,g.u1,g.u2].forEach(function(u){if(u&&a.indexOf(u)<0)a.push(u)});return a}
function aReq(path,opt){opt=opt||{};var urls=aUrls(),i=0,g=D.gym,sec=location.protocol==="https:";
function nx(){if(i>=urls.length)return Promise.reject(new Error("none"));var u=urls[i++];if(sec&&/^http:/.test(u)&&!/^http:\/\/(localhost|127\.0\.0\.1)/.test(u)){GMIX=1;return nx()}
var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},3000),t0=Date.now();
return fetch(u+path,{method:opt.method||"GET",headers:{"Content-Type":"application/json","Authorization":"Bearer "+g.tok},body:opt.body,signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm);return r.json().catch(function(){return{}}).then(function(j){var t1=Date.now();GBASE=u;ARN.base=u;ARN.ping=t1-t0;ARN.net=1;if(j&&j.now)ARN.off=j.now-(t0+t1)/2;return{s:r.status,j:j||{}}})}).catch(function(){clearTimeout(tm);return nx()})}
return nx()}
function aClock(){return Date.now()+ARN.off}
function aMe(){var m=(D.lg&&D.lg.me)||{};return{n:m.n||"عضو",e:m.e||"💪"}}
function aErr(code){return{host:"بس المضيف يقدر يبدأ اللعبة.",started:"اللعبة بدأت بالفعل.",full:"الغرفة مليانة.",hosting:"عندك غرفة مفتوحة بالفعل.",gone:"الغرفة اتقفلت.",slow:"استنى ثانية وجرّب تاني.",notin:"إنت مش في الغرفة دي."}[code]||"حصلت مشكلة، جرّب تاني."}
function aSet(r){if(r.s===200&&r.j&&r.j.id){var o=ARN.st;ARN.st=r.j;ARN.room=r.j.id;ARN.err="";return o}ARN.err=aErr(r.j&&r.j.error);if(r.s===404){ARN.room="";ARN.st=null}return null}
function aTick(){if(view!=="ar"||!D.gym||!D.gym.on)return;
if(ARN.room){aReq("/api/v1/arena/"+ARN.room).then(function(r){if(r.s===404){ARN.room="";ARN.st=null;ARN.err="الغرفة اتقفلت.";draw();return}var o=ARN.st;ARN.st=r.j;var me0=r.j.players.filter(function(p){return p.me})[0];if(r.j.status==="live"&&r.j.type==="reps"&&me0&&!me0.done&&ARN.v>me0.v)aPost(ARN.v>=r.j.target);aPaint(o)}).catch(function(){ARN.net=0;draw()})}
else if(ARN.tab==="g")aReq("/api/v1/arena/list").then(function(r){var s=JSON.stringify(r.j.games);var ch=s!==JSON.stringify(ARN.list);ARN.list=r.j.games||[];if(ch||!ARN.net)draw()}).catch(function(){if(ARN.net){ARN.net=0;draw()}});
else aReq("/api/v1/arena/board?w="+encodeURIComponent(lgCard().w)).then(function(r){var ch=JSON.stringify(r.j.rows)!==JSON.stringify(ARN.board);ARN.board=r.j.rows||[];if(ch)draw()}).catch(function(){if(ARN.net){ARN.net=0;draw()}})}
function aPaint(o){var s=ARN.st;if(!s)return;if(!o||o.status!==s.status||o.players.length!==s.players.length||o.id!==s.id){draw();return}
var l=$("arl");if(l)l.innerHTML=arRank(s)}
function aTimer(){if(view!=="ar"||!ARN.st)return;var s=ARN.st,t=aClock(),c=$("arcd");
if(c&&s.status==="countdown"){var r=Math.ceil((s.startAt-t)/1000);c.textContent=r>0?r:"انطلق!"}
if(s.status==="live"&&s.type==="hold"){var v=$("arv");if(v)v.textContent=ARN.hs?((t-ARN.hs)/1000).toFixed(1):(ARN.v||0)+".0"}}
setInterval(aTimer,200);ARN.iv=setInterval(aTick,1000);
function aPost(done){if(ARN.pt&&!done)return;var go=function(){ARN.pt=0;if(!ARN.room)return;aReq("/api/v1/arena/"+ARN.room+"/progress",{method:"POST",body:JSON.stringify({v:ARN.v,done:done?1:0})}).then(function(r){if(r.s===200&&r.j.id){var o=ARN.st;ARN.st=r.j;aPaint(o)}}).catch(function(){})};if(done)go();else ARN.pt=setTimeout(go,150)}
function arCd(s){var r=Math.ceil((s.startAt-aClock())/1000);return r>0?r:"انطلق!"}
function arTeamCls(p){return p.team?"tmB":"tmA"}
function arRank(s){var P=s.players.slice();if(s.status!=="ended")P.sort(function(a,b){return b.v-a.v});var mx=s.type==="reps"?s.target:Math.max(5,P.reduce(function(m,p){return Math.max(m,p.v)},0)),o="";
if(s.teams&&s.status!=="lobby"){var t=[0,0];P.forEach(function(p){t[p.team]+=p.v});o+='<div class="art"><span class="tmA">الفريق الأحمر <b>'+t[0]+'</b></span><span class="tmB">الفريق الأزرق <b>'+t[1]+'</b></span></div>'}
P.forEach(function(p){o+='<div class="arr'+(p.me?" me":"")+'"><span class="arn">'+esc(p.e)+" "+esc(p.n)+'</span><div class="bar"><i class="'+(s.teams?arTeamCls(p):"")+'" style="width:'+Math.min(100,Math.round(p.v/Math.max(1,mx)*100))+'%"></i></div><b dir="ltr">'+p.v+(s.type==="hold"?"s":"")+'</b></div>'});return o}
function arPlayers(s){return'<div class="arpl">'+s.players.map(function(p){return'<span class="chip'+(s.teams?(p.team?" bl":" or"):"")+'">'+esc(p.e)+" "+esc(p.n)+(p.me?" (أنت)":"")+'</span>'}).join("")+'</div>'}
function arNet(){var g=D.gym,lan=ARN.base&&ARN.base===g.u1,s;if(!ARN.net)s='<span class="chip or">مفيش اتصال</span> <button data-a="arr">جرّب تاني</button>';else s='<span class="chip ok">'+(lan?"نقطة اتصال الجيم":"عن بُعد")+'</span> <span class="m"><bdi dir="ltr">'+ARN.ping+'ms</bdi></span>';
return'<div class="c arN"><div><b>'+esc(g.gn||"الجيم")+'</b><div class="m">'+(ARN.net?(lan?"متصل بنفس شبكة الجيم: أسرع وأدق للعب الجماعي.":"الاتصال عن بُعد ممكن يبقى أبطأ. اتصل بواي فاي الجيم للعب الأسرع."):"اتصل بنقطة اتصال (واي فاي) الجيم وجرّب تاني.")+'</div></div><div class="arns">'+s+'</div></div>'}
function arGames(){var S=ARN.sel,ex=S.type==="reps"?["ضغط","سكوات","كرنش بطن","عقلة"]:["بلانك","جلسة الحيطة","تعلّق على العقلة"];if(ex.indexOf(S.ex)<0)S.ex=ex[0];
var o='<div class="c"><h2>ابدأ لعبة</h2><div class="g g2"><button data-a="ark" data-x="reps" class="'+(S.type==="reps"?"on":"")+'">سباق تكرارات</button><button data-a="ark" data-x="hold" class="'+(S.type==="hold"?"on":"")+'">تحدي ثبات</button></div><div class="arC">'+ex.map(function(e){return'<button data-a="arx" data-x="'+e+'" class="'+(S.ex===e?"on":"")+'">'+e+'</button>'}).join("")+'</div>';
if(S.type==="reps")o+='<p class="m" style="margin:4px 0">عدد التكرارات</p><div class="g g4">'+[10,20,30,50].map(function(n){return'<button data-a="arn" data-x="'+n+'" class="'+(S.tg===n?"on":"")+'"><bdi dir="ltr">'+n+'</bdi></button>'}).join("")+'</div>';
o+='<p class="m" style="margin:10px 0 4px">طريقة اللعب</p><div class="g g2"><button data-a="aro" data-x="0" class="'+(!S.teams?"on":"")+'">فردي</button><button data-a="aro" data-x="1" class="'+(S.teams?"on":"")+'">فريقين</button></div><button class="p big" style="margin-top:12px" data-a="arc"'+(ARN.net?"":" disabled")+'>افتح الغرفة</button></div>';
o+='<div class="nsh"><h2>غرف مفتوحة</h2><button class="lnk" data-a="arr">تحديث</button></div>';var L=ARN.list;
if(!L)o+='<p class="m">بنجيب الغرف…</p>';else if(!L.length)o+='<p class="m">مفيش غرف مفتوحة دلوقتي. افتح أنت غرفة وادعي الأعضاء.</p>';
else L.forEach(function(g){o+='<div class="c arG"><div><b>'+esc(g.title)+(g.type==="reps"?" × "+g.target:"")+'</b><div class="m">'+(g.type==="reps"?"سباق تكرارات":"تحدي ثبات")+(g.teams?" · فريقين":"")+' · <bdi dir="ltr">'+g.n+'</bdi> لاعبين · '+(g.status==="lobby"?"مفتوحة":"بدأت")+'</div></div>'+(g.status==="lobby"?'<button class="p" data-a="arj" data-x="'+g.id+'">انضم</button>':'<span class="chip">بدأت</span>')+'</div>'});return o}
function arBoard(){var B=ARN.board,o='<div class="c"><h2>ترتيب الأرينا هذا الأسبوع</h2>';if(!B)return o+'<p class="m">بنجيب الترتيب…</p></div>';if(!B.length)return o+'<p class="m">لسه محدش لعب الأسبوع ده. أول لعبة تفتح الترتيب!</p></div>';
var md=["🥇","🥈","🥉"];B.forEach(function(x,i){o+='<div class="chr"'+(x.me?' style="border-color:var(--gold)"':"")+'><div class="mh"><b>'+(md[i]||(i+1)+".")+" "+esc(x.e)+" "+esc(x.n)+'</b><b>'+(+x.p||0)+' نقطة</b></div><div class="m">ألعاب: <bdi dir="ltr">'+(+x.g||0)+'</bdi> · انتصارات: <bdi dir="ltr">'+(+x.w||0)+'</bdi></div></div>'});return o+'</div>'}
function arLive(s){var me=s.players.filter(function(p){return p.me})[0]||{v:0,done:0},o="";
if(me.done)o+='<div class="arbig"><span class="m">خلّصت!</span><b dir="ltr">'+me.v+(s.type==="reps"?" / "+s.target:"s")+'</b><span class="m">استنى باقي اللاعبين…</span></div>';
else if(s.type==="reps")o+='<div class="arbig"><b id="arv" dir="ltr">'+ARN.v+' / '+s.target+'</b></div><button class="p big arTap" data-a="arp"><bdi dir="ltr">+1</bdi></button><div class="g g2" style="margin-top:8px"><button data-a="arm"><bdi dir="ltr">−1</bdi> (تصحيح)</button><button data-a="arx2">خلّصت</button></div>';
else o+='<div class="arbig"><b id="arv" dir="ltr">'+(ARN.hs?((aClock()-ARN.hs)/1000).toFixed(1):"0.0")+'</b><span class="m">ثانية</span></div><button class="p big arTap" data-a="arh">'+(ARN.hs?"نزلت":"ثبّت")+'</button>';
return o+'<h2 style="margin-top:14px">الترتيب اللحظي</h2><div id="arl">'+arRank(s)+'</div>'}
function arEnd(s){var o='<h2>النتيجة</h2>';if(s.teams&&s.tot)o+='<div class="art"><span class="tmA">الفريق الأحمر <b>'+s.tot[0]+'</b></span><span class="tmB">الفريق الأزرق <b>'+s.tot[1]+'</b></span></div><p class="m">'+(s.win<0?"تعادل!":"فاز الفريق "+(s.win===0?"الأحمر":"الأزرق"))+'</p>';
var md=["🥇","🥈","🥉"];o+=s.players.map(function(p,i){return'<div class="arr arE'+(p.me?" me":"")+'"><span class="arn">'+(s.teams?"":(md[i]||(i+1)+"."))+" "+esc(p.e)+" "+esc(p.n)+'</span><b dir="ltr">'+p.v+(s.type==="hold"?"s":"")+'</b><b class="arpt">+'+p.pts+' نقطة</b></div>'}).join("");return o+'<button class="p big" style="margin-top:12px" data-a="arl">رجوع للأرينا</button>'}
function arRoom(){var s=ARN.st,o='<div class="c arR"><div class="arh"><div><span class="m">'+(s.type==="reps"?"سباق تكرارات":"تحدي ثبات")+(s.teams?" · فريقين":" · فردي")+'</span><h2 style="margin:2px 0">'+esc(s.title)+(s.type==="reps"?" × "+s.target:"")+'</h2></div><div class="arcode"><span class="m">كود الغرفة</span><b dir="ltr">'+s.id+'</b></div></div>';
if(s.status==="lobby")o+=arPlayers(s)+(s.host?'<button class="p big" style="margin-top:12px" data-a="ars">ابدأ اللعبة</button><p class="m">بعد الضغط بيبدأ عدّ تنازلي 5 ثواني لكل اللاعبين في نفس اللحظة.</p>':'<p class="m">في انتظار المضيف يبدأ اللعبة…</p>')+'<button class="lnk" data-a="arl">خروج من الغرفة</button>';
else if(s.status==="countdown")o+='<div class="arcd"><span class="m">استعد</span><b id="arcd">'+arCd(s)+'</b></div>'+arPlayers(s);
else if(s.status==="live")o+=arLive(s);else o+=arEnd(s);return o+'</div>'}
function vArena(){var g=D.gym,o='<button data-a="hm" style="margin-bottom:8px">← رجوع</button><h1>الأرينا</h1>';
if(!g||!g.on)return o+'<div class="c"><h2>الأرينا محتاجة سيرفر الجيم</h2><p class="m">الأرينا وجيم مود بيشتغلوا لما الجيم يظبط سيرفره ويبعتلك لينك التفعيل. لو إنت عضو في جيم، اطلب منه اللينك أو الـQR.</p></div>';
o+=arNet();if(ARN.err)o+='<div class="warn">'+esc(ARN.err)+'</div>';if(ARN.room&&ARN.st)return o+arRoom();
o+='<div class="g g2 arT"><button data-a="art" data-x="g" class="'+(ARN.tab==="g"?"on":"")+'">الألعاب</button><button data-a="art" data-x="b" class="'+(ARN.tab==="b"?"on":"")+'">ترتيب الأرينا</button></div>';return o+(ARN.tab==="g"?arGames():arBoard())}

function mGym(){var g=D.gym,o='<div class="mh"><h2 style="margin:0">🏋️ الجيم</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>';
  if(GPEND)return o+'<div class="c"><h2>ربط بـ '+esc(GPEND.g||"الجيم")+'</h2><p>الجيم عايز يسجلك كعضو'+(GPEND.n?' باسم <b>'+esc(GPEND.n)+'</b>':'')+'.</p><p class="m">اللي هيتشارك مع الجيم: اسمك المختصر ونقاطك الأسبوعية وعدد جلساتك وشاراتك. <b>مش هيشوف</b> بياناتك الصحية ولا وزنك ولا تمارينك. تقدر تفك الربط في أي وقت.</p><div class="g g2"><button class="p" data-a="gmc">تأكيد الربط</button><button data-a="gmn">إلغاء</button></div></div>';
  if(g&&g.on){setTimeout(gQr,30);return o+'<div class="c" style="text-align:center"><h2>'+esc(g.gn||"الجيم")+(g.mn?' · '+esc(g.mn):'')+'</h2><div class="gqr" id="gqr" role="img" aria-label="كود QR بتاع عضويتك"></div><p>كود العضوية: <b dir="ltr">'+esc(g.id)+'</b></p><p class="m" id="gqt"></p></div><div class="c"><h2>الاتصال</h2><p class="m">'+gStat()+'</p><div class="g g2"><button class="p" data-a="gms">تحديث</button><button data-a="gmx">فك الربط</button></div></div><p class="m">متشاركش سكرين شوت للكود. والنقاط بتتبعت من جهازك ومبتتحققش منها.</p>'}
  return o+'<div class="c"><h2>اربط حسابك بالجيم</h2><p class="m">الأسهل: اطلب من الجيم لينك أو QR التفعيل وافتحه بكاميرا الموبايل. أو ادخل البيانات يدويًا:</p><label class="m">كود العضوية</label><input id="gc" dir="ltr" maxlength="40" style="width:100%"><label class="m">المفتاح السري</label><input id="gk" dir="ltr" maxlength="80" style="width:100%"><label class="m">عنوان سيرفر الجيم (واي فاي)</label><input id="gu1" dir="ltr" placeholder="http://192.168.1.10:8787" style="width:100%"><label class="m">عنوان السيرفر على الإنترنت</label><input id="gu2" dir="ltr" placeholder="https://gym.example.com" style="width:100%"><button class="p big" data-a="gmj">اربط</button><p class="m" id="gms2"></p></div>'}
function lgHome0(){var r=lgRows(),i=0;r.forEach(function(x,k){if(x.me)i=k});
  return'<div class="c"><div class="mh"><h2 style="margin:0">🏆 المنافسة</h2><button data-a="lgo">افتح</button></div><p class="m" style="margin:6px 0 0">'+(r.length>1?"ترتيبك "+(i+1)+" من "+r.length+" · "+r[i].p+" نقطة الأسبوع ده":"اعمل دوري مع أصحابك وتنافسوا على النقط كل أسبوع.")+'</p></div>'}
function mLg(){var L=D.lg,r=lgRows(),md3=["🥇","🥈","🥉"],o='<div class="mh"><h2 style="margin:0">🏆 المنافسة</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>';
  if(LGP)o+='<div class="c" style="border-color:var(--a)"><h2>اتلقيت نتيجة جديدة</h2><p>'+LGP.e+' <b>'+esc(LGP.n)+'</b> · '+LGP.p+' نقطة الأسبوع ده</p><div class="g g2"><button class="p" data-a="lpa">ضيفه للدوري</button><button data-a="lpx">تجاهل</button></div></div>';
  o+='<div class="c"><h2>ملفك</h2><input id="lgn" maxlength="20" placeholder="اسمك في الدوري" value="'+esc(L.me.n)+'" style="width:100%;margin:4px 0"><div>'+LGE.map(function(e,i){return'<button data-a="lge" data-x="'+i+'" class="'+(L.me.e===e?"on":"")+'" style="padding:6px 10px;margin:2px">'+e+'</button>'}).join("")+'</div><input id="lgc" maxlength="20" dir="ltr" placeholder="كود الدوري (اتفقوا عليه مع أصحابك)" value="'+esc(L.code)+'" style="width:100%;margin:6px 0"><button data-a="lgsv">حفظ</button></div>';
  o+=gymBoardCard();o+='<div class="c"><h2>ترتيب الأسبوع ده</h2>'+r.map(function(x,i){return'<div class="chr"'+(x.me?' style="border-color:var(--a)"':'')+'><div class="mh"><b>'+(md3[i]||(i+1)+".")+' '+x.e+' '+esc(x.n)+'</b><b>'+x.p+' نقطة</b></div><div class="m">جلسات الأسبوع: '+x.s+' · ستريك: '+x.st+' · شارات: '+x.b+' · إجمالي: '+x.t+' نقطة</div>'+(!x.me&&!x.cur?'<div class="m">لسه ماشاركش نتيجة الأسبوع ده.</div>':'')+(x.me?'':'<button data-a="lgd" data-x="'+x.id+'">إزالة</button>')+'</div>'}).join("")+'</div>';
  o+='<div class="c"><h2>شارك نتيجتك</h2><p class="m">ابعت اللينك لأصحابك على واتساب. لما يفتحوه هيضيفوا نتيجتك عندهم، وانت تضيف نتيجتهم بنفس الطريقة.</p><div class="g g2"><button class="p" data-a="lsh">مشاركة</button><button data-a="lwa">واتساب</button></div><p class="m" id="lgm"></p><textarea id="lgi" rows="3" dir="ltr" placeholder="الصق كود صاحبك أو اللينك هنا" style="width:100%"></textarea><button data-a="lgi2">ضيف نتيجة</button></div>';
  return o+'<p class="m">النقاط: 50 للجلسة + نقطتين لكل مجموعة (حد أقصى 150 في اليوم) + 30 لكل شارة (حد أقصى 150 في الأسبوع) + 100 لكل تحدي (حد أقصى 200) + 20 لأسبوع كامل. الحد اليومي بيمنع الإفراط في التمرين. النتايج بتتبادل بالكود ومبتتحققش منها، فالمنافسة قايمة على الأمانة بين الأصحاب.</p>'}
function lgSay(t){var m=$("lgm");if(m)m.textContent=T(t)}
function lgText(){var c=lgCard();return T("🏆 دوري FITZONE — ")+c.n+": "+c.p+" "+T("نقطة الأسبوع ده. افتح اللينك وضيف نتيجتي:")+"\n"+location.href.split("#")[0]+"#lg="+lgEnc(c)}
function lgHash(){if(!/^#lg=/.test(location.hash))return;var c=lgDec(location.hash);try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}if(c){LGP=c;md={t:"lg"};dm()}}
var TIER=["🥉","🥈","🥇"],TGL={bx:"🥊 عضلات ملاكمة",tn:"🧵 تقوية أوتار",lg:"🔗 تقوية أربطة",co:"🎯 كور",cd:"❤️ كارديو"};
var BF=[{id:"ses",g:1,ic:"🏁",n:"الالتزام",d:"عدد الجلسات اللي كمّلتها",th:[1,12,36],u:"جلسة مكتملة",v:function(S){return S.ses}},
{id:"pw",g:1,ic:"🗓️",n:"الأسابيع الكاملة",d:"أسابيع كمّلت فيها كل أيام خطتك",th:[1,4,12],u:"أسبوع كامل",v:function(S){return S.pw}},
{id:"min",g:1,ic:"⏱️",n:"وقت التمرين الكلي",d:"مجموع الدقايق اللي اتمرنتها",th:[150,600,1800],u:"دقيقة تمرين",v:function(S){return S.min}},
{id:"rg",g:1,ic:"🧭",n:"المستكشف",d:"عدد العضلات المختلفة اللي اشتغلت عليها",th:[4,8,12],u:"عضلة مختلفة",v:function(S){return S.rg}},
{id:"fl",g:1,ic:"⚡",n:"الفشل المنضبط",d:"مرات وصلت فيها للفشل العضلي بشكل سليم",th:[3,15,40],u:"مجموعة فشل ناجحة",v:function(S){return S.fail}},
{id:"care",g:1,ic:"⚖️",n:"متابعة الجسم",d:"مرات سجّلت فيها وزنك",th:[1,4,12],u:"قياس وزن",v:function(S){return(D.bw||[]).length}},
{id:"tg_bx",g:2,ic:"🥊",n:"عضلات الملاكمة",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.bx||0}},
{id:"tg_tn",g:2,ic:"🧵",n:"حارس الأوتار",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.tn||0}},
{id:"tg_lg",g:2,ic:"🔗",n:"حارس الأربطة",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.lg||0}},
{id:"tg_co",g:2,ic:"🎯",n:"قلب الكور",d:"مجموعات في تمارين موسومة بالوسم ده",th:[20,80,200],u:"مجموعة تمرين",v:function(S){return S.tag.co||0}},
{id:"tg_cd",g:2,ic:"❤️",n:"نبض الكارديو",d:"مجموعات في تمارين موسومة بالوسم ده",th:[10,40,100],u:"مجموعة تمرين",v:function(S){return S.tag.cd||0}}];
var CH=[{id:"wk",ic:"🔥",n:"تحدي الالتزام",d:"كمّل جلسات خطتك في أسبوع واحد",days:7,tg:function(){return Math.max(2,Math.min(D.days.length||3,4))},u:"جلسة مكتملة",v:function(W){return W.ses}},
{id:"bx",ic:"🥊",n:"تحدي الملاكمة",d:"مجموعات من تمارين وسم عضلات الملاكمة",days:14,tg:40,u:"مجموعة تمرين",v:function(W){return W.tag.bx||0}},
{id:"co",ic:"🎯",n:"تحدي الكور",d:"مجموعات من تمارين وسم كور",days:14,tg:30,u:"مجموعة تمرين",v:function(W){return W.tag.co||0}},
{id:"tn",ic:"🧵",n:"تحدي الأوتار",d:"مجموعات من تمارين وسم تقوية أوتار",days:14,tg:25,u:"مجموعة تمرين",v:function(W){return W.tag.tn||0}},
{id:"lg",ic:"🔗",n:"تحدي الأربطة",d:"مجموعات من تمارين وسم تقوية أربطة",days:14,tg:25,u:"مجموعة تمرين",v:function(W){return W.tag.lg||0}},
{id:"rg",ic:"🧭",n:"تحدي التنوّع",d:"اشتغل على عضلات مختلفة",days:14,tg:8,u:"عضلة مختلفة",v:function(W){return W.rg}},
{id:"cd",ic:"❤️",n:"تحدي القلب",d:"مجموعات من تمارين وسم كارديو",days:14,tg:20,u:"مجموعة تمرين",v:function(W){return W.tag.cd||0}},
{id:"fl",ic:"⚡",n:"تحدي الفشل المنضبط",d:"مجموعات فشل بشكل سليم",days:14,tg:3,u:"مجموعة فشل ناجحة",need:function(){return D.un.indexOf("fail")>=0||D.goals.indexOf("fail")>=0},v:function(W){return W.fail}}];
function chOf(id){return CH.filter(function(c){return c.id===id})[0]}
function chT(c){return typeof c.tg==="function"?c.tg():c.tg}
function bdStats(a,z){var key=(a||"")+"|"+(z||""),c=BSC[key];if(c&&c.lv===LV)return c.S;var S={ses:0,min:0,fail:0,tag:{},reg:{},wk:{},pw:0};
Object.keys(D.log).forEach(function(k){if(a&&(k<a||k>z))return;var l=D.log[k],d=new Date(k+"T12:00:00"),w=dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7));S.ses++;S.min+=l.m||0;if(l.f)S.fail+=l.f.k||0;S.wk[w]=(S.wk[w]||0)+1;
Object.keys(l.x||{}).forEach(function(id){var n=+l.x[id]||0;if(!X[id]||!n)return;tagsOf(id).forEach(function(t){S.tag[t[0]]=(S.tag[t[0]]||0)+n});var p=pr(id);if(p)S.reg[p]=(S.reg[p]||0)+n})});
var np=D.days.length;if(np)Object.keys(S.wk).forEach(function(w){if(S.wk[w]>=np)S.pw++});S.rg=Object.keys(S.reg).length;BSC[key]={lv:LV,S:S};return S}
function evalBd(){if(EVK===LV+dk())return[];var S=bdStats(),nb=[];
BF.forEach(function(f){var v=f.v(S);f.th.forEach(function(t,i){var k=f.id+":"+i;if(v>=t&&!D.bd[k]){D.bd[k]=dk();nb.push({ic:TIER[i]+" "+f.ic,n:f.n})}})});
D.ch.a=D.ch.a.filter(function(a){var c=chOf(a.id);if(!c)return false;var end=addDays(a.s,c.days-1);
if(c.v(bdStats(a.s,end))>=chT(c)){D.ch.dn[a.id]=(D.ch.dn[a.id]||0)+1;D.bd["ch:"+a.id]=D.bd["ch:"+a.id]||dk();nb.push({ic:"🏆 "+c.ic,n:c.n,ch:1});return false}
return dk()<=end});
if(nb.length){D.bn=(D.bn||[]).concat(nb.map(function(x){return x.ic}));save()}EVK=LV+dk();return nb}
function bdBar(v,t){return'<div class="bar"><i style="width:'+Math.min(100,Math.round(v/t*100))+'%"></i></div>'}
function chRow(a){var c=chOf(a.id),end=addDays(a.s,c.days-1),W=bdStats(a.s,end),v=Math.min(c.v(W),chT(c)),left=Math.max(1,Math.round((new Date(end+"T12:00:00")-new Date(dk()+"T12:00:00"))/864e5)+1);
return'<div class="chr"><b>'+c.ic+' '+c.n+'</b><div class="m">'+c.d+' · '+chT(c)+' '+c.u+'</div>'+bdBar(v,chT(c))+'<div class="m"><bdi dir="ltr">'+v+' / '+chT(c)+'</bdi> · '+left+' '+(left===1?"يوم متبقي":"أيام متبقية")+'</div><button data-a="chx" data-x="'+c.id+'">إلغاء التحدي</button></div>'}
function bdHome(){evalBd();var tot=0,got=0,last=[];BF.forEach(function(f){f.th.forEach(function(t,i){tot++;if(D.bd[f.id+":"+i]){got++;last.push([D.bd[f.id+":"+i],TIER[i]+f.ic])}})});
last.sort(function(a,b){return a[0]<b[0]?1:-1});
return'<div class="c"><div class="mh"><h2 style="margin:0">🏅 الشارات والتحديات</h2>'+((D.bn||[]).length?'<span class="chip ok">جديد</span>':'')+'</div><p class="m" style="margin:6px 0">'+got+' / '+tot+' شارة <span class="bdm">'+last.slice(0,6).map(function(x){return x[1]}).join(" ")+'</span></p>'+(D.ch.a.length?D.ch.a.map(chRow).join(""):'<p class="m">ابدأ تحدي من القايمة علشان تحفّز نفسك.</p>')+'<button data-a="bdo" class="big">عرض الكل</button></div>'}
function fRow(f,S){var v=f.v(S),nx=-1,i,o='';for(i=0;i<f.th.length;i++)if(v<f.th[i]){nx=i;break}
return'<div class="c bdc"><div class="mh"><b>'+f.ic+' '+f.n+'</b><span class="bdm">'+f.th.map(function(t,i){return D.bd[f.id+":"+i]?TIER[i]:'<span class="lk">○</span>'}).join(" ")+'</span></div><div class="m">'+f.d+'</div>'+(nx<0?'<div class="m">✓ كل المستويات اتفتحت</div>'+bdBar(1,1):bdBar(v,f.th[nx])+'<div class="m">'+TIER[nx]+' <bdi dir="ltr">'+v+' / '+f.th[nx]+'</bdi> '+f.u+'</div>')+'</div>'}
function mBd(){var S=bdStats(),o='<div class="mh"><h2 style="margin:0">🏅 الشارات والتحديات</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>',act=D.ch.a.map(function(a){return a.id});
o+='<div class="c"><h2>التحديات</h2><p class="m">التحديات اختيارية ومفيش عقوبة لو سبتها أو وقفت بسبب ألم أو تعب. تقدر تشغّل تحديين مع بعض بحد أقصى.</p>';
if(D.ch.a.length)o+='<h2 class="sec">شغّال دلوقتي</h2>'+D.ch.a.map(chRow).join("");
if(D.ch.a.length>=2)o+='<p class="m">وصلت للحد الأقصى: تحديين شغّالين.</p>';
o+='<h2 class="sec">متاحة</h2>'+CH.filter(function(c){return act.indexOf(c.id)<0}).map(function(c){var nd=c.need&&!c.need(),ok=!nd&&D.ch.a.length<2,n=D.ch.dn[c.id]||0;
return'<div class="chr"><b>'+c.ic+' '+c.n+'</b>'+(n?' <span class="chip ok">✔ '+n+' / اتكمّل</span>':'')+'<div class="m">'+c.d+' · '+chT(c)+' '+c.u+' · خلال '+c.days+' أيام</div><button data-a="chs" data-x="'+c.id+'"'+(ok?'':' disabled')+'>ابدأ التحدي</button>'+(nd?'<div class="m">التحدي ده محتاج تفتح هدف الفشل العضلي الأول.</div>':'')+'</div>'}).join("")+'</div>';
o+='<h2 class="sec">الالتزام والتقدم</h2>'+BF.filter(function(f){return f.g===1}).map(function(f){return fRow(f,S)}).join("");
o+='<h2 class="sec">شارات الوسوم</h2>'+BF.filter(function(f){return f.g===2}).map(function(f){return fRow(f,S)}).join("");
return o+'<p class="m">الشارات للتحفيز بس: مفيش أي شارة بتعتمد على وزن تقيل أو تمرين مع ألم، ووسوم الأوتار والأربطة بتوصف نوع الحِمل ومش علاج.</p>'}
function nbHtml(){var nb=(ses&&ses.nb)||[];if(!nb.length)return"";return'<div class="c" style="border-color:var(--a)"><h2>🎉 شارات جديدة</h2>'+nb.map(function(x){return'<div class="bdn">'+x.ic+' <b>'+x.n+'</b>'+(x.ch?' · <span class="chip ok">تحدي اتكمّل</span>':'')+'</div>'}).join("")+'<button data-a="bdo">عرض الكل</button></div>'}
function bdFor(id){var S=bdStats(),o='',seen={};tagsOf(id).forEach(function(t){var f=BF.filter(function(x){return x.id==="tg_"+t[0]})[0];if(!f||seen[f.id])return;seen[f.id]=1;var v=f.v(S),nx=-1,i;for(i=0;i<f.th.length;i++)if(v<f.th[i]){nx=i;break}
o+='<div class="m">'+f.ic+' <b>'+f.n+'</b> · مجموعاتك: <bdi dir="ltr">'+v+(nx>=0?' / '+f.th[nx]:'')+'</bdi></div>'});
if(pr(id))o+='<div class="m">🧭 بيتحسب كمان في شارة المستكشف</div>';
return o?'<div class="c"><h2>🏅 بيتحسب في الشارات</h2>