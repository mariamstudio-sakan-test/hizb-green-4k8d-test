(function(){'use strict';
var KEY=(window.CFG&&CFG.key)||'hifz-lav-v1',S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
var st=null;function save(){clearTimeout(st);st=setTimeout(flush,250)}function flush(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var app=document.getElementById('app'),NAV=[],IDX=[];
function sheet(id,title,nav,idxLabel){var s=el('section','sheet');s.id=id;var i=el('div','inner');if(title)i.appendChild(el('h2',null,title));var b=el('div');i.appendChild(b);s.appendChild(i);app.appendChild(s);if(nav)NAV.push([id,nav]);if(idxLabel)IDX.push([id,idxLabel]);return b}
function foot(b){b.appendChild(el('div','foot','Mariam studio'))}
function inp(k,cls,ph,ty){var i=el('input',cls||'ruled');i.type=ty||'text';if(ty=='number'){i.inputMode='numeric';i.min=0}if(ph)i.placeholder=ph;i.value=S[k]||'';i.oninput=function(){S[k]=i.value;save()};return i}
function ta(k,rows){var t=el('textarea','lines');t.rows=rows;t.value=S[k]||'';t.oninput=function(){S[k]=t.value;save()};return t}
function toggle(node,k){if(S[k])node.classList.add('on');node.onclick=function(){S[k]=S[k]?0:1;node.classList.toggle('on',!!S[k]);save();if(node._u)node._u()}}
function field(b,lab,k,hint){b.appendChild(el('div','lbl',lab));if(hint)b.appendChild(el('div','hint',hint));b.appendChild(inp(k))}
var cv=el('img','cover');cv.src=IMG.cover;cv.alt='';cv.id='top';app.appendChild(cv);NAV.push(['top','الغلاف']);
var bi=sheet('idx','الفهرس','الفهرس'),gi=el('div','grid');bi.appendChild(gi);
/* نيتي */
var b=sheet('niyyah','نيتي في حفظ القرآن','نيتي','نيتي في حفظ القرآن');
[['لماذا أريد الحفظ؟','n0'],['ماذا أتمنى بعد ختم القرآن؟','n1'],['دعاء أكتبه لنفسي.','n2']].forEach(function(q){var c=el('div','card','<span class="pill">'+q[0]+'</span>');c.appendChild(ta(q[1],4));b.appendChild(c)});foot(b);
/* أهدافي */
b=sheet('goals','أهدافي','أهدافي','أهدافي');
['ورد يومي','مراجعة','قيام ليل','أذكار','تفسير'].forEach(function(t,i){var g=el('div','goal','<span class="box"></span><span>'+t+'</span>');toggle(g,'g'+i);b.appendChild(g)});foot(b);
/* لوحة إنجاز */
b=sheet('board','لوحة إنجاز','لوحة الإنجاز','لوحة إنجاز');
b.appendChild(el('div','sub','تتبع الأجزاء الـ 30'));b.appendChild(el('div','banner','كل جزء خطوة نحو ختم كتاب الله'));
var jg=el('div','jg');for(var j=1;j<=30;j++){var c=el('div','jc','<b>'+j+'</b><span>الجزء</span>');toggle(c,'j'+j);jg.appendChild(c)}b.appendChild(jg);
var jp=el('div','sub');jp.dir='ltr';b.appendChild(jp);function jcount(){var n=0;for(var j=1;j<=30;j++)if(S['j'+j])n++;jp.textContent=n+' / 30'}jcount();jg.addEventListener('click',jcount);
b.appendChild(el('div','lbl','تاريخ ختم القرآن'));b.appendChild(inp('bd0','ruled','','date'));field(b,'هدفي لهذا العام','bd1');field(b,'أكثر آية أثرت فيّ','bd2');foot(b);
/* خطة اليوم */
for(var d=1;d<=31;d++)(function(d){var b=sheet('day'+d,'خطة اليوم',d==1?'خطة اليوم':null,d==1?'خطة اليوم (31 يوماً)':null);var dc=el('div','sub',d+' / 31');dc.dir='ltr';b.appendChild(dc);
 var k='d'+d+'_';b.appendChild(el('div','lbl','التاريخ'));b.appendChild(inp(k+'dt','ruled','','date'));
 var cd=el('div','card','<span class="pill">السورة</span>');cd.appendChild(inp(k+'sr'));var r=el('div','row2');
 [['من آية','fa'],['إلى آية','ta']].forEach(function(x){var w=el('div');w.appendChild(el('div','lbl',x[0]));w.appendChild(inp(k+x[1],'ruled','','number'));r.appendChild(w)});cd.appendChild(r);b.appendChild(cd);
 var r2=el('div','row2');[['مدة الحفظ','m1'],['مدة المراجعة','m2']].forEach(function(x){var c=el('div','card','<span class="pill">'+x[0]+'</span>');var i=inp(k+x[1],'ruled','دقيقة','number');c.appendChild(i);r2.appendChild(c)});b.appendChild(r2);
 [['الأخطاء','er'],['الفوائد','fw'],['الكلمات الصعبة','hw']].forEach(function(x){var c=el('div','card','<span class="pill">'+x[0]+'</span>');c.appendChild(ta(k+x[1],2));b.appendChild(c)});foot(b)})(d);
/* رحلتي مع كل جزء */
for(var j=1;j<=30;j++)(function(j){var b=sheet('juz'+j,'رحلتي مع كل جزء',j==1?'رحلتي مع الجزء':null,j==1?'رحلتي مع كل جزء (30 جزءاً)':null);var k='z'+j+'_';
 b.appendChild(el('div','sub','سيّدة القُرآن .. لكلّ جُزءٍ حِكايةٌ تَستحقّ أن تُدون'));b.appendChild(el('div','banner','الجزء رقم: '+j));
 [['فائدة أو درس تعلمته','ما الفائدة التي أخذتها من هذا الجزء ؟','a',3],['أجمل آية في هذا الجزء','اكتبي الآية التي لامست قلبك :','b',3],['كلمة أو عبارة أثرت في','اكتبي كلمة أو عبارة من الجزء أثرت فيك :','c',3],['خاطرة من قلبي','ما الذي شعرت به أثناء قراءتك لهذا الجزء ؟','d',3]].forEach(function(q){var c=el('div','card','<span class="pill">'+q[0]+'</span><div class="hint">'+q[1]+'</div>');c.appendChild(ta(k+q[2],q[3]));b.appendChild(c)});
 var c=el('div','card','<span class="pill">تاريخ القراءة</span>');c.appendChild(el('div','lbl','بداية القراءة'));c.appendChild(inp(k+'s','ruled','','date'));c.appendChild(el('div','lbl','إتمام القراءة'));c.appendChild(inp(k+'e','ruled','','date'));b.appendChild(c);
 c=el('div','card','<span class="pill">تقييم الجزء</span><div class="hint">مدى ارتباطي وفهمي لهذا الجزء :</div>');var sr=el('div','stars');for(var q=1;q<=5;q++)(function(q){var s=el('i',(S[k+'r']>=q?'on':''),'★');s.onclick=function(){S[k+'r']=(S[k+'r']==q?0:q);[].forEach.call(sr.children,function(x,i){x.classList.toggle('on',i<S[k+'r'])});save()};sr.appendChild(s)})(q);c.appendChild(sr);b.appendChild(c);
 c=el('div','card','<span class="pill">ملاحظاتي</span><div class="hint">ملاحظاتك الخاصة عن هذا الجزء :</div>');c.appendChild(ta(k+'n',2));b.appendChild(c);
 c=el('div','card','<span class="pill">دعاء أود قوله بعد ختم هذا الجزء</span>');c.appendChild(ta(k+'p',2));b.appendChild(c);foot(b)})(j);
/* الخطة السنوية */
SUR.forEach(function(g,pi){var b=sheet('yr'+(pi+1),'الخطة السنوية',pi==0?'الخطة السنوية':null,pi==0?'الخطة السنوية (10 صفحات)':null);b.appendChild(el('div','sub','جدول السور'));
 g.forEach(function(s){var n=s[0],k='y'+n+'_',r=el('div','sr');var h=el('div','h','<span class="nm">'+n+' &nbsp;'+s[1]+'</span>');var cks=el('div','cks');var a=el('span','chip','تم الحفظ'),m=el('span','chip','تمت المراجعة');toggle(a,k+'h');toggle(m,k+'r');cks.appendChild(a);cks.appendChild(m);h.appendChild(cks);r.appendChild(h);
  var f=el('div','f');[['من آية','fa'],['إلى آية','ta'],['تاريخ البداية','ds'],['تاريخ الإتمام','de']].forEach(function(x){var w=el('div','','<label>'+x[0]+'</label>');w.appendChild(inp(k+x[1],'','',(x[1]=='fa'||x[1]=='ta')?'number':'date'));f.appendChild(w)});r.appendChild(f);b.appendChild(r)});foot(b)});
/* أذكار الصباح */
function list(b,t,items){var c=el('div','card','<span class="pill">'+t+'</span>');items.forEach(function(x){c.appendChild(el('div','dk','<i>♥</i><span>'+x+'</span>'))});b.appendChild(c)}
b=sheet('adhm','أذكار الصباح','الأذكار','أذكار الصباح');
list(b,'أذكار الاستيقاظ',['الحمدُ للّه الذي أحيانا بعد ما أماتَنا وإليه النشور.','لا إله إلا الله وحده لا شريك له، له الملك، وله الحمد، وهو على كل شَيء قدير.','اللهم إنّي أسألك خيرَ هذا اليوم فتحه، ونصْره، ونوره، وبركتَه، وهداه، وأعوذُ بك من شرِ ما فيه وشَرِ ما بعده.','اللهُم بِكَ أصبحنا وبِكَ أمسينا، وبِكَ نحيا وبِكَ نموت وإليك النشور.','رضيتُ بالله ربًّا، وبالإسلام دينًا، وبمحمد ﷺ نبيًّا.']);
list(b,'أذكار عامة',['أَستغفِرُ اللّه العظيمَ وأتوب إليه. (100 مرة)','سبحان الله وبحمده. (100 مرة)','الحمدُ للّه. (100 مرة)','لا إله إلا الله وحده لا شريك له، له الملك، له الحمد، وهو على كل شَيْء قدير. (100 مرة)','سبحان اللّه العظيم. (100 مرة)','لا حول ولا قوة إلا باللّه. (100 مرة)']);
list(b,'أذكار التحصين',['آيةُ الكرسي: «اللّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...» (مرة واحدة)','المعوذتانِ (الفلق والناس): «قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ وقُلْ أعوذُ بِرَبِّ النَّاسِ.» (ثلاث مرات)','اللهم إني أعوذُكَ بكلمات اللّه التامات من شرِ ما خلق. (ثلاث مرات)','اللهم إني أعوذُ بك من شَرِ نفسِي، ومن شر كلِّ دابة أنت آخذٌ بناصِيتها، صراطٍ مستقيم. (ثلاث مرات)']);
list(b,'أذكار أخرى',['اللهم صَلّ وسلم على نبينا محمد.','اللهم اجعلني من التوابين، واجعلني من المتطهرين.','اللهم إني أسألك علماً نافعاً، ورزقًا طيبًا، وعملاً متقبلاً.','حَسبي اللّه لا إله إلا هو عليه توكلت وهو رب العرْش العظيم. (سبع مرات)','اللهم إني أسألك العفو والعافية في الدنيا والآخرة.']);
c=el('div','card','<span class="pill">ملاحظات</span>');c.appendChild(ta('adhm_n',3));b.appendChild(c);b.appendChild(el('div','sub','اللهم اجعلنا من الذاكرين الشاكرين والمتوكلين عليك'));foot(b);
/* أذكار المساء */
b=sheet('adhe','أذكار المساء',null,'أذكار المساء');b.appendChild(el('div','sub','حصنٌ للمؤمن عند حلول الليل'));
[['اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوُء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت','(سيد الاستغفار)'],['اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير',''],['أعوذ بكلمات الله التامات من شر ما خلق','(3 مرات)'],['بسم الله الذي لا يضر مع اسمه شيءٌ في الأرض ولا في السماء وهو السميع العليم','(3 مرات)'],['رضيت بالله رباً، وبالإسلام ديناً، وبمحمد ﷺ نبياً','(3 مرات)'],['حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم','(7 مرات)'],['آية الكرسي، والمعوذات','(3 مرات)'],['اللهم صل وسلم على نبينا محمد','(10 مرات)']].forEach(function(x,i){b.appendChild(el('div','ev e'+(i%3),'<b>'+(i+1)+'</b><div>'+x[0]+(x[1]?'<small>'+x[1]+'</small>':'')+'</div>'))});
b.appendChild(el('div','banner','اجعل هذه الأذكار رفيقك كل مساء، ليطمئن قلبك، ويبارك لك في ليلتك.'));b.appendChild(el('div','sub','مع خالص الدعوات'));foot(b);
/* جدول شهري */
var PR=['الفجر','الظهر','العصر','المغرب','العشاء','السنن','الوتر'];
[[1,16],[17,31]].forEach(function(r,pi){b=sheet('pray'+(pi+1),'جدول شهري',pi==0?'الصلاة':null,pi==0?'جدول شهري لمتابعة الصلاة':null);b.appendChild(el('div','sub','لمتابعة الصلاة'));
 b.appendChild(el('div','lbl','الشهر :'));b.appendChild(inp('pr_m','ruled'));
 var t=el('div','ptab');var h=el('div','pr ph','<span>اليوم</span>'+PR.map(function(p){return '<span>'+p+'</span>'}).join(''));t.appendChild(h);
 for(var d=r[0];d<=r[1];d++){var row=el('div','pr','<span>'+d+'</span>');PR.forEach(function(p,q){var cb=el('span','cb');toggle(cb,'pr'+d+'_'+q);row.appendChild(cb)});t.appendChild(row)}
 b.appendChild(t);var c=el('div','card','<span class="pill">ملاحظات</span>');c.appendChild(ta('pr_n'+pi,3));b.appendChild(c);b.appendChild(el('div','sub','اللهم اجعلنا من المحافظين على الصلاة في أوقاتها'));foot(b)});
/* الإنجازات الشهرية */
b=sheet('ach','صفحة الإنجازات الشهرية','الإنجازات','صفحة الإنجازات الشهرية');b.appendChild(el('div','sub','كل شهر خطوة نحو ختم كتاب الله'));b.appendChild(el('div','banner','قال تعالى: { وَإِنَّهُ لَحِفْظٌ عَلَى كِتَابٍ مُكْرَمٍ }'));
['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'].forEach(function(m,i){var c=el('div','card','<span class="pill">'+m+'</span>');[['ماحفظته:','a'],['المراجعة:','b'],['أبرز آية أثرت في:','c'],['ملاحظات:','d']].forEach(function(x){c.appendChild(el('div','lbl',x[0]));c.appendChild(inp('ac'+i+x[1]))});b.appendChild(c)});
c=el('div','card','<span class="pill">إنجازاتي لهذا العام</span>');[['أجزاء تم حفظها:','ay0','number'],['مراجعة كاملة',null],['عدد الختمات:','ay2','number'],['أبرز إنجاز أشعر بالفخر به:','ay3','text']].forEach(function(x,i){var g=el('div','goal','<span class="box"></span><span>'+x[0]+'</span>');toggle(g,'ayc'+i);c.appendChild(g);if(x[1])c.appendChild(inp(x[1],'ruled','',x[2]))});b.appendChild(c);
c=el('div','card','<span class="pill">أكثر سورة أثرت فيّ هذا العام</span>');c.appendChild(ta('ay4',2));b.appendChild(c);
c=el('div','card','<span class="pill">تاريخ ختم القرآن</span>');c.appendChild(inp('ay5','ruled','','date'));b.appendChild(c);
b.appendChild(el('div','card','<span class="pill">دعاء أستودعه الله دائما</span><div class="hint">اللهم اجعل القرآن ربيع قلبي ونور صدري وجلاء حزني وذهاب همي</div>'));foot(b);
/* الخطة الشهرية */
for(var m=1;m<=12;m++)(function(m){var b=sheet('mp'+m,'خطة الشهر ومراجعته',m==1?'الخطة الشهرية':null,m==1?'خطة الشهر ومراجعته (12 صفحة)':null);b.appendChild(el('div','sub','لحفظ القرآن الكريم'));b.appendChild(el('div','lbl','الشهر :'));b.appendChild(inp('mp'+m+'_m'));
 [['هدف الحفظ','a'],['هدف المراجعة','b'],['ما تحقق','c'],['ملاحظات','d']].forEach(function(x){var c=el('div','card','<span class="pill">'+x[0]+'</span>');c.appendChild(ta('mp'+m+x[1],3));b.appendChild(c)});foot(b)})(m);
/* سجل الأخطاء */
b=sheet('err','سجل الأخطاء والمتشابهات','الأخطاء','سجل الأخطاء والمتشابهات');b.appendChild(el('div','sub','لحفظ القرآن الكريم'));b.appendChild(el('div','banner','آيات تحتاج مراجعة'));
for(var e=1;e<=12;e++)(function(e){var k='er'+e+'_',c=el('div','card','<span class="pill">'+e+'</span>');var ch=el('span','chip','تمت المراجعة');ch.style.float='left';toggle(ch,k+'ok');c.appendChild(ch);
 [['الآية أو الموضع','a'],['الخطأ أو الآية المتشابهة','b'],['الصواب أو الفرق بينهما','c']].forEach(function(x){c.appendChild(el('div','lbl',x[0]));c.appendChild(inp(k+x[1]))});c.appendChild(el('div','lbl','التاريخ'));c.appendChild(inp(k+'d','ruled','','date'));b.appendChild(c)})(e);
c=el('div','card','<span class="pill">ملاحظات</span>');c.appendChild(ta('err_n',3));b.appendChild(c);foot(b);
/* متابعة المراجعة */
b=sheet('rev','صفحة متابعة المراجعة','المراجعة','صفحة متابعة المراجعة');b.appendChild(el('div','sub','{ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا }'));b.appendChild(el('div','banner','الاستمرار في المراجعة .. سر الحفظ المتقن'));
for(var e=1;e<=11;e++)(function(e){var k='rv'+e+'_',c=el('div','card','<span class="pill">'+e+'</span>');c.appendChild(el('div','lbl','المقطع المحفوظ (السورة / من - إلى)'));c.appendChild(inp(k+'a'));
 var r=el('div','row2');[['تاريخ الحفظ','b','date'],['عدد الآيات','c','number']].forEach(function(x){var w=el('div');w.appendChild(el('div','lbl',x[0]));w.appendChild(inp(k+x[1],'ruled','',x[2]));r.appendChild(w)});c.appendChild(r);
 c.appendChild(el('div','lbl','تاريخ المراجعة'));var cs=el('div','cks');['اليوم','الأسبوع','3 أشهر','6 أشهر'].forEach(function(t,q){var ch=el('span','chip',t);toggle(ch,k+'r'+q);cs.appendChild(ch)});c.appendChild(cs);c.appendChild(el('div','lbl','ملاحظات'));c.appendChild(inp(k+'n'));b.appendChild(c)})(e);
c=el('div','card','<span class="pill">إنجازاتي في المراجعة</span>');c.appendChild(el('div','lbl','عدد المقاطع المحفوظة:'));c.appendChild(inp('rv_t1','ruled','','number'));c.appendChild(el('div','lbl','عدد المقاطع التي تمت مراجعتها:'));c.appendChild(inp('rv_t2','ruled','','number'));c.appendChild(el('div','lbl','نسبة الالتزام بالمراجعة: %'));var se=el('select','ruled');for(var v=-1;v<=10;v++){var op=el('option',null,v<0?'—':(v*10));op.value=v<0?'':v*10;se.appendChild(op)}se.value=S.rv_t3||'';se.onchange=function(){S.rv_t3=se.value;save()};c.appendChild(se);b.appendChild(c);
c=el('div','card','<span class="pill">ملاحظات عامة</span>');c.appendChild(ta('rv_n',3));b.appendChild(c);
b.appendChild(el('div','card','<span class="pill">مفتاح المتابعة</span><div class="hint">✓ تمت المراجعة</div><div class="hint">○ لم تتم بعد</div><div class="hint">☆ تحتاج لمراجعة إضافية</div>'));b.appendChild(el('div','sub','المراجعة اليوم .. حفظ يدوم عمرًا'));foot(b);
/* إنجاز الختمة */
b=sheet('khatm','إنجاز الختمة','الختمة','إنجاز الختمة');b.appendChild(el('div','sub','لحفظ القرآن الكريم'));b.appendChild(el('div','banner','ختمة بإذن الله'));
field(b,'الاسم','kh0');b.appendChild(el('div','lbl','تاريخ بداية الرحلة'));b.appendChild(inp('kh1','ruled','','date'));b.appendChild(el('div','lbl','تاريخ الختم'));b.appendChild(inp('kh2','ruled','','date'));field(b,'أكثر سورة أثرت في','kh3');
c=el('div','card','<span class="pill">دعاء أود أن أقوله عند الختم</span>');c.appendChild(ta('kh4',3));b.appendChild(c);b.appendChild(el('div','sub','اللهم اجعل القرآن ربيع قلبي، ونور صدري، وجلاء حزني، وذهاب همي'));
c=el('div','card','<span class="pill">ملاحظات</span>');c.appendChild(ta('kh5',3));b.appendChild(c);foot(b);
var bk=el('img','cover');bk.src=IMG.back;bk.alt='';bk.id='backc';app.appendChild(bk);
/* ترتيب الصفحات */
(function(){var ord=['niyyah','goals','adhm','adhe','pray1','pray2','board','ach'],i;for(i=1;i<=12;i++)ord.push('mp'+i);for(i=1;i<=10;i++)ord.push('yr'+i);for(i=1;i<=31;i++)ord.push('day'+i);ord.push('err','rev');for(i=1;i<=30;i++)ord.push('juz'+i);ord.push('khatm');
 ord.forEach(function(id){app.appendChild(document.getElementById(id))});app.appendChild(bk);var pos={};ord.forEach(function(id,n){pos[id]=n});pos.top=-1;pos.idx=-0.5;var f=function(a,b){return pos[a[0]]-pos[b[0]]};NAV.sort(f);IDX.sort(f)})();
/* index */
IDX.forEach(function(x){var a=el('a',null,x[1]);a.href='#'+x[0];gi.appendChild(a)});
var tl=el('div','nav2');var rb=el('button','btn danger','إعادة تعيين كل الدفتر'),tt;rb.onclick=function(){if(rb.classList.contains('arm')){S={};localStorage.removeItem(KEY);location.reload();return}rb.classList.add('arm');rb.textContent='اضغطي مرة أخرى للتأكيد';tt=setTimeout(function(){rb.classList.remove('arm');rb.textContent='إعادة تعيين كل الدفتر'},3500)};tl.appendChild(rb);app.appendChild(tl);
var nav=el('nav');NAV.forEach(function(x){var a=el('a',null,x[1]);a.href='#'+x[0];nav.appendChild(a)});document.body.appendChild(nav);
})();
