'+o+'<button data-a="bdo">عرض الشارات</button></div>':""}
function tagHtml(k){return tagsOf(k).map(function(t){return'<span class="tg tg-'+t[0]+'">'+t[1]+'</span>'}).join("")}
var LT=[{k:"u",n:"أعلى الجسم",s:[["all","الكل"],["chest","الصدر",["chest"]],["delts","الكتف",["delts"]],["back","الضهر",["lats","rhomb","cuff"]],["tn","الترابيس والرقبة",["traps","neck"]],["biceps","الباي",["biceps"]],["triceps","التراي",["triceps"]],["forearm","الساعد",["forearm"]]]},
{k:"c",n:"الجذع",s:[["all","الكل"],["abs","البطن",["abs"]],["obl","الجانب",["obl"]],["lowback","أسفل الضهر",["lowback"]],["serr","المشرشرة",["serr"]]]},
{k:"l",n:"أسفل الجسم",s:[["all","الكل"],["quad","الفخذ الأمامي",["quad"]],["ham","الفخذ الخلفي",["ham"]],["glutes","المؤخرة",["glutes"]],["adduct","الفخذ الداخلي",["adduct"]],["calf","السمانة",["calf"]],["tib","الساق الأمامية",["tib"]],["hipf","ثني الحوض",["hipf"]]]},
{k:"s",n:"تخصصي",s:[["all","الكل"],["cd","كارديو"],["bx","ملاكمة / MMA"],["tn","أوتار"],["lg","أربطة"],["co","كور"]]}],lt="u",lsb="all",lbd=false;
function inL(k,mk,sk){var p=pr(k),m=LT.filter(function(t){return t.k===mk})[0];
if(mk==="s"){var tg=tagsOf(k).map(function(t){return t[0]});return sk==="all"?tg.length>0:tg.indexOf(sk)>=0}
var un=[];m.s.forEach(function(x){if(x[2])un=un.concat(x[2])});
if(sk==="all")return un.indexOf(p)>=0;var sb=m.s.filter(function(x){return x[0]===sk})[0];return!!sb&&sb[2].indexOf(p)>=0}
function libList(){var o="",n=0,q=nrm(lq.trim());Object.keys(X).forEach(function(k){var e=X[k];
if(q){if(nrm(e.n+" "+e.m+" "+(DICT[e.n]||"")+" "+(DICT[e.m]||"")+" "+pat(k)+" "+tagsOf(k).map(function(t){return t[1]}).join(" ")).indexOf(q)<0)return}else if(!inL(k,lt,lsb))return;n++;
o+='<div class="c xc" role="button" tabindex="0" data-a="xo" data-x="'+k+'" aria-label="'+e.n+'">'+fig(e.p,k)+'<b>'+e.n+'</b><div class="tgs">'+tagHtml(k)+'</div><span class="chip">'+e.m+'</span><span class="chip">'+e.w+'</span><span class="chip bl">'+pat(k)+'</span>'+(tierOf(k)?'<span class="chip bl">مستوى '+tierOf(k)+'</span>':'<span class="chip">مش في الجلسات التلقائية</span>')+(e.rv?'<span class="chip or">إرشادي — يحتاج مراجعة مختص</span>':'')+(e.t.length?'<span class="chip or">حذر: '+e.t.map(function(x){return AR[x]}).join("، ")+'</span>':'')+'<p class="m" style="margin:6px 0 0">'+e.c+'</p><span class="m" style="color:var(--a)">اضغط لعرض العضلات المستهدفة ◀</span></div>'});
return n?o:'<div class="c m">مفيش تمرين بالاسم ده. جرّب كلمة تانية أو غيّر التبويب.</div>'}
function vLib(){
var m=LT.filter(function(t){return t.k===lt})[0],ks=Object.keys(X);
var o='<h1>مكتبة التمارين</h1><input id="ls" class="srch" type="search" placeholder="🔍 ابحث باسم التمرين أو العضلة أو التاج" value="'+esc(lq)+'" aria-label="بحث في التمارين">';
o+='<div class="lt" role="tablist">'+LT.map(function(t){return'<button role="tab" aria-selected="'+(lt===t.k)+'" data-a="lt" data-x="'+t.k+'" class="'+(lt===t.k?"on":"")+'">'+t.n+'</button>'}).join("")+'</div>';
o+='<div class="sub">'+m.s.map(function(x){var c=0;ks.forEach(function(k){if(inL(k,lt,x[0]))c++});return'<button data-a="lsb" data-x="'+x[0]+'" class="'+(lsb===x[0]?"on":"")+'">'+x[1]+' ('+c+')</button>'}).join("")+'</div>';
o+='<button data-a="lb" class="'+(lbd?"on":"")+'" style="width:100%;margin:8px 0">🧍 '+(lbd?"إخفاء المجسم":"اختار عضلة من المجسم")+'</button>'+(lbd?bodyCard([]):"");
o+='<p class="m">'+(lq.trim()?"نتائج البحث في كل التبويبات. ":"")+'اضغط على أي تمرين علشان تشوف العضلات الأساسية والمساعدة. التاجز تصنيف إرشادي لنوع الحِمل ومش علاج، ولو عندك ألم أو إصابة استشر دكتور أو أخصائي علاج طبيعي. التمارين المعلّمة "إرشادي" محتاجة مراجعة مدرب.</p>';
return o+'<div id="ll">'+libList()+'</div>'}
function vOnb(){
function ck(id,txt,on){return'<label class="ck"><input type="checkbox" id="'+id+'"'+(on?" checked":"")+'><span>'+txt+'</span></label>'}
function op(v,t){return'<option value="'+v+'"'+(p.act===v?" selected":"")+'>'+t+'</option>'}
var p=D.p||{sex:"m",age:"",h:"",w:"",act:"1.375",inj:[],risk:[]};
var o='<h1>أهلًا بيك في FITZONE</h1><div class="c"><h2>خطوة واحدة قبل أول تمرينة</h2><p class="m">بنسألك أسئلة قصيرة مرة واحدة بس، علشان الجلسة تطلع مناسبة لجسمك وهدفك.</p></div>';
o+='<div class="c"><h2>١) هدفك دلوقتي</h2><p class="m">اختار هدف واحد. بعد ما تكمّل شهر منه وتلتزم بجلساته، بتتفتح أهداف تانية.</p><div class="g g2">'+[["strength","قوة عضلية","تمارين أساسية ثقيلة وراحة أطول"],["loss","تخسيس","كارديو وعجز سعرات معتدل"]].map(function(g){var on=D.goals.length===1&&D.goals[0]===g[0];return'<button data-a="obg" data-x="'+g[0]+'" class="'+(on?"p":"")+'" aria-pressed="'+on+'"><b>'+g[1]+'</b><br><span class="m">'+g[2]+'</span></button>'}).join("")+'</div></div>';
o+='<div class="c"><h2>٢) بياناتك</h2><div class="g g2"><div><label>النوع</label><select id="sex"><option value="m"'+(p.sex==="m"?" selected":"")+'>ذكر</option><option value="f"'+(p.sex==="f"?" selected":"")+'>أنثى</option></select></div><div><label>السن</label><input id="age" type="number" inputmode="numeric" min="12" max="90" value="'+(p.age||"")+'"></div></div><div class="g g2"><div><label>الطول (سم)</label><input id="h" type="number" inputmode="decimal" value="'+(p.h||"")+'"></div><div><label>الوزن (كجم)</label><input id="w" type="number" inputmode="decimal" value="'+(p.w||"")+'"></div></div><label>نشاطك اليومي</label><select id="act">'+op("1.2","قليل (قاعد أغلب اليوم)")+op("1.375","متوسط")+op("1.55","نشيط")+'</select></div>';
o+='<div class="c"><h2>٣) أيام التمرين في الأسبوع</h2><p class="m">الأيام اللي مش متعلّمة هتبقى أيام راحة.</p><div class="g g2">'+DAYS.map(function(d){return ck("d"+d[0],d[1],D.days.indexOf(d[0])>=0)}).join("")+'</div></div>';
o+='<div class="c"><h2>٤) أسئلة أمان</h2>'+ck("r_heart","عندي ألم أو ضغط في الصدر، أو مرض قلب، أو ضغط/سكر مش منضبط",p.risk.indexOf("heart")>=0)+ck("r_preg","حامل أو برضّع",p.risk.indexOf("preg")>=0)+ck("r_recent","عندي إصابة أو عملية حديثة",p.risk.indexOf("recent")>=0)+ck("r_kid","عندي مرض في الكلى أو سكر أو ضغط/كوليسترول مرتفع أو باخد علاج لده",p.risk.indexOf("kid")>=0)+ck("r_ed","عندي أو كان عندي اضطراب في الأكل",p.risk.indexOf("ed")>=0)+'</div>';
o+='<div class="c"><h2>٥) أماكن فيها إصابة أو ألم قديم</h2>'+[["knee","الركبة"],["back","الضهر"],["shoulder","الكتف"],["wrist","الرسغ"],["elbow","الكوع"],["neck","الرقبة"],["hip","الحوض أو الورك"],["ankle","الكاحل"]].map(function(x){return ck("i_"+x[0],x[1],p.inj.indexOf(x[0])>=0)}).join("")+'</div>';
o+='<button class="p big go" data-a="saveMe" style="width:100%">حفظ وابدأ</button><p class="m">التطبيق إرشادي ومش بديل عن الدكتور.</p>';
return o}
function vMe(){
var p=D.p||{sex:"m",age:"",h:"",w:"",act:"1.375",inj:[],risk:[]};
function ck(id,txt,on){return'<label class="ck"><input type="checkbox" id="'+id+'"'+(on?" checked":"")+'><span>'+txt+'</span></label>'}
function op(v,t){return'<option value="'+v+'"'+(p.act===v?" selected":"")+'>'+t+'</option>'}
return'<h1>الإعدادات</h1><div class="c"><h2>المظهر</h2><div class="g g3"><button data-a="th" data-x="a" class="'+((D.th||"d")==="a"?"on":"")+'">تلقائي</button><button data-a="th" data-x="d" class="'+((D.th||"d")==="d"?"on":"")+'">داكن</button><button data-a="th" data-x="l" class="'+((D.th||"d")==="l"?"on":"")+'">فاتح</button></div></div><div class="c"><h2>🌐 اللغة / Language</h2><div class="g g2"><button data-a="lgs" data-x="ar" class="'+(LANG==="ar"?"on":"")+'">&#1575;&#1604;&#1593;&#1585;&#1576;&#1610;&#1577;</button><button data-a="lgs" data-x="en" class="'+(LANG==="en"?"on":"")+'">English</button></div></div><h2 style="margin:14px 2px 8px">بياناتي (مرة واحدة)</h2><div class="c"><div class="g g2"><div><label>النوع</label><select id="sex"><option value="m"'+(p.sex==="m"?" selected":"")+'>ذكر</option><option value="f"'+(p.sex==="f"?" selected":"")+'>أنثى</option></select></div><div><label>السن</label><input id="age" type="number" inputmode="numeric" value="'+p.age+'"></div><div><label>الطول (سم)</label><input id="h" type="number" inputmode="numeric" value="'+p.h+'"></div><div><label>الوزن (كجم)</label><input id="w" type="number" inputmode="decimal" value="'+p.w+'"></div></div><label>نشاطك اليومي</label><select id="act">'+op("1.2","قليل (قاعد أغلب اليوم)")+op("1.375","متوسط")+op("1.55","نشيط")+'</select></div>'+
'<div class="c"><h2>أيام التمرين في الأسبوع</h2><p class="m">الأيام اللي مش متعلّمة هتبقى أيام راحة في التقويم.</p><div class="g g2">'+DAYS.map(function(d){return ck("d"+d[0],d[1],D.days.indexOf(d[0])>=0)}).join("")+'</div><p class="m">3 أيام أو أقل = جسم كامل في كل جلسة (كل عضلة 2-3 مرات في الأسبوع، الأنسب للمبتدئ). 4 أيام أو أكتر = تقسيم علوي/سفلي، وكل عضلة بتتضرب تقريبًا مرة في الأسبوع.</p><label>تذكير بميعاد التمرين</label><div class="wr"><input id="rtm" type="time" value="'+(D.rt||"18:00")+'"><button data-a="ics">تنزيل تذكيرات (.ics)</button></div><p class="m" id="icm">احفظ أيامك الأول، وبعدين نزّل الملف وافتحه علشان تتضاف لتقويم موبايلك بتنبيه قبلها بـ10 دقايق.</p></div>'+
'<div class="c"><h2>أسئلة أمان</h2>'+ck("r_heart","عندي ألم أو ضغط في الصدر، أو مرض قلب، أو ضغط/سكر مش منضبط",p.risk.indexOf("heart")>=0)+ck("r_preg","حامل أو برضّع",p.risk.indexOf("preg")>=0)+ck("r_recent","عندي إصابة أو عملية حديثة",p.risk.indexOf("recent")>=0)+ck("r_kid","عندي مرض في الكلى أو سكر أو ضغط/كوليسترول مرتفع أو باخد علاج لده",p.risk.indexOf("kid")>=0)+ck("r_ed","عندي أو كان عندي اضطراب في الأكل",p.risk.indexOf("ed")>=0)+'</div>'+
'<div class="c"><h2>أماكن فيها إصابة أو ألم قديم</h2>'+ck("i_knee","الركبة",p.inj.indexOf("knee")>=0)+ck("i_back","الضهر",p.inj.indexOf("back")>=0)+ck("i_shoulder","الكتف",p.inj.indexOf("shoulder")>=0)+ck("i_wrist","الرسغ",p.inj.indexOf("wrist")>=0)+ck("i_elbow","الكوع",p.inj.indexOf("elbow")>=0)+ck("i_neck","الرقبة",p.inj.indexOf("neck")>=0)+ck("i_hip","الحوض أو الورك",p.inj.indexOf("hip")>=0)+ck("i_ankle","الكاحل",p.inj.indexOf("ankle")>=0)+'</div><button class="p big" data-a="saveMe">حفظ</button><p class="m">التطبيق إرشادي ومش بديل عن الدكتور.</p>'+'<div id="calx">'+vCal0()+'</div>'+vVol()+vProg()+bkCard()}
var FDB={
chk:{n:"صدور فراخ",k:165,p:31,c:0,f:3.6,u:[150,"صدر متوسط","صدرين","صدور"],m:"مشوي في الفرن أو على الشواية من غير جلد ولا تحمير"},
fish:{n:"سمك (بلطي/دنيس)",k:130,p:26,c:0,f:3,u:[150,"سمكة صغيرة","سمكتين","سمكات"],m:"مشوي أو بالفرن بالليمون من غير قلي"},
beef:{n:"لحمة قليلة الدسم",k:200,p:27,c:0,f:10,u:[100,"قطعة بحجم كف اليد","قطعتين","قطع"],m:"مسلوقة أو مشوية وتتشال الدهون الظاهرة"},
tuna:{n:"تونة (معلبة بالماء)",k:116,p:26,c:0,f:1,u:[80,"علبة صغيرة","علبتين","علب"],m:"معلبة بالماء وتتصفّى كويس"},
egg:{n:"بيض",k:143,p:12.6,c:.7,f:9.5,u:[50,"بيضة","بيضتين","بيضات"],m:"مسلوق أو أومليت بملعقة صغيرة زيت"},
cott:{n:"جبنة قريش",k:98,p:11,c:3.4,f:4.3,u:[100,"طبق صغير","طبقين","أطباق"],m:"سادة"},
wchs:{n:"جبنة بيضاء قليلة الدسم",k:150,p:14,c:3,f:8,u:[60,"مكعب","مكعبين","مكعبات"],m:"قليلة الدسم، وتتنقع في المية لو مالحة"},
yog:{n:"زبادي",k:60,p:3.5,c:5,f:3,u:[150,"علبة","علبتين","علب"],m:"سادة من غير سكر"},
milk:{n:"لبن قليل الدسم",k:50,p:3.4,c:5,f:1.5,u:[200,"كوب","كوبين","أكواب"],m:"سادة من غير سكر"},
ful:{n:"فول مدمس",k:110,p:7.6,c:19,f:.5,u:[150,"طبق صغير","طبقين","أطباق"],m:"مدمس بليمون وملعقة صغيرة زيت زيتون"},
lent:{n:"عدس",k:116,p:9,c:20,f:.4,u:[200,"طبق شوربة","طبقين","أطباق"],m:"مسلوق أو شوربة بالكمون"},
chick:{n:"حمص مسلوق",k:164,p:9,c:27,f:2.6,u:[150,"طبق صغير","طبقين","أطباق"],m:"مسلوق بالكمون والليمون"},
rice:{n:"رز أبيض",k:130,p:2.7,c:28,f:.3,u:[160,"كوب مطبوخ","كوبين","أكواب"],m:"مسلوق من غير سمنة (الكمية بعد الطبخ)"},
pasta:{n:"مكرونة",k:158,p:5.8,c:31,f:.9,u:[160,"كوب مطبوخ","كوبين","أكواب"],m:"مسلوقة بصلصة طماطم خفيفة من غير كريمة (الكمية بعد الطبخ)"},
bulg:{n:"برغل",k:83,p:3,c:19,f:.2,u:[160,"كوب مطبوخ","كوبين","أكواب"],m:"مسلوق من غير سمنة (الكمية بعد الطبخ)"},
bread:{n:"عيش بلدي",k:270,p:9,c:55,f:1.5,u:[90,"رغيف","رغيفين","أرغفة"],m:"رغيف بلدي سن"},
pot:{n:"بطاطس",k:87,p:2,c:20,f:.1,u:[150,"حبة متوسطة","حبتين","حبات"],m:"مسلوقة أو بالفرن من غير قلي"},
sweetp:{n:"بطاطا",k:90,p:2,c:21,f:.1,u:[150,"حبة متوسطة","حبتين","حبات"],m:"مسلوقة أو بالفرن من غير سكر"},
oat:{n:"شوفان (وزن جاف)",k:380,p:13,c:67,f:7,u:[80,"كوب","كوبين","أكواب"],m:"يتسلق مع اللبن أو المية"},
veg:{n:"سلطة خضار",k:20,p:1,c:4,f:.2,u:[200,"طبق سلطة","طبقين","أطباق"],m:"نيّئة بليمون من غير مايونيز"},
cveg:{n:"خضار مطبوخ",k:45,p:2,c:9,f:.5,u:[200,"طبق","طبقين","أطباق"],m:"سوتيه بملعقة صغيرة زيت أو مسلوق"},
fruit:{n:"فاكهة (موز/تفاح)",k:70,p:1,c:17,f:.3,u:[120,"حبة متوسطة","حبتين","حبات"],m:"طازجة"},
dates:{n:"تمر",k:280,p:2,c:75,f:.2,u:[12,"تمرة","تمرتين","تمرات"],m:"من غير إضافات"},
nuts:{n:"مكسرات",k:600,p:20,c:20,f:52,u:[20,"حفنة صغيرة","حفنتين","حفنات"],m:"نيّئة من غير تمليح"},
tahini:{n:"طحينة",k:595,p:17,c:21,f:54,u:[15,"معلقة كبيرة","معلقتين","معالق"],m:"تتخفف بالليمون والمية"},
avo:{n:"أفوكادو",k:160,p:2,c:9,f:15,u:[100,"نص حبة","حبة","حبات"],m:"طازج"},
oil:{n:"زيت زيتون",k:884,p:0,c:0,f:100,u:[5,"معلقة صغيرة","معلقتين","معالق"],m:"للطبخ أو للسلطة"}};
var GRP={pro:["chk","fish","beef","tuna","egg","cott","wchs","yog"],carb:["rice","pasta","bread","pot","bulg","sweetp","oat"],leg:["ful","lent","chick"],fruit:["fruit","dates"],fat:["oil","tahini","nuts","avo"],veg:["veg","cveg"],dairy:["milk","yog"]},
BAS={pro:"p",carb:"c",leg:"k",fruit:"c",fat:"f",veg:"g",dairy:"p"},BLB={p:"نفس البروتين",c:"نفس الكارب",k:"نفس الطاقة",f:"نفس الدهون",g:"نفس الكمية"},
SLF={chk:"ld",fish:"ld",beef:"ld",tuna:"bld",egg:"bsd",cott:"bsd",wchs:"bsd",yog:"bs",ful:"bd",lent:"bld",chick:"blsd",rice:"ld",pasta:"l",bread:"bsd",pot:"ld",bulg:"ld",sweetp:"lsd",oat:"bs",fruit:"bsd",dates:"bs",nuts:"s",milk:"bs",veg:"bld",cveg:"blds",oil:"bld",tahini:"bld",avo:"bsd"},
STP={egg:50,dates:12,oil:5,nuts:5,tahini:5,avo:50,wchs:20,tuna:40},SLC=["b","l","s","d"];
var MTPL={
cut:[["فطار",[["egg",100],["ful",120],["veg",150],["bread",30]]],["غدا",[["chk",150],["rice",100],["veg",200]]],["سناك",[["yog",150],["fruit",100]]],["عشا",[["cott",100],["veg",200],["bread",30]]]],
bulk:[["فطار",[["egg",150],["ful",200],["bread",60],["oil",5]]],["غدا",[["chk",200],["rice",250],["veg",200],["oil",5]]],["سناك",[["yog",200],["fruit",120],["nuts",20]]],["عشا",[["fish",180],["pot",200],["veg",200],["oil",5]]]],
end:[["فطار",[["oat",60],["milk",200],["fruit",120]]],["غدا",[["pasta",250],["chk",150],["veg",200]]],["سناك",[["bread",60],["cott",100],["fruit",100]]],["عشا",[["lent",250],["rice",150],["veg",200],["oil",5]]]]};
var MALT={
cut:[[[["tuna",80],["bread",30],["veg",150]],[["cott",150],["oat",40],["fruit",100]]],[[["fish",170],["bulg",120],["veg",200]],[["beef",120],["pot",150],["veg",200]]],[[["cott",100],["fruit",100]],[["egg",100],["fruit",100]]],[[["egg",150],["veg",200],["bread",30]],[["tuna",100],["veg",200],["sweetp",100]]]],
bulk:[[[["egg",150],["oat",60],["milk",200],["fruit",120],["nuts",10]],[["cott",150],["bread",60],["wchs",60],["veg",150],["oil",5]]],[[["beef",150],["rice",250],["veg",200],["oil",5]],[["chk",200],["pasta",250],["veg",200],["oil",5]]],[[["milk",300],["oat",60],["fruit",120]],[["tuna",80],["bread",60],["veg",100]]],[[["chk",180],["sweetp",250],["veg",200],["oil",5]],[["lent",250],["rice",150],["egg",100],["veg",150],["oil",5]]]],
end:[[[["ful",200],["bread",60],["veg",150]],[["egg",100],["bread",60],["wchs",40],["fruit",100]]],[[["chk",150],["rice",200],["veg",200]],[["fish",170],["bulg",200],["veg",200]]],[[["yog",150],["oat",30],["fruit",100]],[["wchs",50],["bread",60],["veg",100]]],[[["tuna",100],["pot",200],["veg",200]],[["chick",200],["rice",150],["veg",200],["oil",5]]]]};
function nBas(f,a){var g,i,ks=Object.keys(GRP);for(i=0;i<ks.length;i++){g=ks[i];if(GRP[g].indexOf(f)>=0&&GRP[g].indexOf(a)>=0)return BAS[g]}return""}
function alts(f,si){var out=[],seen={};Object.keys(GRP).forEach(function(g){if(GRP[g].indexOf(f)<0)return;GRP[g].forEach(function(a){if(a!==f&&!seen[a]&&(si<0||(SLF[a]||"").indexOf(SLC[si])>=0)){seen[a]=1;out.push({f:a,b:BAS[g]})}})});return out}
function eqG(f,a,g,b){var d=FDB[f],e=FDB[a],r=b==="g"?1:(d[b]||0)/(e[b]||1),st=STP[a]||10;return Math.min(600,Math.max(st,Math.round(g*r/st)*st))}
function qtxt(f,g){var u=FDB[f].u,n=Math.round(g/u[0]*2)/2;if(n<.5)return"";if(n===.5)return"نص "+u[1];if(n===1)return"1 "+u[1];if(n===2)return u[2];return n+" "+(n>=3&&n<=10?u[3]:u[1])}
function mealPlan(n){
var mode=has("loss")?"cut":(has("muscle")||has("strength")||has("fail"))?"bulk":"end",NV=D.nmv||{},SW=D.nsw||{},
T0=MTPL[mode].map(function(m,i){var v=NV[i]||0,al=MALT[mode][i];return v>0&&al[v-1]?[m[0],al[v-1]]:m}),
PR=["chk","fish","beef","tuna","egg","cott","wchs","yog"],CB=["rice","pasta","bread","pot","bulg","sweetp","lent","chick","oat","ful","fruit","dates","milk"],sp=[0,0,0],sk=[0,0,0],kp=1,kc=1,i,M,t,pi=0,l;
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function rd(f,g){var st=STP[f]||10;return Math.max(st,Math.round(g/st)*st)}
T0.forEach(function(m){m[1].forEach(function(x){var ty=PR.indexOf(x[0])>=0?1:CB.indexOf(x[0])>=0?2:0,d=FDB[x[0]];sp[ty]+=d.p*x[1]/100;sk[ty]+=d.k*x[1]/100})});
for(i=0;i<5;i++){kp=cl((n.prot-sp[0]-sp[2]*kc)/(sp[1]||1),.6,1.6);kc=cl((n.kcal-sk[0]-sk[1]*kp)/(sk[2]||1),.4,2)}
M=T0.map(function(m,si){return{t:m[0],i:si,v:NV[si]||0,nv:1+MALT[mode][si].length,is:m[1].map(function(x){var f=x[0],g=PR.indexOf(f)>=0?rd(f,x[1]*kp):CB.indexOf(f)>=0?rd(f,x[1]*kc):x[1];return{f:f,g:g,g0:g}})}});
function sum(){var s={k:0,p:0,c:0,f:0};M.forEach(function(m){m.k=m.p=m.c=m.f=0;m.is.forEach(function(x){var d=FDB[x.f],r=x.g/100;m.k+=d.k*r;m.p+=d.p*r;m.c+=d.c*r;m.f+=d.f*r});["k","p","c","f"].forEach(function(q){s[q]+=m[q]})});return s}
t=sum();l=M[1].is.filter(function(x){return["chk","fish","beef"].indexOf(x.f)>=0})[0];
var it3=0;while(Math.abs(n.prot-t.p)>n.prot*.08&&it3<16){var pc=[];M.forEach(function(m){m.is.forEach(function(x){if(PR.indexOf(x.f)>=0)pc.push(x)})});if(!pc.length)break;pc.sort(function(a,b){return b.g*FDB[b.f].p-a.g*FDB[a.f].p});var xp=pc[0],stp=STP[xp.f]||10,sp2=Math.max(stp,Math.round(xp.g*.1/stp)*stp);xp.g=Math.max(stp,Math.min(500,xp.g+(n.prot>t.p?sp2:-sp2)));xp.g0=xp.g;t=sum();it3++}
var it2=0;while(Math.abs(n.kcal-t.k)>n.kcal*.05&&it2<40){var cd=[];M.forEach(function(m){m.is.forEach(function(x){if(CB.indexOf(x.f)>=0&&x.f!=="milk"&&(n.kcal>t.k?x.g<420:x.g>40))cd.push(x)})});if(!cd.length)break;cd.sort(function(a,b){return b.g*FDB[b.f].k-a.g*FDB[a.f].k});var x0=cd[0],st0=STP[x0.f]||10,sp0=Math.max(st0,Math.round(x0.g*.1/st0)*st0),up=n.kcal>t.k;x0.g=Math.max(30,Math.min(600,x0.g+(up?sp0:-sp0)));x0.g0=x0.g;t=sum();it2++}
M.forEach(function(m){m.is.forEach(function(x){var a=SW[m.i+":"+x.f],b=a&&FDB[a]?nBas(x.f,a):"";if(a&&b&&(SLF[a]||"").indexOf(SLC[m.i])>=0){x.o=x.f;x.b=b;x.g=eqG(x.f,a,x.g0,b);x.f=a}})});
t=sum();if(rmOn()){var RN=[["السحور","Suhoor"],["الإفطار","Iftar"],["سناك بعد الفطار","Snack after iftar"],["وجبة خفيفة بالليل","Late light meal"]];M.forEach(function(m){if(RN[m.i])m.t=rtL(RN[m.i][0],RN[m.i][1])});M=M.slice(1).concat(M.slice(0,1))}
return{M:M,t:t,mode:mode}}

var nOpen="";
IC.drop='<path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z"/>';
function nLog(){var d=dk();D.nl=D.nl||{};var o=D.nl[d];if(!o)o=D.nl[d]={m:[0,0,0,0],w:0};return o}
function xPlan(f){var g0=FDB[f].u[0]*(f==="egg"?2:1),a=(D.nsw||{})["x:"+f],b=a&&FDB[a]?nBas(f,a):"";if(a&&b)return{f:a,o:f,g0:g0,g:eqG(f,a,g0,b),b:b};return{f:f,g:g0,g0:g0}}
function nItem(kp,si,x,ctx){var key=kp+(x.o||x.f),op=nOpen===ctx+key,d=FDB[x.f],q=qtxt(x.f,x.g);
var h='<div class="ni"><div class="nit"><b>'+d.n+'</b><span class="nq">'+(q?q+" · ":"")+'<bdi dir="ltr">'+x.g+'</bdi> جم</span>'+(x.o?'<span class="nbd">بديل عن '+FDB[x.o].n+'</span>':"")+'</div><button class="nsw noprint'+(op?" on":"")+'" data-a="nsw" data-x="'+ctx+key+'" aria-expanded="'+(op?1:0)+'">بدّل</button></div>';
if(nDet)h+='<div class="m nm">الطريقة: '+d.m+'</div>';
if(op){var base=x.o||x.f,g0=x.g0,r='<div class="nal noprint">';
if(x.o)r+='<button class="nao" data-a="nsr" data-x="'+key+'"><span><b>'+FDB[base].n+'</b><i class="nab">الأصلي</i></span><span class="m">'+(qtxt(base,g0)?qtxt(base,g0)+" · ":"")+g0+' جم</span></button>';
alts(base,si).forEach(function(a){var g2=eqG(base,a.f,g0,a.b);r+='<button class="nao'+(a.f===x.f?" cur":"")+'" data-a="nsa" data-x="'+key+'|'+a.f+'"><span><b>'+FDB[a.f].n+'</b><i class="nab">'+BLB[a.b]+'</i></span><span class="m">'+(qtxt(a.f,g2)?qtxt(a.f,g2)+" · ":"")+g2+' جم</span></button>'});
h+=r+'</div>'}
return h}
function nChips(m,kc){return'<span>بروتين <b>'+Math.round(m.p)+'</b> جم</span><span>كارب <b>'+Math.round(m.c)+'</b></span><span>دهون <b>'+Math.round(m.f)+'</b></span>'+(kc?'<span><b>'+Math.round(m.k)+'</b> كالوري</span>':"")}
function nMeal(m,lg){var dn=lg.m[m.i];return'<div class="nmc'+(dn?" dn":"")+'"><div class="nmh"><div><span class="nmn">'+m.t+'</span><div class="nch">'+nChips(m,1)+'</div></div><button class="nck'+(dn?" on":"")+'" data-a="nmk" data-x="'+m.i+'" aria-pressed="'+(dn?"true":"false")+'" aria-label="تم أكل الوجبة">'+(dn?"✓":"")+'</button></div>'+m.is.map(function(x){return nItem(m.i+":",m.i,x,"n")}).join("")+'<div class="nmf"><button class="lnk" data-a="nmv" data-x="'+m.i+'">🔁 وجبة بديلة ('+(m.v+1)+' من '+m.nv+')</button></div></div>'}
// FAO Food Composition Tables for the Near East, per 100 g: kcal, protein, carbs, fat
var QF=[["عيش بلدي أسمر","Baladi bread, brown",244,8.9,54.8,.6],["عيش بلدي أبيض","Baladi bread, white",271,7.9,57.5,.3],["عيش فينو","Fino bread",293,8.7,62.3,.2],["مناقيش","Manakeesh",349,8.3,55.9,10.2],["فول مدمس (من غير زيت)","Foul medames, no oil",98,8.7,15.6,.5],["حمص حب مسلوق","Chickpeas, boiled",189,12.4,28.1,3.8],["فول نابت مسلوق","Sprouted fava beans, boiled",112,8.9,18.8,.6],["فاصوليا ناشفة مسلوقة (من غير صلصة)","Kidney beans, boiled",154,11.4,26,1],["سوداني محمص (من غير قشر)","Peanuts, roasted, shelled",566,26,22.8,45.7],["سوداني مسلوق (من غير قشر)","Peanuts, boiled, shelled",297,11.8,24.9,18.5]];
function qfList(){var o={};Object.keys(FDB).forEach(function(id){var d=FDB[id];o["d:"+id]={n:d.n,k:d.k,p:d.p,c:d.c,f:d.f}});QF.forEach(function(q,i){o["q:"+i]={n:rtL(q[0],q[1]),k:q[2],p:q[3],c:q[4],f:q[5]}});(D.myf||[]).forEach(function(m,i){o["m:"+i]=m});return o}
var rc={o:false,n:"",w:"",a:[]};
function rcKeep(){var n=$("rcn"),w=$("rcw");if(n)rc.n=n.value;if(w)rc.w=w.value}
function rcCard(all){
var L=rtL,css="min-width:0;width:100%;padding:10px;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t);margin:4px 0",sum=0;
var o='<details id="rcd" style="margin-top:10px"'+(rc.o?" open":"")+'><summary>'+L("حاسبة وصفة (أكل البيت)","Recipe calculator (home cooking)")+'</summary><p class="m">'+L("ضيف كل مكون ووزنه، ومتنساش الزيت والسمنة. لو المكون مش في القايمة ضيفه من ملصق العبوة. خد بالك إن وزن النيّ غير المطبوخ، فاختار الصنف المطابق.","Add each ingredient and its weight, including oil and ghee. Add missing ingredients from the label. Raw and cooked weights differ, so pick the matching item.")+'</p><select id="rcs" style="'+css+'">'+Object.keys(all).map(function(k){return'<option value="'+k+'">'+esc(all[k].n)+'</option>'}).join("")+'</select><input id="rcg" type="number" min="0" placeholder="'+L("الكمية بالجرام","Grams")+'" style="'+css+'"><button class="big" data-a="rcadd">'+L("ضيف المكون","Add ingredient")+'</button>';
rc.a.forEach(function(x,i){sum+=x.g;o+='<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="flex:1">'+esc(x.n)+' · '+x.g+L(" جم"," g")+'</span><button data-a="rcrm" data-x="'+i+'">'+L("شيل","Remove")+'</button></div>'});
o+='<input id="rcn" maxlength="40" value="'+esc(rc.n)+'" placeholder="'+L("اسم الوصفة","Recipe name")+'" style="'+css+'"><input id="rcw" type="number" min="0" value="'+esc(rc.w)+'" placeholder="'+L("وزن الأكلة بعد الطبخ بالجرام","Cooked weight in grams")+'" style="'+css+'"><p class="m">'+(sum?L("مجموع المكونات: ","Ingredients total: ")+sum+L(" جم. "," g. "):"")+L("وزن الأكلة وهي جاهزة (من غير الحلة) هو اللي بيظبط الحساب.","Weigh the finished dish without the pot; this is what makes the numbers right.")+'</p><button class="p big" data-a="rcsave">'+L("احسب واحفظ الصنف","Calculate and save")+'</button><p id="rcm" class="m" role="status"></p></details>';
return o}
function rcBind(){var d=$("rcd");if(d)d.ontoggle=function(){rc.o=d.open}}
function qfCard(){
var L=rtL,all=qfList(),css="min-width:0;width:100%;padding:10px;border-radius:12px;border:1px solid var(--l);background:var(--soft);color:var(--t);margin:4px 0",inp=function(id,p,t){return'<input id="'+id+'" type="'+(t||"number")+'" min="0" placeholder="'+p+'" style="'+css+'">'};
var o='<div class="c"><h2 style="margin-top:0">⚡ '+L("تسجيل سريع","Quick log")+'</h2><select id="qfs" style="'+css+'">'+Object.keys(all).map(function(k){return'<option value="'+k+'">'+esc(all[k].n)+'</option>'}).join("")+'</select>'+inp("qfg",L("الكمية بالجرام","Grams"))+'<button class="p big" data-a="qfadd">'+L("ضيف لأكل النهارده","Add to today")+'</button>';
(nLog().x||[]).forEach(function(x,i){o+='<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="flex:1">'+esc(x.n)+'<br><span class="m">'+x.g+L(" جم · "," g · ")+Math.round(x.k)+L(" كالوري"," kcal")+'</span></span><button data-a="qfrm" data-x="'+i+'">'+L("شيل","Remove")+'</button></div>'});
o+='<details style="margin-top:10px"><summary>'+L("صنف مش موجود؟ ضيفه من ملصق العبوة","Missing food? Add it from the label")+'</summary><p class="m">'+L("القيم لكل 100 جرام","Values per 100 g")+'</p>'+inp("mfn",L("اسم الصنف","Food name"),"text")+inp("mfk",L("سعرات","Calories"))+inp("mfp",L("بروتين","Protein"))+inp("mfc",L("كارب","Carbs"))+inp("mff",L("دهون","Fat"))+'<button class="big" data-a="qfnew">'+L("احفظ الصنف","Save food")+'</button></details>';
return o+rcCard(all)+'</div>'}
function mealCard(n){var P=mealPlan(n),lg=nLog(),E={k:0,p:0,c:0,f:0},mo=MN[new Date().getMonth()],gs=D.goals.map(function(g){return GL[g].n}).join(" + ");
P.M.forEach(function(m){if(lg.m[m.i]){E.k+=m.k;E.p+=m.p;E.c+=m.c;E.f+=m.f}});
(lg.x||[]).forEach(function(x){E.k+=x.k;E.p+=x.p;E.c+=x.c;E.f+=x.f});
function mb(l,e,t,col){return'<div class="mb"><div class="mbt"><span>'+l+'</span><b><bdi dir="ltr">'+Math.round(e)+' / '+t+'</bdi> جم</b></div><div class="bar"><i style="width:'+Math.min(100,Math.round(e/Math.max(1,t)*100))+'%;background:'+col+'"></i></div></div>'}
var wt=Math.max(6,Math.round((n.water||2.4)*4));
var o='<div class="c nsum"><div class="nsr"><div><span class="m">هدف اليوم · '+mo+'</span><div class="nk"><bdi dir="ltr">'+n.kcal+'</bdi><small>كالوري</small></div></div><div class="nke"><span class="m">اتاكل</span><b><bdi dir="ltr">'+Math.round(E.k)+'</bdi></b></div></div>'+mb("بروتين",E.p,n.prot,"var(--work)")+mb("كربوهيدرات",E.c,n.carb,"var(--gold)")+mb("دهون",E.f,n.fat,"var(--rest)")+
'<div class="nw"><span class="nwl">'+ico("drop",20)+' ماء</span><b><bdi dir="ltr">'+lg.w+' / '+wt+'</bdi> كوب</b><span class="nwb"><button data-a="nwt" data-x="-1" aria-label="−">−</button><button class="p" data-a="nwt" data-x="1" aria-label="+">+</button></span></div></div>';
o+='<div class="nsh"><h2>وجبات النهارده</h2><button class="lnk" data-a="nd" aria-expanded="'+nDet+'">'+(nDet?"إخفاء طريقة التحضير":"طريقة التحضير")+'</button></div><p class="m" style="margin:0 2px 8px">'+(gpAct()?"🔒 هدفك المثبّت لحد "+D.gp.e+": ":"هدفك الحالي: ")+'<b>'+gs+'</b>. علّم الوجبة لما تاكلها، وبدّل أي صنف بنفس القيمة الغذائية.</p>';
o+=P.M.map(function(m){return nMeal(m,lg)}).join("");
o+=D.goals.map(function(g){return TP[g]?'<p style="margin:4px 0">'+TP[g]+'</p>':''}).join("")+'<p class="m">يوم الراحة: سيب البروتين زي ما هو وقلّل الرز والمكرونة والعيش بنحو الربع.</p>';
return o}
function menuBtn(){return'<div class="c"><h2>منيو للطلب</h2><p class="m">حوّل وجباتك لمنيو جاهز للطباعة أو الطلب: كل وجبة قابلة للتخصيص بالبدائل، بالكميات والعدد والطريقة.</p><button class="p big" data-a="go" data-x="mn">افتح المنيو</button></div>'}
function menuHead(){return'<div class="mh"><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="#ff5b3d" stroke-width="3.6"/><circle cx="12" cy="12" r="3.4" fill="currentColor"/></svg><div><div class="mbn">'+mEsc(D.mb.n||"كوتش فود")+'</div><div class="mtg">أكل على قد هدفك · وجبات قابلة للتخصيص</div></div></div>'}
var MEX=["chk","fish","tuna","egg","rice","pasta","bulg","veg","yog","fruit"];
function mqty(id){var q=D.mo[id]||0;return'<span class="np noprint"><button data-a="nq" data-x="'+id+':-1" aria-label="−">−</button><b>×'+q+'</b><button data-a="nq" data-x="'+id+':1" aria-label="+">+</button></span><b class="onlyprint">×'+q+'</b>'}
function mMeal(m){var q=D.mo["m"+m.i]||0;return'<div class="mcr'+(q?"":" q0")+'"><div class="mch"><div><b class="mcn">'+m.t+'</b><div class="nch">'+nChips(m,0)+'</div></div>'+mqty("m"+m.i)+'</div>'+m.is.map(function(x){return nItem(m.i+":",m.i,x,"m")}).join("")+'<div class="nmf noprint"><button class="lnk" data-a="nmv" data-x="'+m.i+'">🔁 وجبة بديلة ('+(m.v+1)+' من '+m.nv+')</button></div></div>'}
function mExtra(f){var q=D.mo["e"+f]||0,x=xPlan(f);return'<div class="mcr'+(q?"":" q0")+'"><div class="mch"><b class="mcn">'+FDB[f].n+'</b>'+mqty("e"+f)+'</div>'+nItem("x:",-1,x,"m")+'</div>'}
function vMenu(){D.mb=D.mb||{n:"كوتش فود",ph:""};D.mo=D.mo||{};D.mc=D.mc||{};
var n=nutr();if(!n)return'<h1>المنيو</h1><div class="warn">المنيو بالأرقام مش مناسب لحالتك دلوقتي. استشر دكتور أو أخصائي تغذية الأول.</div>';
var P=mealPlan(n),C=D.mc,B=D.mb,gs=D.goals.map(function(g){return GL[g].n}).join(" + ");
function fld(k,l){return'<div><label>'+l+'</label><input data-c="'+k+'" value="'+mEsc(C[k])+'"></div>'}
var o='<button data-a="nv" class="noprint" style="margin-bottom:8px">← رجوع للتغذية</button><h1 class="noprint">المنيو</h1><div class="c noprint"><h2>بيانات المشروع</h2><div class="g g2"><div><label>اسم المشروع</label><input data-b="n" value="'+mEsc(B.n)+'"></div><div><label>واتساب المطعم (بكود الدولة)</label><input data-b="ph" inputmode="tel" placeholder="2010..." value="'+mEsc(B.ph)+'"></div></div><p class="m">اختار عدد كل وجبة بـ + و−، وبدّل أي مكوّن أو الوجبة كلها بدائلها.</p></div>';
o+='<div id="mdoc">'+menuHead()+'<div class="mbd"><p class="m">منيو شهر '+MN[new Date().getMonth()]+' · هدف العميل: <b>'+gs+'</b></p><h2>باقة اليوم</h2>'+P.M.map(mMeal).join("")+'<h2>أصناف منفصلة</h2>'+MEX.map(mExtra).join("");
o+='<h2>بيانات الطلب</h2><div class="g g2">'+fld("nm","الاسم")+fld("ph","الموبايل")+fld("ad","العنوان")+fld("tm","موعد التسليم")+'</div><div style="margin-top:6px">'+fld("al","حساسية أو أكل ممنوع")+fld("nt","ملاحظات")+'</div>';
o+='<p class="m" style="margin-top:8px">القيم الغذائية تقديرية وإرشادية، ولا تغني عن دكتور أو أخصائي تغذية. منتجات غذائية طبيعية فقط، من غير مكملات.</p></div></div>';
o+='<div class="g g3 noprint"><button class="p" data-a="prt">طباعة / PDF</button><button data-a="cp">نسخ الطلب</button><button data-a="wa">واتساب</button></div><p class="m noprint" id="mmsg"></p>';
return o}
function oLine(x){var t=qtxt(x.f,x.g);return"   - "+FDB[x.f].n+": "+(t?t+" ("+x.g+" جم)":x.g+" جم")+(x.o?" (بدل "+FDB[x.o].n+")":"")}
function orderText(){var P=mealPlan(nutr()),B=D.mb,C=D.mc,L=["طلب من "+(B.n||"كوتش فود"),"الاسم: "+(C.nm||""),"الموبايل: "+(C.ph||""),"العنوان: "+(C.ad||""),"موعد التسليم: "+(C.tm||""),"حساسية/ممنوعات: "+(C.al||"لا يوجد"),"ملاحظات: "+(C.nt||""),"----"],c=0;
P.M.forEach(function(m){var q=D.mo["m"+m.i]||0;if(!q)return;c++;L.push("• "+m.t+" ×"+q);m.is.forEach(function(x){L.push(oLine(x))})});
MEX.forEach(function(f){var q=D.mo["e"+f]||0;if(!q)return;c++;var x=xPlan(f);L.push("• "+FDB[x.f].n+" ×"+q);L.push(oLine(x))});
if(!c)L.push("(مفيش أصناف مختارة)");return L.join("\n")}
function mbind(){Array.from(document.querySelectorAll("[data-b],[data-c]")).forEach(function(i){i.oninput=function(){if(i.dataset.b!==undefined){D.mb[i.dataset.b]=i.value;var h=document.querySelector(".mbn");if(h&&i.dataset.b==="n")h.textContent=i.value||"كوتش فود"}else if(i.dataset.c!==undefined)D.mc[i.dataset.c]=i.value;save()}})}
function vNut(){
var p=D.p;if(!p)return'<h1>التغذية</h1><div class="c">اعمل الإعداد الأول من "بياناتي".</div>';
var n=nutr();
if(!n)return'<h1>التغذية</h1><div class="warn">خطة التغذية بالأرقام مش مناسبة لحالتك دلوقتي. استشر دكتور أو أخصائي تغذية الأول.</div>';
var o='<h1>التغذية</h1>'+(rmOn()?rmCard()+mealCard(n):mealCard(n)+rmCard())+qfCard();
o+='<p class="m">'+(n.d<-0.05?"النزول المتوقع حوالي "+Math.abs(n.d).toFixed(1)+" كجم في الأسبوع. لو بتنزل أسرع من كده ماتقللش الأكل أكتر.":n.d>0.05?"الزيادة المتوقعة حوالي "+n.d.toFixed(2)+" كجم في الأسبوع (عضل وشوية دهون).":"سعراتك قريبة من احتياجك.")+'</p>'+(n.low?'<p class="warn">وزنك أقل من الطبيعي بالنسبة لطولك، فمش هنقترح تنزيل وزن. استشر أخصائي تغذية.</p>':"");
o+=menuBtn()+nutExtra(n)+'<div class="warn"><b>إرشادي — يحتاج مراجعة مختص.</b> الأرقام تقديرية ومش بديل عن دكتور أو أخصائي تغذية. لو حسيت بدوخة أو إرهاق شديد، خلّي دكتور يشوفك.</div>';
return o}

function mEsc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var lbs=null,lvb=null,lsd=null;
function bfl(pt){var r=(lbs!==null&&lbs!==bs&&PTS[lbs]&&PTS[lbs].s!==pt.s)?" fl":"";lbs=bs;return r}
function tw3(sv,a,b){var A0=a.split(" ").map(Number),B0=b.split(" ").map(Number),t0=null;function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/650);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;sv.setAttribute("viewBox",A0.map(function(v,i){return(v+(B0[i]-v)*k).toFixed(1)}).join(" "));if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)}
function b3fx(){var b=document.querySelector(".b3i");if(!b){lvb=null;return}var sv=b.querySelector("svg"),vb=b.dataset.vb,sd=b.dataset.sd;
if(sv&&lvb&&lvb!==vb&&lsd===sd)tw3(sv,lvb,vb);lvb=vb;lsd=sd;
}
function enter(){var st=ses.steps[ses.i];if(!st){ses.ph="d";wake(false);D.n++;var ra={};ses.steps.forEach(function(s){if(s.rt)X[s.id].t.forEach(function(a){ra[a]=1})});Object.keys(ra).forEach(function(a){if(D.ret[a]>0)D.ret[a]--});var w0=wsk();if(D.lw!==w0){D.lw=w0;D.wkc=(D.wkc||0)+1}var lk=dk(),rec=D.log[lk]||{g:[],m:0,s:[],t:"",f:null,x:{},ss:[]},sess={d:lk,t0:ses.t0,m:Math.max(1,Math.round((Date.now()-ses.t0)/60000)),ty:ses.ty,sl:(ses.sl||[]).slice(),x:JSON.parse(JSON.stringify(ses.cs||{})),f:fsum(),nt:""};rec.ss=rec.ss||[];rec.ss.push(sess);rec.g=D.goals.slice();rec.t=ses.ty;rec.f=sess.f||rec.f||null;rec.m=rec.ss.reduce(function(a,b){return a+(b.m||0)},0);var mx={};rec.ss.forEach(function(z){Object.keys(z.x||{}).forEach(function(i){mx[i]=(mx[i]||0)+(+z.x[i]||0)})});rec.x=mx;rec.s=rec.s||[];(ses.sl||[]).forEach(function(v){if(rec.s.indexOf(v)<0)rec.s.push(v)});D.log[lk]=rec;ses.logRef=sess;save();phChk();ses.nb=evalBd();gymAuto();return}ses.s=1;ses.fr=0;ses.kg=st.id?sugKg(st.id):0;if(st.k==="t"){ses.ph="tm";ses.tot=st.sec*1000;ses.end=Date.now()+ses.tot}else ses.ph="w"}
function rest(ph){var st=ses.steps[ses.i];ses.ph=ph;ses.rn=(ses.rn||0)+1;ses.tot=st.rest*1000;ses.end=Date.now()+ses.tot}
function ring(){return vzPre()+'<svg viewBox="0 0 120 120"><circle class="rb" cx="60" cy="60" r="54"/><circle id="rg" class="rf" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg><div class="tm" id="cd">--:--</div></div>'+vzBar()+adSlot()}
function confetti(){var o='<div class="cf">';for(var i=0;i<28;i++)o+='<i style="left:'+Math.round(Math.random()*100)+'%;animation-delay:'+(Math.random()*.9).toFixed(2)+'s;background:'+(i%2?"var(--o)":"var(--a)")+'"></i>';return o+'</div>'}
function vSes(){var h=vSes0();return h+(ses&&ses.ph!=="d"?cbtn():"")}
function vSes0(){
if(!ses){view="h";return vHome()}
var st=ses.steps[ses.i],head='<div class="c"><div class="m">'+(TY[ses.ty]?'<span class="chip bl">'+TY[ses.ty].n+'</span>':'')+(ses.dl?'<span class="chip or">🌿 تخفيف</span>':'')+'الوقت الكلي <b id="el">00:00</b> من حوالي '+mmss(ses.plan)+'</div>'+(st&&st.ss?'<div class="chip or">'+st.ss+'</div>':'')+'<div class="bar"><i style="width:'+Math.round(ses.i/ses.steps.length*100)+'%"></i></div></div>';
if(ses.ph==="d")return confetti()+head+'<div class="c"><h2>خلّصت الجلسة 👏</h2><p>الوقت: <b>'+mmss((Date.now()-ses.t0)/1000)+'</b>. اتسجلت في التقويم ✓ والتمارين الجاية هتتظبط على إجاباتك.</p>'+(fsum()?'<p>⚡ الفشل العضلي: وصلت للفشل في '+fsum().k+' من '+fsum().t+' تمارين.</p>':'')+'</div>'+nbHtml()+'<div class="c"><label class="m">ملاحظات الجلسة (اختياري)</label><textarea id="sn" rows="3" style="width:100%;background:var(--soft);border:1px solid var(--l);border-radius:12px;padding:8px;color:var(--t);margin-bottom:8px">'+esc(ses.note||"")+'</textarea><button class="p big go" data-a="end">رجوع</button></div>';
if(ses.ph==="x")return'<div class="warn"><b>وقّف الجلسة فورًا.</b><br>الأعراض اللي اخترتها ممكن تكون خطيرة. اقعد وارتاح، وكلّم حد جنبك، واطلب مساعدة طبية أو اتصل بالإسعاف (123 في مصر) لو الأعراض مكملة.</div><button class="big" data-a="end">إنهاء الجلسة</button>';
var o=head+(ses.msg?'<div class="warn">'+ses.msg+'</div>':"");ses.msg="";
if(ses.ph==="p")return o+'<div class="c"><h2>الألم فين؟</h2><p class="m">الحرقان والتعب في العضلة طبيعي. الألم الحاد أو في المفصل أو التنميل لأ.</p><div class="g g2"><button data-a="pa" data-x="knee">الركبة</button><button data-a="pa" data-x="back">الضهر</button><button data-a="pa" data-x="shoulder">الكتف</button><button data-a="pa" data-x="wrist">الرسغ</button><button data-a="pa" data-x="elbow">الكوع</button><button data-a="pa" data-x="neck">الرقبة</button><button data-a="pa" data-x="hip">الحوض / الورك</button><button data-a="pa" data-x="ankle">الكاحل</button><button data-a="pa" data-x="other">مكان تاني</button><button class="w" data-a="pa" data-x="sharp" style="grid-column:1/-1">ألم حاد أو تنميل أو في المفصل</button></div><button class="big" data-a="back">ده تعب عادي، كمّل</button></div>';
var W='<div class="ban w">🔥 وقت التمرين</div>',R='<div class="ban r">😮‍💨 وقت الراحة</div>';
if(ses.ph==="tm")return o+W+'<div class="c"><h2>'+st.n+'</h2><p class="m">'+st.c+'</p>'+ring()+'<button class="p big" data-a="nx">خلّصت</button></div>'+red();
var e=X[st.id],u=e.u?" ثانية":" تكرار";
if(ses.ph==="w"){var dots="",isF=st.fl&&ses.s===st.sets;for(var i=1;i<=st.sets;i++)dots+='<b class="dot'+(i<ses.s?" f":i===ses.s?" c":"")+'"></b>';
return o+W+'<div class="c"><span class="chip">تمرين '+ses.steps.slice(0,ses.i+1).filter(function(x){return x.k==="e"}).length+' من '+ses.steps.filter(function(x){return x.k==="e"}).length+'</span>'+(st.hv?'<span class="chip or">قوة</span>':'')+(isF?'<span class="chip ok">⚡ مجموعة الفشل</span>':'')+(st.rt?'<span class="chip bl">عودة تدريجية</span>':'')+'<span class="chip bl">'+pat(st.id)+'</span><h2>'+e.n+'</h2>'+fig(e.p,st.id)+'<p class="m">'+e.c+'</p>'+vid(st.id)+'<div class="dots">'+dots+'</div>'+(isF?'<div class="reps" style="font-size:1.7rem">لحد الفشل العضلي</div>':'<div class="reps">'+st.reps+u+'</div>')+'<p class="m" style="text-align:center">مجموعة '+ses.s+' من '+st.sets+(isF?' · كمّل لحد ما متقدرش تعمل تكرار سليم تاني (مش لحد الألم)':(st.hv?' · اختار وزن تقدر تعمل بيه '+st.reps+' تكرار وتسيب 2 في الاحتياطي':''))+'</p>'+wbox(st)+wuRamp(st)+vcCard(st,isF)+(isF?'<div class="wb"><div class="m" style="text-align:center">اكتب عدد التكرارات اللي عملتها لحد الفشل (وزن يخليك توصل للفشل حوالي '+st.reps+' تكرار)</div><div class="wr"><button data-a="fr" data-x="-1">−</button><input id="fr" type="number" inputmode="numeric" value="'+(ses.fr||"")+'" placeholder="تكرارات"><button data-a="fr" data-x="1">+</button></div><div class="qr">'+(function(){var a=[],i;for(i=Math.max(1,st.reps-3);i<=st.reps+4;i++)a.push('<button data-a="frq" data-x="'+i+'">'+i+'</button>');return a.join("")})()+'</div></div>':'')+'<button class="p big" data-a="ds">خلّصت المجموعة</button><button class="big" data-a="xo" data-x="'+st.id+'">العضلات المستهدفة</button><button class="big" data-a="sw">🔄 بدّل التمرين</button><button class="big" data-a="pain">حسيت بألم</button><button class="big" data-a="sk">تخطي التمرين</button></div>'+red()}
if(ses.ph==="r")return o+R+'<div class="c"><h2>خُد نفسك</h2>'+ring()+'<p class="m" style="text-align:center">جاهز للمجموعة '+(ses.s+1)+' من '+st.sets+'</p><button class="big" data-a="go2">كمّل دلوقتي</button></div>'+red();
var fb=ses.fb[ses.i];
return o+R+'<div class="c"><h2>كان التمرين إزاي؟</h2>'+ring()+(fb?'<p>اتسجل ✔ '+({e:"سهل: هنزوّد المرة الجاية بعد ما يتكرر.",o:"مناسب: هنفضل زي ما هو.",h:"صعب: هنخففه المرة الجاية."})[fb]+'</p><button class="p big" data-a="nx">التمرين اللي بعده</button>':'<div class="g g3"><button data-a="fb" data-x="e">سهل<br><span class="m">كان فاضل 4+ تكرارات</span></button><button data-a="fb" data-x="o">مناسب<br><span class="m">فاضل 2-3 تكرارات</span></button><button data-a="fb" data-x="h">صعب<br><span class="m">فاضل 0-1 تكرار</span></button></div><button class="big" data-a="pain">حسيت بألم</button>')+'</div>'+red()}
function red(){return'<button data-a="red" style="width:100%;margin-top:6px;border-color:var(--w);color:var(--w)">عندي أعراض خطر (صدر/دوخة/ضيق نفس)</button>'}
function myReg(m){if(!/^u_\d+$/.test(m.id))return;E(m.id,String(m.n).replace(/[<>&"']/g,"").slice(0,40),rtL("تمريني","My exercise"),rtL("بتاعي","Mine"),[],rtL("تمرين من إضافتك.","An exercise you added."),"sit");if(m.kg&&LD.indexOf(m.id)<0)LD.push(m.id)}
(D.myx||[]).forEach(myReg);
var A={
rcadd:function(){rcKeep();var f=qfList()[$("rcs").value],g=parseFloat($("rcg").value);if(!f||!(g>0&&g<=20000))return;rc.a.push({n:f.n,g:g,k:f.k,p:f.p,c:f.c,f:f.f});rc.o=true;draw()},
rcrm:function(i){rcKeep();rc.a.splice(+i,1);draw()},
rcsave:function(){rcKeep();var n=rc.n.trim().slice(0,40),w=parseFloat(rc.w),sum=0;rc.a.forEach(function(x){sum+=x.g});if(!n||!rc.a.length||!(w>0&&w>=sum*.3&&w<=sum*5)){$("rcm").textContent=rtL("محتاج مكونات واسم ووزن منطقي للأكلة بعد الطبخ.","Add ingredients, a name and a realistic cooked weight.");return}var per=function(k){var t=0;rc.a.forEach(function(x){t+=x[k]*x.g});return Math.round(t/w*10)/10};(D.myf=D.myf||[]).push({n:n,k:per("k"),p:per("p"),c:per("c"),f:per("f")});rc={o:false,n:"",w:"",a:[]};save();draw()},
rtxnew:function(){rtName();var n=$("mxn").value.replace(/[<>&"']/g,"").trim().slice(0,40);if(!n)return;var m={id:"u_"+Date.now(),n:n,kg:$("mxk").checked};(D.myx=D.myx||[]).push(m);myReg(m);rtE.ex.push({id:m.id,sets:3,reps:10});save();draw()},
rd:function(v){var p=v.split(":");if(!D.rd||D.rd.d!==dk())D.rd={d:dk()};D.rd[p[0]]=+p[1];save();draw()},
qfadd:function(){var f=qfList()[$("qfs").value],g=parseFloat($("qfg").value);if(!f||!(g>0&&g<=3000))return;var l=nLog(),r=g/100;(l.x=l.x||[]).push({n:f.n,g:g,k:f.k*r,p:f.p*r,c:f.c*r,f:f.f*r});save();draw()},
qfrm:function(i){nLog().x.splice(+i,1);save();draw()},
qfnew:function(){var v=function(i){var x=parseFloat($(i).value);return x>=0?x:0},n=$("mfn").value.trim().slice(0,40),m={n:n,k:v("mfk"),p:v("mfp"),c:v("mfc"),f:v("mff")};if(!n||!(m.k>0&&m.k<=900)||m.p+m.c+m.f>100)return;(D.myf=D.myf||[]).push(m);save();draw()},
mssave:function(){var r={d:dk()},any=0;MSK.forEach(function(k){var v=parseFloat($("ms_"+k[0]).value);if(v>0&&v<300){r[k[0]]=v;any=1}});if(!any)return;D.ms=D.ms||[];var l=D.ms[D.ms.length-1];if(l&&l.d===r.d)Object.assign(l,r);else D.ms.push(r);save();draw()},
ormc:function(){var w=parseFloat($("ormw").value),r=parseInt($("ormr").value);orm=(w>0&&r>=1&&r<=12)?e1(w,r):0;draw()},
rted:function(i){i=+i;var r=(D.rts||[])[i];rtE=r?{i:i,n:r.n,ex:JSON.parse(JSON.stringify(r.ex))}:{i:-1,n:"",ex:[]};draw()},
rtno:function(){rtE=null;draw()},
rtadd:function(){rtName();rtE.ex.push({id:$("rts").value,sets:3,reps:10});draw()},
rtx:function(i){rtName();i=+i;if(i>0)delete rtE.ex[i-1].ss;rtE.ex.splice(i,1);draw()},
rtss:function(i){rtName();var x=rtE.ex[+i];x.ss=!x.ss;if(x.ss)delete rtE.ex[+i+1].ss;draw()},
rts:function(v){rtName();var p=v.split(":"),x=rtE.ex[+p[0]];x.sets=Math.max(1,Math.min(10,x.sets+(+p[1])));draw()},
rtr:function(v){rtName();var p=v.split(":"),x=rtE.ex[+p[0]];x.reps=Math.max(1,Math.min(50,x.reps+(+p[1])));draw()},
rtsave:function(){rtName();if(!rtE.ex.length)return;D.rts=D.rts||[];var r={n:rtE.n.trim()||rtL("روتين ","Routine ")+(D.rts.length+1),ex:rtE.ex};if(rtE.i<0)D.rts.push(r);else D.rts[rtE.i]=r;rtE=null;save();draw()},
rtrm:function(i){i=+i;if(rtDel!==i){rtDel=i}else{D.rts.splice(i,1);rtDel=-1;save()}draw()},
rtgo:function(i){if(!D.p||blocked())return;var st=rtSteps(D.rts[+i]);if(st.length<2)return;wake(true);muAuto();md=null;dm();var pl=0;st.forEach(function(s){pl+=s.k==="t"?s.sec:s.sets*(45+s.rest)});ses={dl:false,ty:TY.full?"full":Object.keys(TY)[0],sl:[],steps:st,plan:pl,i:0,s:1,ph:null,t0:Date.now(),end:0,tot:0,fb:{},cs:{},msg:""};enter();view="s";draw()},
rmm:function(v){D.rm=D.rm||{t:"post"};D.rm.mode=v;delete D.rm.on;save();draw()},rmt:function(x){D.rm=D.rm||{};D.rm.t=x;save();draw()},
rmg:function(){var fail=function(){var m=$("rmgm");if(m)m.textContent=rtL("ماقدرناش نحدد موقعك. اختار المدينة من القايمة.","Couldn't get your location. Pick a city from the list.")};if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(function(p){D.rm=D.rm||{t:"post"};D.rm.geo=[Math.round(p.coords.latitude*100)/100,Math.round(p.coords.longitude*100)/100];save();draw()},fail,{timeout:10000})},
ar:function(){view="ar";ARN.err="";if(!ARN.room)ARN.st=null;draw();aTick()},
arr:function(){ARN.err="";ARN.net=0;draw();aTick()},
art:function(x){ARN.tab=x;draw();aTick()},
ark:function(x){ARN.sel.type=x;draw()},arx:function(x){ARN.sel.ex=x;draw()},arn:function(x){ARN.sel.tg=+x;draw()},aro:function(x){ARN.sel.teams=+x;draw()},
arc:function(){if(ARN.busy)return;ARN.busy=1;var S=ARN.sel,m=aMe();aReq("/api/v1/arena/new",{method:"POST",body:JSON.stringify({type:S.type,title:S.ex,target:S.tg,teams:S.teams,w:lgCard().w,n:m.n,e:m.e})}).then(function(r){ARN.busy=0;if(r.s===200&&r.j.id){ARN.v=0;ARN.hs=0;ARN.room=r.j.id;return aReq("/api/v1/arena/"+r.j.id).then(function(q){ARN.st=q.j;ARN.err="";draw()})}ARN.err=aErr(r.j.error);draw()}).catch(function(){ARN.busy=0;ARN.net=0;draw()})},
arj:function(x){var m=aMe();aReq("/api/v1/arena/"+x+"/join",{method:"POST",body:JSON.stringify({n:m.n,e:m.e})}).then(function(r){ARN.v=0;ARN.hs=0;aSet(r);draw()}).catch(function(){ARN.net=0;draw()})},
arl:function(){var id=ARN.room;ARN.room="";ARN.st=null;ARN.v=0;ARN.hs=0;draw();if(id)aReq("/api/v1/arena/"+id+"/leave",{method:"POST"}).catch(function(){})},
ars:function(){aReq("/api/v1/arena/"+ARN.room+"/start",{method:"POST"}).then(function(r){aSet(r);draw()}).catch(function(){})},
arp:function(){var s=ARN.st;if(!s||s.status!=="live"||aClock()<s.startAt)return;ARN.v=Math.min(s.target,ARN.v+1);var e=$("arv");if(e)e.textContent=ARN.v+" / "+s.target;try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}aPost(ARN.v>=s.target)},
arm:function(){var s=ARN.st;if(!s||s.status!=="live")return;ARN.v=Math.max(0,ARN.v-1);var e=$("arv");if(e)e.textContent=ARN.v+" / "+s.target},
arx2:function(){var s=ARN.st;if(s&&s.status==="live")aPost(true)},
arh:function(){var s=ARN.st;if(!s||s.status!=="live"||aClock()<s.startAt)return;if(!ARN.hs){ARN.hs=aClock();draw();ARN.hi=setInterval(function(){if(!ARN.hs){clearInterval(ARN.hi);return}ARN.v=Math.floor((aClock()-ARN.hs)/1000);aPost(false)},1000)}else{ARN.v=Math.floor((aClock()-ARN.hs)/1000);ARN.hs=0;clearInterval(ARN.hi);aPost(true);draw()}},
nsw:function(x){nOpen=nOpen===x?"":x;draw()},
nsa:function(x){var p=x.split("|");D.nsw=D.nsw||{};D.nsw[p[0]]=p[1];nOpen="";save();draw()},
nsr:function(x){if(D.nsw)delete D.nsw[x];nOpen="";save();draw()},
nmv:function(x){var i=+x;D.nmv=D.nmv||{};D.nmv[i]=((D.nmv[i]||0)+1)%3;D.nsw=D.nsw||{};Object.keys(D.nsw).forEach(function(k){if(k.indexOf(i+":")===0)delete D.nsw[k]});nOpen="";save();draw()},
nmk:function(x){var l=nLog();l.m[+x]=l.m[+x]?0:1;save();draw()},
nwt:function(x){var l=nLog();l.w=Math.max(0,l.w+(+x));save();draw()},
vco:function(){vcOpen=!vcOpen;draw()},
th:function(x){D.th=x;save();applyTheme();draw()},
hm:function(){view=ses&&ses.ph!=="d"?"s":"h";draw()},
nf:function(){nfNew={};D.nt.forEach(function(x){if(!x.r){nfNew[x.id]=1;x.r=1}});save();view="nf";draw()},
nfx:function(){if(Date.now()-nfArm<4000){nfArm=0;D.nt=[];nfNew={};save();draw()}else{nfArm=Date.now();draw();setTimeout(function(){if(view==="nf"&&Date.now()-nfArm>=3900)draw()},4100)}},
gf:function(){view="gf";draw()},
gfc:function(id){var g=D.gf.filter(function(x){return x.id===id})[0];if(!g||g.c||(g.x&&g.x<=Date.now()))return;g.c=Date.now();save();try{if(typeof window.COACH_ON_GIFT==="function")window.COACH_ON_GIFT(g)}catch(e){}draw()},
lgs:function(x){if(x&&x!==LANG)A.lg()},
vzf:function(){D.mu.fx=D.mu.fx===0?1:0;save();draw()},
vcm:function(){vcI();if(VC.on)vcStop();else vcStart();draw()},
vcv:function(){vcI();D.vc.voice=D.vc.voice?0:1;save();if(D.vc.voice)vcSay(vcPk(VP("test")),1);draw()},
vca:function(){vcI();D.vc.auto=D.vc.auto===0?1:0;save();draw()},
vcse:function(){vcI();D.vc.sens=((D.vc.sens==null?1:D.vc.sens)+1)%3;save();draw()},
vct:function(){vcSay(vcPk(VP("test")),1)},
vcmo:function(){vcI();var was=VC.on;if(was)vcStop();D.vc.mode=vcMode()==="b"?"s":"b";save();if(was)vcStart();draw()},
vcp:function(x){if(!ses||ses.ph!=="w")return;vcKey();VC.cnt=Math.max(0,VC.cnt+(+x));VC.lc=Date.now();vcShow(ses.steps[ses.i])},
mvz:function(){D.mu.viz=D.mu.viz===0?1:0;save();draw()},
muo:function(){md={t:"mu"};dm();muUI()},mst:function(){muStop()},
lgo:function(){md={t:"lg"};dm()},
gmo:function(){md={t:"gm"};dm()},
gms:function(){gymSync(false)},
gmc:function(){var p=GPEND;if(!p)return;D.gym={on:1,id:p.c,tok:p.k,gn:p.g,mn:p.n,u1:p.u1,u2:p.u2};if(p.n&&!D.lg.me.n)D.lg.me.n=p.n.slice(0,20);GPEND=null;GB=null;GST="";save();gymSync(true);dm(true);draw()},
gmn:function(){GPEND=null;md=null;dm()},
gmx:function(){if(D.gym&&D.gym.on){try{gFetch("/api/v1/me",{method:"DELETE"}).catch(function(){})}catch(e){}}D.gym=null;GB=null;GST="";GBASE="";save();dm(true);draw()},
gmj:function(){var v=function(i){var e=$(i);return e?e.value.trim():""},c=v("gc"),k=v("gk"),u1=gClean(v("gu1")),u2=gClean(v("gu2"));if(!c||!k||c.length>40||k.length>80||!(u1||u2)){var m=$("gms2");if(m)m.textContent="اكتب الكود والمفتاح وعنوان سيرفر واحد على الأقل.";return}D.gym={on:1,id:c,tok:k,gn:"",mn:"",u1:u1,u2:u2};GB=null;GST="";save();gymSync(true);dm(true);draw()},lpx:function(){LGP=null;dm(true)},lpa:function(){var m=lgAdd(LGP);LGP=null;dm(true);lgSay(m);draw()},
lge:function(i){D.lg.me.e=LGE[+i];save();dm(true)},lgsv:function(){D.lg.me.n=$("lgn").value.trim().slice(0,20);D.lg.code=$("lgc").value.trim().slice(0,20);save();dm(true);lgSay("اتحفظ.");draw()},
lgd:function(id){delete D.lg.mem[id];save();dm(true);draw()},
lgi2:function(){lgSay(lgAdd(lgDec($("lgi").value)));$("lgi").value="";var m=$("lgm").textContent;dm(true);lgSay(m);draw()},
lsh:function(){if(!D.lg.me.n){lgSay("اكتب اسمك واضغط حفظ الأول.");return}var t=lgText();if(navigator.share){navigator.share({text:t}).catch(function(){})}else{var ta=$("lgi");ta.value=t;ta.select();try{document.execCommand("copy")}catch(e){}lgSay("اتنسخ اللينك. الصقه في أي شات.")}},
lwa:function(){if(!D.lg.me.n){lgSay("اكتب اسمك واضغط حفظ الأول.");return}window.open("https://wa.me/?text="+encodeURIComponent(lgText()),"_blank")},
mfp:function(){var i=document.createElement("input");i.type="file";i.accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus,.flac";i.multiple=true;i.style.display="none";document.body.appendChild(i);i.onchange=function(){muAdd(i.files);setTimeout(function(){i.remove()},60000)};i.click()},
mpl:function(i){muPlay(+i)},mdl:function(id){muDel(+id)},
mpp:function(){if(MU.cur<0)muPlay(0);else if(AU.paused)AU.play();else AU.pause()},mpv:function(d){muNext(+d)},
mpl2:function(){var l=D.mu.links[0];if(l)window.open(l.u,"_blank")},
mau:function(){D.mu.auto=D.mu.auto?0:1;save();muR();draw()},msh:function(){D.mu.shuf=D.mu.shuf?0:1;save();muR()},
mvl:function(d){D.mu.vol=Math.max(0,Math.min(1,Math.round((D.mu.vol+d*.1)*10)/10));AU.volume=D.mu.vol;save();muR()},
mlk:function(){var u=$("mlu").value.trim(),n=$("mln").value.trim();if(u&&!/^https?:\/\//i.test(u))u="https://"+u;if(!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(u)){$("mlm").textContent=T("الرابط مش صالح.");return}D.mu.links.push({u:u,n:n});save();muR()},
mlx:function(i){D.mu.links.splice(+i,1);save();muR()},
mn:function(){view="mn";draw()},
nv:function(){view="n";draw()},
nq:function(x){var a=x.split(":"),id=a[0];D.mo=D.mo||{};D.mo[id]=Math.max(0,(D.mo[id]||0)+(+a[1]));save();draw()},
prt:function(){try{window.print()}catch(e){}},
cp:function(){var t=document.createElement("textarea");t.value=orderText();document.body.appendChild(t);t.select();var ok=0;try{ok=document.execCommand("copy")}catch(e){}t.remove();var m=$("mmsg");if(m)m.textContent=ok?"اتنسخ الطلب. الصقه في أي شات.":"مقدرتش أنسخ تلقائي، استخدم زر واتساب أو الطباعة."},
wa:function(){var p=((D.mb||{}).ph||"").replace(/\D/g,"");try{window.open("https://wa.me/"+p+"?text="+encodeURIComponent(orderText()),"_blank")}catch(e){}},
gop:function(){md={t:"go"};dm()},
gd:function(x){gpd=+x;dm(1)},
gl:function(){D.gh=D.gh||[];if(D.gp)D.gh.push(D.gp);D.gp={g:D.goals.slice(),d:gpd,s:dk(),e:addDays(dk(),gpd-1)};save();dm(1);draw()},
ge:function(){if(gpEnd&&Date.now()-gpEnd<4000){gpEnd=0;D.gp.e=addDays(dk(),-1);save();dm(1);draw()}else{gpEnd=Date.now();gmsg="اضغط «إنهاء مبكر» تاني خلال 4 ثواني للتأكيد.";dm(1)}},
bx:function(){bxm=!bxm;if(bxm){msel=null;xsel=null}draw()},
nd:function(){nDet=!nDet;draw()},
lg:function(){LANG=LANG==="en"?"ar":"en";D.lang=LANG;save();if(LANG==="en"&&!window.EN_DICT){loadEn(function(){draw();if(md)dm(true)});return}draw();if(md)dm(true)},
cx:function(){if(ses.cxw&&Date.now()-ses.cxw<4000){wake(false);muStop();ses=null;dayOv=null;sesSave();view="h";draw();return}ses.cxw=Date.now();draw();setTimeout(function(){if(ses&&ses.cxw&&Date.now()-ses.cxw>=3900){ses.cxw=0;if(view==="s")draw()}},4000)},
lf:function(v){lf=v;draw()},
lt:function(v){lt=v;lsb="all";draw()},
lsb:function(v){lsb=v;draw()},
lb:function(){lbd=!lbd;draw()},
bv:function(v){bs=v;draw()},
ms:function(r){msel=msel===r?null:r;xsel=null;if(msel){var pt=PTS[bs];if(pt.l.indexOf(msel)<0&&pt.x.indexOf(msel)<0)bs=Object.keys(PTS).filter(function(k){return PTS[k].l.indexOf(msel)>=0})[0]||bs}draw();var g=document.querySelector('.bd [data-x="'+r+'"]');if(g)g.focus()},
xo:function(id){md={t:"ex",id:id,back:(md&&md.t==="go")?{t:"go"}:null};dm()},
sw:function(){md={t:"sw"};dm()},
swp:function(id){var st=ses.steps[ses.i];st.id=id;st.reps=X[id].u?20:((D.prog[id+(st.hv?"H":"")]||{}).r)||(st.hv?6:10);st.fl=0;setFl(st);ses.kg=sugKg(id);ses.s=1;ses.ph="w";ses.fr=0;ses.msg="اتبدّل التمرين.";md=null;dm();draw()},
adx:function(id){var i=ses.i+1;ses.steps.splice(i,0,{k:"e",id:id,slot:"x",rg:null,lk:"x"+id,nt:1,gs:[],hv:false,sets:2,reps:X[id].u?20:((D.prog[id]||{}).r||10),rest:60});ses.msg="اتضاف «"+X[id].n+"» بعد التمرين الحالي.";md=null;dm();draw()},
frq:function(v){ses.fr=+v;draw()},
wlok:function(){D.seen=1;save();md=null;dm()},
ics:function(){var t=($("rtm")&&$("rtm").value)||D.rt||"18:00",hh=t.slice(0,2),mm=t.slice(3,5),map=["SU","MO","TU","WE","TH","FR","SA"],now=new Date(),pd=function(n){return String(n).padStart(2,"0")},st=now.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z",L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Coach//AR//","CALSCALE:GREGORIAN"];D.rt=t;save();
D.days.forEach(function(d){var x=new Date(now.getFullYear(),now.getMonth(),now.getDate());while(x.getDay()!==d)x.setDate(x.getDate()+1);L.push("BEGIN:VEVENT","UID:coach-"+d+"@local","DTSTAMP:"+st,"DTSTART:"+x.getFullYear()+pd(x.getMonth()+1)+pd(x.getDate())+"T"+hh+mm+"00","DURATION:PT45M","RRULE:FREQ=WEEKLY;BYDAY="+map[d],"SUMMARY:تمرين FITZONE","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:وقت التمرين","TRIGGER:-PT10M","END:VALARM","END:VEVENT")});
L.push("END:VCALENDAR");var b=new Blob([T(L.join("\r\n"))],{type:"text/calendar;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="coach-reminders.ics";document.body.appendChild(a);a.click();a.remove();var m=$("icm");if(m)m.textContent=T("اتنزل الملف: افتحه علشان تضيف التذكيرات لتقويم موبايلك.")},
xb:function(){md=md&&md.back?md.back:null;dm()},
mx:function(){md=null;dm()},
og:function(){md={t:"go"};dm()},
bdo:function(){D.bn=[];evalBd();save();md={t:"bd"};dm()},
chs:function(id){var c=chOf(id);if(!c||D.ch.a.length>=2||D.ch.a.some(function(a){return a.id===id}))return;D.ch.a.push({id:id,s:dk()});save();dm(true);draw()},
chx:function(id){D.ch.a=D.ch.a.filter(function(a){return a.id!==id});save();if(md)dm(true);draw()},
rs:function(){view="s";draw()},
fr:function(x){var f=$("fr"),v=f?(parseInt(f.value)||0):(ses.fr||0);ses.fr=Math.max(0,v+(+x));draw()},
xc:function(){xsel=null;draw()},
mr:function(){msel=null;xsel=null;draw()},
sa:function(){sall=!sall;draw()},
sk:function(){ses.msg="تم تخطي التمرين.";ses.i++;enter();draw()},
go:function(v){view=v;draw()},
pl:function(v){place=v;D.pl=v;save();if(md&&md.t==="go")dm(1);else draw()},
kg:function(x){var k=$("kg"),v=k?parseFloat(k.value)||0:(ses.kg||0);ses.kg=Math.max(0,Math.round((v+(+x))*2)/2);draw()},
bw:function(){var v=parseFloat($("bwi").value);if(!(v>25&&v<400)){$("bwi").style.borderColor="var(--w)";return}var t=dk(),a=D.bw.filter(function(x){return x.d!==t});a.push({d:t,kg:v});D.bw=a;if(D.p)D.p.w=v;save();draw()},
obg:function(g){if(g!=="strength"&&g!=="loss")return;D.goals=[g];D.ph=null;save();draw()},
tg:function(g){var P=D.ph,lk=gLock(g),fin=!P||P.done,rf=function(){if(md&&md.t==="go")dm(1);else draw()};
if(lk){gmsg=lk;rf();return}
if(P&&!P.done&&g===P.g){gmsg="ده هدف مرحلتك الحالية، وهيتقفل بعد ما تخلّص الشهر.";rf();return}
if(fin){if(g==="fail"){D.ph={g:"muscle",s:dk()};D.goals=["muscle","fail"]}else{D.ph={g:g,s:dk()};D.goals=[g]}}
else{D.goals=has(g)?[P.g]:[P.g,g]}
save();rf()},
prs:function(){var P=D.ph,rf=function(){if(md&&md.t==="go")dm(1);else draw()};if(!P)return;if(Date.now()-prArm<4000){prArm=0;D.ph=null;D.goals=[P.g];save();rf()}else{prArm=Date.now();gmsg="اضغط على إعادة تحديد الهدف تاني للتأكيد. الشهر هيبدأ من الأول.";rf();setTimeout(function(){if(prArm&&Date.now()-prArm>=3900)rf()},4100)}},
cm:function(x){cm=new Date(cm.getFullYear(),cm.getMonth()+(+x),1);calr()},
sd:function(k){sel=k;calr()},
start:function(){wake(true);muAuto();var b=build();md=null;dm();ses={dl:dl(),ty:b.ty,sl:b.steps.filter(function(x){return x.k==="e"}).map(function(x){return x.slot+":"+(x.rg||"")}),steps:b.steps,plan:b.plan,i:0,s:1,ph:null,t0:Date.now(),end:0,tot:0,fb:{},cs:{},msg:""};enter();view="s";draw()},
ds:function(){var st=ses.steps[ses.i],k=$("kg"),inc=function(){ses.cs=ses.cs||{};ses.cs[st.id]=(ses.cs[st.id]||0)+1};if(k)ses.kg=parseFloat(k.value)||ses.kg||0;
if(st.fl&&ses.s===st.sets){var fi=$("fr"),r=fi?(parseInt(fi.value)||0):(ses.fr||0);
if(r<1){ses.msg="اكتب عدد التكرارات اللي عملتها لحد الفشل الأول.";draw();return}
inc();var F=ses.fres=ses.fres||{},f=F[ses.i]=F[ses.i]||{n:0};f.n++;f.r=r;f.ok=r<=st.reps+3;
if(!f.ok&&f.n<2){ses.msg="⚡ ده مش فشل: عملت "+r+" تكرار وكان لسه في طاقة. "+(ldb(st.id)?"زوّد الوزن شوية":"خلّيها أصعب (أبطأ أو مدى أكبر)")+" وأعد المجموعة دي لحد ما متقدرش تكمّل.";if(ldb(st.id))ses.kg=Math.max(0,(ses.kg||0)+incKg(st.id));ses.fr=0;draw();return}
if(!f.ok){D.up[st.id]=ldb(st.id)?incKg(st.id):0;if(!ldb(st.id)){var pk=D.prog[st.id]||(D.prog[st.id]={r:st.reps,e:0});pk.r=Math.min(15,pk.r+2)}save();ses.msg="ماوصلناش للفشل الفعلي المرة دي، هنزوّد الصعوبة المرة الجاية."}
else ses.msg="✓ وصلت للفشل العضلي ("+r+" تكرار). "+(r<3?"الوزن كان تقيل أوي، خفّفه المرة الجاية.":"ممتاز، وقّف هنا.");
(D.fd=D.fd||{})[st.id]=dk();save();ses.fr=0}else inc();
if(st.ss){if(ldb(st.id)&&ses.kg>0){(D.w[st.id]=D.w[st.id]||[]).push({d:dk(),kg:ses.kg,r:st.reps});save()}ses.i++;enter();draw();return}
rest(ses.s<st.sets?"r":"f");draw()},
go2:function(){ses.s++;ses.ph="w";draw()},
nx:function(){ses.i++;enter();draw()},
back:function(){ses.ph="w";draw()},
pain:function(){ses.ph="p";draw()},
red:function(){ses.ph="x";draw()},
end:function(){if(ses&&ses.note){if(ses.logRef)ses.logRef.nt=ses.note;var d0=D.log[dk()];if(d0)d0.nt=ses.note;save()}wake(false);muStop();ses=null;dayOv=null;sesSave();view="h";draw()},
exp:function(){var t=$("bk"),ok=0;armed=0;D.bk=dk();save();$("imp").textContent=T("استيراد");t.value=JSON.stringify(D);t.focus();t.select();try{ok=document.execCommand("copy")}catch(e){}$("bkm").textContent=T(ok?"اتنسخت. الصقها في مكان آمن.":"جاهزة. انسخ النص اللي في الخانة واحفظه (اضغط مطولًا واختار نسخ).")},
imp:function(){var v=$("bk").value.trim(),m=$("bkm"),b=$("imp"),x;if(!v){m.textContent=T("الصق النسخة الأول.");return}
try{x=JSON.parse(v);if(!x||typeof x!=="object"||!x.prog||!x.log)throw 1}catch(e){m.textContent=T("النص ده مش نسخة صالحة.");armed=0;b.textContent=T("استيراد");return}
if(!armed){armed=1;b.textContent=T("اضغط تاني للتأكيد");m.textContent=T("هيستبدل كل بياناتك الحالية.");return}
x.n=+x.n||0;x.goals=(x.goals||[]).filter(function(g){return GL[g]});x.goals=goalFix(x.goals);x.days=(x.days||[6,1,3]).filter(function(d){return d>=0&&d<=6});
x.lad=x.lad||{};x.pain=x.pain||{};x.w=x.w||{};x.bw=x.bw||[];x.up=x.up||{};x.tmp=x.tmp||{};x.pe=x.pe||[];x.ret=x.ret||{};x.pf=x.pf||{};x.bd=x.bd||{};x.ch=x.ch||{a:[],dn:{}};x.bn=x.bn||[];x.mu=x.mu||{auto:1,vol:.8,shuf:0,links:[]};x.lg=x.lg||{me:{id:Math.random().toString(36).slice(2,8),n:"",e:"💪"},code:"",mem:{}};x.lg.mem=x.lg.mem||{};x.mu.links=x.mu.links||[];x.nt=x.nt||[];x.gf=x.gf||[];if(x.p){x.p.inj=x.p.inj||[];x.p.risk=x.p.risk||[]}
D=x;armed=0;save();view="h";draw()},
dt:function(v){if(v!==dtype())gmsg="نوع الجلسة بيتحدد حسب برنامجك ومش بيتغيّر يدويًا.";if(md&&md.t==="go")dm(1);else draw()},
ok:function(a){delete D.tmp[a];Object.keys(D.pf).forEach(function(k){if(X[k]&&X[k].t.indexOf(a)>=0)delete D.pf[k]});D.p.inj=(D.p.inj||[]).filter(function(x){return x!==a});D.ret[a]=2;save();draw()},
still:function(a){var x=D.tmp[a];if(x){x.u=addDays(dk(),14);x.n=(x.n||1)+1;save()}draw()},
fb:function(a){var st=ses.steps[ses.i],pk=st.id+(st.hv?"H":""),pr=D.prog[pk]||(D.prog[pk]={r:st.reps,e:0}),stp=st.hv?1:2,mx=st.hv?8:15,rs=st.hv?6:10,mn=st.hv?4:6;
if(ses.dl||D.pf[st.id]){if(!ses.dl)ses.msg="بسبب ألم سابق في التمرين ده، مش هنزوّد الحمل تلقائيًا لحد ما تراجع حالتك.";ses.fb[ses.i]=a;draw();return}D.up[st.id]=0;if(a==="e"){pr.e++;if(pr.e>=2){pr.e=0;if(pr.r<mx)pr.r+=stp;else if(ldb(st.id)){D.up[st.id]=incKg(st.id);pr.r=rs}else{var key=st.lk;if((D.lad[key]||0)<st.nt-1){D.lad[key]=(D.lad[key]||0)+1;pr.r=rs}}}}
else if(a==="h"){pr.e=0;if(ldb(st.id)&&pr.r<=mn)D.up[st.id]=-incKg(st.id);if(!ldb(st.id)&&pr.r<=mn&&(D.lad[st.lk]||0)>0){D.lad[st.lk]--;ses.msg="هنرجّعك لنسخة أسهل المرة الجاية."}pr.r=Math.max(mn,pr.r-stp)}else pr.e=0;
ses.fb[ses.i]=a;if(ldb(st.id)&&ses.kg>0)(D.w[st.id]=D.w[st.id]||[]).push({d:dk(),kg:ses.kg,r:st.reps,fb:a});save();draw()},
pa:function(a){var st=ses.steps[ses.i];D.pe.push({d:dk(),a:a});D.up[st.id]=0;D.pf[st.id]=1;var rc=D.pe.filter(function(e){return e.a===a&&e.d>=addDays(dk(),-30)}).length;if(a==="sharp"){ses.msg="وقّفنا التمرين ده. الألم الحاد أو التنميل أو ألم المفصل علامة إنك تستشير دكتور قبل ما تكمل تمارين بالمكان ده.";save();ses.i++;enter();draw();return}
if(a!=="other"&&(D.p.inj||[]).indexOf(a)<0)D.tmp[a]={u:addDays(dk(),rc>=2?14:7),n:rc};
var alt=null;((SL[st.slot]||{})[place]||[]).forEach(function(T){T.forEach(function(id){if(!alt&&id!==st.id&&okEx(id)&&inR(id,st.rg))alt=id})});
var w=(rc>=2||a==="other")?" الألم ده اتكرر أو مكانه غير محدد، فالأفضل تستشير دكتور قبل ما تكمل تمرين.":(a!=="other"?" هنتجنب التمارين اللي بتضغط على المكان ده أسبوع وبعدها هنسألك إن كان الألم راح.":"");
save();
if(alt){st.id=alt;st.fl=0;ses.kg=sugKg(alt);st.reps=((D.prog[alt+(st.hv?"H":"")]||{}).r)||(st.hv?6:10);ses.s=1;ses.ph="w";ses.msg="بدّلنا التمرين ببديل أبعد عن مكان الألم."+w}
else{ses.msg="مفيش بديل مناسب لمكان الألم، هنتخطى التمرين."+w;ses.i++;enter()}
draw()},
saveMe:function(){
var g=function(i){return $(i)},age=+g("age").value,h=+g("h").value,w=+g("w").value;
if(!(age>0&&h>100&&w>25)){["age","h","w"].forEach(function(i){g(i).style.borderColor="var(--w)"});return}
var risk=[],inj=[],days=[];[["heart","r_heart"],["preg","r_preg"],["recent","r_recent"],["kid","r_kid"],["ed","r_ed"]].forEach(function(r){if(g(r[1]).checked)risk.push(r[0])});
["knee","back","shoulder","wrist","elbow","neck","hip","ankle"].forEach(function(x){if(g("i_"+x).checked)inj.push(x)});
DAYS.forEach(function(d){if(g("d"+d[0]).checked)days.push(d[0])});
D.days=days.length?days:[6,1,3];if(risk.indexOf("ed")>=0)D.goals=D.goals.filter(function(x){return x!=="loss"});if(!D.goals.length)D.goals=["strength"];if(D.ph&&D.ph.g==="loss")D.ph=null;
D.p={sex:g("sex").value,age:age,h:h,w:w,act:g("act").value,risk:risk,inj:inj};save();view="h";draw()}
};
setInterval(function(){if(!ses||view!=="s")return;
var el=$("el");if(el)el.textContent=mmss((Date.now()-ses.t0)/1000);
var cd=$("cd");if(!cd||!ses.end)return;var left=(ses.end-Date.now())/1000;cd.textContent=mmss(left);
var rg=$("rg");if(rg&&ses.tot)rg.style.strokeDashoffset=339.3*(1-Math.max(0,left*1000)/ses.tot);
if(left<=0&&!ses.bz){ses.bz=1;beep();if(ses.ph==="r"){ses.s++;ses.ph="w";ses.bz=0;draw()}}
if(left>0)ses.bz=0},250);
/* ===== كاليستنكس ===== */
(function(){var K="كاليستنكس";
E("c_bulg","سكوات بلغاري بوزن الجسم","الفخذ",K,["knee","hip"],"رجلك الخلفية على كرسي أو درجة، انزل بتحكم وركبتك الأمامية ماتعديش صوابعك، وارجع لفوق.","st");
E("c_jumpsq","سكوات بالقفز","الفخذ",K,["knee","hip","ankle"],"انزل سكوات صغير واقفز لفوق بخفة، وانزل على أطراف صوابعك ثم الكعب بتحكم.","sq");
E("c_pistol","بيستول سكوات على كرسي","الفخذ",K,["knee","hip","ankle"],"اقعد على كرسي بقدم واحدة والتانية قدامك، وقوم بتحكم. ابدأ بمساعدة إيدك لو محتاج.","sq");
E("c_diamond","ضغط عادي ضيق (دايموند)","التراي",K,["shoulder","wrist","elbow"],"إيديك قريبين من بعض تحت صدرك على شكل مثلث، وجسمك خط مستقيم، انزل وادفع.","pu");
E("c_decline","ضغط عادي برجلين مرتفعة","الصدر",K,["shoulder","wrist"],"رجليك على كرسي وإيديك على الأرض، جسمك خط مستقيم وانزل وادفع.","pu");
E("c_dipbench","دفع التراي على كرسي","التراي",K,["shoulder","wrist","elbow"],"إيديك على حافة كرسي ثابت ورجليك قدامك، انزل بكوعك لورا لحد 90 درجة وادفع.","tr");
E("c_dip","متوازي (ديبس) على بارين","التراي",K,["shoulder","elbow","wrist"],"اثبت على البارين بدراعات مفرودة، انزل بتحكم لحد ما كوعك يوصل 90 درجة وادفع من غير ما ترفع كتفك لودانك.","tr");
E("c_pike","ضغط كتف بايك (حوضك لفوق)","الكتف",K,["shoulder","wrist","neck"],"ارفع حوضك لفوق وإيديك على الأرض، اثني كوعك وقرّب راسك من الأرض وادفع.","sp");
E("c_archer","ضغط عادي أرتشر (دراع ممدود لجنب)","الصدر",K,["shoulder","wrist","elbow"],"ضغط واسع: انزل ناحية دراع واحد وافرد التاني لجنب، وبدّل الجهتين.","pu");
E("c_invrow","سحب أفقي عكسي تحت بار منخفض","الضهر",K,[],"اتمدد تحت بار منخفض أو ترابيزة ثابتة، اسحب صدرك للبار وجسمك خط مستقيم.","rw");
E("c_negpull","عقلة بالنزول البطيء","الضهر",K,["shoulder","elbow"],"اطلع للبار بنطة خفيفة أو بكرسي وانزل ببطء في 4 ثواني.","pd");
E("c_scap","شد لوح الكتف على العقلة","الضهر",K,["shoulder"],"علّق نفسك بدراعات مفرودة، واسحب لوحي كتفك لتحت ولورا من غير ما تثني كوعك.","pd");
E("c_chin","عقلة بقبضة عكسية","الضهر",K,["shoulder","elbow","wrist"],"اطلع بصدرك لقرب البار وكفك ناحيتك، وانزل بتحكم لحد ما دراعك يتفرد.","pd");
E("c_pullup","عقلة بقبضة عادية","الضهر",K,["shoulder","elbow","wrist"],"اطلع بذقنك فوق البار وكفك بعيد عنك، وانزل بتحكم من غير تأرجح.","pd");
E("c_pullpause","عقلة مع تثبيت فوق","الضهر",K,["shoulder","elbow","wrist"],"اطلع واثبت فوق 3 ثواني وانزل ببطء.","pd");
E("c_hollow","ثبات هولو بودي","البطن",K,["back","neck"],"نايم على ضهرك، ارفع كتفك ورجليك عن الأرض وضهرك لازق في الأرض، وثبّت.","br",1);
E("c_hangknee","رفع الركبتين وأنت معلق على البار","البطن",K,["shoulder","wrist","back"],"علّق نفسك على البار وارفع ركبتيك لصدرك بتحكم من غير تأرجح.","br");
E("c_hangleg","رفع الرجلين وأنت معلق على البار","البطن",K,["shoulder","wrist","back"],"ارفع رجليك مفرودة لحد مستوى حوضك أو أعلى من غير تأرجح.","br");
E("c_lsit","ثبات إل سيت على بارين","البطن",K,["shoulder","wrist"],"اثبت على بارين أو على الأرض وارفع رجليك قدامك مفرودة، وثبّت.","br",1);
E("c_jj","جامبينج جاكس (قفز بفتح الرجلين)","كارديو",K,["ankle","knee"],"اقفز بفتح رجليك ودراعك لفوق وارجع، بإيقاع منتظم.","st");
E("c_burpee","بيربيز","كارديو",K,["wrist","knee","back","ankle","shoulder"],"انزل بإيديك على الأرض، ارجع برجليك، ضغطة اختيارية، وارجع واقفز.","st");
E("c_mtn","جري بالركبة على الأرض (تسلق الجبل)","كارديو",K,["wrist","shoulder"],"إيديك تحت كتفك وبدّل ركبتيك لصدرك بسرعة وبإيقاع ثابت.","pu");
("c_bulg quad glutes,ham;c_jumpsq quad glutes,calf;c_pistol quad glutes,adduct;c_diamond triceps chest,delts;c_decline chest delts,triceps;c_dipbench triceps chest,delts;c_dip triceps chest,delts;c_pike delts triceps,traps;c_archer chest triceps,delts;c_invrow lats traps,biceps;c_negpull lats biceps,forearm;c_scap lats traps;c_chin lats biceps,forearm;c_pullup lats biceps,forearm;c_pullpause lats biceps,forearm;c_hollow abs obl;c_hangknee abs obl,forearm;c_hangleg abs obl,forearm;c_lsit abs delts,triceps").split(";").forEach(function(t){t=t.split(" ");EM[t[0]]=[t[1],t[2]&&t[2]!=="-"?t[2].split(","):[]]});
SL.legs.c=[["h_chair"],["h_squat","h_stepup"],["h_lunge","c_bulg"],["c_jumpsq","c_pistol"]];
SL.push.c=[["h_incl","h_knee"],["h_pushup","c_diamond"],["c_decline","c_dipbench"],["c_dip","c_pike"],["c_archer"]];
SL.pull.c=[["c_invrow","h_row"],["c_negpull","c_scap"],["c_chin","c_pullup"],["c_pullpause"]];
SL.glu.c=[["h_bridge"],["h_sbridge","h_kick"]];
SL.core.c=[["h_dead","h_bird"],["h_plank","h_crunch"],["c_hollow","c_hangknee"],["c_hangleg","c_lsit"]];
SL.cardio.c=[["h_march"],["c_jj","h_stair"],["c_burpee","c_mtn"]];
Object.keys(SL).forEach(function(sl){SL[sl].c.forEach(function(T){T.forEach(function(id){if(X[id]&&X[id].w.indexOf(K)<0)X[id].w+=" و"+K})})})})();
xt();D.goals=goalFix(D.goals);phChk();save();var SVR=sesLoad();if(SVR){ses=SVR;view="s"}
document.body.style.transition="none";if(LANG==="en"&&!window.EN_DICT){document.body.style.visibility="hidden";loadEn(function(){document.body.style.visibility="";draw()})}draw();setTimeout(function(){document.body.style.transition=""},120);if(LANG!=="en")(window.requestIdleCallback||setTimeout)(function(){loadEn()},{timeout:4000});
muLoad(function(){if(!ses)draw();muUI()});lgHash();gymHash();if(!D.seen&&!GPEND){md={t:"wl"};dm()}
})();