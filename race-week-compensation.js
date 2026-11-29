/* Four original subtraction-compensation challenges on one page each day. */
(() => {
 'use strict';
 const race=window.ML_RACE_WEEK,base=new URL('assets/race-week/',document.currentScript.src);
 const sets={
  1:[[[16,9],[15,8],[18,9],[17,8]],[[14,9],[16,8],[19,9],[18,8]],[[17,9],[13,8],[20,9],[19,8]],[[15,9],[14,8],[18,9],[20,8]],[[19,9],[17,8],[16,9],[18,8]]],
  2:[[[48,29],[44,18],[43,19],[42,28]],[[36,19],[43,28],[45,39],[46,18]],[[47,29],[34,18],[42,39],[45,28]],[[44,29],[43,38],[46,19],[41,28]],[[47,39],[46,28],[45,19],[50,38]]],
  3:[[[168,29],[246,38],[357,49],[482,68]],[[348,198],[572,89],[631,248],[745,59]],[[806,298],[694,179],[925,398],[573,69]],[[763,189],[852,468],[941,299],[687,358]],[[1000,499],[936,278],[824,589],[705,198]]]
 };
 const titles=['Starting-grid subtraction','Pit-stop subtraction','Mountain-circuit subtraction','City-circuit subtraction','Finish-line subtraction'];
 for(const grade of [1,2,3])race.plan.grades[grade].forEach((day,d)=>{
  const pageCode='OP'+grade+'-'+(9701+d),id='hw-'+day.date+'-g'+grade+'-race-compensation',revision='race-compensation-v1';
  const task={mode:'compensation',title:titles[d],prompt:'Example 1 is done for you. Solve the other three.',directions:'Study the completed first example. For each of the other three questions, write the number you subtract as the next multiple of ten minus one or two. Keep those two parts together inside the brackets. Subtract the whole bracket, then choose the final answer.',exampleIndex:0,picture:new URL('grade-'+grade+'-car-v2.svg',base).href,
   problems:sets[grade][d].map(([a,b])=>({a,b,rounded:Math.ceil(b/10)*10,back:10-b%10,total:a-b}))};
  const expectation='Use mental strategies to add and subtract '+(grade===1?'within 20.':grade===2?'within 50.':'within 1,000.');
  const page={id,qid:id,grade,pageCode,codes:['B2.3'],title:task.title,prompt:task.prompt,directions:task.directions,homeworkOnly:true,homeworkWeek:race.week,homeworkDay:d,group:'race-compensation',groupTitle:'Subtract with a friendly ten',category:'number',ontarioTopic:'number',engine:'race-compensation',kind:'compensation',revision,
   learningGoal:'I can write a number ending in 8 or 9 as a friendly ten minus the extra, then subtract that whole amount.',details:[{code:'B2.3',curriculumExplanation:expectation,explanation:'Write the number to subtract as a multiple of ten minus 1 or 2, keeping both parts inside brackets.',url:race.source.number}],
   config:{grade,pageCode,title:task.title,task,revision,raceWeek:true,narratePrompt:false,sourceStructure:'race-compensation:four',sourceStructureLabel:'Four subtraction-compensation challenges'}};
  race.pages.push(page);window.ML_NOVEMBER_ADDITION.pages.push(page);
  day.questions.push({id,title:page.title,codes:page.codes,section:'Subtract with a friendly ten',sectionId:'number:race-compensation'});
  day.questions.forEach((q,i)=>{q.number=i+1;race.pages.find(p=>p.id===q.id).config.questionNumber=i+1;});
 });
 race.plan.questionsPerDay=11;
})();
