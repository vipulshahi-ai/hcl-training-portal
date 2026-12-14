/* Short learning activities. All answer keys stay in the server definition. */
function activityDefinition_(m) {
  if (!m.activity_id) return null;
  var a=(PORTAL_CONTENT_.short_activities||[]).find(function(a){return a.id===m.activity_id&&String(a.version)===String(m.activity_version);});
  if(!a) fail_(409,'This activity changed. Ask your teacher to update the step.');
  return a;
}
function publicActivity_(m) {
  var a=activityDefinition_(m);
  if(!a) return null;
  return {id:a.id,version:a.version,title:a.title,steps:a.steps,commands:a.commands,
    require_command_log:a.require_command_log,require_artifact:a.require_artifact,next_goal_options:a.next_goal_options,
    questions:a.questions.map(function(q){return {id:q.id,prompt:q.prompt,code:q.code,options:q.options};})};
}
function shortActivityMilestone_(a) {
  return {title:a.title,instructions:a.steps.join('\n'),rubric:a.course_rubric,activity_id:a.id,activity_version:a.version,
    submission_requirements:{require_artifact:a.require_artifact,require_command_log:a.require_command_log,checklist:[]},
    content_release:'docker-short-activities-1'};
}
function gradeShortActivity_(a,b,stamp) {
  if(b.activity_id!==a.id||String(b.activity_version)!==String(a.version)) fail_(409,'This step changed. Reopen it before you submit.');
  var answers=b.answers;
  if(typeof answers==='string') {try {answers=JSON.parse(answers);}catch(e){fail_(400,'Answer each quick-check question.');}}
  if(!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==a.questions.length||a.questions.some(function(q){return !Object.prototype.hasOwnProperty.call(answers,q.id)||!Number.isInteger(answers[q.id])||answers[q.id]<0||answers[q.id]>=q.options.length;})) fail_(400,'Choose one answer for every quick-check question.');
  if(b.own_work!=='yes') fail_(400,'Confirm that these answers and results are your own.');
  var task=a.require_command_log?String(b.task_result||''):'', goals=a.next_goal_options||[],goal=String(b.next_goal||'');
  if(a.require_command_log&&['DONE','BLOCKED','NEED_HELP'].indexOf(task)<0) fail_(400,'Choose your task result.');
  if(goals.length&&goals.indexOf(goal)<0) fail_(400,'Choose your next practice goal.');
  var checks=a.questions.map(function(q){return {question_id:q.id,prompt:q.prompt,code:q.code,selected_index:answers[q.id],selected_text:q.options[answers[q.id]],correct:answers[q.id]===q.answer,answer:q.answer,answer_text:q.options[q.answer],explanation:q.explanation};});
  return {activity_id:a.id,version:a.version,score:checks.filter(function(q){return q.correct;}).length,maximum:checks.length,
    checks:checks,task_result:task,next_goal:goal,own_work:true,checked_at:stamp,grading_method:'SERVER_ANSWER_KEY',official:false};
}
function shortActivityReport_(e) {
  var a=e.short_activity;
  if(!a) return '';
  return '<h3>Quick check</h3><p>'+a.score+'/'+a.maximum+' correct (practice only)</p><p>Task result: '+htmlEscape_(a.task_result||'Choice activity')+'</p><ul>'+a.checks.map(function(q){return '<li>'+htmlEscape_(q.prompt)+'<br>Student choice: '+htmlEscape_(q.selected_text)+'<br>'+(q.correct?'Correct':'Try again')+' — '+htmlEscape_(q.explanation)+'</li>';}).join('')+'</ul>'+(a.next_goal?'<p>Next practice goal: '+htmlEscape_(a.next_goal)+'</p>':'');
}
