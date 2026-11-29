/* Original race-themed lessons following the two supplied skill sequences. */
(() => {
 'use strict';
 const race=window.ML_RACE_WEEK,base=new URL('assets/race-week/',document.currentScript.src),sequence=window.ML_NOVEMBER_STRATEGIES;
 const story={name:'The race team',item:'race-car cards',slug:'toy-car'};
 const fill=key=>({key}),field=(label,answer,options=[])=>({label,answer,options});
 const make=(g,d,slot,kind)=>sequence.make(g,d,slot,story,kind,1);
 function factFamily(a,b,title){const sum=a+b;return {layout:'strategy-lesson',title,prompt:'Use '+a+', '+b+', and '+sum+' to complete the related race-card facts.',directions:'Use the part-whole model. Choose the missing number in each fact.',art:{slug:'toy-car'},model:{type:'parts',whole:sum,parts:[a,b],rows:[[a,'+',b,'=',fill('sum')],[b,'+',a,'=',fill('same')],[sum,'−',a,'=',fill('part')],[sum,'−',b,'=',fill('other')]]},fields:{sum:field('Addition fact',sum,[sum-1,sum+1,a]),same:field('Add in the other order',sum,[sum-1,sum+1,b]),part:field('First subtraction fact',b,[a,sum,b+1]),other:field('Second subtraction fact',a,[b,sum,a+1])}};}
 function makeTen(a,b,subtract=false){const bridge=subtract?a-10:10-a,rest=b-bridge,result=subtract?a-b:a+b;return {layout:'strategy-lesson',title:subtract?'Race back through ten':'Make ten at the pit stop',prompt:'The team has '+a+' race-car cards and '+(subtract?'gives away ':'gets ')+b+'. Use ten to help you solve it.',directions:'Break the change into two parts. Get to ten, then use what is left.',art:{slug:'toy-car'},model:{type:'ten',start:a,rows:[[b,'=',fill('bridge'),'+',fill('rest')],[a,subtract?'−':'+',fill('bridge'),'=',10],[10,subtract?'−':'+',fill('rest'),'=',fill('total')]]},fields:{bridge:field('Part to reach ten',bridge,[bridge+1,bridge-1,b]),rest:field('Part left over',rest,[rest+1,rest-1,b]),total:field('Cards now',result,[result+1,result-1,a])},drag:{keys:['bridge','rest'],numbers:[...new Set([bridge,rest,1,b,bridge+1,rest+1])].filter(n=>n>=0)}};}
 function creator(a,b,subtract){const op=subtract?'−':'+',answer=subtract?a-b:a+b;return {layout:'strategy-lesson',title:'Create and solve a race story',prompt:'Create a race-card story for '+a+' '+op+' '+b+'. Choose the action and a matching question, then solve it.',directions:'Build a story that matches the equation. Use the diagram to solve your story.',art:{slug:'toy-car'},model:{type:'parts',whole:subtract?a:null,parts:subtract?[null,b]:[a,b],resultPart:subtract?0:1,rows:[['Story action:',fill('action')],['My question:',fill('question')],[a,op,b,'=',fill('total')]]},fields:{action:field('What happens?',subtract?'Some cards leave':'More cards arrive',['Some cards leave','More cards arrive','The cars change colour']),question:field('What will you ask?',subtract?'How many cards are left?':'How many cards now?',['How many cards now?','How many cards are left?','What colour are the cars?']),total:field('Answer to my story',answer,[a,b,answer+10,answer-10])}};}
 const excite=[
  [make(2,2,0,'double'),make(2,2,1,'near1')],
  [makeTen(8,7),makeTen(16,8,true)],
  [factFamily(9,7,'Race-card fact family'),factFamily(8,5,'Related facts at the pit stop')],
  [make(2,1,2,'frontAdd'),make(2,5,1,'compSub')],
  [make(2,2,3,'double'),make(2,9,2,'twoAdd')]
 ];
 const inspire=[
  [{layout:'vertical-addition',title:'Model the race-card total',prompt:'The race team has 238 cards and gets 147 more. Model the addition and find the total.',directions:'Use the place-value blocks. Choose each column total and trade when needed.',addends:[238,147],art:{slug:'toy-car',item:'race-car cards'}},make(3,7,0,'subTrade')],
  [make(3,1,0,'estimateAdd'),make(3,4,1,'estimateSub')],
  [make(3,2,6,'compAdd'),make(3,5,2,'compSub')],
  [creator(246,138,false),creator(684,257,true)],
  [{layout:'vertical-addition',title:'Larger-number race review',prompt:'The team has 586 cards and gets 278 more. Use a model to find how many there are altogether.',directions:'Trade with the blocks or carry the 1. Choose the answer under each column.',addends:[586,278],art:{slug:'toy-car',item:'race-car cards'}},make(3,9,9,'checkTrade')]
 ];
 const skills={2:['Doubles and near doubles','Facts within twenty','Related addition and subtraction facts','Two-digit mental strategies','Fluency review'],3:['Model addition and subtraction','Estimate sums and differences','Mental addition and subtraction','Create and solve problems','Larger numbers and consolidation']};
 const explain={2:{'B2.2':'Recall addition facts through 20 and their related subtraction facts.','B2.3':'Use mental strategies for addition and subtraction with totals through 50.'},3:{'B2.3':'Use mental strategies, including estimation, for addition and subtraction through 1,000.','B2.4':'Connect mental strategies and algorithms with tools and representations.','B2.5':'Solve addition and subtraction problems through 1,000 with tools and algorithms.'}};
 for(const grade of [2,3])race.plan.grades[grade].forEach((day,d)=>{
  const added=(grade===2?excite:inspire)[d].map((original,k)=>{
   const code=grade===2?(d<=2||d===4&&k===0?'B2.2':'B2.3'):d===1||d===2?'B2.3':'B2.5';
   const codes=grade===3&&(d===0||d===3||d===4)?['B2.4','B2.5']:[code];
   const pageCode='OP'+grade+'-'+(9601+d*2+k),id='hw-'+day.date+'-g'+grade+'-race-fluency-'+(k+1),revision='race-fluency-v1';
   const task={...original,code,picture:new URL('grade-'+grade+'-car-v2.svg',base).href,choiceSeed:grade*41+d*13+k,pageCode};
   const page={id,qid:id,grade,pageCode,codes,title:task.title,prompt:task.prompt,directions:task.directions,
    homeworkOnly:true,homeworkWeek:race.week,homeworkDay:d,group:'race-fluency',groupTitle:skills[grade][d],category:'number',ontarioTopic:'number',engine:'november-addition',kind:task.layout,revision,
    learningGoal:'I can '+(grade===2?'use facts and mental strategies to add and subtract.':'model, estimate, and solve addition and subtraction problems.'),
    details:codes.map(c=>({code:c,curriculumExplanation:explain[grade][c],explanation:skills[grade][d],url:race.source.number})),
    config:{grade,pageCode,title:task.title,task,revision,raceWeek:true,narratePrompt:false,sourceStructure:'race-fluency:'+task.layout,sourceStructureLabel:skills[grade][d]}};
   race.pages.push(page);window.ML_NOVEMBER_ADDITION.pages.push(page);
   return {id,title:page.title,codes,section:skills[grade][d],sectionId:'number:race-fluency'};
  });
  day.questions.splice(2,0,added[0]);day.questions.push(added[1]);
  day.questions.forEach((q,i)=>{q.number=i+1;const page=race.pages.find(p=>p.id===q.id);page.config.questionNumber=i+1;});
  day.focus=skills[grade][d];
 });
 race.plan.questionsPerDay=10;
})();
