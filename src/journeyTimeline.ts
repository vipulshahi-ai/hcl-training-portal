import copy from '../content/student-journey.json';

type Task = { id: string; title: string; instructions: string; sequence: number; published: boolean };
type Step = { milestone: Task; state: string };

export function taskCopy(task: Task) {
  const saved = copy.find(item => item.id === task.id);
  // Faculty edits take priority over the short copy of the final Docker tasks.
  if (saved?.source_title === task.title && saved.source_instructions === task.instructions) {
    return { title: saved.title, bullets: saved.bullets };
  }
  return { title: task.title, bullets: task.instructions.split(/\n+|(?<=[.!?])\s+(?=[A-Z])/).map(s => s.trim()).filter(Boolean) };
}

export function timeline<T extends Step>(items: T[]) {
  const sorted = [...items].sort((a, b) => a.milestone.sequence - b.milestone.sequence || a.milestone.id.localeCompare(b.milestone.id));
  const active = sorted.filter(item => item.milestone.published);
  const later = sorted.filter(item => !item.milestone.published);
  const next = ['CHANGES_REQUESTED', 'IN_PROGRESS', 'NOT_STARTED'].map(state => active.find(item => item.state === state)).find(Boolean);
  return { active, later, nextId: next?.milestone.id || '' };
}
