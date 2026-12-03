(function(){'use strict';
var KEY=(window.CFG&&CFG.key)||'hifz-v1',S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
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
/* index */
IDX.forEach(function(x){var a=el('a',null,x[1]);a.href='#'+x[0];gi.appendChild(a)});
var tl=el('div','nav2');var rb=el('button','btn danger','إعادة تعيين كل الدفتر'),tt;rb.onclick=function(){if(rb.classList.contains('arm')){S={};localStorage.removeItem(KEY);location.reload();return}rb.classList.add('arm');rb.textContent='اضغطي مرة أخرى للتأكيد';tt=setTimeout(function(){rb.classList.remove('arm');rb.textContent='إعادة تعيين كل الدفتر'},3500)};tl.appendChild(rb);app.appendChild(tl);
var nav=el('nav');NAV.forEach(function(x){var a=el('a',null,x[1]);a.href='#'+x[0];nav.appendChild(a)});document.body.appendChild(nav);
})();
