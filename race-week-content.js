/* November 30–December 4: eight hands-on pages per day, all three paths. */
(() => {
 'use strict';
 const week='2026-11-30',base=new URL('assets/race-week/',document.currentScript.src);
 const source={number:'https://assets-us-01.kc-usercontent.com/fbd574c4-da36-0066-a0c5-849ffb2de96e/c2dea171-e219-4ec0-b097-24c959fcc924/Number_AODA.pdf',algebra:'https://assets-us-01.kc-usercontent.com/fbd574c4-da36-0066-a0c5-849ffb2de96e/08f5a14f-576a-4282-af82-096dc302ed10/Algebra_AODA.pdf',measurement:'https://assets-us-01.kc-usercontent.com/fbd574c4-da36-0066-a0c5-849ffb2de96e/01b0b598-d5dc-455b-83de-9b7436bcefeb/Spatial_AODA.pdf'};
 const expectations={
  1:{groups:['B2.5','Model and solve equal-group problems with at most 10 items.'],share:['B2.5','Show equal groups by sharing a set of at most 10 objects.'],pattern:['C1.3','Use a number-pattern rule to fill gaps and predict what comes next.'],order:['E2.2','Compare lengths and arrange objects from shortest to longest.']},
  2:{groups:['B2.5','Represent multiplication with repeated equal groups and drawings.'],share:['B2.6','Share at most 12 items equally and solve the related problem.'],pattern:['C1.3','Extend shape and number patterns and explain their rules.'],ruler:['E2.3','Use a measuring tool, including when its starting point is not zero.'],unit:['E2.1','Measure with equal non-standard units and relate unit size to the count.']},
  3:{groups:['B2.6','Represent multiplication up to 10 × 10 and division up to 100 ÷ 10 with models.'],share:['B2.6','Represent division with equal groups, tools, and drawings.'],pattern:['C1.3','Find and extend patterns with repeating operations.'],perimeter:['E2.1','Measure a perimeter in suitable units and build a polygon with a given perimeter.'],convert:['E2.2','Connect millimetres, centimetres, metres, and kilometres using metric relationships.']}
 };
 const grouping={1:[[2,2],[3,2],[2,3],[2,4],[2,5]],2:[[2,4],[3,3],[4,3],[3,5],[5,5]],3:[[3,4],[4,6],[5,7],[6,8],[10,10]]};
 const arrays={1:[[2,3],[2,4],[3,3],[5,2],[2,5]],2:[[3,2],[4,4],[2,5],[5,3],[4,5]],3:[[4,5],[6,6],[7,4],[8,5],[9,10]]};
 const shares={1:[[[4,2],[6,3]],[[6,2],[8,4]],[[9,3],[6,2]],[[8,2],[10,5]],[[10,2],[8,4]]],2:[[[6,2],[8,4]],[[8,2],[10,2]],[[9,3],[12,2]],[[12,3],[6,3]],[[12,4],[12,6]]],3:[[[12,3],[15,5]],[[20,4],[24,3]],[[24,6],[32,4]],[[35,5],[40,8]],[[48,6],[30,10]]]};
 const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday'],dates=['2026-11-30','2026-12-01','2026-12-02','2026-12-03','2026-12-04'];
 const focus=['Ready, set, groups!','Pit-stop problem solvers','Find the racing rule','Share with the team','Grand Prix challenge'];
 const plan={week,label:'November 30 – December 4',planStyle:'addition-practice',questionsPerDay:8,grades:{}};
 const pages=[];
 function make(grade,day,slot,task,topic,expectationKey){
  const [code,explanation]=expectations[grade][expectationKey],pageCode=({number:'OP',algebra:'PA',measurement:'ME'}[topic])+grade+'-'+(9501+day*8+slot);
  const id='hw-'+dates[day]+'-g'+grade+'-race-'+(slot+1),revision='race-v1';
  task={...task,car:new URL('grade-'+grade+'-car-v2.svg',base).href,tyre:new URL('grade-'+grade+'-tyre-v1.svg',base).href,track:new URL('rectangular-race-track-v1.png',base).href,ramp:new URL('generated-measuring-ramp-v1.png',base).href,dayArt:new URL('grade-'+grade+'-day-'+(day+1)+'-v2.svg',base).href,grade,pageCode,seed:day*11+slot+grade};
  const page={id,qid:id,grade,pageCode,codes:[code],title:task.title,prompt:task.prompt,directions:task.directions,
   homeworkOnly:true,homeworkWeek:week,homeworkDay:day,group:'race-'+task.mode,groupTitle:task.title,category:topic,ontarioTopic:topic,
   engine:'race-week',kind:task.mode,revision,learningGoal:task.goal,
   details:[{code,curriculumExplanation:explanation,explanation:task.goal,url:source[topic]}],
   config:{grade,pageCode,title:task.title,task,revision,raceWeek:true,questionNumber:slot+1,narratePrompt:false,sourceStructure:'race:'+task.mode,sourceStructureLabel:task.title}};
  pages.push(page);return {id,title:page.title,codes:page.codes,number:slot+1,section:task.title,sectionId:topic+':race-'+task.mode};
 }
 function groups(g,d,array){
  const [count,each]=(array?arrays:grouping)[g][d];
  return {mode:array?'array':'groups',groups:count,each,max:g===1?5:g===2?6:10,
   title:array?'Race-car array':'Fill the racing garages',
   prompt:array?'Build '+count+' rows with '+each+' race cars in each row. How many cars altogether?':'Build '+count+' equal groups. Put '+each+' race cars in each group. How many cars altogether?',
   directions:array?'Choose rows and cars per row. Use the model, then choose the total.':'Drag group cards from the bank onto the garage pad. Choose the total. You can move cards back.',
   goal:'I can use equal groups to find how many there are altogether.'};
 }
 function sharing(g,d,variant){
  const [total,recipients]=shares[g][d][variant];
  return {mode:'share',total,recipients,title:variant?'Fair-share tyre shop':'Share the race-car cards',item:variant?'tyres':'car cards',
   prompt:'Share '+total+' '+(variant?'tyres':'race-car cards')+' equally among '+recipients+' teams. How many does each team get?',
   directions:variant?'Drag tyres onto the team pads, or use the dropdown under each pad. Give every team an equal share. Move tyres between pads if needed.':'Drag one item at a time onto the team pads. Give every team an equal share. Move placed items between pads if you need to.',
   goal:'I can share all the objects equally and explain how many each team gets.'};
 }
 function pattern(g,d,variant){
  const step=({1:[2,2,1,2,2],2:[2,3,4,5,5],3:[3,4,6,8,10]})[g][d]+(variant&&g===3?-1:0),length=g===1?5:6;
  const factors=Array.from({length},(_,i)=>variant?length-i:i+1),values=factors.map(n=>n*step),blanks=variant?[1,length-1]:[2,length-1];
  return {mode:'pattern',step,factors,values,blanks,descending:Boolean(variant),title:variant?'Race backwards through multiples':'Multiplication race pattern',
   prompt:variant?'One car card is worth '+step+' points. There is one fewer card at each stop. Fill the missing totals.':'Each car card is worth '+step+' points. There is one more card at each stop. Fill the missing totals.',
   directions:'Drag number tiles onto the empty pads. Then choose the rule. You can move a placed tile to another pad.',
   goal:'I can connect equal groups with a number pattern and describe how it changes.'};
 }
 function measurement(g,d,variant){
  if(g===1){const lengths=variant?[5+d,2+d,4+d]:[3+d,6+d,4+d];return {mode:'order',lengths,
   title:variant?'Order the race ramps':'Compare the racing tracks',prompt:'Line up the '+(variant?'ramps':'tracks')+' from shortest to longest.',directions:'Drag each letter tile onto a pad below. Compare the tracks from the same starting line.',goal:'I can compare lengths and put them in order.'};}
  if(g===2){
   if(variant&&d%2===0){const length=8+d*2;return {mode:'unit',length,unit:1,bigUnit:2,title:'Small units, big units',prompt:'Measure the same pit lane with small blocks and blocks twice as long. How many of each size fit?',directions:'Use the buttons to lay units end to end without gaps. Choose both counts.',goal:'I can explain why a longer unit needs a smaller count.'};}
   const start=variant?d+2:d<2?0:d+1,length=variant?6+d:4+d;return {mode:'ruler',start,length,max:start+length+3,title:start?'Measure from a new start':'Measure the toy race car',prompt:'The toy car starts at '+start+' cm on this picture ruler. Measure its length in centimetres.',directions:'Drag the end marker to the front of the car, or choose its ruler mark. Then choose the length. This is a picture ruler.',goal:'I can find a length by comparing its start and end ruler marks.'};
  }
  if(variant){const units=[['m','cm',100,2],['cm','mm',10,5],['km','m',1000,3],['m','cm',100,4],['cm','mm',10,8]], [from,to,factor,value]=units[d];return {mode:'convert',from,to,factor,value,title:'Race-team unit machine',prompt:'The team measures '+value+' '+from+'. Show the same length in '+to+'.',directions:'Drag a multiplier card onto the machine. Then choose the matching length.',goal:'I can connect metric units by multiplying.'};}
  const width=4+d,height=2+d;return {mode:'perimeter',width,height,target:2*(width+height),max:10,title:'Build a race circuit',prompt:'Build a rectangular race circuit '+width+' m long and '+height+' m wide. How far is one lap?',directions:'Choose the side lengths. Tap all four sides to trace one lap, then choose the perimeter.',goal:'I can measure the distance all the way around a shape.'};
 }
 for(const g of [1,2,3])plan.grades[g]=dates.map((date,d)=>{
  const specs=[[groups(g,d,false),'number','groups'],[measurement(g,d,false),'measurement',g===1?'order':g===2?'ruler':'perimeter'],[pattern(g,d,false),'algebra','pattern'],[sharing(g,d,0),'number','share'],[groups(g,d,true),'number','groups'],[measurement(g,d,true),'measurement',g===1?'order':g===2?(d%2===0?'unit':'ruler'):'convert'],[pattern(g,d,true),'algebra','pattern'],[sharing(g,d,1),'number','share']];
  return {date,weekday:weekdays[d],label:weekdays[d],focus:focus[d],questions:specs.map(([task,topic,key],i)=>make(g,d,i,task,topic,key)),picture:{src:new URL('grade-'+g+'-day-'+(d+1)+'-v2.svg',base).href,alt:window.ML_NOVEMBER_ADDITION.paths[g]+' 3D race car at the '+['starting grid','pit stop','mountain circuit','city circuit','finish line'][d],caption:focus[d]}};
 });
 window.ML_NOVEMBER_ADDITION.plans[week]=plan;
 window.ML_NOVEMBER_ADDITION.pages.push(...pages);
 window.ML_RACE_WEEK={week,plan,pages,expectations,source};
})();
