import {dataset,dist,dbscan,hac,bisect,buckshot} from "./engine.mjs";
const $=id=>document.getElementById(id);
const lessons={
 dbscan:["DBSCAN","אשכול לפי צפיפות; לא צריך לדעת K מראש. מתאים לצורות לא כדוריות ולזיהוי רעש.","ε קטן מדי יוצר רעש; גדול מדי עלול לחבר אשכולות. צפיפויות שונות מקשות על בחירת ε אחד.","איזו נקודה יכולה להרחיב את האשכול?",["Core","Border","Noise"],0,"רק Core מוסיפה שכנים לתור."],
 hac:["HAC","Bottom-up: מתחילים עם אשכול לכל נקודה וממזגים זוגות קרובים. שימושי כשמעוניינים בהיררכיה.","Single = מינימום; Complete = מקסימום; Average = ממוצע כל הזוגות. מיזוג אינו הפיך.","איזה Linkage משתמש בזוג הרחוק ביותר?",["Single","Complete","Average"],1,"Complete משתמש במרחק המקסימלי."],
 bisect:["Bisecting K-Means","Top-down: מתחילים עם אשכול אחד ובכל סבב מפצלים אשכול נבחר לשניים.","בוחרים כאן את האשכול בעל SSE הגדול ביותר; מנסים כמה אתחולים ומעדיפים SSE נמוך.","באיזה K משתמשים בכל פיצול פנימי?",["K = 2","K = 3","K = n"],0,"כל פיצול מחלק אשכול אחד לשניים."],
 buckshot:["Buckshot","HAC על דגימה קטנה מספק מרכזי התחלה ל-K-Means על כל הנתונים. מתאים לשיפור אתחול.","פחות נקודות ל-HAC, אבל דגימה עלולה להחמיץ קבוצה קטנה. גרסה זו משתמשת ב-average linkage.","על מה מריצים K-Means אחרי מציאת מרכזי ההתחלה?",["רק על הדגימה","על כל הנתונים","רק על הרעש"],1,"הדגימה משמשת לאתחול; השיוך נעשה לכל הנתונים."]
};
let mode=Object.hasOwn(lessons,location.hash.slice(1))?location.hash.slice(1):"dbscan",P=[],steps=[],i=0,selected=null;
const colors=["#aaa1ff","#55d6bb","#f8a2cb","#f4be6b","#8bc7ff","#cce575","#e19dff","#f49788"];
const color=n=>n===null?"#aeb7ce":n===-1?"#8992a7":colors[(n-1)%colors.length];
const px=x=>45+x*61,py=y=>365-y*61;
const ns="http://www.w3.org/2000/svg";
function add(tag,attrs={},txt=""){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));e.textContent=txt;$("plot").append(e);return e}
function choose(m){mode=m;location.hash=m;rebuild()}
for(const [m,L] of Object.entries(lessons)){const b=document.createElement("button");b.textContent=L[0];b.dataset.mode=m;b.onclick=()=>choose(m);$("modes").append(b)}
function rebuild(){
 const L=lessons[mode];$("what").textContent=L[0];$("why").textContent=L[1];$("cost").textContent=L[2];
 document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mode===mode));
 for(const id of ["epswrap","minwrap"])$(id).hidden=mode!=="dbscan";
 $("kwrap").hidden=mode==="dbscan";$("linkwrap").hidden=mode!=="hac";$("seedwrap").hidden=mode!=="buckshot";
 $("epsval").value=(+$("eps").value).toFixed(1);$("minval").value=$("min").value;
 P=dataset($("data").value);const k=+$("k").value;
 if(mode==="dbscan")steps=dbscan(P,+$("eps").value,+$("min").value);
 else if(mode==="hac"){steps=[];hac(P,P.map((_,j)=>j),k,$("link").value,steps)}
 else if(mode==="bisect")steps=bisect(P,k);
 else steps=buckshot(P,k,+$("seed").value);
 i=0;selected=null;
 $("point").replaceChildren();const opt=document.createElement("option");opt.value="";opt.textContent="הנקודה של השלב";$("point").append(opt);
 P.forEach((p,j)=>{const o=document.createElement("option");o.value=j;o.textContent=p.id;$("point").append(o)});
 $("question").textContent=L[3];$("answers").replaceChildren();$("feedback").textContent="";
 L[4].forEach((a,j)=>{const b=document.createElement("button");b.textContent=a;b.onclick=()=>{$("feedback").textContent=(j===L[5]?"נכון! ":"לא בדיוק. ")+L[6]};$("answers").append(b)});
 render();
}
function render(){
 const s=steps[i],d=mode==="dbscan",focus=selected??s.focus??null,eps=+$("eps").value;
 const N=focus===null?[]:P.map((p,j)=>dist(P[focus],p)<=eps+1e-10?j:-1).filter(j=>j>=0);
 const highlight=d?N:(s.neighbors??[]);
 $("plot").replaceChildren();
 for(let x=0;x<=8;x++){add("line",{x1:px(x),x2:px(x),y1:25,y2:365,stroke:"#293246"});add("text",{x:px(x),y:385,fill:"#b6bfd4","text-anchor":"middle","font-size":12},x)}
 for(let y=0;y<=5;y++){add("line",{x1:45,x2:570,y1:py(y),y2:py(y),stroke:"#293246"});add("text",{x:32,y:py(y)+4,fill:"#b6bfd4","text-anchor":"end","font-size":12},y)}
 add("text",{x:310,y:403,fill:"#b6bfd4","font-size":13},"Feature 1");
 add("text",{x:15,y:190,fill:"#b6bfd4","font-size":13,transform:"rotate(-90 15 190)"},"Feature 2");
 if(d&&focus!==null){const p=P[focus];add("circle",{cx:px(p.x),cy:py(p.y),r:eps*61,fill:"#aa8cff",opacity:.12});add("circle",{cx:px(p.x),cy:py(p.y),r:eps*61,fill:"none",stroke:"#ffe08c","stroke-dasharray":"5 5","stroke-width":2})}
 P.forEach((p,j)=>{
   const x=px(p.x),y=py(p.y),label=s.labels[j],fill=color(label),type=d&&s.visited.includes(j)?s.types[j]:null;
   if(highlight.includes(j)||focus===j)add("circle",{cx:x,cy:y,r:15,fill:"none",stroke:"#ffe08c","stroke-width":2});
   if(type==="border")add("rect",{x:x-6,y:y-6,width:12,height:12,fill,stroke:"#fff","stroke-width":1});
   else if(label===-1)add("path",{d:"M"+(x-6)+","+(y-6)+" l12,12 m0,-12 l-12,12",stroke:fill,"stroke-width":3});
   else add("circle",{cx:x,cy:y,r:type==="core"?8:6,fill,stroke:"#111522","stroke-width":1});
   if(P.length<=10||focus===j)add("text",{x:x+10,y:y-10,fill:"#edf0fa","font-size":12},p.id);
   const hit=add("circle",{cx:x,cy:y,r:14,fill:"transparent",role:"button",tabindex:0,"aria-label":p.id+"; "+(label===null?"unassigned":label===-1?"noise":"cluster "+label)});
   hit.style.cursor="pointer";hit.onclick=()=>{selected=j;$("point").value=j;render()};
   hit.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selected=j;$("point").value=j;render();$("point").focus()}};
 });
 (s.centers??[]).forEach((c,j)=>{const x=px(c.x),y=py(c.y);add("path",{d:"M"+(x-7)+","+(y-7)+" l14,14 m0,-14 l-14,14",stroke:"#ffe08c","stroke-width":3});add("text",{x:x+10,y:y+16,fill:"#ffe08c","font-size":12},"μ"+(j+1))});
 $("legend").textContent=d?"עיגול גדול = Core · ריבוע = Border · X = Noise נוכחי · טבעת צהובה = שכונה. סוג נקודה נחשף בעת הבדיקה.":"צבע = אשכול (המזהים עשויים להשתנות) · X צהוב = מרכז · טבעת צהובה = נקודות השלב.";
 const groups=new Map();s.labels.forEach((n,j)=>{const key=n===null?"Unassigned":n===-1?"Noise":"C"+n;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(P[j].id)});
 $("members").textContent=[...groups].map(([k,v])=>k+" ("+v.length+"): "+v.join(", ")).join(" · ");
 $("title").textContent=s.title;$("desc").textContent=s.desc;$("code").textContent=s.code;
 $("state").textContent=d?"Visited: "+s.visited.length+"/"+P.length+" · Queue: "+(s.queue.map(j=>P[j].id).join(", ")||"∅"):"אשכולות משויכים: "+new Set(s.labels.filter(n=>n!==null)).size;
 $("inspect").replaceChildren();
 if(focus!==null){
   const p=P[focus],line=document.createElement("p");line.dir="ltr";line.textContent=p.id+" = ("+p.x.toFixed(2)+", "+p.y.toFixed(2)+")";$("inspect").append(line);
   if(d){const msg=document.createElement("p");msg.textContent="בדיקה מתמטית: "+N.length+" נקודות ברדיוס (כולל עצמה) · "+s.types[focus]+" · "+N.map(j=>P[j].id).join(", ");$("inspect").append(msg)}
   const table=document.createElement("table");table.dir="ltr";const head=table.insertRow();["Point","Distance",d?"≤ ε":"Cluster"].forEach(t=>{const th=document.createElement("th");th.textContent=t;head.append(th)});
   P.map((q,j)=>({j,delta:dist(p,q)})).sort((a,b)=>a.delta-b.delta).forEach(({j,delta})=>{const row=table.insertRow();[P[j].id,delta.toFixed(3),d?(N.includes(j)?"Yes":"No"):(s.labels[j]??"—")].forEach(v=>row.insertCell().textContent=v)});$("inspect").append(table);
 }
 $("step").max=steps.length-1;$("step").value=i;$("progress").textContent=(i+1)+" / "+steps.length;$("prev").disabled=i===0;$("next").disabled=i===steps.length-1;
}
function go(n){i=Math.max(0,Math.min(steps.length-1,n));selected=null;$("point").value="";render()}
$("prev").onclick=()=>go(i-1);$("next").onclick=()=>go(i+1);$("end").onclick=()=>go(steps.length-1);$("reset").onclick=()=>go(0);$("step").oninput=e=>go(+e.target.value);
$("point").onchange=e=>{selected=e.target.value===""?null:+e.target.value;render()};
for(const id of ["data","k","link","seed"])$(id).onchange=rebuild;
for(const id of ["eps","min"])$(id).oninput=rebuild;
window.addEventListener("hashchange",()=>{const m=location.hash.slice(1);if(Object.hasOwn(lessons,m)&&m!==mode){mode=m;rebuild()}});
rebuild();
