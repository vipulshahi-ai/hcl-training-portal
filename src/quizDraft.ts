// Answers typed in a lab quiz but not saved yet. A sign-in lasts 30 minutes and
// the practicals take longer, so a draft must survive signing in again.
export type DraftAnswers = Record<string, string | number>;
const memory = new Map<string, DraftAnswers>();
export const draftKey = (quizId: string, version: string, studentCode: string) => `hcl-quiz-draft:${quizId}:${version}:${studentCode}`;
export function readDraft(key: string): DraftAnswers {
  const kept = memory.get(key);
  if (kept) return kept;
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) || '{}');
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter(([, v]) => typeof v === 'string' || Number.isInteger(v)));
  } catch { return {}; }
}
export function writeDraft(key: string, answers: DraftAnswers) {
  memory.set(key, answers);
  // The portal runs in a frame where browser storage can be blocked. The copy in memory still works.
  try {
    if (Object.keys(answers).length) window.localStorage.setItem(key, JSON.stringify(answers));
    else window.localStorage.removeItem(key);
  } catch { /* memory only */ }
}
