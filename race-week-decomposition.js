/* Two daily matching questions: decomposed addends and decomposed subtraction. */
(() => {
 'use strict';
 const race=window.ML_RACE_WEEK,base=new URL('assets/race-week/',document.currentScript.src);
 const parts=n=>[1000,100,10,1].map(unit=>Math.floor(n/unit)%10*unit).filter(Boolean);
 const expanded=n=>n<10?String(n):'('+parts(n).join(' + ')+')';
 function pairs(grade,day,subtract){const used=new Set();return Array.from({length:4},(_,i)=>{
  let a=grade===1?(subtract?20+day*3+i:11+day*2+i):grade===2?(subtract?65+day*5+i*4:21+day*4+i*3):(subtract?600+day*53+i*31:210+day*61+i*27);
  let b=grade===1?(subtract?3+(day+2*i)%9:2+(day+i)%7):grade===2?(subtract?12+(day*5+i*7)%28:12+(day*3+i*5)%23):(subtract?121+day*17+i*13:112+day*13+i*19);
  if(a%10===0)a++;if(b>=10&&b%10===0)b++;
  let total=subtract?a-b:a+b;while(used.has(total)){b++;total=subtract?a-b:a+b;}used.add(total);
  const operator=subtract?'−':'+';
  return {a,b,operator,total,partsA:parts(a),partsB:parts(b),equation:a+' '+operator+' '+b+' = '+total,decomposed:expanded(a)+' '+operator+' '+expanded(b)};
 });}
 for(const grade of [1,2,3])race.plan.grades[grade].forEach((day,d)=>{
  [false,true].forEach((subtract,k)=>{
   const id='hw-'+day.date+'-g'+grade+'-race-decomposition-'+(k+1),pageCode='OP'+grade+'-'+(10001+d*2+k),revision='race-decomposition-v1',placeCode=grade===1?'B1.2':'B1.1',codes=[placeCode,grade===3?'B2.5':'B2.4'];
   const task={title:subtract?'Match the subtraction pit stops':'Match the addition pit stops',prompt:'Example 1 is matched for you. Complete the other three.',directions:'Study the completed first example. Drag each of your three tiles onto the pad below its matching equation. Keep both numbers and the operation in the same order. You can also select a tile, then select a pad using touch or the keyboard. The example stays fixed; move your own tiles between pads or back to the bank if needed.',exampleIndex:0,pairs:pairs(grade,d,subtract),subtract,seed:grade*7+d*3+k,picture:new URL('grade-'+grade+'-car-v2.svg',base).href};
   const explanations={[placeCode]:'Represent and decompose whole numbers within '+(grade===1?'50.':grade===2?'200.':'1,000.'),[codes[1]]:'Connect '+(subtract?'subtraction':'addition')+' equations to representations of their numbers, within '+(grade===1?'50.':grade===2?'100.':'1,000.')};
   const page={id,qid:id,grade,pageCode,codes,title:task.title,prompt:task.prompt,directions:task.directions,homeworkOnly:true,homeworkWeek:race.week,homeworkDay:d,group:'race-decomposition',groupTitle:'Match decomposed numbers to equations',category:'number',ontarioTopic:'number',engine:'race-decomposition',kind:subtract?'decompose-subtraction':'decompose-addition',revision,
    learningGoal:'I can match the parts of each number to its '+(subtract?'subtraction':'addition')+' equation.',details:codes.map(code=>({code,curriculumExplanation:explanations[code],explanation:'Match a decomposed form to the same numbers and operation.',url:race.source.number})),
    config:{grade,pageCode,title:task.title,task,revision,raceWeek:true,narratePrompt:false,sourceStructure:'race-decomposition:'+(subtract?'subtract':'add'),sourceStructureLabel:'Decomposed-number matching · '+(subtract?'subtraction':'addition')}};
   race.pages.push(page);window.ML_NOVEMBER_ADDITION.pages.push(page);day.questions.push({id,title:page.title,codes,section:'Match decomposed numbers to equations',sectionId:'number:race-decomposition'});
  });
  day.questions.forEach((q,i)=>{q.number=i+1;race.pages.find(p=>p.id===q.id).config.questionNumber=i+1;});
 });
 race.plan.questionsPerDay=15;
})();
