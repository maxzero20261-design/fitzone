دك.","An estimate using the Epley formula. Don't attempt a max lift without a spotter.")+'</p></div>'}
function vProg(){
var o='<div class="c"><h2>وزن الجسم</h2><div class="wr"><input id="bwi" type="number" inputmode="decimal" step="0.1" placeholder="وزنك النهارده (كجم)"><button class="p" data-a="bw">سجّل</button></div>',b=D.bw.slice(-12);
if(b.length){var f=b[0].kg,l=b[b.length-1].kg;o+='<p class="m">الوزن الحالي '+l+' كجم'+(b.length>1?' · التغيير '+(l-f>0?"+":"")+(l-f).toFixed(1)+' كجم':'')+'</p>'+spark(b.map(function(x){return x.kg}),"var(--a)")}
else o+='<p class="m">سجّل وزنك مرة في الأسبوع في نفس الوقت، والتغذية هتتظبط عليه.</p>';
o+='</div>'+msCards()+pgCard()+'<div class="c"><h2>الأحمال (أجهزة الجيم)</h2>';
var any=0;LD.forEach(function(id){var a=D.w[id];if(!a||!a.length)return;any=1;var f=a[0].kg,l=a[a.length-1].kg;o+='<div style="margin-bottom:8px"><b>'+X[id].n+'</b> <span class="chip or">'+l+' كجم × '+a[a.length-1].r+'</span>'+(a.length>1?'<span class="chip bl">'+(l-f>=0?"+":"")+(l-f)+' كجم من أول مرة</span>':'')+spark(a.slice(-12).map(function(x){return x.kg}),"var(--o)")+'</div>'});
if(!any)o+='<p class="m">هتظهر هنا بعد ما تسجل الوزن في تمارين الجيم.</p>';
o+='</div><div class="c"><h2>جلسات آخر 8 أسابيع</h2><div class="wk">';
var d=new Date(),off=(d.getDay()+1)%7,cs=[],mx=1;
for(var i=7;i>=0;i--){var s=new Date(d.getFullYear(),d.getMonth(),d.getDate()-off-7*i),e=new Date(s.getFullYear(),s.getMonth(),s.getDate()+7),ks=dk(s),ke=dk(e),n=Object.keys(D.log).filter(function(k){return k>=ks&&k<ke}).length;cs.push(n);if(n>mx)mx=n}
cs.forEach(function(n){o+='<div><i style="height:'+Math.round(n/mx*70)+'px"></i><span>'+n+'</span></div>'});
return o+'</div><p class="m">الأحدث على اليمين، وآخر عمود هو الأسبوع الحالي.</p></div>'}
var dayOv=null,recWarn=0;
var TY={full:{n:"جسم كامل",d:"كل المجموعات الأساسية"},upf:{n:"علوي أمامي",d:"صدر وكتف أمامي وباي وبطن"},upb:{n:"علوي خلفي",d:"ضهر وترابيس وكتف خلفي وتراي"},lof:{n:"سفلي أمامي",d:"فخذ أمامي وداخلي وبطن"},lob:{n:"سفلي خلفي",d:"مؤخرة وفخذ خلفي وسمانة وأسفل الضهر"}};
var TYL={up:{n:"علوي"},lo:{n:"سفلي"},push:{n:"دفع"},pull:{n:"سحب"},leg:{n:"رجل"}};
var TB={full:[["legs"],["push"],["pull"],["glu"],["core"]],upf:[["push","UF"],["push","UF"],["push","UF"],["pull","UF"],["core","UF"]],upb:[["pull","UB"],["pull","UB"],["pull","UB"],["push","UB"],["push","UB"]],lof:[["legs","LF"],["legs","LF"],["legs","LF"],["legs","LF"],["core","LF"]],lob:[["glu","LB"],["glu","LB"],["legs","LB"],["legs","LB"],["pull","LB"],["core","LB"]]},effTy="full";
function cyc(){var n=D.days.length;return n>=5?["upf","upb","lof","lob","full"]:n===4?["upf","upb","lof","lob"]:["full"]}
function dtype(){var c=cyc();return c[D.n%c.length]}
function ysKeys(){var y=D.log[dk(new Date(Date.now()-864e5))];return(y&&y.s)||[]}
function cf(b,ys){return ys.some(function(k){var p=String(k).split(":");return p[0]===b[0]&&(!b[1]||!p[1]||p[1]===b[1])})}
function slots(){var g=slotsG(),t=dtype(),ys=ysKeys(),S=function(b){return b[0]!=="cardio"&&b[0]!=="core"},mk=function(ty){return TB[ty].filter(function(b){return g.indexOf(b[0])>=0})},a=mk(t),ty=t;
if(a.filter(S).length<2&&t!=="full"){a=mk("full");ty="full"}
if(g.indexOf("cardio")>=0)a=a.concat([["cardio"]]);
var f=a.filter(function(b){return!S(b)||!cf(b,ys)});recWarn=0;if(f.some(S))a=f;else if(ys.length)recWarn=1;
effTy=ty;return a}
function wsk(){var d=new Date();return dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7))}
function dl(){var n=D.lw===wsk()?(D.wkc||0):(D.wkc||0)+1;return n>=5&&n%5===0}
function wkPlan(){var c=cyc(),i=D.n,o=[],d=new Date(),nm=["الأحد","الاتنين","التلات","الأربع","الخميس","الجمعة","السبت"];
for(var k=0;k<7;k++){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+k);if(D.days.indexOf(x.getDay())>=0&&!(k===0&&D.log[dk(x)])){o.push((k?nm[x.getDay()]:"النهارده")+": "+TY[c[i%c.length]].n);i++}}
return o.join(" · ")||"مفيش أيام تمرين محددة"}
function addDays(k,n){var d=new Date(k+"T12:00:00");d.setDate(d.getDate()+n);return dk(d)}
function injCard(){var ks=Object.keys(D.tmp).concat((D.p.inj||[]).filter(function(a){return!D.tmp[a]}));if(!ks.length)return"";
var o='<div class="c"><h2>إصابات وآلام</h2>';
ks.forEach(function(a){var x=D.tmp[a]||{},due=x.u&&x.u<=dk();o+='<div style="margin:8px 0"><b>'+AR[a]+'</b> '+(!x.u?'<span class="chip">إصابة من بياناتك</span>':due?'<span class="chip or">لازم نتأكد منها</span>':'<span class="chip bl">بنتجنبها لحد '+x.u+'</span>')+(x.n>=2?'<p class="warn">الألم مستمر أو متكرر: الأفضل تستشير دكتور أو أخصائي علاج طبيعي.</p>':'')+'<div class="g g2" style="margin-top:6px"><button data-a="ok" data-x="'+a+'">الألم راح ✓</button>'+(due?'<button data-a="still" data-x="'+a+'">لسه موجود</button>':'')+'</div></div>'});
return o+'<p class="m">لما تضغط "الألم راح" التمارين بترجع بشكل تدريجي في جلستين. لو الألم حاد أو متكرر استشر دكتور قبل ما ترجع.</p></div>'}
var armed=0,wl=null;
function wake(on){try{if(on&&navigator.wakeLock){navigator.wakeLock.request("screen").then(function(l){wl=l}).catch(function(){})}else if(wl){wl.release();wl=null}}catch(e){}}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&ses&&ses.ph!=="d")wake(true)});
function bkNudge(){var n=Object.keys(D.log).length;if(n<5)return"";if(D.bk&&(new Date(dk()+"T12:00:00")-new Date(D.bk+"T12:00:00"))/864e5<21)return"";return'<div class="warn">مرّ وقت من آخر نسخة احتياطية. بياناتك على الجهاز بس، فصدّر نسخة دلوقتي. <button data-a="go" data-x="u" style="margin-top:6px">افتح النسخ الاحتياطي</button></div>'}
function bkCard(){return'<div class="c"><h2>نسخة احتياطية</h2><p class="m">بياناتك محفوظة في المتصفح بس، ولو اتمسح هتضيع. صدّر نسخة واحفظها في ملاحظاتك أو ابعتها لنفسك، وبعدين الصقها هنا علشان ترجّعها (أو تنقلها لجهاز تاني).</p><textarea id="bk" rows="5" style="width:100%;direction:ltr;background:var(--bg);border:1px solid var(--l);border-radius:12px;padding:8px;color:var(--t);font-size:.8rem" placeholder="الصق النسخة الاحتياطية هنا"></textarea><div class="g g2" style="margin-top:8px"><button data-a="exp">تصدير ونسخ</button><button id="imp" data-a="imp">استيراد</button></div><p class="m" id="bkm"></p></div>'}
function fsum(){if(!ses||!ses.fres)return null;var t=0,k=0;Object.keys(ses.fres).forEach(function(i){t++;if(ses.fres[i].ok)k++});return t?{t:t,k:k}:null}
function mmss(s){s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function beep(){try{var a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(function(){o.stop();a.close()},350);navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
function wk(){var d=new Date(),s=dk(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+1)%7));return Object.keys(D.log).filter(function(k){return k>=s}).length}
var bs="fu",msel=null,xsel=null,sall=false,lf="all";
E("g_curl","ثني الباي بدمبل","الباي","جيم",[],"واقف ودراعك جنب جسمك، اثني الكوع لحد الكتف من غير ما تتأرجح بجسمك، وانزل ببطء.","st");
E("g_pushdown","دفع التراي بالكابل","التراي","جيم",[],"كوعك ثابت جنب جسمك، ادفع الحبل لتحت لحد ما دراعك يتفرد وارجع ببطء.","st");
E("g_lateral","رفع جانبي بدمبل","الكتف","جيم",["shoulder"],"بدمبل خفيف، ارفع دراعك للجنب لحد مستوى الكتف من غير ما ترفع كتفك لودنك.","st");
E("g_shrug","هز الكتف بدمبل","الترابيس","جيم",[],"امسك دمبل في كل إيد وارفع كتفك لفوق وانزل ببطء من غير ما تلف كتفك.","st");
E("g_calf","رفع السمانة واقف","السمانة","جيم",[],"قف على أطراف صوابعك وارفع كعبك لفوق وانزل ببطء، وامسك في جهاز للتوازن.","st");
E("g_hyper","تمديد الضهر على الكرسي الروماني","أسفل الضهر","جيم",["back"],"انزل بجذعك بتحكم وارفع لحد ما جسمك يبقى خط مستقيم من غير ما تقوّس ضهرك زيادة.","br");
E("g_wrist","ثني الرسغ بدمبل","الساعد","جيم",[],"سنّد ساعدك على البنش وحرّك الرسغ لفوق وتحت بوزن خفيف.","sit");
E("g_adduct","جهاز ضم الفخذين","الفخذ الداخلي","جيم",["knee"],"اجلس وضهرك لاصق، ضم رجليك ببطء وارجع من غير ما ترزع الوزن.","sit");
E("g_chop","قطع الخشب بالكابل","الجانب","جيم",["back"],"لف جذعك من الجنب بالكابل وحافظ على الحوض ثابت وبوزن خفيف.","st");
E("h_dip","ثني التراي على كرسي","التراي","بيت",["shoulder"],"إيديك على حافة كرسي ثابت، انزل بكوعك لورا وادفع لفوق، وركبك مثنية للتسهيل.","pu");
E("h_hcurl","ثني الباي بزجاجة مياه","الباي","بيت",[],"امسك زجاجة في كل إيد، اثني الكوع لفوق وانزل ببطء من غير تأرجح.","st");
E("h_hcalf","رفع السمانة على سلمة","السمانة","بيت",[],"قف على حافة سلمة وامسك الدرابزين، ارفع كعبك وانزل ببطء.","st");
E("h_twist","لف الجذع جلوس","الجانب","بيت",["back"],"اقعد وركبك مثنية وامسك زجاجة، لف جذعك يمين وشمال ببطء وضهرك مفرود.","sit");
E("h_bicycle","كرنش دراجة","الجانب","بيت",[],"نايم على ضهرك، قرّب كوعك من الركبة العكسية بالتبادل وببطء.","br");
E("h_hshrug","هز الكتف بزجاجتين","الترابيس","بيت",[],"امسك زجاجة في كل إيد وارفع كتفك لودنك وانزل ببطء.","st");
E("h_hwrist","ثني الرسغ بزجاجة","الساعد","بيت",[],"سنّد ساعدك على فخدك أو ترابيزة وحرّك الرسغ لفوق وتحت بزجاجة خفيفة.","sit");
E("h_slide","ثني الرجل بالانزلاق","الفخذ الخلفي","بيت",[],"نايم على ضهرك وكعبك على فوطة على أرضية ملساء، ارفع حوضك وسحّب كعبك ناحيتك وفرده ببطء.","br");
E("h_sumo","سكوات واسع","الفخذ الداخلي","بيت",["knee"],"رجليك أوسع من الكتف وصوابعك للخارج شوية، انزل بتحكم والركبة في اتجاه الصوابع.","sq");
SL.pull.g[1].push("g_curl","g_shrug");SL.push.g[1].push("g_lateral","g_pushdown");SL.legs.g[1].push("g_calf","g_adduct");SL.core.g[2].push("g_chop");SL.core.g[1].push("g_hyper");
SL.pull.h[1].push("h_hcurl","h_hshrug");SL.push.h[2].push("h_dip");SL.legs.h[2].push("h_hcalf","h_sumo");SL.glu.h[1].push("h_slide");SL.core.h[2].push("h_twist");SL.core.h[1].push("h_bicycle");
LD.push("g_curl","g_pushdown","g_lateral","g_shrug","g_calf","g_adduct","g_chop");
var FR=["delts","chest","biceps","forearm","abs","obl","quad","adduct","calf"],BK=["traps","delts","triceps","forearm","lats","lowback","glutes","ham","calf"];
var RG={traps:{n:"الترابيس",s:"ترابيس",en:"Trapezius",f:"بترفع الكتف وبتشد لوحي الكتف لورا.",r:"بتشتغل في حركات السحب ورفع الكتف."},
delts:{n:"الكتف",s:"كتف",en:"Deltoids",f:"بترفع الدراع وبتحركها في كل الاتجاهات.",r:"بتشتغل في الدفع لفوق وفي الرفع الجانبي."},
chest:{n:"الصدر",s:"صدر",en:"Pectorals",f:"بتدفع الدراع لقدام وبتضم الدراعين ناحية منتصف الجسم.",r:"بتشتغل في حركات الدفع زي الضغط."},
biceps:{n:"الباي (الدراع الأمامي)",s:"باي",en:"Biceps",f:"بتثني الكوع وبتلف الساعد لفوق.",r:"بتشتغل في السحب وثني الكوع."},
triceps:{n:"التراي (الدراع الخلفي)",s:"تراي",en:"Triceps",f:"بتفرد الكوع.",r:"بتشتغل في كل حركات الدفع."},
forearm:{n:"الساعد",s:"ساعد",en:"Forearm",f:"بتحرك الرسغ والصوابع وبتقوّي القبضة.",r:"بتمسك الأدوات في أغلب تمارين السحب."},
abs:{n:"عضلات البطن",s:"بطن",en:"Abs",f:"بتثني الجذع وبتثبّت الوسط.",r:"بتحمي الضهر وبتثبّت الجسم في أغلب التمارين."},
obl:{n:"الجانب (الأوبليك)",s:"جانب",en:"Obliques",f:"بتلف الجذع وبتثنيه للجنب.",r:"بتثبّت الجذع في حركات اللف والتوازن."},
lats:{n:"الضهر العريض (اللاتس)",s:"لاتس",en:"Lats",f:"بتسحب الدراع لتحت ولورا ناحية الجسم.",r:"أساسية في حركات السحب لتحت وللجنب."},
lowback:{n:"أسفل الضهر",s:"ضهر سفلي",en:"Lower back",f:"بتفرد العمود الفقري وبتثبّته.",r:"بتحمي الضهر وبتثبّت الجسم في الرفع."},
glutes:{n:"المؤخرة",s:"مؤخرة",en:"Glutes",f:"بتفرد الحوض والفخذ وبتثبّت الحوض.",r:"أساسية في القيام والطلوع وجسر الحوض."},
quad:{n:"الفخذ الأمامي",s:"فخذ",en:"Quadriceps",f:"بتفرد الركبة.",r:"أساسية في السكوات والقعدة والقيام."},
adduct:{n:"الفخذ الداخلي",s:"داخلي",en:"Adductors",f:"بتضم الرجلين ناحية بعض.",r:"بتثبّت الفخذ في السكوات الواسعة والمشي."},
ham:{n:"الفخذ الخلفي",s:"خلفي",en:"Hamstrings",f:"بتثني الركبة وبتساعد في فرد الحوض.",r:"بتشتغل في جسر الحوض وثني الرجل."},
calf:{n:"السمانة",s:"سمانة",en:"Calves",f:"بترفع الكعب وبتساعد في المشي.",r:"بتشتغل في المشي والطلوع."}};
var SY={chest:["delts","triceps"],delts:["triceps","traps"],traps:["delts"],lats:["biceps","traps","forearm"],lowback:["glutes","ham"],biceps:["forearm"],triceps:["chest","delts"],abs:["obl"],obl:["abs"],glutes:["ham","lowback"],quad:["glutes","adduct"],ham:["glutes","calf"],adduct:["quad","glutes"]};
var EM={};"g_legpress quad glutes,ham;g_chest chest delts,triceps;g_lat lats biceps,forearm;g_row lats traps,biceps;h_chair quad glutes;h_squat quad glutes,ham;h_wall chest delts,triceps;h_knee chest triceps,delts;h_row lats biceps,traps;h_bridge glutes ham,lowback;h_bird abs lowback,glutes;h_plank abs obl,delts;g_legcurl ham calf;g_legext quad -;g_goblet quad glutes,adduct;g_pecdeck chest delts;g_shpress delts triceps,traps;g_dbpress chest triceps,delts;g_dbrow lats biceps,traps;g_facepull delts traps;g_hipthrust glutes ham;h_stepup quad glutes,calf;h_lunge quad glutes,ham;h_incl chest triceps,delts;h_pushup chest triceps,delts;h_super lowback glutes,traps;h_ytw delts traps;h_sbridge glutes ham;h_kick glutes ham,lowback;h_dead abs obl;h_crunch abs -;h_side obl abs,delts;g_curl biceps forearm;g_pushdown triceps forearm;g_lateral delts traps;g_shrug traps forearm;g_calf calf -;g_hyper lowback glutes,ham;g_wrist forearm -;g_adduct adduct -;g_chop obl abs;h_dip triceps chest,delts;h_hcurl biceps forearm;h_hcalf calf -;h_twist obl abs;h_bicycle obl abs;h_hshrug traps forearm;h_hwrist forearm -;h_slide ham glutes,calf;h_sumo adduct quad,glutes".split(";").forEach(function(t){t=t.split(" ");EM[t[0]]=[t[1],t[2]&&t[2]!=="-"?t[2].split(","):[]]});
E("g_bbbench","ضغط بار على البنش","الصدر","جيم",["shoulder"],"انزل بالبار لمنتصف صدرك بتحكم وادفع لفوق، وخلّي معاك حد يأمّن عليك.","sit");
E("g_inclinedb","ضغط دمبل على بنش مائل","الصدر","جيم",["shoulder"],"البنش مائل شوية، انزل بالدمبلز لجنب صدرك العلوي وادفع لفوق من غير ما تخبطهم.","sit");
E("g_crossover","تجميع بالكابل (كروس أوفر)","الصدر","جيم",["shoulder"],"كوعك مثني شوية، ضم إيديك قدام صدرك ببطء ورجّع بتحكم.","st");
E("g_inclinebb","ضغط بار على بنش مائل","الصدر","جيم",["shoulder"],"انزل بالبار لأعلى صدرك بتحكم وادفع لفوق، وخلّي معاك حد يأمّن عليك.","sit");
E("g_dbfly","فتح دمبل على البنش","الصدر","جيم",["shoulder"],"بدمبل خفيف وكوعك مثني شوية، افتح دراعيك لمستوى الصدر وضمهم من غير ما تفرد الكوع.","sit");
E("g_inclinedbfly","فتح دمبل على بنش مائل","الصدر","جيم",["shoulder"],"بدمبل خفيف وكوعك مثني، افتح دراعيك لحد مستوى الصدر وضمهم لفوق ببطء.","sit");
E("g_decbb","ضغط بار على بنش منحدر","الصدر","جيم",["shoulder"],"اتأكد إن جسمك مثبت كويس على البنش، انزل بالبار لأسفل الصدر وادفع، وخلّي معاك حد يأمّن عليك.","sit");
E("g_decdb","ضغط دمبل على بنش منحدر","الصدر","جيم",["shoulder"],"اتأكد إن جسمك مثبت على البنش، انزل بالدمبلز لجنب الصدر بتحكم وادفع لفوق.","sit");
E("g_dbshpress","ضغط كتف بدمبل جلوس","الكتف","جيم",["shoulder"],"ضهرك لاصق في المسند، ادفع الدمبلز لفوق من غير ما تقوّس ضهرك وانزل ببطء.","sit");
E("g_smithsh","ضغط كتف بجهاز سميث","الكتف","جيم",["shoulder"],"ادفع البار لفوق قدام وشك مش ورا راسك، وانزل بتحكم لحد مستوى الذقن.","sit");
E("g_dbfront","رفع أمامي بدمبل","الكتف","جيم",["shoulder"],"بدمبل خفيف، ارفع دراعك قدامك لمستوى الكتف من غير ما تتأرجح بجسمك.","st");
E("g_rdfly","فتح خلفي بالكابل العالي","الكتف الخلفي","جيم",["shoulder"],"اسحب الكابلين للجنب وللخلف بكوع مثني شوية، بوزن خفيف، وشد لوحي الكتف.","st");
E("g_upright","سحب بار لتحت الذقن","الكتف","جيم",["shoulder"],"اسحب البار لحد صدرك بكوع عالي، بوزن خفيف، ولو حسيت بضغط في الكتف وقّف.","st");
E("g_bentlat","رفع جانبي بدمبل مع الميلان","الكتف الخلفي","جيم",["shoulder", "back"],"ميّل من الحوض وضهرك مفرود وارفع الدمبلز للجنب بدمبل خفيف.","rw");
E("g_cablelat","رفع جانبي بالكابل بدراع واحدة","الكتف","جيم",["shoulder"],"ارفع دراعك للجنب لمستوى الكتف بالكابل من غير ما ترفع كتفك لودنك.","st");
E("g_dbpush","ضغط كتف بدمبل مع دفعة من الرجلين","الكتف","جيم",["shoulder", "knee"],"اثني ركبتك شوية وادفع بالرجلين وارفع الدمبلز لفوق في حركة واحدة، بوزن خفيف.","st");
E("g_bbpush","ضغط كتف بالبار مع دفعة من الرجلين","الكتف","جيم",["shoulder", "knee", "back"],"اثني ركبتك شوية وادفع بالرجلين وارفع البار لفوق، ومتقوّسش ضهرك.","st");
E("g_cablefront1","رفع أمامي بالكابل بدراع واحدة","الكتف","جيم",["shoulder"],"ارفع دراعك قدامك بالكابل لمستوى الكتف وانزل ببطء من غير تأرجح.","st");
E("g_bbfront","رفع أمامي بالبار","الكتف","جيم",["shoulder"],"ارفع البار قدامك لمستوى الكتف من غير ما تميل لورا.","st");
E("g_seatbbpress","ضغط كتف بالبار جلوس","الكتف","جيم",["shoulder"],"ادفع البار لفوق من قدام راسك من غير ما تقوّس ضهرك، وخلّي معاك حد يأمّن عليك.","sit");
E("g_seatbehind","ضغط كتف بالبار من ورا الرقبة جلوس","الكتف","جيم",["shoulder", "back"],"حركة صعبة على الكتف: حرّك بتحكم وبوزن خفيف جدًا، ولو في أي ألم وقّف.","sit");
E("g_standbbpress","ضغط كتف بالبار واقف","الكتف","جيم",["shoulder", "back"],"شد بطنك وادفع البار لفوق قدام وشك من غير ما تقوّس ضهرك.","st");
E("g_standbehind","ضغط كتف بالبار من ورا الرقبة واقف","الكتف","جيم",["shoulder", "back"],"حركة صعبة على الكتف والضهر: بوزن خفيف جدًا وبتحكم، ولو في أي ألم وقّف.","st");
E("g_altfront","رفع أمامي بدمبل بالتبادل (قبضة محايدة)","الكتف","جيم",["shoulder"],"كف إيدك ناحية بعض، ارفع دمبل ورا التاني بالتبادل لمستوى الكتف.","st");
E("g_lowfront1","رفع أمامي بالكابل المنخفض بدراع واحدة","الكتف","جيم",["shoulder"],"كف إيدك ناحية جسمك، ارفع الكابل قدامك لمستوى الكتف وانزل ببطء.","st");
E("g_twofront","رفع أمامي بدمبل بالإيدين الاتنين","الكتف","جيم",["shoulder"],"امسك دمبل واحد بإيدين الاتنين وارفعه قدامك لمستوى الكتف بتحكم.","st");
E("g_bbcurl","ثني الباي بالبار","الباي","جيم",[],"كوعك ثابت جنب جسمك، اثني البار لحد الكتف وانزل ببطء من غير تأرجح.","st");
E("g_ropecurl","ثني الباي بحبل الكابل","الباي","جيم",[],"كوعك ثابت جنب جسمك واسحب الحبل لفوق وانزل ببطء.","st");
E("g_ezcurl","ثني الباي بالبار المتعرج","الباي","جيم",[],"كوعك ثابت جنب جسمك، اثني البار لفوق وانزل ببطء من غير تأرجح.","st");
E("g_ezpreach","ثني الباي على بنش بريتشر بالبار المتعرج","الباي","جيم",[],"سنّد دراعك على المسند وانزل لحد ما الدراع يتفرد تقريبًا من غير ما ترزع الوزن.","sit");
E("g_hammer","ثني هامر بدمبل","الباي","جيم",[],"كف إيدك ناحية جسمك طول الحركة، اثني لفوق وانزل ببطء من غير تأرجح.","st");
E("g_inclcurl","ثني الباي بدمبل على بنش مائل","الباي","جيم",["shoulder"],"اسند ضهرك على البنش المائل ودراعك متدلي، اثني الكوع لفوق ببطء بدمبل خفيف.","sit");
E("g_conc","ثني تركيز بدمبل","الباي","جيم",[],"سنّد كوعك على فخدك واثني الدمبل لفوق وانزل ببطء.","sit");
E("g_cable1curl","ثني الباي بالكابل المنخفض بدراع واحدة","الباي","جيم",[],"كوعك ثابت جنب جسمك، اسحب المقبض لفوق وانزل ببطء.","st");
E("g_barcable","ثني الباي بالكابل المنخفض بالبار المستقيم","الباي","جيم",[],"كوعك ثابت جنب جسمك، اسحب البار لفوق وانزل ببطء.","st");
E("g_highcurl","ثني الباي بالكابل العالي واقف","الباي","جيم",[],"ارفع كوعك لمستوى الكتف واثني المقبض ناحية راسك ببطء.","st");
E("g_bbwristcurl","ثني الرسغ بالبار جلوس","الساعد","جيم",[],"سنّد ساعدك على فخدك والكف لفوق، وحرّك الرسغ لفوق وتحت بوزن خفيف.","sit");
E("g_bbwristext","فرد الرسغ بالبار جلوس","الساعد","جيم",[],"سنّد ساعدك على فخدك والكف لتحت، وارفع الرسغ لفوق وانزل ببطء بوزن خفيف.","sit");
E("g_revcurl","ثني عكسي بالبار","الساعد","جيم",[],"كف إيدك لتحت، اثني البار لفوق وانزل ببطء من غير تأرجح، بوزن خفيف.","st");
E("g_crunchm","كرنش بالجهاز","البطن","جيم",[],"اثني جذعك لقدام بعضلة البطن مش بدراعك، وارجع ببطء.","sit");
E("g_ropeab","كرنش بحبل الكابل من فوق","البطن","جيم",["back"],"على ركبك، اثني جذعك لتحت بعضلة البطن وارجع ببطء، بوزن خفيف.","sit");
E("h_oblcrunch","كرنش جانبي","الجانب","جيم وبيت",[],"نايم على ضهرك وركبك مثنية، اثني جذعك ناحية الركبة من الجنب وارجع ببطء.","br");
E("h_fullplank","بلانك","البطن","جيم وبيت",["shoulder"],"جسمك خط مستقيم من راسك لكعبك، وشد بطنك وماتحبسش نفسك.","pu",1);
E("g_hangleg","رفع الرجلين من التعلّق","البطن","جيم",["shoulder"],"اتعلّق من البار وارفع رجليك لقدام بتحكم من غير تأرجح.","st");
E("h_revcrunch","كرنش عكسي بالركب المثنية","البطن","جيم وبيت",[],"نايم على ضهرك، ارفع ركبك المثنية ناحية صدرك وانزل ببطء.","br");
E("h_longarm","كرنش بدراعات ممدودة","البطن","جيم وبيت",[],"دراعاتك ممدودة فوق راسك، ارفع كتفك بس عن الأرض وانزل ببطء.","br");
E("h_plankup","بلانك مع القيام (من الكوع لليد)","البطن","جيم وبيت",["shoulder"],"من وضع البلانك ارفع نفسك على إيد ورا التانية بالتبادل وجسمك ثابت.","pu");
E("g_squat","سكوات بالبار","الفخذ","جيم",["knee", "back"],"البار على كتفك وضهرك مفرود، انزل لحد ما فخدك يوازي الأرض وخلّي معاك حد يأمّن عليك.","sq");
E("g_hack","هاك سكوات بالجهاز","الفخذ","جيم",["knee"],"ضهرك لاصق في المسند، انزل بتحكم وماتقفلش الركبة بقوة وانت طالع.","sit");
E("g_lyingcurl","ثني الرجل نايم بالجهاز","الفخذ الخلفي","جيم",[],"اثني الرجلين ناحية المؤخرة ببطء من غير ما ترفع حوضك، وانزل بتحكم.","br");
E("g_seatcurl","ثني الرجل جلوس بالجهاز","الفخذ الخلفي","جيم",[],"اضبط الجهاز واثني رجليك لتحت ببطء وارجع بتحكم.","sit");
E("g_1legext","فرد رجل واحدة بالجهاز","الفخذ الأمامي","جيم",["knee"],"افرد رجل واحدة ببطء ماتقفلش الركبة بقوة وانزل في 3 ثواني.","sit");
E("g_frontsq","سكوات أمامي بالبار","الفخذ","جيم",["knee", "back"],"البار على مقدمة كتفك وكوعك عالي، انزل بتحكم وجذعك مرفوع، وخلّي معاك حد يأمّن عليك.","sq");
E("g_dbsldl","ديد ليفت بساقين شبه مفرودة بدمبل","الفخذ الخلفي","جيم",["back"],"ركبتك مفرودة تقريبًا وضهرك مفرود، ميّل من الحوض ونزّل الدمبلز على رجليك وارجع.","sq");
E("g_bbsldl","ديد ليفت بساقين شبه مفرودة بالبار","الفخذ الخلفي","جيم",["back"],"ركبتك مفرودة تقريبًا وضهرك مفرود، ميّل من الحوض ونزّل البار قريب من رجليك وارجع.","sq");
E("h_flunge","اندفاع للأمام","الفخذ","جيم وبيت",["knee"],"خطوة كبيرة لقدام وانزل بتحكم والركبة مش بتعدي الصوابع، وارجع وبدّل الرجلين.","st");
E("h_kneetuck","قفز بالركب للصدر","كارديو","جيم وبيت",["knee"],"اقفز واجمع ركبك ناحية صدرك وانزل بنعومة على الرجلين.","st");
E("h_burpee","بيربيز","كارديو","جيم وبيت",["shoulder", "knee"],"انزل لوضع الضغط واقفز لفوق في حركة متصلة، ولو تعبت خد راحة.","st");
E("h_sq15","سكوات بوزن الجسم بنص تكرار إضافي","الفخذ","جيم وبيت",["knee"],"انزل لتحت، اطلع نص الطريق، انزل تاني، وبعدين اطلع كامل.","sq");
E("g_medsq","سكوات بكرة طبية","الفخذ","جيم",["knee"],"امسك الكرة عند صدرك وانزل بتحكم وضهرك مفرود.","sq");
E("g_bulgbb","سكوات بلغاري بالبار","الفخذ","جيم",["knee", "back"],"رجل ورا على بنش والتانية قدام، انزل بتحكم، وخلّي معاك حد يأمّن عليك.","st");
E("h_bulg","سكوات بلغاري بوزن الجسم","الفخذ","جيم وبيت",["knee"],"رجل ورا على كرسي ثابت والتانية قدام، انزل بتحكم والركبة مش بتعدي الصوابع.","st");
E("g_miniband","سكوات بمطاط حول الركب","الفخذ","جيم",["knee"],"المطاط حول ركبك، انزل بتحكم وادفع ركبك للخارج ضد المطاط.","sq");
E("h_jumpsq","سكوات بالقفز","الفخذ","جيم وبيت",["knee"],"انزل سكوات واقفز لفوق وانزل بنعومة على الرجلين.","sq");
E("h_wallsit","جلسة الحيطة","الفخذ","جيم وبيت",["knee"],"ضهرك لاصق في الحيطة وفخدك يوازي الأرض، ثبّت وماتحبسش نفسك.","sq",1);
E("g_meddead","ديد ليفت بكرة طبية","الفخذ الخلفي","جيم",["back"],"ميّل من الحوض وضهرك مفرود وانزل بالكرة قريبة من رجليك وارجع.","sq");
E("h_sldead","ديد ليفت برجل واحدة بوزن الجسم","الفخذ الخلفي","جيم وبيت",["back"],"ميّل من الحوض مع رفع رجل لورا وضهرك مفرود، وارجع وبدّل الرجلين.","sq");
E("g_kbsumo","ديد ليفت سومو بالكيتل بيل","الفخذ","جيم",["back", "knee"],"رجليك أوسع من الكتف، امسك الكيتل بيل بين رجليك وضهرك مفرود، وقف بدفع الرجلين.","sq");
E("g_goodm","جود مورنينج","أسفل الضهر","جيم",["back"],"ميّل من الحوض وضهرك مفرود وركبك مثنية شوية، وارجع بشد المؤخرة، بوزن خفيف.","sq");
E("g_bandbridge","جسر الحوض بالمطاط","المؤخرة","جيم",[],"المطاط حول ركبك، ارفع حوضك وادفع ركبك للخارج وشد المؤخرة.","br");
E("h_duck","مشية البطة","الفخذ","جيم وبيت",["knee"],"انزل في وضع سكوات واتحرك بخطوات جانبية وضهرك مفرود.","sq");
E("h_groiner","جروينرز","البطن","جيم وبيت",["shoulder"],"من وضع الضغط ودّي رجل ناحية إيدك بالتبادل بحركة متحكم فيها.","pu");
E("h_hydrant","رفع الرجل للجنب على اليدين والركب","المؤخرة","جيم وبيت",["knee"],"على اليدين والركب، ارفع رجل لجنب من غير ما تلف حوضك وارجع.","pu");
E("g_smithhip","دفع الحوض بجهاز سميث","المؤخرة","جيم",[],"ضهرك على البنش، ارفع حوضك بالبار وشد المؤخرة من فوق وانزل بتحكم.","br");
E("g_bbhip","دفع الحوض بالبار","المؤخرة","جيم",["back"],"ضهرك على البنش والبار على حوضك بباد، ارفع حوضك وشد المؤخرة، وخلّي معاك حد يساعدك في التجهيز.","br");
E("g_bandabd","إبعاد الفخذين جلوس بالمطاط","المؤخرة","جيم",[],"المطاط حول ركبك، افتح ركبك للخارج ببطء وارجع بتحكم.","sit");
E("g_abdm","جهاز إبعاد الفخذين جلوس","المؤخرة","جيم",[],"اجلس وضهرك لاصق، افتح رجليك للخارج ببطء وارجع من غير ما ترزع الوزن.","sit");
E("g_cableabd","إبعاد الرجل بالكابل واقف","المؤخرة","جيم",[],"امسك في الجهاز للتوازن وارفع رجلك للجنب من غير ما تميل بجسمك.","st");
E("h_frog","ضغط الضفدع على الأرض","المؤخرة","جيم وبيت",[],"نايم على ضهرك وباطن القدمين لبعض والركب مفتوحة، ارفع حوضك وشد المؤخرة.","br");
E("g_smithfrog","ضغط الضفدع بجهاز سميث","المؤخرة","جيم",[],"نايم على ضهرك وباطن القدمين لبعض، ادفع البار بحوضك لفوق وشد المؤخرة.","br");
E("g_clams","محارة بالمطاط","المؤخرة","جيم",[],"نايم على جنبك وركبك مثنية، افتح الركبة العليا ضد المطاط من غير ما يلف حوضك.","br");
E("h_sideleg","رفع الرجل جانبي نايم","المؤخرة","جيم وبيت",[],"نايم على جنبك، ارفع الرجل العليا لفوق ببطء من غير ما يلف حوضك وانزل بتحكم.","br");
E("g_ghr","رفع بجهاز الجلوت هام","الفخذ الخلفي","جيم",["back", "knee"],"اتثبت كويس في الجهاز وانزل بتحكم وارفع بعضلات الفخذ الخلفي والمؤخرة.","br");
E("g_dbstep","طلوع على صندوق بدمبل","الفخذ","جيم",["knee"],"اطلع على صندوق ثابت بقدم وانت ماسك دمبلز وانزل ببطء، وبدّل الرجلين.","st");
E("g_latband","مشي جانبي بمطاط","المؤخرة","جيم",["knee"],"المطاط حول رجليك، اتحرك بخطوات جانبية وركبك مثنية شوية والمطاط مشدود.","st");
E("h_kneeraise","رفع الركبة واقف","كارديو","جيم وبيت",[],"ارفع ركبتك لمستوى الحوض بالتبادل وجسمك مفرود.","st");
E("g_kbswing","أرجحة الكيتل بيل","المؤخرة","جيم",["back"],"ميّل من الحوض وادفع بالحوض لقدام عشان تطلّع الكيتل بيل، مش بدراعك.","sq");
E("g_cablekick","ركلة خلفية بالكابل واقف","المؤخرة","جيم",[],"امسك في الجهاز وارفع رجلك لورا من غير ما تقوّس ضهرك وشد المؤخرة.","st");
E("h_sidehip","رفع الحوض جانبي نايم","الجانب","جيم وبيت",["shoulder"],"نايم على جنبك وكوعك تحت كتفك، ارفع حوضك لفوق وانزل بتحكم.","pu");
E("h_sqreach","سكوات مع لمس الأرض","الفخذ","جيم وبيت",["knee", "back"],"انزل سكوات ومد إيدك لتحت بتحكم وارجع واقف.","sq");
E("g_dbbent","سحب دمبل بالإيدين مع الميلان","الضهر","جيم",["back"],"ميّل من الحوض وضهرك مفرود، اسحب الدمبلز لجنبك وشد لوحي الكتف.","rw");
E("g_closepd","سحب أمامي بقبضة ضيقة","الضهر","جيم",[],"اسحب المقبض لصدرك وكوعك لتحت وشد لوحي الكتف.","sit");
E("g_behindpd","سحب أمامي من ورا الرقبة","الضهر","جيم",["shoulder"],"حركة صعبة على الكتف: بوزن خفيف جدًا وبتحكم، ولو في أي ألم وقّف.","sit");
E("g_revpd","سحب أمامي بقبضة عكسية","الضهر","جيم",[],"كفوفك ناحيتك، اسحب المقبض لصدرك وكوعك لتحت وشد لوحي الكتف.","sit");
E("g_ropepull","سحب أمامي بالحبل","الضهر","جيم",[],"اسحب الحبل لصدرك وافتح إيديك في آخر الحركة وشد لوحي الكتف.","sit");
E("g_bbrow","سحب بار مع الميلان","الضهر","جيم",["back"],"ميّل من الحوض وضهرك مفرود، اسحب البار لبطنك وانزل بتحكم.","rw");
E("g_tbar","سحب تي بار","الضهر","جيم",["back"],"ضهرك مفرود وركبك مثنية شوية، اسحب المقبض لصدرك وشد لوحي الكتف.","rw");
E("g_bbrowsup","سحب بار مع الميلان بقبضة عكسية","الضهر","جيم",["back"],"كفوفك لقدام، ميّل من الحوض وضهرك مفرود واسحب البار لبطنك.","rw");
E("h_pullup","عقلة","الضهر","جيم",["shoulder"],"اتعلّق من البار واسحب نفسك لحد ما دقنك فوق البار وانزل بتحكم.","st");
E("g_behindpu","عقلة من ورا الرقبة","الضهر","جيم",["shoulder"],"حركة صعبة على الكتف، ماتعملهاش غير لو مرتاح تمامًا بتحكم كامل.","st");
E("g_supinepu","عقلة بقبضة عكسية","الضهر","جيم",["shoulder"],"كفوفك ناحيتك، اسحب نفسك لفوق وانزل بتحكم.","st");
E("g_straightarm","سحب بدراعات مفرودة بالكابل","الضهر","جيم",[],"دراعك شبه مفرود، اسحب البار لتحت ناحية فخدك بعضلة الضهر وارجع ببطء.","st");
E("g_dbpullover","بولوفر بدمبل","الضهر","جيم",["shoulder"],"ماسك دمبل واحد بإيدين الاتنين، نزّله ورا راسك بكوع مثني شوية وارجع.","sit");
E("g_bbpullover","بولوفر بالبار","الضهر","جيم",["shoulder"],"انزل بالبار ورا راسك بكوع مثني شوية وارجع بتحكم.","sit");
E("g_deadlift","ديد ليفت بالبار","أسفل الضهر","جيم",["back", "knee"],"البار قريب من رجليك وضهرك مفرود، وقف بدفع الرجلين مش بسحب الضهر، وخلّي مدرب يتأكد من الشكل.","sq");
E("g_sumodl","ديد ليفت سومو بالبار","المؤخرة","جيم",["back", "knee"],"رجليك أوسع من الكتف وضهرك مفرود، وقف بدفع الرجلين وخلّي مدرب يتأكد من الشكل.","sq");
E("g_trapdl","ديد ليفت بالبار السداسي","الفخذ","جيم",["back", "knee"],"قف جوه البار السداسي وضهرك مفرود، وقف بدفع الرجلين وخلّي مدرب يتأكد من الشكل.","sq");
E("g_dbdl","ديد ليفت بدمبل","الفخذ الخلفي","جيم",["back"],"الدمبلز جنب رجليك وضهرك مفرود، وقف بدفع الرجلين والحوض.","sq");
E("g_bbshrug","هز الكتف بالبار","الترابيس","جيم",[],"ارفع كتفك لودنك وانزل ببطء من غير ما تلف كتفك.","st");
E("g_lyingtri","فرد التراي نايم بالبار","التراي","جيم",["shoulder"],"نايم على البنش، نزّل البار ناحية جبهتك بكوع ثابت وافرد ببطء، وخلّي معاك حد يأمّن عليك.","sit");
E("g_ropepd","دفع التراي بحبل الكابل","التراي","جيم",[],"كوعك ثابت جنب جسمك، ادفع الحبل لتحت وافتحه في آخر الحركة وارجع ببطء.","st");
E("g_dbohtri","فرد التراي فوق الراس بدمبل","التراي","جيم",["shoulder"],"امسك دمبل بإيدين الاتنين فوق راسك، نزّله ورا راسك بكوع ثابت وافرد.","sit");
E("g_closebench","ضغط بار على البنش بقبضة ضيقة","التراي","جيم",["shoulder"],"إيديك قريبة من بعض شوية، انزل بالبار لصدرك وكوعك قريب من جسمك وادفع، وخلّي معاك حد يأمّن عليك.","sit");
E("g_tkick","كيك باك للتراي بدمبل","التراي","جيم",[],"ميّل من الحوض وكوعك ثابت جنب جسمك، افرد دراعك لورا بدمبل خفيف.","rw");
E("g_revtri","فرد التراي بالكابل بالبار بقبضة عكسية","التراي","جيم",[],"كفوفك لفوق، كوعك ثابت جنب جسمك، ادفع البار لتحت وارجع ببطء.","st");
E("g_1tri","فرد التراي بالكابل بدراع واحدة","التراي","جيم",[],"كوعك ثابت جنب جسمك، افرد دراعك بالكابل وارجع ببطء.","st");
E("g_1trisup","فرد التراي بالكابل بدراع واحدة بقبضة عكسية","التراي","جيم",[],"كفك لفوق وكوعك ثابت جنب جسمك، افرد دراعك وارجع ببطء.","st");
E("g_lyingdbtri","فرد التراي نايم بدمبل","التراي","جيم",["shoulder"],"نايم على البنش، نزّل الدمبلز جنب راسك بكوع ثابت وافرد ببطء.","sit");
E("g_frenchbb","فرنش بريس بالبار جلوس","التراي","جيم",["shoulder"],"امسك البار فوق راسك ونزّله ورا راسك بكوع ثابت وافرد ببطء.","sit");
E("h_pdip","متوازي (باراليل بار)","التراي","جيم",["shoulder"],"انزل بجسمك بين البارين بتحكم وادفع لفوق، ولو الكتف تعبك وقّف.","st");
E("g_scalf","رفع السمانة جلوس","السمانة","جيم",[],"اضبط الجهاز وارفع كعبك لفوق وانزل ببطء لحد ما تحس بتمدد.","sit");
["g_bbbench", "g_inclinedb", "g_crossover", "g_inclinebb", "g_dbfly", "g_inclinedbfly", "g_decbb", "g_decdb", "g_dbshpress", "g_smithsh", "g_dbfront", "g_rdfly", "g_upright", "g_bentlat", "g_cablelat", "g_dbpush", "g_bbpush", "g_cablefront1", "g_bbfront", "g_seatbbpress", "g_seatbehind", "g_standbbpress", "g_standbehind", "g_altfront", "g_lowfront1", "g_twofront", "g_bbcurl", "g_ropecurl", "g_ezcurl", "g_ezpreach", "g_hammer", "g_inclcurl", "g_conc", "g_cable1curl", "g_barcable", "g_highcurl", "g_bbwristcurl", "g_bbwristext", "g_revcurl", "g_crunchm", "g_ropeab", "h_oblcrunch", "h_fullplank", "g_hangleg", "h_revcrunch", "h_longarm", "h_plankup", "g_squat", "g_hack", "g_lyingcurl", "g_seatcurl", "g_1legext", "g_frontsq", "g_dbsldl", "g_bbsldl", "h_flunge", "h_kneetuck", "h_burpee", "h_sq15", "g_medsq", "g_bulgbb", "h_bulg", "g_miniband", "h_jumpsq", "h_wallsit", "g_meddead", "h_sldead", "g_kbsumo", "g_goodm", "g_bandbridge", "h_duck", "h_groiner", "h_hydrant", "g_smithhip", "g_bbhip", "g_bandabd", "g_abdm", "g_cableabd", "h_frog", "g_smithfrog", "g_clams", "h_sideleg", "g_ghr", "g_dbstep", "g_latband", "h_kneeraise", "g_kbswing", "g_cablekick", "h_sidehip", "h_sqreach", "g_dbbent", "g_closepd", "g_behindpd", "g_revpd", "g_ropepull", "g_bbrow", "g_tbar", "g_bbrowsup", "h_pullup", "g_behindpu", "g_supinepu", "g_straightarm", "g_dbpullover", "g_bbpullover", "g_deadlift", "g_sumodl", "g_trapdl", "g_dbdl", "g_bbshrug", "g_lyingtri", "g_ropepd", "g_dbohtri", "g_closebench", "g_tkick", "g_revtri", "g_1tri", "g_1trisup", "g_lyingdbtri", "g_frenchbb", "h_pdip", "g_scalf"].forEach(function(k){X[k].rv=1});
EM["g_bbbench"]=["chest",["triceps", "delts"]];
EM["g_inclinedb"]=["chest",["delts", "triceps"]];
EM["g_crossover"]=["chest",["delts"]];
EM["g_inclinebb"]=["chest",["delts", "triceps"]];
EM["g_dbfly"]=["chest",["delts"]];
EM["g_inclinedbfly"]=["chest",["delts"]];
EM["g_decbb"]=["chest",["triceps", "delts"]];
EM["g_decdb"]=["chest",["triceps", "delts"]];
EM["g_dbshpress"]=["delts",["triceps", "traps"]];
EM["g_smithsh"]=["delts",["triceps", "traps"]];
EM["g_dbfront"]=["delts",["chest"]];
EM["g_rdfly"]=["delts",["traps"]];
EM["g_upright"]=["delts",["traps", "biceps"]];
EM["g_bentlat"]=["delts",["traps"]];
EM["g_cablelat"]=["delts",["traps"]];
EM["g_dbpush"]=["delts",["triceps", "quad"]];
EM["g_bbpush"]=["delts",["triceps", "quad"]];
EM["g_cablefront1"]=["delts",["chest"]];
EM["g_bbfront"]=["delts",["chest"]];
EM["g_seatbbpress"]=["delts",["triceps", "traps"]];
EM["g_seatbehind"]=["delts",["triceps", "traps"]];
EM["g_standbbpress"]=["delts",["triceps", "abs"]];
EM["g_standbehind"]=["delts",["triceps", "traps"]];
EM["g_altfront"]=["delts",["chest"]];
EM["g_lowfront1"]=["delts",["chest"]];
EM["g_twofront"]=["delts",["chest"]];
EM["g_bbcurl"]=["biceps",["forearm"]];
EM["g_ropecurl"]=["biceps",["forearm"]];
EM["g_ezcurl"]=["biceps",["forearm"]];
EM["g_ezpreach"]=["biceps",["forearm"]];
EM["g_hammer"]=["biceps",["forearm"]];
EM["g_inclcurl"]=["biceps",["forearm"]];
EM["g_conc"]=["biceps",["forearm"]];
EM["g_cable1curl"]=["biceps",["forearm"]];
EM["g_barcable"]=["biceps",["forearm"]];
EM["g_highcurl"]=["biceps",["forearm"]];
EM["g_bbwristcurl"]=["forearm",[]];
EM["g_bbwristext"]=["forearm",[]];
EM["g_revcurl"]=["forearm",["biceps"]];
EM["g_crunchm"]=["abs",["obl"]];
EM["g_ropeab"]=["abs",["obl"]];
EM["h_oblcrunch"]=["obl",["abs"]];
EM["h_fullplank"]=["abs",["obl", "delts"]];
EM["g_hangleg"]=["abs",["obl", "forearm"]];
EM["h_revcrunch"]=["abs",["obl"]];
EM["h_longarm"]=["abs",[]];
EM["h_plankup"]=["abs",["delts", "triceps"]];
EM["g_squat"]=["quad",["glutes", "ham"]];
EM["g_hack"]=["quad",["glutes"]];
EM["g_lyingcurl"]=["ham",["calf"]];
EM["g_seatcurl"]=["ham",["calf"]];
EM["g_1legext"]=["quad",[]];
EM["g_frontsq"]=["quad",["glutes", "abs"]];
EM["g_dbsldl"]=["ham",["glutes", "lowback"]];
EM["g_bbsldl"]=["ham",["glutes", "lowback"]];
EM["h_flunge"]=["quad",["glutes", "ham"]];
EM["h_sq15"]=["quad",["glutes"]];
EM["g_medsq"]=["quad",["glutes"]];
EM["g_bulgbb"]=["quad",["glutes", "ham"]];
EM["h_bulg"]=["quad",["glutes", "ham"]];
EM["g_miniband"]=["quad",["glutes"]];
EM["h_jumpsq"]=["quad",["glutes", "calf"]];
EM["h_wallsit"]=["quad",["glutes"]];
EM["g_meddead"]=["ham",["glutes", "lowback"]];
EM["h_sldead"]=["ham",["glutes", "lowback"]];
EM["g_kbsumo"]=["glutes",["adduct", "quad", "lowback"]];
EM["g_goodm"]=["lowback",["glutes", "ham"]];
EM["g_bandbridge"]=["glutes",["ham"]];
EM["h_duck"]=["quad",["glutes", "adduct"]];
EM["h_groiner"]=["abs",["quad", "glutes", "delts"]];
EM["h_hydrant"]=["glutes",[]];
EM["g_smithhip"]=["glutes",["ham"]];
EM["g_bbhip"]=["glutes",["ham"]];
EM["g_bandabd"]=["glutes",[]];
EM["g_abdm"]=["glutes",[]];
EM["g_cableabd"]=["glutes",[]];
EM["h_frog"]=["glutes",["ham", "adduct"]];
EM["g_smithfrog"]=["glutes",["adduct"]];
EM["g_clams"]=["glutes",[]];
EM["h_sideleg"]=["glutes",[]];
EM["g_ghr"]=["ham",["glutes", "lowback"]];
EM["g_dbstep"]=["quad",["glutes", "calf"]];
EM["g_latband"]=["glutes",[]];
EM["g_kbswing"]=["glutes",["ham", "lowback"]];
EM["g_cablekick"]=["glutes",["ham"]];
EM["h_sidehip"]=["obl",["glutes", "abs"]];
EM["h_sqreach"]=["quad",["glutes", "ham"]];
EM["g_dbbent"]=["lats",["biceps", "traps"]];
EM["g_closepd"]=["lats",["biceps", "forearm"]];
EM["g_behindpd"]=["lats",["traps", "biceps"]];
EM["g_revpd"]=["lats",["biceps", "forearm"]];
EM["g_ropepull"]=["lats",["biceps"]];
EM["g_bbrow"]=["lats",["traps", "biceps", "lowback"]];
EM["g_tbar"]=["lats",["traps", "biceps"]];
EM["g_bbrowsup"]=["lats",["biceps", "traps"]];
EM["h_pullup"]=["lats",["biceps", "forearm"]];
EM["g_behindpu"]=["lats",["traps", "biceps"]];
EM["g_supinepu"]=["lats",["biceps", "forearm"]];
EM["g_straightarm"]=["lats",["triceps"]];
EM["g_dbpullover"]=["lats",["chest", "triceps"]];
EM["g_bbpullover"]=["lats",["chest", "triceps"]];
EM["g_deadlift"]=["lowback",["glutes", "ham", "traps"]];
EM["g_sumodl"]=["glutes",["adduct", "quad", "lowback"]];
EM["g_trapdl"]=["quad",["glutes", "lowback", "traps"]];
EM["g_dbdl"]=["glutes",["ham", "lowback", "forearm"]];
EM["g_bbshrug"]=["traps",["forearm"]];
EM["g_lyingtri"]=["triceps",[]];
EM["g_ropepd"]=["triceps",["forearm"]];
EM["g_dbohtri"]=["triceps",[]];
EM["g_closebench"]=["triceps",["chest", "delts"]];
EM["g_tkick"]=["triceps",[]];
EM["g_revtri"]=["triceps",["forearm"]];
EM["g_1tri"]=["triceps",[]];
EM["g_1trisup"]=["triceps",["forearm"]];
EM["g_lyingdbtri"]=["triceps",[]];
EM["g_frenchbb"]=["triceps",[]];
EM["h_pdip"]=["triceps",["chest", "delts"]];
EM["g_scalf"]=["calf",[]];
SL.core.g[1].push("g_crunchm","g_ropeab","h_revcrunch");
SL.core.g[2].push("h_oblcrunch","h_fullplank");
SL.core.h[1].push("h_revcrunch");
SL.core.h[2].push("h_oblcrunch","h_fullplank");
SL.glu.g[1].push("g_smithhip","g_abdm","g_cablekick");
SL.glu.h[1].push("h_hydrant","h_frog","h_sideleg");
SL.legs.g[0].push("g_lyingcurl","g_seatcurl");
SL.legs.g[1].push("g_hack","g_dbstep","g_scalf");
SL.legs.h[1].push("h_wallsit");
SL.legs.h[2].push("h_flunge");
SL.pull.g[0].push("g_closepd","g_revpd");
SL.pull.g[1].push("g_rdfly","g_ropecurl","g_hammer","g_straightarm");
SL.push.g[1].push("g_inclinedb","g_crossover","g_dbshpress","g_smithsh","g_ropepd");
LD.push("g_inclinedb","g_crossover","g_dbshpress","g_smithsh","g_rdfly","g_ropecurl","g_hammer","g_crunchm","g_ropeab","g_hack","g_lyingcurl","g_seatcurl","g_smithhip","g_abdm","g_dbstep","g_cablekick","g_closepd","g_revpd","g_straightarm","g_ropepd","g_scalf");
function pr(id){return EM[id]?EM[id][0]:null}
function sc(id){return EM[id]?EM[id][1]:[]}
var MX=function(d){return'<path d="'+d+'" transform="matrix(-1 0 0 1 300 0)"/>'};
function SM(s){var a=s.trim().split(/\s+/).map(function(q){return q.split(",").map(Number)}),n=a.length,d="M"+a[0][0]+" "+a[0][1],i,p0,p1,p2,p3,f=function(v){return v.toFixed(1)};for(i=0;i<n;i++){p0=a[(i-1+n)%n];p1=a[i];p2=a[(i+1)%n];p3=a[(i+2)%n];d+="C"+f(p1[0]+(p2[0]-p0[0])/6)+" "+f(p1[1]+(p2[1]-p0[1])/6)+" "+f(p2[0]-(p3[0]-p1[0])/6)+" "+f(p2[1]-(p3[1]-p1[1])/6)+" "+p2[0]+" "+p2[1]}return d+"Z"}
var PA=function(s){return'<path d="'+SM(s)+'"/>'},LR=function(s){return'<path d="'+SM(s)+'"/>'+MX(SM(s))},LN=function(d){return'<path class="ln" d="'+d+'"/>'};
var FOR="62,186 86,182 62,222 46,238 26,238 40,205",FOB="55,178 73,173 64,196 48,226 26,238 14,237 30,205 46,185",DEL="108,100 84,98 73,108 68,132 88,130 98,116";
var PF={delts:LR(DEL),chest:LR("149,99 125,97 108,104 97,115 88,130 105,140 122,149 148,151")+LN("M150 99L150 151"),biceps:LR("92,142 70,143 54,152 52,172 64,184 82,176 92,158"),forearm:LR(FOR),abs:PA("127,150 150,148 173,150 175,200 172,235 150,258 128,235 125,200")+LN("M135 165Q150 161 165 165M132 188Q150 184 168 188M135 208Q150 204 165 208M150 150L150 256"),obl:LR("102,150 124,152 125,200 128,235 115,226 108,200 104,175"),quad:LR("104,248 95,275 92,305 93,335 99,358 110,362 114,374 124,380 132,372 135,345 137,332 126,316 121,290 120,262 124,248"),adduct:LR("122,262 136,266 149,286 147,302 141,320 137,332 126,316 121,290"),calf:LR("98,392 118,393 123,412 122,432 115,450 111,478 108,496 100,495 92,470 90,430 90,408")};
var PB={traps:PA("131,83 150,82 169,83 190,95 178,102 168,128 158,150 150,163 142,150 132,128 122,102 110,95"),delts:LR("115,98 96,95 80,98 72,108 70,127 92,126 106,114"),triceps:LR("70,128 92,127 92,148 78,170 66,182 55,174 50,165 60,145"),forearm:LR(FOB),lats:LR("92,126 106,113 120,103 132,128 142,150 146,162 138,176 131,190 128,205 127,222 112,222 104,230 104,206 100,175 93,150"),lowback:PA("146,162 154,162 162,176 169,190 172,205 173,222 150,226 127,222 128,205 131,190 138,176"),glutes:LR("130,224 118,226 108,238 106,258 112,276 128,285 145,286 148,265 148,230"),ham:LR("98,268 106,280 128,289 140,292 143,306 138,326 133,350 131,370 122,380 115,370 113,358 104,368 98,360 93,338 92,305"),calf:LR("92,396 100,393 110,402 121,399 124,402 124,420 123,440 118,450 110,445 106,435 102,447 94,445 88,425 88,408")};
var LPF={delts:[80,116],chest:[128,126],biceps:[70,164],forearm:[52,214],abs:[150,200],obl:[112,190],quad:[108,320],adduct:[138,298],calf:[105,442]},LPB={traps:[150,112],delts:[84,112],triceps:[70,156],forearm:[44,210],lats:[112,172],lowback:[150,196],glutes:[127,258],ham:[118,326],calf:[106,424]};
var BASE=LR("84,98 72,106 67,130 53,150 50,175 38,200 24,226 14,238 10,262 8,282 20,290 28,266 30,246 48,236 72,212 90,188 92,150 90,132")+LR("112,236 100,250 93,290 92,335 98,360 92,388 90,430 92,470 99,496 94,510 76,516 74,525 90,528 104,522 110,510 111,492 113,475 116,452 123,433 123,412 121,393 132,381 135,350 138,332 147,302 151,285 151,250")+PA("133,66 131,82 112,92 86,98 72,106 68,130 90,134 96,150 104,178 108,200 109,228 125,252 150,262 175,252 191,228 192,200 196,178 204,150 210,134 232,130 228,106 214,98 188,92 169,82 167,66");
var PVB={u:"0 0 300 272",l:"0 205 300 325",a:"0 0 300 530"};
var LL=function(d){return LN(d)+'<path class="ln" d="'+d+'" transform="matrix(-1 0 0 1 300 0)"/>'};
PF.delts+=LL("M101 104Q87 108 80 128");PF.biceps+=LL("M84 146Q70 158 66 178");
PF.quad+=LL("M112 258Q108 304 114 352")+LL("M128 274Q124 312 128 346");PF.calf+=LL("M106 402Q112 440 106 482");PF.forearm+=LL("M72 190Q54 214 36 236");
PF.chest+=LL("M112 146Q130 153 148 150")+LL("M124 99Q137 96 149 101");
PB.traps+=LN("M150 84L150 160");PB.lats+=LL("M120 112Q111 152 118 204");PB.delts+=LL("M104 102Q88 108 76 126");PB.triceps+=LL("M80 132Q66 156 58 176");
PB.ham+=LL("M116 298Q119 336 124 372");PB.calf+=LL("M106 404Q108 430 106 447");PB.glutes+=LL("M120 232Q130 258 138 284");
PF.neck=LR("134,66 140,66 152,86 148,92 142,88 135,76")+LL("M138 68Q144 78 148 88");
PF.serr=LR("96,134 106,140 118,150 122,153 108,158 98,150 92,142")+LL("M100 140L112 150M104 146L116 154");
PF.hipf=LR("124,242 136,246 142,260 136,270 126,266 120,254");
PF.tib=LR("108,398 118,400 120,430 114,470 108,486 104,470 106,430");
PB.neck=PA("134,62 150,60 166,62 167,80 150,86 133,80")+LN("M150 62L150 86");
PB.rhomb=PA("136,100 150,98 164,100 162,126 150,132 138,126")+LN("M150 100L150 130");
PB.cuff=LR("110,100 124,104 130,118 124,134 110,130 102,116")+LL("M108 108Q118 116 124 126");
FR.push("neck","serr","hipf","tib");BK.push("neck","rhomb","cuff");
LPF.neck=[150,80];LPF.serr=[108,148];LPF.hipf=[132,256];LPF.tib=[112,440];LPB.neck=[150,74];LPB.rhomb=[150,114];LPB.cuff=[116,118];
RG.neck={n:"الرقبة",s:"رقبة",en:"Neck",f:"بتثبّت الراس وبتحركها لقدام وللجنب ولورا.",r:"مهمة في الملاكمة والـMMA لتثبيت الراس عند الضربات والالتحام. بتتدرّب بحذر وبتدريج."};
RG.serr={n:"المشرشرة الأمامية (السيراتوس)",s:"سيراتوس",en:"Serratus anterior",f:"بتحرك لوح الكتف لقدام وبتثبّته على القفص الصدري.",r:"أساسية في اللكمات الأمامية لأنها بتمد الكتف لقدام وبتثبّته."};
RG.hipf={n:"ثني الحوض",s:"حوض",en:"Hip flexors",f:"بترفع الفخذ لقدام وبتثني الحوض.",r:"مهمة في الركل والركبة العالية والجري السريع."};
RG.tib={n:"الساق الأمامية (الظنبوبية)",s:"قصبة",en:"Tibialis anterior",f:"بترفع مقدمة القدم وبتتحكم في نزولها.",r:"بتساعد في الجري والتنقل السريع وفي الركل."};
RG.rhomb={n:"المعينية (بين لوحي الكتف)",s:"معينية",en:"Rhomboids",f:"بتضم لوحي الكتف ناحية بعض.",r:"بتحافظ على وضع الكتف عند اللكم والسحب."};
RG.cuff={n:"الكفة المدورة (الكتف العميق)",s:"كفة",en:"Rotator cuff",f:"بتثبّت مفصل الكتف وبتلفه لجوه ولبره.",r:"مهمة لحماية الكتف في اللكمات المتكررة."};
SY.neck=["traps"];SY.serr=["chest","abs"];SY.hipf=["quad","abs"];SY.tib=["calf"];SY.rhomb=["traps","lats"];SY.cuff=["delts"];
var BXL=["neck","traps","delts","serr","chest","obl","abs","lats","rhomb","cuff","forearm","hipf","tib"],bxm=false,nDet=false;
E("h_neck","رقبة ثابتة بإيدك","الرقبة","جيم وبيت",[],"اضغط بكف إيدك على جبهتك أو جنب راسك وقاوم من غير ما راسك تتحرك، 10 ثواني، بقوة خفيفة وبتدريج. لو حسيت بألم أو تنميل وقّف واستشر دكتور.","st",1);
E("h_pushp","ضغط بلس (ثبات الكتف)","المشرشرة الأمامية","بيت",["shoulder"],"من وضع الضغط على الركب وكوعك مفرود، ادفع الأرض بإيديك وارفع ما بين لوحي الكتف ثانية وارجع بتحكم.","pu");
E("h_twist","لف جانبي بوزن","الجانب","جيم وبيت",["back"],"اقعد وضهرك مفرود وركبك مثنية وزجاجة مياه في إيديك، لف الجذع يمين وشمال ببطء.","sit");
E("h_cuff","دوران خارجي للكتف","الكفة المدورة","جيم وبيت",["shoulder"],"على جنبك وكوعك لاصق في جنبك ومعاك زجاجة خفيفة، ارفع الساعد لفوق ببطء وارجّعه بتحكم، بوزن خفيف جدًا.","br");
E("h_rhomb","ضم لوحي الكتف","المعينية","جيم وبيت",[],"واقف أو قاعد وضهرك مفرود، شد لوحي الكتف ناحية بعض وثبّت ثانيتين من غير ما ترفع كتفك.","st");
E("h_hipf","ركبة عالية في المكان","ثني الحوض","جيم وبيت",["knee"],"واقف بثبات، ارفع ركبة لحد مستوى الحوض وبدّل ببطء.","st");
E("h_toe","رفع مقدمة القدم","الساق الأمامية","جيم وبيت",[],"واقف وضهرك على الحيطة وكعبك قدام شوية، ارفع صوابع رجلك لفوق وانزل ببطء.","st");
E("h_carry","مشي بحمل شنطتين","الساعد","جيم وبيت",["back"],"امسك شنطة تقيلة نسبيًا في كل إيد وامشي بضهر مفرود وكتف مشدود لمدة 20 ثانية.","st",1);
["h_neck","h_cuff","h_twist","h_carry","h_pushp"].forEach(function(k){X[k].rv=1});
EM.h_neck=["neck",["traps"]];EM.h_pushp=["serr",["chest","abs"]];EM.h_twist=["obl",["abs"]];EM.h_cuff=["cuff",["delts"]];EM.h_rhomb=["rhomb",["traps","lats"]];EM.h_hipf=["hipf",["quad","abs"]];EM.h_toe=["tib",["calf"]];EM.h_carry=["forearm",["traps","abs"]];
PF.quad=LR("104,250 98,272 94,304 95,334 101,355 111,358 113,336 113,298 111,262 112,250")+LR("116,250 128,254 130,284 126,322 120,350 113,342 112,300 112,262")+LR("130,318 139,326 140,344 134,362 125,360 120,350 124,336")+LL("M104 264Q100 304 106 346")+LL("M121 264Q122 300 120 338");
PF.adduct=LR("136,262 148,282 146,306 140,326 132,324 127,300 128,276");
PF.hipf=LR("124,247 137,251 146,263 141,270 129,265");
PF.serr=LR("104,138 114,141 118,148 108,149")+LR("102,150 113,152 117,158 105,159")+LR("101,161 111,163 114,170 104,169");
PF.calf=LR("94,396 104,397 106,412 104,436 100,452 94,446 90,424 90,406")+LR("114,398 121,402 123,420 119,442 113,452 110,430 111,408");
PF.tib=LR("106,400 113,402 114,432 110,468 107,488 104,470 104,432")+LL("M108 410Q110 440 107 480");
PB.calf=LR("92,394 104,392 107,404 106,432 104,452 98,462 93,448 89,424 89,405")+LR("108,392 120,396 124,410 123,432 117,452 110,460 106,444 106,414")+LL("M107 396Q107 430 108 458")+LL("M106 464L104 494");
PB.neck=PA("139,60 150,58 161,60 168,76 168,84 150,88 132,84 132,76")+LN("M150 60L150 88");
function body(side,H,w,ro,part){var L=side==="f"?FR:BK,P=side==="f"?PF:PB,LP=side==="f"?LPF:LPB,vb=PVB[part||"a"],
df='<defs><linearGradient id="cm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#66717f"/><stop offset="1" stop-color="#39414c"/></linearGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a6a"/><stop offset="1" stop-color="#d92f14"/></linearGradient><linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd772"/><stop offset="1" stop-color="#c58a0c"/></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a525d"/><stop offset="1" stop-color="#2a3038"/></linearGradient><pattern id="fib" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V5" stroke="#fff" stroke-opacity=".22" stroke-width="1.1"/></pattern></defs>',
o='<svg class="bd" viewBox="'+vb+'" role="group" aria-label="'+(side==="f"?"مجسم أمامي":"مجسم خلفي")+(part==="u"?" علوي":part==="l"?" سفلي":"")+'" style="width:100%;max-width:'+w+'px;height:auto;display:block;margin:0 auto;direction:ltr;border-radius:16px">'+df+'<rect width="300" height="530" fill="url(#gbg)"/><ellipse cx="150" cy="524" rx="80" ry="6" fill="#000" opacity=".45"/><path d="M50 527H250" stroke="#2c3b52" stroke-width="2" stroke-linecap="round"/><g class="nb">'+BASE+PA("128,40 130,58 140,68 150,73 160,68 170,58 172,40 170,26 150,20 130,26")+'<ellipse cx="126" cy="44" rx="3" ry="8"/><ellipse cx="174" cy="44" rx="3" ry="8"/></g><path class="hr" d="'+(side==="f"?SM("127,38 126,18 136,6 150,3 168,8 174,20 173,38 170,32 165,22 148,18 135,20 130,28"):SM("125,30 126,12 138,3 158,3 172,12 175,30 172,52 162,62 150,65 138,62 128,52"))+'"/>';
L.forEach(function(r){o+='<g class="mu'+(H.sel===r?" sel":"")+(H.p[r]?" p":H.s[r]?" s2":"")+'"'+(ro?'':' role="button" tabindex="0" aria-pressed="'+(H.sel===r)+'" data-a="ms" data-x="'+r+'"')+' aria-label="'+RG[r].n+'"><title>'+RG[r].n+'</title>'+P[r]+'</g>';if(H.p[r]||H.s[r])o+='<g class="fib" aria-hidden="true">'+P[r]+'</g>'});
if(H.sel&&P[H.sel]&&L.indexOf(H.sel)>=0)o+='<g class="selv" aria-hidden="true">'+P[H.sel]+'</g>';
if(sall&&!ro)L.forEach(function(r){o+='<text class="bt" x="'+LP[r][0]+'" y="'+LP[r][1]+'">'+RG[r].s+'</text>'});
return o+'</svg>'}
function hl(td){var p={},s={},a;if(xsel){a=pr(xsel);if(a)p[a]=1;sc(xsel).forEach(function(r){s[r]=1})}else if(msel){p[msel]=1;(SY[msel]||[]).forEach(function(r){s[r]=1})}else (bxm?BXL:td).forEach(function(r){p[r]=1});return{p:p,s:s,sel:xsel?pr(xsel):msel}}
function tdR(b){var r={};b.steps.forEach(function(x){if(x.k==="e"){var p=pr(x.id);if(p)r[p]=1}});return Object.keys(r)}
function exFor(r){var P=[],S=[],tp=0,ip=0;Object.keys(X).forEach(function(k){var a=pr(k)===r,b=sc(k).indexOf(r)>=0;if(!a&&!b)return;if(a)tp++;if(X[k].w.indexOf(cpw())<0)return;if(!okEx(k)){if(a)ip++;return}(a?P:S).push(k)});return{P:P,S:S,tp:tp,ip:ip}}
function exBtn(k,t){return'<button class="gb" data-a="xo" data-x="'+k+'"><span><b>'+X[k].n+'</b><br><span class="m">'+t+' · '+X[k].w+(tierOf(k)?' · مستوى '+tierOf(k):'')+'</span></span></button>'}
function panel(){
if(xsel)return exCard(xsel);
if(!msel)return'<div class="c m">اضغط على عضلة في المجسم (أو من الأزرار تحته) علشان تشوف وظيفتها والتمارين المرتبطة بيها.</div>';
var R=RG[msel],F=exFor(msel),o='<div class="c"><h2>'+R.n+' <span class="m">('+R.en+')</span>'+(BXL.indexOf(msel)>=0?' <span class="chip or">🥊 مهمة للملاكمة/MMA</span>':'')+'</h2><p><b>وظيفتها:</b> '+R.f+'</p><p><b>دورها في الحركة:</b> '+R.r+'</p><div class="g g3"><button data-a="pl" data-x="g" class="'+(place==="g"?"on":"")+'">تمارين الجيم</button><button data-a="pl" data-x="h" class="'+(place==="h"?"on":"")+'">تمارين البيت</button><button data-a="pl" data-x="c" class="'+(place==="c"?"on":"")+'">تمارين الكاليستنكس</button></div>';
o+='<h2 style="margin-top:10px">تمارين أساسية للعضلة دي</h2>';
if(F.P.length)o+=F.P.map(function(k){return exBtn(k,"أساسية")}).join("");
else o+='<p class="m">'+(F.tp===0?'المكتبة الحالية مفيهاش تمارين مخصصة للعضلة دي.':F.ip?'التمارين الأساسية ليها متجنَّبة حاليًا بسبب ألم أو إصابة مسجّلة عندك.':'مفيش تمارين أساسية ليها '+cpf()+'، جرّب المكان التاني.')+'</p>';
if(F.S.length)o+='<h2 style="margin-top:10px">تمارين بتشغّلها كعضلة مساعدة</h2>'+F.S.map(function(k){return exBtn(k,"مساعدة (تقريبي)")}).join("");
return o+'</div>'}
function exCard(id){var e=X[id],p=pr(id),H=hl([]);
return'<div class="c"><button data-a="xc" style="margin-bottom:8px">← رجوع</button><h2>'+e.n+'</h2>'+fig(e.p,id)+'<div class="tgs">'+tagHtml(id)+'</div>'+(tagsOf(id).some(function(t){return t[0]==="tn"||t[0]==="lg"})?'<p class="m">تصنيف الأوتار والأربطة إرشادي لنوع الحِمل ومش علاج.</p>':'')+'<p>'+e.c+'</p>'+vid(id)+'<div><span class="chip or">أساسية: '+(p?RG[p].n:'كارديو (مش عضلة محددة)')+'</span>'+sc(id).map(function(r){return'<span class="chip bl">مساعدة (تقريبي): '+RG[r].n+'</span>'}).join("")+'<span class="chip">'+e.w+'</span>'+(tierOf(id)?'<span class="chip bl">مستوى '+tierOf(id)+'</span>':'<span class="chip">مش في الجلسات التلقائية</span>')+(e.rv?'<span class="chip or">إرشادي — يحتاج مراجعة مختص</span>':'')+(e.t.length?'<span class="chip or">حذر: '+e.t.map(function(x){return AR[x]}).join("، ")+'</span>':'')+'</div><div class="g g2" style="margin-top:8px"><div class="m" style="text-align:center">أمامي'+body("f",H,110,1)+'</div><div class="m" style="text-align:center">خلفي'+body("b",H,110,1)+'</div></div><p class="m">الأزرق الغامق = العضلة الأساسية، الأزرق الفاتح المتقطع = مساعدة (تقريبي). العضلة المعروضة لا تعني إن التمرين بيعالج ألم أو إصابة في المنطقة دي.</p></div>'}
var PTS={fu:{s:"f",v:"u",n:"علوي أمامي",l:["neck","delts","chest","serr","biceps","forearm","abs","obl"],x:[]},fl:{s:"f",v:"l",n:"سفلي أمامي",l:["hipf","quad","adduct","calf","tib"],x:["abs","obl","forearm"]},bu:{s:"b",v:"u",n:"علوي خلفي",l:["neck","traps","delts","cuff","rhomb","triceps","forearm","lats","lowback"],x:["glutes"]},bl:{s:"b",v:"l",n:"سفلي خلفي",l:["glutes","ham","calf"],x:["lowback"]}};
function bodyCard(td){var H=hl(td),pt=PTS[bs];
return'<div class="c"><h2>اختار عضلة من المجسم</h2><div class="g g2">'+Object.keys(PTS).map(function(k){return'<button data-a="bv" data-x="'+k+'" class="'+(bs===k?"on":"")+'">'+PTS[k].n+'</button>'}).join("")+'</div><div style="text-align:center;margin:8px 0"><button type="button" class="chip '+(bxm?"ok":"or")+'" data-a="bx" aria-pressed="'+(bxm?"true":"false")+'" style="border:0;cursor:pointer;padding:6px 12px;font:inherit;font-size:.78rem">🥊 عضلات الملاكمة / MMA</button></div><div class="b3"><div class="b3i'+bfl(pt)+'" data-vb="'+PVB[pt.v]+'" data-sd="'+pt.s+'">'+body(pt.s,H,420,0,pt.v)+'</div></div><div class="lg"><span class="p1">أساسية / محددة</span><span class="s1">مساعدة</span><span class="n1">غير مستهدفة</span></div>'+(!msel&&!xsel&&(bxm||td.length)?'<p class="m" style="margin:6px 0 0">'+(bxm?"الملوّن: عضلات الملاكمة / MMA.":"الملوّن: عضلات جلسة النهارده.")+'</p>':'')+'<div style="text-align:center;margin-top:6px">'+pt.l.map(function(r){return'<button class="chip'+(H.sel===r?" ok":"")+'" data-a="ms" data-x="'+r+'" style="border:0;cursor:pointer;padding:6px 12px;margin:3px">'+RG[r].n+'</button>'}).join("")+'</div><div class="g g2" style="margin-top:8px"><button data-a="mr">إعادة ضبط التحديد</button><button data-a="sa" class="'+(sall?"on":"")+'">'+(sall?"إخفاء الأسماء":"إظهار كل العضلات")+'</button></div><p class="m" style="margin:8px 0 0">المجسم تعليمي تقريبي: مش بيمثل الفروق الفردية ومش بيحدد إصابة أو تشخيص، ومش بديل عن تعليمات الأداء.</p></div>'+panel()}
function todayCard(b,R){var n=b.steps.filter(function(x){return x.k==="e"}).length;return'<div class="c"><h2>ماذا سأتمرن اليوم؟</h2><p class="m">'+TY[dtype()].n+' · '+n+' تمارين · حوالي '+Math.round(b.plan/60)+' دقيقة</p>'+(R.length?'<p class="m">العضلات الأساسية: '+R.map(function(r){return RG[r].n}).join("، ")+'</p>':'')+'<button class="p big go" data-a="start">ابدأ الجلسة</button></div>'}
function kb(){Array.from(document.querySelectorAll("[tabindex][data-a]")).forEach(function(b){b.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();A[b.dataset.a](b.dataset.x)}}})}
var md=null,gmsg="";
function calr(){var c=$("calx");if(c){c.innerHTML=T(vCal0());wire()}else draw()}
function dm(keep){var el=$("md"),old=el.querySelector(".ms"),sy=(keep&&old)?old.scrollTop:0;var fa=document.activeElement,fk=(keep&&fa&&el.contains(fa)&&fa.dataset&&fa.dataset.a)?[fa.dataset.a,fa.dataset.x]:null;
if(!md){el.className="";el.innerHTML="";document.body.style.overflow="";return}
el.className="on";el.innerHTML=emo(T('<div class="mb" data-a="mx"></div><div class="ms'+(keep?' nm':'')+'" role="dialog" aria-modal="true" tabindex="-1">'+(md.t==="ex"?mEx(md.id):md.t==="sw"?mSw():md.t==="wl"?mWl():md.t==="bd"?mBd():md.t==="mu"?mMu():md.t==="lg"?mLg():md.t==="gm"?mGym():mGo())+'</div>'));
var n=el.querySelector(".ms");n.scrollTop=sy;wire();document.body.style.overflow="hidden";if(!keep)try{n.focus({preventScroll:true})}catch(e){}if(fk){var q=el.querySelector('[data-a="'+fk[0]+'"]'+(fk[1]!==undefined?'[data-x="'+fk[1]+'"]':""));if(q)try{q.focus({preventScroll:true})}catch(e){}}}
function mEx(id){var e=X[id],p=pr(id),S=sc(id),H={p:{},s:{},sel:p},o;if(p)H.p[p]=1;S.forEach(function(r){H.s[r]=1});
o='<div class="mh"><h2 style="margin:0">'+e.n+'</h2><button data-a="mx" aria-label="إغلاق">✕</button></div>'+(md.back?'<button data-a="xb" style="margin:8px 0">← رجوع</button>':'')+fig(e.p,id)+'<div class="tgs">'+tagHtml(id)+'</div><p>'+e.c+'</p>'+vid(id)+bdFor(id);
o+='<div class="c"><h2>العضلات المستهدفة</h2><p style="margin:4px 0"><b>الأساسية:</b> '+(p?RG[p].n:'كارديو (مش عضلة محددة)')+'</p><p style="margin:4px 0"><b>المساعدة (تقريبي):</b> '+(S.length?S.map(function(r){return RG[r].n}).join("، "):'مفيش')+'</p>'+(p?'<p class="m" style="margin:4px 0">'+RG[p].f+'</p>':'')+'</div>';
o+='<div><span class="chip or">نمط الحركة: '+pat(id)+'</span>'+(regNames(id).length?'<span class="chip bl">'+regNames(id).join(" / ")+'</span>':'')+'<span class="chip">'+e.w+'</span>'+(tierOf(id)?'<span class="chip bl">مستوى '+tierOf(id)+'</span>':'<span class="chip">مش في الجلسات التلقائية</span>')+(e.rv?'<span class="chip or">إرشادي — يحتاج مراجعة مختص</span>':'')+(e.t.length?'<span class="chip or">حذر: '+e.t.map(function(x){return AR[x]}).join("، ")+'</span>':'')+'</div>';
o+='<div class="g g2" style="margin-top:8px"><div class="m" style="text-align:center">أمامي'+body("f",H,110,1)+'</div><div class="m" style="text-align:center">خلفي'+body("b",H,110,1)+'</div></div><div class="lg"><span class="p1">أساسية</span><span class="s1">مساعدة (تقريبي)</span></div><p class="m">المجسم تعليمي تقريبي. العضلة المعروضة لا تعني إن التمرين بيعالج ألم أو إصابة في المنطقة دي.</p>';
return o+addBtn(id)}
function mGo(){var o='<div class="mh"><h2 style="margin:0">ابدأ التمرين</h2><button data-a="mx" aria-label="إغلاق">✕</button></div><p class="m" style="margin:6px 0 0">اختياراتك الحالية: '+D.goals.map(function(g){return GL[g].n}).join(" + ")+' · '+cpn()+' · '+TY[dtype()].n+' — تقدر تبدأ على طول من الزر اللي تحت.</p>',gm=gmsg;gmsg="";
o+=phCard()+goalsUI(gm);
o+='<h2 class="sec">2) مكان التمرين</h2><div class="g g3"><button data-a="pl" data-x="h" class="'+(place==="h"?"on":"")+'">🏠 البيت (من غير أدوات)</button><button data-a="pl" data-x="g" class="'+(place==="g"?"on":"")+'">🏋️ الجيم</button><button data-a="pl" data-x="c" class="'+(place==="c"?"on":"")+'">🤸 كاليستنكس</button></div>'+(place==="c"?'<p class="m">🤸 تمارين بوزن الجسم بتدرّج من السهل للصعب. من المستوى الثاني هتحتاج بار عقلة وبارين متوازي (أو كرسيين ثابتين)، والمستوى الأول يتعمل من غير أدوات تقريبًا.</p>':'')+'';
var rec=cyc()[D.n%cyc().length];
o+='<h2 class="sec">3) نوع الجلسة</h2><div class="g g2">'+Object.keys(TY).map(function(k){var cur=dtype()===k;return'<button data-a="dt" data-x="'+k+'" class="'+(cur?"on":"dis")+'" aria-pressed="'+cur+'">'+TY[k].n+(cur?" ⭐":" 🔒")+'<br><span class="m">'+TY[k].d+'</span></button>'}).join("")+'</div><p class="m" style="margin:4px 0 0">نظام صارم: نوع الجلسة بيتحدد حسب ترتيب برنامجك ومش بيتغيّر يدويًا. الدفع والسحب والرجل بيتوزعوا جوه التمارين نفسها. تقسيم المناطق تقديري ويحتاج مراجعة مدرب.</p>';
var b=build(),ex=b.steps.filter(function(x){return x.k==="e"||(x.k==="t"&&x.id)});
o+='<h2 class="sec">4) التمارين المطلوبة لكل هدف</h2>'+(b.ty!==dtype()?'<div class="warn">هدفك محتاج تمارين أكتر من النوع ده، فاتحوّلت الجلسة لـ«'+TY[b.ty].n+'».</div>':'');
D.goals.forEach(function(g){var it=ex.filter(function(x){return x.gs.indexOf(g)>=0});
o+='<div class="c"><h2>'+GL[g].i+' '+GL[g].n+'</h2>'+(g==="fail"?'<p class="m" style="margin:0 0 6px">بتتطبق على آخر مجموعة في تمرين أو اتنين بس في الجلسة (تمارين العزل والأجهزة)، ومش بتتكرر لنفس التمرين قبل 48 ساعة. مش بتتطبق على السكوات والتمارين بالثواني ولا على تمرين فيه ألم مسجّل. وقّف لما شكل الحركة يبوظ، مش لحد الألم.</p>':'')+
(it.length?it.map(function(x){var e=X[x.id];return'<button class="gb" data-a="xo" data-x="'+x.id+'"><span><b>'+e.n+'</b>'+(x.gs.length>1?' <span class="chip ok">مشترك</span>':'')+(x.fl?' <span class="chip or">⚡ فشل</span>':'')+'<br><span class="m">'+(x.k==="t"?Math.round(x.sec/60)+' دقيقة':x.sets+' × '+(e.u?"20 ثانية":x.reps))+' · '+pat(x.id)+(pr(x.id)?' · '+RG[pr(x.id)].n:'')+'</span></span></button>'}).join(""):'<p class="m">مفيش تمارين لهدف ده مع النوع والمكان المختارين، جرّب نوع تاني.</p>')+'</div>'});
o+='<p class="m">⏱ حوالي '+Math.round(b.plan/60)+' دقيقة. اضغط على أي تمرين تشوف عضلاته.</p>';
if(recWarn)o+='<div class="warn">اتمرنت نفس العضلات إمبارح. الأفضل راحة أو كارديو خفيف.</div>';
return o+'<div class="sticky"><button class="p big go" data-a="start" style="width:100%">ابدأ الجلسة ◀</button></div>'}
function addBtn(id){return(ses&&ses.steps&&ses.ph&&ses.ph!=="d"&&X[id].w.indexOf(cpw())>=0&&okEx(id)&&!ses.steps.some(function(x){return x.id===id}))?'<button class="p big" data-a="adx" data-x="'+id+'" style="margin-top:8px">➕ أضفه للجلسة الحالية</button>':""}
function mSw(){var st=ses.steps[ses.i],used=ses.steps.map(function(x){return x.id}),pp=cpw(),c=Object.keys(X).filter(function(id){return id!==st.id&&used.indexOf(id)<0&&pr(id)&&X[id].w.indexOf(pp)>=0&&okEx(id)&&!D.pf[id]&&(st.rg?inR(id,st.rg):pat(id)===pat(st.id))});
c.sort(function(a,b){return(pr(b)===pr(st.id))-(pr(a)===pr(st.id))});
var o='<div class="mh"><h2 style="margin:0">بدّل التمرين</h2><button data-a="mx" aria-label="إغلاق">✕</button></div><p class="m">بدائل لنفس المنطقة والمكان ("'+cpn()+'"). التمرين الحالي: <b>'+X[st.id].n+'</b></p>';
c.slice(0,14).forEach(function(id){o+='<button class="gb" data-a="swp" data-x="'+id+'"><span><b>'+X[id].n+'</b><br><span class="m">'+pat(id)+' · '+RG[pr(id)].n+(X[id].rv?' · إرشادي':'')+'</span></span></button>'});
return c.length?o:o+'<p class="m">مفيش بدائل متاحة دلوقتي.</p>'}
function mWl(){return'<div class="mh"><h2 style="margin:0">أهلًا بيك في FITZONE</h2></div><div class="c"><h2>إزاي بيشتغل؟</h2><p>1) اضغط «ابدأ التمرين» واختار هدفك (لحد هدفين) ومكانك (بيت أو جيم).</p><p>2) التطبيق بيبني جلسة مناسبة، وانت بتقيّم كل تمرين (سهل / مناسب / صعب) فبيظبط الجلسة الجاية.</p><p>3) اضغط على أي تمرين تشوف عضلاته الأساسية والمساعدة، وتقدر تبدّله أثناء الجلسة.</p></div><div class="c"><h2>مهم قبل ما تبدأ</h2><p class="m" style="margin:0">التطبيق إرشادي ومش بديل عن الدكتور أو المدرب. وقّف فورًا لو حسيت بألم حاد أو دوخة أو ضيق نفس. وملّي «بياناتي» مرة واحدة قبل أول جلسة.</p></div><button class="p big go" data-a="wlok">فهمت، يلا نبدأ</button>'}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&md){md=null;dm()}});
var ICO={h:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',l:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',n:'<path d="M12 7c-2-2-6-1-6 4 0 5 3 9 6 9s6-4 6-9c0-5-4-6-6-4z"/><path d="M12 7c0-2 1-4 3-4"/>',u:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>'};
window.COACH_ADS=window.COACH_ADS||[];window.COACH_CFG=window.COACH_CFG||{adPlaceholder:false};
var nfNew={},nfArm=0;
function nid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function agoT(ts){var m=Math.floor((Date.now()-ts)/6e4);if(m<1)return"دلوقتي";if(m<60)return"من "+m+" دقيقة";var h=Math.floor(m/60);if(h<24)return"من "+h+" ساعة";return"من "+Math.floor(h/24)+" يوم"}
function notify(t,b,o){o=o||{};D.nt.unshift({id:nid(),t:String(t||"").slice(0,80),b:String(b||"").slice(0,400),ts:Date.now(),r:0,k:o.k||"info"});if(D.nt.length>50)D.nt.length=50;save();tbRender()}
function addGift(g){g=g||{};var o={id:nid(),t:String(g.t||"").slice(0,80),d:String(g.d||"").slice(0,300),i:String(g.i||"🎁").slice(0,4),ts:Date.now(),x:+g.x||0,c:0};D.gf.unshift(o);if(D.gf.length>100)D.gf.length=100;save();if(!g.silent)notify("🎁 هدية جديدة",o.t||"وصلتك هدية");tbRender();return o.id}
window.coachNotify=notify;window.coachGift=addGift;
function nUnread(){return D.nt.filter(function(x){return!x.r}).length}
function gAvail(){var n=Date.now();return D.gf.filter(function(g){return!g.c&&(!g.x||g.x>n)}).length}
var IC={bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
dumb:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
pad:'<path d="M7 8h10a5 5 0 0 1 4.5 7.2l-.7 1.5a2 2 0 0 1-3.4.3L16 15H8l-1.4 2a2 2 0 0 1-3.4-.3l-.7-1.5A5 5 0 0 1 7 8z"/><path d="M8.5 12h2M9.5 11v2M15.5 12h.01M14 13.5h.01"/>',
note:'<path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
batt:'<rect x="2" y="8" width="16" height="9" rx="2"/><path d="M21 11v3"/><path d="M5.5 11.5v2M8.5 11.5v2"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9z"/><path d="M9 11h6M9 15h4"/>',
medal:'<circle cx="12" cy="15" r="5"/><path d="M9 3l3 6 3-6"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
sig:'<path d="M4 18v-3M9 18v-6M14 18v-9M19 18V6"/>',
drop:'<path d="M12 3.5s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z"/>',
check:'<path d="M4.5 12.5l5 5 10-11"/>',
play:'<path d="M8 5.5v13l11-6.5z"/>',
pause:'<path d="M9 5.5v13M15 5.5v13"/>',
arrowL:'<path d="M20 12H4.5M10.5 5.5 4 12l6.5 6.5"/>',
bolt:'<path d="M13 3 6.5 13H11l-1 8 7.5-10.5H13z"/>',
fist:'<path d="M6 11V7.5a1.5 1.5 0 0 1 3 0V7a1.5 1.5 0 0 1 3 0v.5a1.5 1.5 0 0 1 3 0V11"/><path d="M6 11c-1.2 1.6-1.6 3-1.4 4.6.3 2.3 2 3.9 4.4 3.9h3.4c2.6 0 4.6-2 4.6-4.6V10a1.5 1.5 0 0 0-3 0"/>',
body:'<circle cx="12" cy="4.5" r="1.8"/><path d="M12 6.5v6M8 9h8M9.5 20l2.5-4 2.5 4"/>',
chain:'<path d="M10 13.5a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 5l-1 1"/><path d="M14 10.5a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 0 1-5-5l1-1"/>',
repeat:'<path d="M4 9.5A4.5 4.5 0 0 1 8.5 5H18l-2.5-2.5M20 14.5A4.5 4.5 0 0 1 15.5 19H6l2.5 2.5"/>',
zzz:'<path d="M4 6h6l-6 6h6M13 13h5l-5 5h5M16 4h4l-4 3.5h4"/>',
globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5S14.4 18.2 12 20.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z"/>',
flame:'<path d="M12 3.5c3 3.2 5 6 5 9.2A5 5 0 0 1 7 12.7C7 9.5 9 6.7 12 3.5z"/><path d="M12 20.5a2.4 2.4 0 0 0 2.4-2.4c0-1.5-2.4-3.6-2.4-3.6s-2.4 2.1-2.4 3.6A2.4 2.4 0 0 0 12 20.5z"/>',
trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3"/><path d="M12 14v3M9 20h6"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',set:'<path d="M4 6h10"/><path d="M18 6h2"/><circle cx="16" cy="6" r="2"/><path d="M4 12h2"/><path d="M10 12h10"/><circle cx="8" cy="12" r="2"/><path d="M4 18h10"/><path d="M18 18h2"/><circle cx="16" cy="18" r="2"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'};
function ico(k,z){return'<svg viewBox="0 0 24 24" width="'+(z||22)+'" height="'+(z||22)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
var EMSVG={};
function emo(html){if(!html)return html;return String(html).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{23E9}-\u{23FA}\u{25A0}-\u{25FF}\u{2713}\u{2714}]\uFE0F?/gu,function(c){var k=c.replace(/\uFE0F/,""),v=EMSVG[k];return v?'<svg class="eic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-inline-end:4px">'+v+'</svg>':c})}
EMSVG["\u{1F3CB}"]=IC.dumb;EMSVG["\u{1F3AE}"]=IC.pad;EMSVG["\u{1F3B5}"]=IC.note;EMSVG["\u{1F381}"]=IC.gift;
EMSVG["\u{1F50B}"]=IC.batt;EMSVG["\u{1F4C5}"]=IC.cal;EMSVG["\u{1F4CB}"]=IC.clip;EMSVG["\u{1F3C5}"]=IC.medal;
EMSVG["\u{1F3AF}"]=IC.target;EMSVG["\u{1F319}"]=IC.moon;EMSVG["\u{23F1}"]=IC.clock;EMSVG["\u{1F4F6}"]=IC.sig;
EMSVG["\u{1F4A7}"]=IC.drop;EMSVG["\u{1F3C6}"]=IC.trophy;EMSVG["\u{26A1}"]=IC.bolt;EMSVG["\u{1F525}"]=IC.flame;EMSVG["\u2713"]=IC.check;EMSVG["\u2714"]=IC.check;EMSVG["\u2190"]=IC.arrowL;EMSVG["\u25B6"]=IC.play;EMSVG["\u23F8"]=IC.pause;EMSVG["\u{1F94A}"]=IC.fist;EMSVG["\u{1F9CD}"]=IC.body;EMSVG["\u{1F9F5}"]=IC.chain;EMSVG["\u{1F517}"]=IC.chain;EMSVG["\u{1F501}"]=IC.repeat;EMSVG["\u{1F4A4}"]=IC.zzz;EMSVG["\u{1F310}"]=IC.globe;
function tbRender(){var e=$("tb");if(!e||!D)return;var wd=wkData(),st=strk(),nu=nUnread(),ga=gAvail(),
h='<div class="tbi"><button class="tstk" data-a="go" data-x="c" aria-label="السلسلة — '+st+' أيام"><svg class="lgi" viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M12 3.6 20.2 10v9.6a1.2 1.2 0 0 1-1.2 1.2H5a1.2 1.2 0 0 1-1.2-1.2V10L12 3.6Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><rect x="7" y="12.3" width="2.6" height="5.3" rx="1" fill="currentColor"/><rect x="14.4" y="12.3" width="2.6" height="5.3" rx="1" fill="currentColor"/><rect x="9.2" y="14.1" width="5.6" height="1.8" rx=".9" fill="currentColor"/></svg><b>'+st+'</b><span class="tdots" aria-hidden="true">'+wd.map(function(x){return'<i class="'+(x.done?"d ":"")+(x.td?"t":"")+'"></i>'}).join("")+'</span></button><button class="ib" data-a="nf" aria-label="الإشعارات">'+ico("bell")+(nu?'<i class="bdg">'+(nu>9?"9+":nu)+'</i>':"")+'</button><button class="ib" data-a="gf" aria-label="الهدايا">'+ico("gift")+(ga?'<i class="bdg">'+(ga>9?"9+":ga)+'</i>':"")+'</button><button class="ib" data-a="go" data-x="u" aria-label="الإعدادات">'+ico("set")+'</button></div>';
e.innerHTML=emo(T(h));Array.from(e.querySelectorAll("[data-a]")).forEach(function(b){b.onclick=function(){A[b.dataset.a](b.dataset.x)}})}
function vNot(){var L=D.nt,o='<button data-a="hm" style="margin-bottom:8px">← رجوع</button><h1>🔔 الإشعارات</h1>';
if(!L.length)return o+'<div class="c"><p class="m">مفيش إشعارات دلوقتي. هنا هتظهر رسائل التطبيق والتنبيهات المهمة.</p></div>';
o+='<button data-a="nfx" style="margin-bottom:8px">'+(Date.now()-nfArm<4000?"اضغط تاني للتأكيد":"مسح الكل")+'</button>';
L.forEach(function(x){o+='<div class="c"'+(nfNew[x.id]?' style="border-color:var(--a)"':'')+'><b>'+esc(x.t)+'</b>'+(nfNew[x.id]?' <span class="chip or">جديد</span>':'')+(x.b?'<p style="margin:4px 0">'+esc(x.b)+'</p>':'')+'<span class="m">'+agoT(x.ts)+'</span></div>'});return o}
function vGf(){var L=D.gf,n=Date.now(),o='<button data-a="hm" style="margin-bottom:8px">← رجوع</button><h1>🎁 هداياك</h1>';
if(!L.length)return o+'<div class="c"><p class="m">لسه مفيش هدايا. أي هدية هتوصلك هتظهر هنا.</p></div>';
L.forEach(function(g){var ex=!g.c&&g.x&&g.x<=n;o+='<di