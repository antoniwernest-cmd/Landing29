/* Later weeks keep each original activity and saved response separate. */
(()=>{'use strict';
 const race=window.ML_RACE_WEEK,original=[...race.pages],weeks=['2026-11-30','2026-12-07','2026-12-14'];
 race.weeks={[race.week]:race.plan};
 const parts=n=>[1000,100,10,1].map(u=>Math.floor(n/u)%10*u).filter(Boolean),expanded=n=>n<10?String(n):'('+parts(n).join(' + ')+')';
 function refresh(p,w,d){const t=p.config.task,g=p.grade;
  if(p.engine==='race-week'){
   if(['groups','array'].includes(t.mode)){const choices=g===1?[[2,2],[2,3],[2,4],[3,3],[2,5]]:g===2?[[2,5],[3,4],[4,4],[4,5],[5,5]]:[[4,7],[5,8],[6,9],[7,9],[8,10]],v=choices[(d+w+(t.mode==='array'?2:0))%5];[t.groups,t.each]=v;t.prompt=t.mode==='array'?'Build '+t.groups+' rows with '+t.each+' race cars in each row. How many cars altogether?':'Build '+t.groups+' equal groups. Put '+t.each+' race cars in each group. How many cars altogether?';}
   if(t.mode==='share'){const cap=g===1?10:g===2?12:48,each=1+(d+w)%Math.max(1,Math.min(g===3?8:5,Math.floor(cap/t.recipients)));t.total=t.recipients*each;t.prompt='Share '+t.total+' '+t.item+' equally among '+t.recipients+' teams. How many does each team get?';}
   if(t.mode==='pattern'){t.step=g===1?1+(d+w)%2:g===2?2+(d+w)%4:3+(d+w)%8;t.values=t.factors.map(n=>n*t.step);t.prompt='Each car card is worth '+t.step+' points. There is one '+(t.descending?'fewer':'more')+' card at each stop. Fill the missing totals.';}
   if(t.mode==='order')t.lengths=t.lengths.map(n=>n+w);
   if(t.mode==='ruler'){t.length+=w;t.max=t.start+t.length+3;t.prompt='The toy car starts at '+t.start+' cm on this picture ruler. Measure its length in centimetres.';}
   if(t.mode==='unit')t.length+=w*2;
   if(t.mode==='perimeter'){t.width=4+(d+w)%6;t.height=2+(d+2*w)%5;t.target=2*(t.width+t.height);t.prompt='Build a rectangular race circuit '+t.width+' m long and '+t.height+' m wide. How far is one lap?';}
   if(t.mode==='convert'){t.value+=w;t.prompt='The team measures '+t.value+' '+t.from+'. Show the same length in '+t.to+'.';}
  }
  if(p.engine==='race-compensation'){const cap=g===1?20:g===2?50:1000;t.problems.forEach(x=>{x.a=Math.max(x.rounded,x.a+(x.a+w<=cap?w:-w));x.total=x.a-x.b;});}
  if(p.engine==='race-panther'&&t.mode==='vertical'){t.addends=t.addends.map((n,i)=>n+w*(i+1));t.prompt='Add '+t.addends.join(' + ')+'. Start with the ones. Show each regrouping step.';}
  if(p.engine==='race-decomposition')t.pairs.forEach(x=>{x.a+=w;x.b+=w;x.partsA=parts(x.a);x.partsB=parts(x.b);x.total=x.operator==='+'?x.a+x.b:x.a-x.b;x.equation=x.a+' '+x.operator+' '+x.b+' = '+x.total;x.decomposed=expanded(x.a)+' '+x.operator+' '+expanded(x.b);});
  if(p.engine==='november-addition'&&t.layout==='vertical-addition'){t.addends=t.addends.map(n=>n+w);t.prompt='The team has '+t.addends[0]+' race-car cards and gets '+t.addends[1]+' more. Model the addition and find the total.';}
  if(Number.isFinite(t.seed))t.seed+=w*101;if(Number.isFinite(t.choiceSeed))t.choiceSeed+=w*157;
  p.prompt=t.prompt;p.directions=t.directions;
 }
 for(let w=1;w<3;w++){
  const week=weeks[w],plan={...structuredClone(race.plan),week,label:w===1?'December 7–11':'December 14–18',grades:{}};
  for(const g of [1,2,3])plan.grades[g]=race.plan.grades[g].map((day,d)=>{
   const source=race.plan.grades[g][(d+w)%5],date=new Date(week+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+d);const iso=date.toISOString().slice(0,10),copy={...structuredClone(day),date:iso,focus:source.focus,questions:[]};
   for(const entry of source.questions){const p=structuredClone(original.find(q=>q.id===entry.id)),old=p.id;p.id=p.qid=old.replace(/^hw-\d{4}-\d{2}-\d{2}/,'hw-'+iso);p.homeworkWeek=week;p.homeworkDay=d;p.pageCode=p.pageCode.replace(/-(\d+)$/,(_,n)=>'-'+(Number(n)+w*1000));p.config.pageCode=p.pageCode;if(p.config.task.pageCode)p.config.task.pageCode=p.pageCode;refresh(p,w,d);p.config.questionNumber=copy.questions.length+1;race.pages.push(p);ML_NOVEMBER_ADDITION.pages.push(p);copy.questions.push({...structuredClone(entry),id:p.id,title:p.title,number:p.config.questionNumber});}
   return copy;
  });
  race.weeks[week]=plan;ML_NOVEMBER_ADDITION.plans[week]=plan;
 }
 race.schoolWeeks=weeks;
})();
