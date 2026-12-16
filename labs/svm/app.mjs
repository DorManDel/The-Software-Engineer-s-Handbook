import {points,inspect,canonical,bestAngle,xor,lift} from './engine.mjs';
const $=id=>document.getElementById(id);
const W=520,H=470,S=70,ox=80,oy=410;
const sx=x=>ox+x*S,sy=y=>oy-y*S;
const f=x=>Math.abs(x)<1e-9?'0':Number(x.toFixed(3)).toString();
let step=0,mode='guided';
const steps=[
 ['1. נתונים והפרדה אפשרית','קודם מסתכלים על הנקודות. הכחולות חיוביות והוורודות שליליות. כל ישר שמשאיר את הקבוצות בצדדים נפרדים הוא מפריד אפשרי. הקו המוטה הוא דוגמה בלבד.','f(x) = w₁x₁ + w₂x₂ + b','המטרה היא לא רק לסווג נכון, אלא לבחור מפריד יציב ככל האפשר.','X = [[1,1], [3,1], [2,3], [4,4]]\ny = [1, 1, -1, -1]','כל שורה היא נקודה; y היא תווית הסיווג.'],
 ['2. מרחק מאונך','קו השוליים הכחול עובר בגובה 1. הנקודה השלילית הקרובה ביותר היא C בגובה 3. הקטע האנכי בין C לבין הקטע AB הוא מאונך לשוליים.','d = 3 - 1 = 2','המרחק בין קווי השוליים מגביל את רוחב הרצועה. המרחק נמדד בכיוון הנורמל.','distance = abs(3 - 1)\nprint(distance)  # 2','חיסור הגבהים מתאים כאן משום שקווי השוליים אופקיים.'],
 ['3. נקודת אמצע ומפריד','בין השוליים בגובה 1 ובגובה 3 יש מרחק 2. נבחר את האמצע בגובה 2, כדי לתת לכל צד מרחק זהה.','mid = (1 + 3) / 2 = 2','הגבול הוא f(x)=0. במונחי גאומטריה הישר הוא x₂=2.','mid = (1 + 3) / 2\nprint(mid)  # 2','נקודת האמצע של הקטע המאונך קובעת את מיקום הישר.'],
 ['4. מרווח מרבי','כל מפריד חייב להפריד את C מכל הקטע AB, לכן רוחב המרווח אינו יכול לעלות על המרחק 2 שביניהם. המפריד שבנינו משיג בדיוק 2 ולכן אופטימלי.','Full margin = 2\nHalf margin = 1','מקסום מרווח שקול למזעור ||w|| כאשר אילוצי הסיווג הקנוניים מתקיימים.','width = 3 - 1\nmargin = width / 2','רוחב הרצועה אינו זהה לחצי המרווח.'],
 ['5. תרגום ל-SVM ואימות','נכתוב 2 − x₂, שמקבל +1 על A ו-B, −1 על C ו-−2 על D. הסימן קובע את הסיווג.','w = (0, -1)\nb = 2\nf(x) = 2 - x₂','בכתיב הקנוני, yᵢ(w·xᵢ+b) ≥ 1. הנורמל מצביע לצד החיובי.','import numpy as np\nX = np.array([[1,1],[3,1],[2,3],[4,4]])\nw = np.array([0., -1.])\nprint(X @ w + 2)  # [1, 1, -1, -2]','מכפלה סקלרית ואז חיבור ההטיה. הקוד להמחשה, אינו רץ בדפדפן.']
];
function base(xLabel='x₁',yLabel='x₂',range=[0,5],tickShift=0){
 let a='<defs><clipPath id="clip"><rect x="60" y="40" width="390" height="380"/></clipPath></defs>';
 for(let i=range[0];i<=range[1];i++){a+=`<line x1="${sx(i)}" y1="40" x2="${sx(i)}" y2="420" stroke="#30374d"/><line x1="60" y1="${sy(i)}" x2="450" y2="${sy(i)}" stroke="#30374d"/><text x="${sx(i)}" y="440" fill="#aeb7cf" text-anchor="middle" font-size="12">${i-tickShift}</text><text x="48" y="${sy(i)+4}" fill="#aeb7cf" text-anchor="end" font-size="12">${i-tickShift}</text>`;}
 return a+`<text x="465" y="440" fill="#aeb7cf" font-size="14">${xLabel}</text><text x="38" y="30" fill="#aeb7cf" font-size="14">${yLabel}</text>`;
}
function line(n,t,color,dashed=false){
 const p={x:n.x*t,y:n.y*t},d={x:-n.y,y:n.x};
 return `<line x1="${sx(p.x-20*d.x)}" y1="${sy(p.y-20*d.y)}" x2="${sx(p.x+20*d.x)}" y2="${sy(p.y+20*d.y)}" stroke="${color}" stroke-width="3" ${dashed?'stroke-dasharray="8 6"':''}/>`;
}
function mark(p,highlight=false){
 let x=sx(p.x),y=sy(p.y),c=p.label===1?'#6bb9ff':'#ff829e';
 return (highlight?`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#f4ce65" stroke-width="2"/>`:'')+(p.label===1?`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`:`<path d="M${x},${y-9} l9,9 -9,9 -9,-9 Z" fill="${c}"/>`)+`<text x="${x+12}" y="${y-10}" fill="${c}" font-size="14" font-weight="bold">${p.id??''}</text>`;
}
function band(n,low,high){const d={x:-n.y,y:n.x};const corners=[[low,-20],[low,20],[high,20],[high,-20]].map(([t,k])=>`${sx(n.x*t+d.x*k)},${sy(n.y*t+d.y*k)}`);return `<polygon points="${corners.join(' ')}" fill="#b49aff" opacity=".12"/>`;}
function render(){
 const guided=mode==='guided',angle=guided?(step===0?-68:bestAngle):Number($('angle').value),offset=guided?0:Number($('offset').value);
 const m=inspect(points,angle,offset),c=canonical(m);let a=base()+'<g clip-path="url(#clip)">';
 if(!guided||step>=3){if(m.gap>0)a+=band(m.n,m.low,m.high);a+=line(m.n,m.low,'#6bb9ff',true)+line(m.n,m.high,'#ff829e',true);}
 if(guided&&step===1){a+=line(m.n,m.low,'#6bb9ff',true)+`<line x1="${sx(2)}" y1="${sy(1)}" x2="${sx(2)}" y2="${sy(3)}" stroke="#f4ce65" stroke-width="3"/><text x="${sx(2)+12}" y="${sy(2)-8}" fill="#f4ce65">d = 2</text>`;}
 if(!guided||step!==1)a+=line(m.n,m.threshold,'#b49aff');
 if(guided&&step===2){a+=line(m.n,m.low,'#6bb9ff',true)+line(m.n,m.high,'#ff829e',true)+`<circle cx="${sx(2)}" cy="${sy(2)}" r="6" fill="#f4ce65"/><text x="${sx(2)+12}" y="${sy(2)-8}" fill="#f4ce65">M</text>`;}
 for(const p of points)a+=mark(p,(!guided||step>=3)&&m.supports.includes(p.id));
 if(guided&&step===4)a+=`<line x1="${sx(3)}" y1="${sy(2)}" x2="${sx(3)}" y2="${sy(1.4)}" stroke="#f4ce65" stroke-width="3"/><text x="${sx(3)+12}" y="${sy(1.6)}" fill="#f4ce65">w ↓</text>`;
 $('plot').innerHTML=a+'</g>';
 $('stats').innerHTML=`<span>${m.valid?'✓ מפריד תקין':'✗ אינו מפריד'}</span><span>מרחק מינימלי חתום: <b dir="ltr">${f(m.minDist)}</b></span>`+((!guided||step>=3)?`<span>פער בין מחלקות: <b dir="ltr">${f(Math.max(0,m.gap))}</b></span>`:'');
 $('progress').textContent=`שלב ${step+1} מתוך 5`;$('prev').disabled=step===0;$('next').disabled=step===4;
 const q=guided?steps[step]:['ניסוי: הזזת המפריד','שנו את זווית הנורמל ואת מיקום הקו. אם המרחק החתום המינימלי יורד מתחת לאפס, נקודה נמצאת בצד הלא נכון. בנקודת האפס היא על הגבול.',`n = (${f(m.n.x)}, ${f(m.n.y)})\nn · x = ${f(m.threshold)}`,m.valid?'הקו מפריד. הגדילו את המרחק הקטן ביותר עד שתגיעו לרוחב המרבי.':'כדי לקבל מפריד תקין, צריך שכל המרחקים החתומים יהיו חיוביים.',`# Unit normal and threshold\nprediction = np.sign(X @ n - (${f(m.threshold)}))`,'החישוב בדפדפן הוא גאומטרי. הפסדים וסיווג עם שגיאות אינם מדומים כאן.'];
 $('step-label').textContent=guided?'הסבר שלב אחר שלב':'שליטה ידנית'; ['step-title','step-desc','formula','translation','code','code-desc'].forEach((id,i)=>$(id).textContent=q[i]);
 $('angle-val').textContent=angle+'°';$('offset-val').textContent=f(offset);
}
function setMode(next){mode=next;for(const id of ['guided','experiment','kernel'])$(id).setAttribute('aria-pressed',String(id===mode));$('linear').hidden=mode==='kernel';$('kernel-panel').hidden=mode!=='kernel';$('guide-controls').hidden=mode!=='guided';$('free-controls').hidden=mode!=='experiment';if(mode!=='kernel')render();}
$('guided').onclick=()=>setMode('guided');$('experiment').onclick=()=>setMode('experiment');$('kernel').onclick=()=>setMode('kernel');
$('prev').onclick=()=>{step=Math.max(0,step-1);render()};$('next').onclick=()=>{step=Math.min(4,step+1);render()};$('reset').onclick=()=>{step=0;render()};$('optimal').onclick=()=>{$('angle').value=-90;$('offset').value=0;render()};$('angle').oninput=$('offset').oninput=render;
$('check').onclick=()=>{const v=document.querySelector('input[name=q]:checked');$('feedback').textContent=!v?'בחרו תשובה.':v.value==='b'?'נכון! המרווח הגדול ביותר משאיר מרחק בטוח ככל האפשר משני הצדדים.':'נסו שוב: הסיווג לבדו אינו מספיק, המרחק מהנקודה הקרובה קובע.';};
// Translate XOR coordinates into graph space while preserving feature information.
const xp=xor.map((p,i)=>({...p,id:String(i+1),x:p.x+2,y:p.y+2}));
const lp=xor.map((p,i)=>{let q=lift(p);return {...q,id:String(i+1),x:q.x+2,y:q.z+2}});
function xorGraph(id,data,lifted){let a=base('x₁',lifted?'z':'x₂',[0,4],2);if(lifted)a+=line({x:0,y:1},2,'#b49aff');$(''+id).innerHTML=a+data.map(p=>mark(p)).join('');}
xorGraph('xor-plot',xp,false);xorGraph('lift-plot',lp,true);setMode('guided');
