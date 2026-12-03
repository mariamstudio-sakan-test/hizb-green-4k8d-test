(function(){'use strict';
var KEY=(window.CFG&&CFG.key)||'hizb-native-v1',S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
var H=S.h||(S.h={});
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var app=document.getElementById('app'),NAV=[],st=null;
function save(){clearTimeout(st);st=setTimeout(flush,250)}
function flush(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
var U=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر'],U2=['','الحادي','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع'],T10=['','','العشرون','الثلاثون','الأربعون','الخمسون','الستون'];
function ord(n){if(n<=10)return U[n-1];if(n==11)return 'الحادي عشر';if(n==12)return 'الثاني عشر';if(n<20)return U[n-11]+' عشر';if(n%10==0)return T10[n/10];return U2[n%10]+' و'+T10[Math.floor(n/10)]}
var TH=U.slice(0,8),COL=['#cfdcb8','#ecd6a4','#c6d9e6','#efc5c0'];
function sheet(id,title,nav){var s=el('section','sheet');s.id=id;var i=el('div','inner');if(title)i.appendChild(el('h2',null,title));var b=el('div');i.appendChild(b);s.appendChild(i);app.appendChild(s);if(nav)NAV.push([id,nav]);return b}
function foot(b){b.appendChild(el('div','foot','مريم رضا'))}
var cv;if(IMG.cover){cv=el('img','cover');cv.src=IMG.cover;cv.alt=''}else{cv=el('div','cn','<div class="cn1">دفتر رحلة</div><div class="cn2">حفظ وتثبيت الأحزاب</div><div class="cn3">توفّني مسلماً وألحقني بالصالحين</div><div class="cn4">مريم رضا</div>')}cv.id='top';app.appendChild(cv);NAV.push(['top','الغلاف']);
/* index */
var bi=sheet('idx','الفهرس','الفهرس'),g=el('div','grid'),g2=el('div','grid g2');
bi.appendChild(el('div','lbl','الأحزاب'));bi.appendChild(g);bi.appendChild(el('div','lbl','صفحات الدفتر'));bi.appendChild(g2);
bi.appendChild(el('div','foot','الرقم المظلّل بالذهبي = حزب بدأتِه، والأخضر الغامق = حزب مكتمل'));
function lnk(p,t,h){var a=el('a',null,t);a.href='#'+h;p.appendChild(a)}
/* info */
var bf=sheet('info','بيانات الدفتر','البيانات');
[['name','الاسم:'],['date','تاريخ بداية الحفظ:']].forEach(function(f){bf.appendChild(el('div','lbl',f[1]));var i=el('input','ruled');i.type=f[0]=='date'?'date':'text';i.value=S[f[0]]||'';i.oninput=function(){S[f[0]]=i.value;save()};bf.appendChild(i)});foot(bf);
/* heart */
var bh=sheet('heart','خريطة السور','الخريطة');
var hw=el('div','hw'),him=el('img',null);him.src=IMG.heart;him.alt='';hw.appendChild(him);bh.appendChild(hw);
var pal=el('div','pal');bh.appendChild(pal);bh.appendChild(el('div','foot','اختاري لوناً ثم اضغطي على السورة لتلوينها، واضغطي مرة أخرى بنفس اللون لمسحه'));
(function(){var COLS=[[240,120,150],[232,90,90],[245,170,90],[240,210,90],[120,190,120],[100,170,220],[170,130,210]],sel=0;
 COLS.forEach(function(c,i){var b=el('button',i==0?'sel':'');b.style.background='rgb('+c.join(',')+')';b.onclick=function(){sel=i;[].forEach.call(pal.children,function(x,j){x.className=j==i?'sel':''})};pal.appendChild(b)});
 function init(){var W=him.naturalWidth,Hh=him.naturalHeight;if(!W)return;
  var sc=document.createElement('canvas');sc.width=W;sc.height=Hh;var sx=sc.getContext('2d');sx.drawImage(him,0,0);var d=sx.getImageData(0,0,W,Hh).data;var light=new Uint8Array(W*Hh);
  for(var i=0;i<W*Hh;i++){var r=d[i*4],g=d[i*4+1],b=d[i*4+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);light[i]=(mn>185&&mx-mn<40)?1:0}
  var cv=document.createElement('canvas');cv.width=W;cv.height=Hh;cv.className='hc';hw.appendChild(cv);var cx=cv.getContext('2d'),out=cx.createImageData(W,Hh);
  function region(x,y){var s=y*W+x;if(!light[s]){var f=-1;for(var R=1;R<=6&&f<0;R++)for(var dy=-R;dy<=R&&f<0;dy++)for(var dx=-R;dx<=R;dx++){var xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<Hh&&light[yy*W+xx]){f=yy*W+xx;break}}if(f<0)return null;s=f}
   var seen=new Uint8Array(W*Hh),stk=[s],px=[];seen[s]=1;
   while(stk.length){var p=stk.pop();px.push(p);if(px.length>14000)return null;var X=p%W;
    if(X>0&&light[p-1]&&!seen[p-1]){seen[p-1]=1;stk.push(p-1)}if(X<W-1&&light[p+1]&&!seen[p+1]){seen[p+1]=1;stk.push(p+1)}
    if(p>=W&&light[p-W]&&!seen[p-W]){seen[p-W]=1;stk.push(p-W)}if(p<W*Hh-W&&light[p+W]&&!seen[p+W]){seen[p+W]=1;stk.push(p+W)}}
   return px.length<60?null:px}
  var keys=S.heart||(S.heart=[]);
  function paintR(px,on,ci){var m=new Uint8Array(W*Hh);px.forEach(function(p){m[p]=1});for(var pass=0;pass<3;pass++){var add=[];px.forEach(function(p){[p-1,p+1,p-W,p+W].forEach(function(q){if(q>=0&&q<W*Hh&&!m[q]&&(d[q*4]+d[q*4+1]+d[q*4+2])/3>110){m[q]=1;add.push(q)}})});px=px.concat(add)}
   px.forEach(function(p){var o=p*4;if(on){var cc=COLS[ci||0];out.data[o]=cc[0];out.data[o+1]=cc[1];out.data[o+2]=cc[2];out.data[o+3]=255}else out.data[o+3]=0});cx.putImageData(out,0,0)}
  keys.forEach(function(k){var r=region(k[0]%W,(k[0]-k[0]%W)/W);if(r)paintR(r,true,k[1])});
  cv.onclick=function(e){var b=cv.getBoundingClientRect(),x=Math.floor((e.clientX-b.left)/b.width*W),y=Math.floor((e.clientY-b.top)/b.height*Hh),r=region(x,y);if(!r)return;
   var key=r.reduce(function(a,b){return a<b?a:b}),i=-1;keys.forEach(function(e,j){if(e[0]==key)i=j});
   if(i>=0&&keys[i][1]==sel){keys.splice(i,1);paintR(r,false)}else{if(i>=0)keys[i][1]=sel;else keys.push([key,sel]);paintR(r,true,sel)}save()}};
 if(him.complete)init();else him.onload=init})();
/* hizb sheets: lazy circles, one delegated listener */
var PB=[],PT=[],IDX=[];
function hizb(n){var b=sheet('h'+n,'تثبيت الحزب: '+ord(n),null);b.parentNode.parentNode.classList.add('hz');
 var pr=el('div','prow','<div class="bar"><b></b></div><span dir="ltr">0 / 248</span>');b.appendChild(pr);PB[n]=pr.firstChild.firstChild;PT[n]=pr.lastChild;
 var body=el('div','hb');b.appendChild(body);body.dataset.n=n;
 var nv=el('div','nav2');if(n>1)lnk(nv,'‹ الحزب السابق','h'+(n-1));lnk(nv,'الفهرس','idx');if(n<60)lnk(nv,'الحزب التالي ›','h'+(n+1));[].forEach.call(nv.children,function(a){a.className='btn'});b.appendChild(nv);foot(b);return body}
function build(body){if(body.dataset.d)return;body.dataset.d=1;var n=+body.dataset.n,a=H[n]||'',h='';
 function c(i){return '<i class="ck'+(a.charAt(i)=='1'?' on':'')+'" data-i="'+i+'"></i>'}
 for(var t=0;t<8;t++){h+='<div class="tm"><span class="pill" style="background:'+COL[t%4]+'">الثمن '+TH[t]+'</span><div class="dots">';for(var j=0;j<30;j++)h+=c(t*30+j);h+='</div></div>'}
 h+='<div class="tm rep"><span class="pill">تكرار الحزب:</span><div class="dots">';for(var j=0;j<8;j++)h+=c(240+j);h+='</div></div>';body.innerHTML=h}
var bodies=[];for(var n=1;n<=60;n++)bodies[n]=hizb(n);
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){build(e.target);io.unobserve(e.target)}})},{rootMargin:'1800px 0px'}):null;
bodies.forEach(function(b){if(io)io.observe(b);else build(b)});
function cnt(n){var s=H[n]||'',c=0;for(var i=0;i<s.length;i++)if(s.charAt(i)=='1')c++;return c}
function show(n){var c=cnt(n);PB[n].style.width=(c/248*100)+'%';PT[n].textContent=c+' / 248';var a=IDX[n];if(a)a.className=c>=248?'d':(c>0?'p':'')}
function tog(e){var t=e.target;if(!t.classList||!t.classList.contains('ck'))return;var body=t.parentNode.parentNode.parentNode;if(!body.dataset.n)body=t.closest('.hb');var n=+body.dataset.n,i=+t.dataset.i,s=H[n]||new Array(249).join('0');
 var on=!t.classList.contains('on');t.classList.toggle('on',on);H[n]=s.substr(0,i)+(on?'1':'0')+s.substr(i+1);show(n);save();if(e.cancelable)e.preventDefault()}
app.addEventListener('pointerdown',tog);
/* drag-paint with mouse */
var pv=null;app.addEventListener('pointerdown',function(e){if(e.pointerType=='mouse'&&e.target.classList&&e.target.classList.contains('ck'))pv=e.target.classList.contains('on')});
document.addEventListener('pointermove',function(e){if(pv===null||e.pointerType!='mouse')return;var t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.classList&&t.classList.contains('ck')&&t.classList.contains('on')!==pv)tog({target:t,cancelable:false})});
document.addEventListener('pointerup',function(){pv=null});
/* wuqufat */
var WQ=[['السورة:',1],['آية وقفت معايا:',3],['خاطرتي عنها:',4],['حاجة أطبّقها في حياتي:',2]];
for(var w=1;w<=10;w++)(function(w){var b=sheet('w'+w,'وقفات مع السورة',null);b.appendChild(el('div','wn',w+' / 10'));
 WQ.forEach(function(q,qi){b.appendChild(el('div','lbl',q[0]));var k='w'+w+'_'+qi;if(q[1]==1){var i=el('input','ruled');i.type='text';i.value=S[k]||'';i.oninput=function(){S[k]=i.value;save()};b.appendChild(i)}else{var t=el('textarea','lines');t.rows=q[1];t.value=S[k]||'';t.oninput=function(){S[k]=t.value;save()};b.appendChild(t)}});foot(b)})(w);
/* khawater */
for(var k=1;k<=5;k++)(function(k){var b=sheet('k'+k,'خواطر',null);b.appendChild(el('div','wn',k+' / 5'));var t=el('textarea','lines big');t.rows=14;var key='k'+k;t.value=S[key]||'';t.oninput=function(){S[key]=t.value;save()};b.appendChild(t);foot(b)})(k);
if(IMG.back){var bk=el('img','cover');bk.src=IMG.back;bk.alt='';bk.id='back';app.appendChild(bk)}
/* reset */
var tl=el('div','nav2');var rb=el('button','btn danger','إعادة تعيين كل الدفتر'),tt;rb.onclick=function(){if(rb.classList.contains('arm')){S={};localStorage.removeItem(KEY);location.reload();return}rb.classList.add('arm');rb.textContent='اضغطي مرة أخرى للتأكيد';tt=setTimeout(function(){rb.classList.remove('arm');rb.textContent='إعادة تعيين كل الدفتر'},3500)};tl.appendChild(rb);app.appendChild(tl);
/* index grids */
for(var n=1;n<=60;n++){var a=el('a',null,n);a.href='#h'+n;g.appendChild(a);IDX[n]=a;show(n)}
[['top','الغلاف'],['info','بيانات الدفتر'],['heart','خريطة السور'],['w1','وقفات'],['k1','خواطر']].concat(IMG.back?[['back','الغلاف الخلفي']]:[]).forEach(function(x){lnk(g2,x[1],x[0])});
[['info','البيانات'],['heart','الخريطة'],['h1','الأحزاب 1–15'],['h16','16–30'],['h31','31–45'],['h46','46–60'],['w1','الوقفات'],['k1','الخواطر']].forEach(function(x){NAV.push(x)});
var nav=el('nav');NAV.forEach(function(x){lnk(nav,x[1],x[0])});document.body.appendChild(nav);
})();
