(function(){'use strict';
var KEY='hizb-green-native-v1',S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var app=document.getElementById('app'),NAV=[];
var U=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر'];
var T10=['','','العشرون','الثلاثون','الأربعون','الخمسون','الستون'];
function ord(n){if(n<=10)return U[n-1];if(n==11)return 'الحادي عشر';if(n==12)return 'الثاني عشر';if(n<20)return U[n-11].replace('ال','ال')+' عشر';
 if(n%10==0)return T10[n/10];var u=n%10,t=Math.floor(n/10);var un=['','الحادي','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع'][u];return un+' و'+T10[t]}
var TH=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'],COL=['#cfdcb8','#ecd6a4','#c6d9e6','#efc5c0'];
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}stats()}
var paint=null;
function paintable(n,set,get){n.addEventListener('pointerdown',function(e){var v=!get();paint={v:v,pt:e.pointerType};set(v);n.classList.toggle('on',v);n._set=set;if(e.pointerType!=='touch'){try{n.releasePointerCapture(e.pointerId)}catch(x){}}});n._set=set}
document.addEventListener('pointermove',function(e){if(!paint||paint.pt==='touch')return;var n=document.elementFromPoint(e.clientX,e.clientY);if(n&&n.classList&&n.classList.contains('ck')&&n._set&&n.classList.contains('on')!==paint.v){n._set(paint.v);n.classList.toggle('on',paint.v)}});
['pointerup','pointercancel'].forEach(function(v){document.addEventListener(v,function(){paint=null})});
function sheet(id,title,nav){var s=el('section','sheet');s.id=id;var i=el('div','inner');i.appendChild(el('h2',null,title));var b=el('div');i.appendChild(b);s.appendChild(i);app.appendChild(s);if(nav)NAV.push([id,nav]);return b}
var cv=el('img','cover');cv.src=IMG.cover;cv.alt='دفتر حفظ وتثبيت الأحزاب';cv.id='top';app.appendChild(cv);NAV.push(['top','الغلاف']);
/* index */
var bi=sheet('idx','الفهرس','الفهرس');
var g=el('div','grid');bi.appendChild(g);
bi.appendChild(el('div','foot','اضغطي على رقم الحزب للانتقال إليه. الدائرة الخضراء المعبّأة = حزب مكتمل'));
/* hizb sheets */
function hizb(n){var b=sheet('h'+n,'تثبيت الحزب: '+ord(n),null),a=S['h'+n]||(S['h'+n]=[]);
 var pr=el('div','prow','<div class="bar"><b id="pb'+n+'"></b></div><span id="pt'+n+'" dir="ltr">0 / 248</span>');b.appendChild(pr);
 function circ(idx){var c=el('span','ck'+(a.indexOf(idx)>=0?' on':''));c.setAttribute('role','checkbox');
  paintable(c,function(v){var k=a.indexOf(idx);if(v&&k<0)a.push(idx);if(!v&&k>=0)a.splice(k,1);save()},function(){return a.indexOf(idx)>=0});return c}
 TH.forEach(function(t,i){var w=el('div','tm');var p=el('span','pill','الثمن '+t);p.style.background=COL[i%4];w.appendChild(p);var d=el('div','dots');for(var j=0;j<30;j++)d.appendChild(circ(i*30+j));w.appendChild(d);b.appendChild(w)});
 var r=el('div','tm rep');var p=el('span','pill','تكرار الحزب:');p.style.background='#fff';r.appendChild(p);var d=el('div','dots');for(var j=0;j<8;j++)d.appendChild(circ(240+j));r.appendChild(d);b.appendChild(r);
 var nv=el('div','nav2');
 if(n>1)nv.appendChild(el('a','btn','‹ الحزب السابق')).href='#h'+(n-1);
 nv.appendChild(el('a','btn','الفهرس')).href='#idx';
 if(n<60)nv.appendChild(el('a','btn','الحزب التالي ›')).href='#h'+(n+1);
 b.appendChild(nv);b.appendChild(el('div','foot','مريم رضا'))}
for(var n=1;n<=60;n++)hizb(n);
var tl=el('div','nav2');var rb=el('button','btn danger','إعادة تعيين كل الأحزاب');var t;rb.onclick=function(){if(rb.classList.contains('arm')){S={};localStorage.removeItem(KEY);location.reload();return}rb.classList.add('arm');rb.textContent='اضغطي مرة أخرى للتأكيد';t=setTimeout(function(){rb.classList.remove('arm');rb.textContent='إعادة تعيين كل الأحزاب'},3500)};tl.appendChild(rb);app.appendChild(tl);
[['h1','الحزب 1'],['h16','16'],['h31','31'],['h46','46']].forEach(function(x){NAV.push(x)});
NAV[NAV.length-4][1]='الأحزاب 1–15';NAV[NAV.length-3][1]='16–30';NAV[NAV.length-2][1]='31–45';NAV[NAV.length-1][1]='46–60';
var nav=el('nav');NAV.forEach(function(x){var a=el('a',null,x[1]);a.href='#'+x[0];nav.appendChild(a)});document.body.appendChild(nav);
function stats(){for(var n=1;n<=60;n++){var c=(S['h'+n]||[]).length,b=document.getElementById('pb'+n);if(b){b.style.width=Math.round(c/248*100)+'%';document.getElementById('pt'+n).textContent=c+' / 248'}}
 g.innerHTML='';for(var n=1;n<=60;n++){var c=(S['h'+n]||[]).length,a=el('a',c>=248?'d':(c>0?'p':''),n);a.href='#h'+n;g.appendChild(a)}}
stats();
})();
