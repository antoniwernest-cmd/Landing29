/* One daily question from each of the teacher's two Panther activity designs. */
(() => {
 'use strict';
 const race=window.ML_RACE_WEEK,base=new URL('assets/race-week/',document.currentScript.src);
 const additions={1:[[23,8],[16,7],[25,9],[18,6],[27,5]],2:[[36,27],[48,16],[57,25],[28,36],[65,28]],3:[[238,147],[356,268],[475,186],[584,279],[697,185]]};
 const fractions={1:[[2,4],[2,4],[2,4],[2,4],[2,4]],2:[[3,6],[2,6],[3,6],[2,6],[3,6]],3:[[3,6],[4,8],[6,8],[2,10],[4,6]]};
 for(const grade of [1,2,3])race.plan.grades[grade].forEach((day,d)=>{
  const [a,b]=additions[grade][d],[count,capacity]=fractions[grade][d],picture=new URL('grade-'+grade+'-car-v2.svg',base).href;
  const tasks=[{mode:'vertical',title:'Pit-stop vertical addition',prompt:'Add '+a+' + '+b+'. Start with the ones. Show each regrouping step.',directions:'Choose each column total. When it is ten or more, use the regroup checkbox to trade ten blocks for one block in the next place. The answer blocks and carry blocks will change with your choices.',addends:[a,b],picture},
   {mode:'eggs',title:'Pit-crew egg cartons',prompt:'Each carton holds '+capacity+' eggs. Gather all '+count+' eggs into one carton. What fraction of that carton is filled?',directions:'Drag the eggs into one carton. You can also select an egg, then select a space, using touch or the keyboard. Keep every egg, then choose the matching fraction.',count,capacity,seed:d,picture,egg:new URL('panther-egg.png',base).href}];
  tasks.forEach(task=>{
   const vertical=task.mode==='vertical',pageCode=(vertical?'OP':'NU')+grade+'-'+((vertical?9801:9901)+d),id='hw-'+day.date+'-g'+grade+'-race-panther-'+task.mode,revision='race-panther-v1';
   const codes=vertical?(grade===3?['B2.4','B2.5']:['B2.4']):['B1.7'];
   const descriptions=vertical?{'B2.4':grade===3?'Connect the addition algorithm with tools and representations.':'Use objects, diagrams and equations to solve addition within '+(grade===1?'50.':'100.'),'B2.5':'Solve addition problems within 1,000 with tools and algorithms.'}:{'B1.7':grade===1?'Recognize that one half and two fourths of the same whole are equal.':grade===2?'Recognize familiar fraction equivalences, including one third and two sixths.':'Represent equivalent fractions using drawings, including halves, fourths, eighths, thirds, sixths, fifths and tenths.'};
   const section=vertical?'Vertical addition with blocks':'Egg-carton fractions';
   const page={id,qid:id,grade,pageCode,codes,title:task.title,prompt:task.prompt,directions:task.directions,homeworkOnly:true,homeworkWeek:race.week,homeworkDay:d,group:'race-panther-'+task.mode,groupTitle:section,category:'number',ontarioTopic:'number',engine:'race-panther',kind:task.mode,revision,
    learningGoal:vertical?'I can add by place value and show a trade with blocks.':'I can gather a set and show an equivalent fraction of one full carton.',details:codes.map(code=>({code,curriculumExplanation:descriptions[code],explanation:section,url:race.source.number})),
    config:{grade,pageCode,title:task.title,task,revision,raceWeek:true,narratePrompt:false,sourceStructure:'race-panther:'+task.mode,sourceStructureLabel:vertical?'Panther Vertical Add B · digits, blocks and regrouping':'Panther Eggs · gather eggs and identify a fraction'}};
   race.pages.push(page);window.ML_NOVEMBER_ADDITION.pages.push(page);day.questions.push({id,title:page.title,codes,section,sectionId:'number:race-panther-'+task.mode});
  });
  day.questions.forEach((q,i)=>{q.number=i+1;race.pages.find(p=>p.id===q.id).config.questionNumber=i+1;});
 });
 race.plan.questionsPerDay=13;
})();
