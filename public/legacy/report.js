/* BIZEASE SOLUTIONS - calculator report (A4 PDF, downloaded directly in the browser).
   Reads the inputs, results and schedules that are on screen and draws them with pdf-lib. */
(function(){
var P=window.PDFLib,W=595.28,H=841.89,M=40,CW=W-2*M,TOP=100,BOT=64;
function rgb(h){return P.rgb(parseInt(h.substr(1,2),16)/255,parseInt(h.substr(3,2),16)/255,parseInt(h.substr(5,2),16)/255)}
var BR=rgb("#173f2b"),GD=rgb("#c9a35a"),INK=rgb("#14251b"),MU=rgb("#5a6a5e"),LN=rgb("#e0d5ba"),CR=rgb("#f4eddc"),ZB=rgb("#fbf7ec"),HL=rgb("#f6e7c3"),WH=rgb("#ffffff");
function S(t){return String(t==null?"":t).replace(/[–—−]/g,"-").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/…/g,"...").replace(/→/g,"->").replace(/≈/g,"~").replace(/×/g,"x").replace(/[   ]/g," ").replace(/\s+/g," ").replace(/[^\x20-\x7E\xA3\xA7\xB7€]/g,"").trim()}
function tx(el){return S(el?el.textContent:"")}
function wrap(t,f,sz,mw){if(!t)return[""];var out=[],ws=t.split(" "),cur="";
ws.forEach(function(w){while(f.widthOfTextAtSize(w,sz)>mw){var k=w.length;while(k>1&&f.widthOfTextAtSize(w.slice(0,k),sz)>mw)k--;if(cur){out.push(cur);cur=""}out.push(w.slice(0,k));w=w.slice(k)}
var n=cur?cur+" "+w:w;if(f.widthOfTextAtSize(n,sz)<=mw)cur=n;else{if(cur)out.push(cur);cur=w}});if(cur||!out.length)out.push(cur);return out}
function num(v){var n=Number(v);return isFinite(n)&&v!==""?n.toLocaleString("en-US",{maximumFractionDigits:6}):v}

/* ---------- read what is on screen ---------- */
function tableOf(t){var rows=[].slice.call(t.querySelectorAll("tr")).map(function(tr){var cells=[].slice.call(tr.children).map(tx);return{c:cells,th:tr.children[0]&&tr.children[0].tagName==="TH",sel:tr.classList.contains("sel"),big:!!tr.querySelector("td.big,th.big"),allth:[].every.call(tr.children,function(c){return c.tagName==="TH"})}});
var head=null;if(rows.length&&rows[0].allth&&rows[0].c.length>2){head=rows.shift().c}return{head:head,rows:rows}}
function collect(btn){var card=btn.closest(".c"),two=card.parentElement,first=two.children[0],panel=two.parentElement,tax=panel.id==="tc";
var d={title:tx(first.querySelector("h3")),kind:tax?"Tax Calculator":"Financial Calculator",desc:tx(first.querySelector("p")),id:"",inputs:[],resT:tx(card.querySelector("h3")),res:[],notes:[],extras:[]};
[].forEach.call(first.querySelectorAll("label"),function(l){var f=l.nextElementSibling;if(!f||!/^(INPUT|SELECT)$/.test(f.tagName))f=l.parentElement.querySelector("input,select");if(!f)return;var v=f.tagName==="SELECT"?(f.selectedOptions[0]?f.selectedOptions[0].text:""):(f.type==="number"?num(f.value):f.value);d.inputs.push([tx(l),S(v)])});
var rt=card.querySelector("table");if(rt)d.res=tableOf(rt).rows;
[].forEach.call(panel.querySelectorAll(".note"),function(n){if(n.id==="hbnote"||n.closest("#tx,#fx"))return;var t=tx(n);if(t&&d.notes.indexOf(t)<0)d.notes.push(t)});
[].forEach.call(panel.querySelectorAll("#tx>.c,#fx>.c"),function(c){var e={title:tx(c.querySelector("h3")),desc:"",tables:[],note:""},p=c.querySelector("p:not(.note)");if(p)e.desc=tx(p);var nt=c.querySelector(".note");if(nt)e.note=tx(nt);
var lsw=c.classList.contains("lsw");if(lsw){var y=c.querySelector('[data-lsv="y"] table'),m=c.querySelector('[data-lsv="m"] table');if(y)e.tables.push({t:"Year-by-year summary",d:tableOf(y)});if(m)e.tables.push({t:"Month-by-month schedule",d:tableOf(m)});e.title=tx(c.querySelector("h3")).replace(/\s*\(.*\)\s*$/,"")||"Repayment schedule";e.desc=(tx(c.querySelector("h3")).match(/\(([^)]*)\)\s*$/)||[0,""])[1]}
else[].forEach.call(c.querySelectorAll("table"),function(t){e.tables.push({t:"",d:tableOf(t)})});
if(e.tables.length)d.extras.push(e)});
var hp=document.getElementById("hbp"),cid=hp&&hp.dataset.cid;d.id=cid?cid:(d.title||"calc").replace(/[^a-z0-9]+/gi,"").slice(0,8);return d}

/* ---------- draw ---------- */
async function build(d){
var doc=await P.PDFDocument.create(),F=await doc.embedFont(P.StandardFonts.Helvetica),B=await doc.embedFont(P.StandardFonts.HelveticaBold),O=await doc.embedFont(P.StandardFonts.HelveticaOblique),logo=null,la=1;
try{var r=await fetch("/logo.png");if(r.ok){logo=await doc.embedPng(await r.arrayBuffer());la=logo.width/logo.height}}catch(e){}
var now=new Date(),tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var p2=function(n){return(n<10?"0":"")+n},stamp=now.getFullYear()+""+p2(now.getMonth()+1)+p2(now.getDate()),
dtx=S(now.toLocaleString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"})+(tz?" ("+tz+")":"")),
dshort=S(now.toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})),
ref="BZ-"+stamp+"-"+p2(now.getHours())+p2(now.getMinutes())+"-"+S(d.id).toUpperCase().slice(0,6),
pg,y=0;
function T(s,x,yy,f,sz,c){pg.drawText(s,{x:x,y:H-yy,size:sz,font:f,color:c})}
function TR(s,xr,yy,f,sz,c){T(s,xr-f.widthOfTextAtSize(s,sz),yy,f,sz,c)}
function header(){if(logo){var lh=44;pg.drawImage(logo,{x:M,y:H-26-lh,width:lh*la,height:lh})}var tx0=M+(logo?44*la+10:0);
T("BIZEASE SOLUTIONS",tx0,46,B,16,BR);T("Business Consultants  |  Islamabad, Pakistan",tx0,60,F,8,MU);
TR("Calculation Report",W-M,42,B,11,BR);TR(dshort,W-M,56,F,8,MU);
pg.drawLine({start:{x:M,y:H-76},end:{x:W-M,y:H-76},thickness:2,color:GD});pg.drawLine({start:{x:M,y:H-79},end:{x:W-M,y:H-79},thickness:.5,color:BR})}
function newPage(){pg=doc.addPage([W,H]);header();y=TOP}
function need(h){if(y+h>H-BOT)newPage()}
function heading(t){y+=6;need(52);pg.drawRectangle({x:M,y:H-(y+13),width:4,height:16,color:GD});T(S(t),M+11,y+10,B,12,BR);y+=26}
function para(t,o){o=o||{};var sz=o.sz||8.8,f=o.f||F,c=o.c||MU,lines=wrap(S(t),f,sz,CW-(o.ind||0)),lh=sz*1.42;
lines.forEach(function(l,i){need(lh+2);if(o.bul&&i===0)pg.drawRectangle({x:M+1,y:H-(y+sz-1),width:3.2,height:3.2,color:GD});T(l,M+(o.ind||0),y+sz,f,sz,c);y+=lh});y+=o.gap==null?4:o.gap}
function table(o){var sz=o.sz||8.8,pd=5,xs=[],a=M;o.w.forEach(function(f){xs.push(a);a+=f*CW});
function rowH(cells,f,s){var mx=1;cells.forEach(function(c,i){var n=wrap(S(c),f,s,o.w[i]*CW-2*pd).length;if(n>mx)mx=n});return{h:mx*s*1.3+2*pd-1,lh:s*1.3}}
function drawRow(cells,st){var f=st.f||F,s=st.sz||sz,m=rowH(cells,f,s);
if(st.fill)pg.drawRectangle({x:M,y:H-(y+m.h),width:CW,height:m.h,color:st.fill});
pg.drawLine({start:{x:M,y:H-(y+m.h)},end:{x:M+CW,y:H-(y+m.h)},thickness:.4,color:st.head?BR:LN});
cells.forEach(function(c,i){var ls=wrap(S(c),f,s,o.w[i]*CW-2*pd),cf=(o.bold&&o.bold[i]&&!st.head)?B:f;ls.forEach(function(l,k){var yy=y+pd+k*m.lh+s,wd=cf.widthOfTextAtSize(l,s);
var right=(o.al&&o.al[i]==="r");T(l,right?xs[i]+o.w[i]*CW-pd-wd:xs[i]+pd,yy,cf,s,st.c||INK)})});y+=m.h;return m.h}
function head(){if(o.head)drawRow(o.head,{f:B,fill:BR,c:WH,head:1,sz:sz-.4})}
if(o.box){var tot=0;o.rows.forEach(function(r){tot+=rowH(r.c,F,sz).h});need(tot+4);pg.drawRectangle({x:M,y:H-(y+tot),width:CW,height:tot,color:CR,borderColor:LN,borderWidth:.6})}
var hh=o.head?rowH(o.head,B,sz).h:0;need(hh+(o.rows[0]?rowH(o.rows[0].c,F,sz).h:0)+2);head();
o.rows.forEach(function(r,i){var big=r.big,s=big?sz+2.4:sz,f=(r.bold||big||r.sel||r.th)?B:F,h=rowH(r.c,f,s).h;if(y+h>H-BOT){newPage();head()}
drawRow(r.c,{f:f,sz:s,fill:o.box?null:(r.sel||big?HL:(i%2?ZB:null)),c:big?BR:INK})});y+=8}
function al(n,kv){var a=[];for(var i=0;i<n;i++)a.push(i===0?"l":"r");return a}
function widths(n){if(n===2)return[.58,.42];if(n===3)return[.4,.3,.3];var f=n>=6?.2:.24,r=(1-f)/(n-1),w=[f];for(var i=1;i<n;i++)w.push(r);return w}

newPage();
T(S(d.kind),M,y+8,B,9,GD);y+=22;
var tl=wrap(S(d.title),B,21,CW);tl.forEach(function(l){T(l,M,y+19,B,21,INK);y+=26});y+=4;
table({w:[.22,.78],bold:[1,0],box:1,sz:8.6,rows:[{c:["Report reference",ref]},{c:["Generated",dtx]},{c:["Prepared by","BIZEASE SOLUTIONS, Islamabad, Pakistan"]},{c:["Source","BIZEASE SOLUTIONS online calculators - "+"https://www.bizeasesolutions.online"+S(location.pathname)]}]});
if(d.inputs.length){heading("Your inputs");table({w:[.5,.5],al:["l","r"],head:["Input","Value"],rows:d.inputs.map(function(r){return{c:r}})})}
if(d.res.length){heading(d.resT.replace(/^Result\s*/,"Result "));table({w:[.58,.42],al:["l","r"],rows:d.res.map(function(r){return{c:r.c,big:r.big}})})}
d.extras.forEach(function(e){heading(e.title);if(e.desc&&e.desc!==e.title)para(e.desc);e.tables.forEach(function(t){if(t.t){need(70);T(S(t.t),M,y+9,B,9.5,INK);y+=16}var n=t.d.head?t.d.head.length:(t.d.rows[0]?t.d.rows[0].c.length:2);table({w:widths(n),al:al(n),head:t.d.head,sz:n>=6?8:8.6,rows:t.d.rows})});if(e.note)para(e.note,{sz:8,f:O})});
heading("Source, basis and assumptions");
para("Source: BIZEASE SOLUTIONS online calculators (www.bizeasesolutions.online). The figures above are calculated from the values you entered, using the rates, slabs and formulas built into this calculator.",{bul:1,ind:12});
if(d.desc)para(d.desc,{bul:1,ind:12});
d.notes.forEach(function(n){para(n,{bul:1,ind:12})});
heading("Important");
para("This report is an estimate for planning and record keeping. It is not tax, legal, accounting or financial advice. Rates, slabs, deadlines and lender terms change, and individual circumstances differ. Please confirm the figures with the relevant authority, your lender or a qualified adviser before you file, borrow or invest.",{sz:8.4});
need(74);y+=6;pg.drawRectangle({x:M,y:H-(y+58),width:CW,height:58,color:BR});pg.drawRectangle({x:M,y:H-(y+58),width:5,height:58,color:GD});
T("Need a precise computation or filing support?",M+18,y+22,B,11,WH);T("BIZEASE SOLUTIONS  |  info@bizeasesolutions.online  |  www.bizeasesolutions.online/contact/",M+18,y+40,F,8.6,rgb("#e9dcb8"));y+=70;
var pages=doc.getPages();pages.forEach(function(p,i){p.drawLine({start:{x:M,y:44},end:{x:W-M,y:44},thickness:.6,color:GD});
p.drawText("BIZEASE SOLUTIONS  |  info@bizeasesolutions.online  |  www.bizeasesolutions.online  |  Islamabad, Pakistan",{x:M,y:31,size:7.6,font:F,color:MU});
p.drawText("Estimate only. Not tax, legal or financial advice. Reference "+ref,{x:M,y:21,size:7,font:F,color:MU});
var pt="Page "+(i+1)+" of "+pages.length;p.drawText(pt,{x:W-M-B.widthOfTextAtSize(pt,8.5),y:31,size:8.5,font:B,color:BR})});
doc.setTitle(S(d.title)+" - BIZEASE SOLUTIONS");doc.setAuthor("BIZEASE SOLUTIONS");doc.setSubject("Calculation report "+ref);doc.setCreator("BIZEASE SOLUTIONS calculators");doc.setProducer("BIZEASE SOLUTIONS");
var bytes=await doc.save(),slug=S(d.title).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48);
return{bytes:bytes,name:"BIZEASE-"+slug+"-"+now.getFullYear()+"-"+p2(now.getMonth()+1)+"-"+p2(now.getDate())+".pdf"}}

window.BZReportBuild=function(btn){return build(collect(btn))};
window.BZReport=function(btn){return build(collect(btn)).then(function(r){var b=new Blob([r.bytes],{type:"application/pdf"}),u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=r.name;a.rel="noopener";document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},4000)})};
})();
