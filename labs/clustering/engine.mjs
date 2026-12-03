function dataset(kind){
  if(kind==="moons"){
    return [...Array.from({length:15},(_,i)=>[1+2*Math.cos(i*Math.PI/14)+2,3+2*Math.sin(i*Math.PI/14)]),...Array.from({length:15},(_,i)=>[4+2*Math.cos(i*Math.PI/14),3-2*Math.sin(i*Math.PI/14)]),[8,5],[0.2,0.3]].map(([x,y],i)=>({id:"P"+(i+1),x,y}));
  }
  return [["E",2.5,1.6],["A",1,1],["B",1.6,1],["C",1,1.6],["D",1.6,1.6],["F",5,1],["G",5.6,1],["H",5,1.6],["I",5.6,1.6],["J",8,3]].map(([id,x,y])=>({id,x,y}));
}

function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}

function mean(P,g){return {x:g.reduce((s,i)=>s+P[i].x,0)/g.length,y:g.reduce((s,i)=>s+P[i].y,0)/g.length}}

function sse(P,g){const m=mean(P,g);return g.reduce((s,i)=>s+dist(P[i],m)**2,0)}

function names(P,g){return g.map(i=>P[i].id).join(", ")}

function dbscan(P,eps,min){
  const N=P.map(p=>P.map((q,i)=>dist(p,q)<=eps+1e-10?i:-1).filter(i=>i>=0));
  const core=N.map(n=>n.length>=min), types=core.map((c,i)=>c?"core":N[i].some(j=>core[j])?"border":"noise");
  const labels=P.map(()=>null),seen=new Set(),steps=[];let c=0;
  function save(title,desc,code,focus=null,queue=[]){steps.push({title,desc,code,focus,neighbors:focus===null?[]:N[focus],queue:[...queue],labels:[...labels],types:[...types],visited:[...seen]})}
  save("נתונים","אין תוויות, אין מרכזים ואין K. נבדוק את השכונות לפי סדר הנקודות.","labels = [UNVISITED] * n");
  for(let i=0;i<P.length;i++){
    if(seen.has(i))continue;
    seen.add(i);
    if(!core[i]){labels[i]=-1;save("לא מספיק שכנים",`${P[i].id}: נמצאו ${N[i].length} נקודות, פחות מ-${min}. מסמנים Noise זמני; ייתכן שנגיע אליה מליבה בהמשך.`,"if len(N(p)) < MinPts: label[p] = NOISE",i);continue}
    c++;labels[i]=c;
    let queue=N[i].filter(j=>j!==i),queued=new Set(queue);
    save("אשכול חדש",`${P[i].id}: ${N[i].length} נקודות בשכונה, לכן Core. מתחילים C${c} ומכניסים את השכנים לתור.`,"cluster += 1; label[p] = cluster; queue = N(p)",i,queue);
    while(queue.length){
      const j=queue.shift(),old=labels[j];let expanded=false;
      if(!seen.has(j)){seen.add(j);if(core[j]){expanded=true;for(const k of N[j])if(k!==i&&!queued.has(k)){queued.add(k);queue.push(k)}}}
      if(labels[j]===null||labels[j]===-1)labels[j]=c;
      save(expanded?"הרחבת אשכול":"בדיקת שכן",`${P[j].id}: ${N[j].length} נקודות בשכונה. ${expanded?"נקודת Core מוסיפה שכנים חדשים לתור.":core[j]?"הליבה כבר נבדקה.":"אינה ליבה ולכן אינה מרחיבה."} ${old===-1&&labels[j]===c?"Noise זמני הפך ל-Border באשכול.":""}`,"if not visited[q] and core(q): enqueue(N(q)); if unassigned_or_noise(q): label[q] = cluster",j,queue);
    }
    save("האשכול הושלם",`התור ריק. C${c} הושלם; ממשיכים לנקודה שטרם נבדקה.`,"if queue is empty: continue outer scan");
  }
  save("תוצאה סופית",`נמצאו ${c} אשכולות ו-${labels.filter(x=>x===-1).length} נקודות Noise. רק Core מרחיב אשכול.`,"return labels");
  return steps;
}

function linkage(P,a,b,method){const d=a.flatMap(i=>b.map(j=>dist(P[i],P[j])));return method==="single"?Math.min(...d):method==="complete"?Math.max(...d):d.reduce((s,x)=>s+x,0)/d.length}

function groupLabels(P,groups){const labels=P.map(()=>null);groups.forEach((g,c)=>g.forEach(i=>labels[i]=c+1));return labels}

function hac(P,ids,k,method,steps){
  let groups=ids.map(i=>[i]);
  steps.push({title:"אשכול לכל נקודה",desc:`מתחילים עם ${ids.length} אשכולות; שיטת ${method} קובעת את מרחק האשכולות.`,code:"groups = [[i] for i in sample]",labels:groupLabels(P,groups)});
  while(groups.length>k){
    let best=Infinity,a=0,b=1;
    for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){const d=linkage(P,groups[i],groups[j],method);if(d<best){best=d;a=i;b=j}}
    const g=groups[a],h=groups[b];
    steps.push({title:"בחירת זוג קרוב",desc:`ממזגים {${names(P,g)}} ו-{${names(P,h)}}: המרחק המינימלי ${best.toFixed(3)}.`,code:"a,b = argmin(linkage(Ci,Cj))",labels:groupLabels(P,groups),neighbors:[...g,...h]});
    groups=groups.filter((_,i)=>i!==a&&i!==b).concat([[...g,...h]]);
    steps.push({title:"מיזוג",desc:`נשארו ${groups.length} אשכולות. מחשבים מחדש מרחקים בין קבוצות.`,code:"groups.remove(a,b); groups.append(a union b)",labels:groupLabels(P,groups)});
  }
  return groups;
}

function lloyd(P,ids,centers,record){
  let groups=[],prev="";
  for(let t=0;t<30;t++){
    groups=centers.map(()=>[]);
    for(const i of ids){const ds=centers.map(m=>dist(P[i],m));groups[ds.indexOf(Math.min(...ds))].push(i)}
    if(groups.some(g=>!g.length))return null;
    const signature=JSON.stringify(groups),next=groups.map(g=>mean(P,g));
    if(record)record(groups,centers,next,t);
    centers=next;if(signature===prev)break;prev=signature;
  }
  return {groups,centers,error:groups.reduce((s,g)=>s+sse(P,g),0)};
}

function bisect(P,k){
  let groups=[P.map((_,i)=>i)],steps=[{title:"אשכול אחד",desc:"Top-down: כל הנקודות באשכול אחד.",code:"groups = [all_points]",labels:groupLabels(P,groups)}];
  while(groups.length<k){
    const candidates=groups.map((g,i)=>({i,error:g.length>1?sse(P,g):-1})).sort((a,b)=>b.error-a.error);
    const {i,error}=candidates[0],g=groups[i];if(error<0)break;
    steps.push({title:"בחר אשכול לפיצול",desc:`SSE הגדול ביותר: ${error.toFixed(3)}. נקודות: ${names(P,g)}.`,code:"g = argmax(SSE(cluster))",labels:groupLabels(P,groups),neighbors:g});
    let best=null,trials=0;
    for(let a=0;a<g.length;a++)for(let b=a+1;b<g.length;b++){const run=lloyd(P,g,[P[g[a]],P[g[b]]]);trials++;if(run&&(!best||run.error<best.error))best=run}
    if(!best)break;
    groups=groups.filter((_,j)=>j!==i).concat(best.groups);
    steps.push({title:"פיצול ל-2",desc:`הדגמה קטנה: בדקנו ${trials} זוגות התחלה ובחרנו את הפיצול בעל SSE ${best.error.toFixed(3)}. כעת ${groups.length} אשכולות.`,code:"best = min(restarts(KMeans(k=2)), key=SSE)",labels:groupLabels(P,groups),centers:groups.map(x=>mean(P,x))});
  }
  return steps;
}

function buckshot(P,k,seed){
  const n=P.length,m=Math.min(n,Math.max(k,Math.ceil(Math.sqrt(k*n))));let state=seed>>>0;
  const ids=P.map((_,i)=>i);
  for(let i=n-1;i>0;i--){state=(Math.imul(1664525,state)+1013904223)>>>0;const j=state%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
  const sample=ids.slice(0,m),steps=[{title:"דגימה אקראית",desc:`n=${n}, K=${k}, m=ceil(√(K·n))=${m}. Seed=${seed}. בוחרים ללא החזרה.`,code:"sample = random_sample(X, ceil(sqrt(k*n)))",labels:groupLabels(P,[sample]),neighbors:sample}];
  const groups=hac(P,sample,k,"average",steps),centers=groups.map(g=>mean(P,g));
  steps.push({title:"מרכזי התחלה",desc:"ממוצע כל אשכול בדגימה משמש מרכז התחלתי עבור כל הדאטה.",code:"centers = [mean(g) for g in groups]",labels:groupLabels(P,groups),centers});
  const result=lloyd(P,P.map((_,i)=>i),centers,(g,b,a,t)=>steps.push({title:`K-Means: איטרציה ${t+1}`,desc:`שיוך למרכז הקרוב ועדכון הממוצעים. SSE לאחר העדכון: ${g.reduce((s,x)=>s+sse(P,x),0).toFixed(3)}.`,code:"groups = assign_nearest(X, centers); centers = means(groups)",labels:groupLabels(P,g),centers:a}));
  if(!result)steps.push({title:"אשכול ריק",desc:"ההדגמה עוצרת אם אשכול מתרוקן. נסה Seed אחר.",code:"if empty_cluster: stop",labels:steps.at(-1).labels});
  return steps;
}
export {dataset,dist,dbscan,hac,bisect,buckshot};
