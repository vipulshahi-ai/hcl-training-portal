import type { FormEvent } from 'react';

export type ShortActivity = {
  id: string; version: string; title: string; steps: string[]; commands: string[];
  require_command_log: boolean; require_artifact: boolean; next_goal_options: string[];
  questions: {id:string;prompt:string;code:string;options:string[]}[];
};
export type ShortResult = {
  activity_id:string;version:string;score:number;maximum:number;task_result:string;next_goal:string;
  checks:{question_id:string;prompt:string;code:string;selected_text:string;correct:boolean;answer_text:string;explanation:string}[];
};
export function ShortActivityForm({activity,busy,onSubmit}:{activity:ShortActivity;busy:boolean;onSubmit:(event:FormEvent<HTMLFormElement>)=>void}) {
  return <form className="journey-form short-activity-form" onSubmit={onSubmit}>
    <input type="hidden" name="activity_id" value={activity.id}/>
    <input type="hidden" name="activity_version" value={activity.version}/>
    {activity.require_command_log && <>
      <label>How did the task go?<select name="task_result" required defaultValue=""><option value="" disabled>Choose one</option><option value="DONE">It worked</option><option value="BLOCKED">I got an error</option><option value="NEED_HELP">I need help</option></select></label>
      <label>Paste one command and its result<textarea name="command_log" required minLength={1} maxLength={2000} rows={3} placeholder="A few lines are enough. Include the real error if a command fails."/></label>
    </>}
    <h4>Quick check · {activity.questions.length} questions</h4>
    {activity.questions.map((q,index)=><fieldset className="short-question" key={q.id}>
      <legend>{index+1}. {q.prompt}</legend>
      {q.code && <pre className="journey-command-log">{q.code}</pre>}
      {q.options.map((option,i)=><label className="journey-choice" key={i}><input type="radio" name={`answer_${q.id}`} value={i} required/>{option}</label>)}
    </fieldset>)}
    {!!activity.next_goal_options.length && <label>What will you practise next?<select name="next_goal" required defaultValue=""><option value="" disabled>Choose one</option>{activity.next_goal_options.map(goal=><option key={goal}>{goal}</option>)}</select></label>}
    {activity.require_artifact && <fieldset><legend>Add your source</legend><p>Use a GitHub link or upload one file.</p>
      <label>GitHub repository or commit link<input type="url" name="repository_url" placeholder="https://github.com/…"/></label>
      <label>Source file (max 2 MiB)<input type="file" name="file"/></label>
    </fieldset>}
    <label className="journey-checkbox"><input type="checkbox" name="own_work" value="yes" required/>These answers and results are my own.</label>
    <button className="button primary" disabled={busy}>{busy?'Saving…':activity.require_command_log?'Save task and answers':'Save answers'}</button>
    <small>The portal checks your answers. Your teacher gives course marks.</small>
  </form>;
}
export function ShortActivityFeedback({result}:{result:ShortResult}) {
  const task:Record<string,string>={DONE:'It worked',BLOCKED:'I got an error',NEED_HELP:'I need help'};
  return <div className="short-feedback">
    <strong>{result.score}/{result.maximum} quick-check answers correct</strong>
    {result.task_result && <p>Your task result: {task[result.task_result] || result.task_result}</p>}
    <ol>{result.checks.map(q=><li key={q.question_id}>
      <strong>{q.prompt}</strong>
      {q.code && <pre className="journey-command-log">{q.code}</pre>}
      <ul className="journey-pointers"><li>Your answer: {q.selected_text}</li><li>{q.correct?'Correct.':`Correct answer: ${q.answer_text}`}</li><li>{q.explanation}</li></ul>
    </li>)}</ol>
    {result.next_goal && <p>Next practice goal: {result.next_goal}</p>}
  </div>;
}
