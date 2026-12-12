// Preserve an instructor's mark scale while switching through ungraded practice.
export function changeAssessmentType(form: HTMLFormElement, kind: string) {
  const maximum = form.elements.namedItem('maximum') as HTMLInputElement;
  const pass = form.elements.namedItem('pass_score') as HTMLInputElement;
  if (kind === 'QUIZ') {
    if (Number(maximum.value) > 0) {
      form.dataset.gradedMaximum = maximum.value;
      form.dataset.gradedPass = pass.value;
    }
    maximum.value = pass.value = '0';
    maximum.readOnly = pass.readOnly = true;
  } else {
    maximum.readOnly = pass.readOnly = false;
    if (Number(maximum.value) <= 0) {
      maximum.value = form.dataset.gradedMaximum || '10';
      pass.value = form.dataset.gradedPass || '6';
    }
  }
}
