const planKey = 'ufar-assessments-v1';
const planWeights = gradebookCore.examWeights;
$('plan-weight').append(...planWeights.map(weight => new Option(weight + '%', String(weight))));
for(let grade=0;grade<=20;grade+=0.5){
  $('plan-target').append(new Option(grade+' / 20',String(grade)));
}
$('plan-target').value='10';
$('plan-target').onchange=()=>renderPlan();
let plans = loadPlans();
function loadPlans() {
  try {
    const stored = JSON.parse(pref(planKey, '{}'));
    return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  } catch { return {}; }
}
let planEditing = -1;
let planMessage = null;

function planTotals(items) {
  return items.reduce((total, {grade, weight}) => ({
    weight: total.weight + weight,
    points: total.points + Math.round(grade * 100) * weight,
  }), {weight: 0, points: 0});
}

function canAddPlanItem(items, next) {
  return planTotals(items).weight + next.weight <= 100 && !items.some(item => item.final);
}

function selectedPlan() {
  const row = $('plan-subject').value;
  const saved = plans[row];
  if (!Array.isArray(saved)) return [];
  return saved.filter(item => item && typeof item.name === 'string' && Number.isFinite(item.grade)
    && item.grade >= 0 && item.grade <= 20 && (planWeights.includes(item.weight)
      || (item.final === true && Number.isInteger(item.weight) && item.weight > 0 && item.weight <= 100)));
}

function resetPlanEditor() {
  planEditing = -1;
  $('plan-name').disabled = false;
  $('plan-form').reset();
  $('plan-final-form').reset();
}

function renderPlanSelects() {
  const facultyPicker = $('plan-faculty');
  const yearPicker = $('plan-year');
  const semesterPicker = $('plan-semester');
  const subjectPicker = $('plan-subject');
  const faculty = facultyPicker.value || selectedGradebookFacultyId;
  const year = Number(yearPicker.value || selectedGradebookYear);
  const semester = semesterPicker.value;
  const subject = subjectPicker.value;

  facultyPicker.replaceChildren(...gradebookFacultyCatalog.map(item => new Option(item.names[lang],item.id)));
  facultyPicker.value = faculty;
  yearPicker.replaceChildren(...gradebookAcademicYears.map(year => new Option(t(97 + year), String(year))));
  yearPicker.value = String(year);

  if (faculty === 'informatics' && year === 1) {
    renderCoursePickers(semesterPicker, subjectPicker);
    semesterPicker.disabled = false;
    renderPlanCatalogNote(null);
    return;
  }

  const options = plannerSemesters(faculty,year);
  const chosen = options.find(item => item.id === semester);
  semesterPicker.replaceChildren(new Option(t(81),''), ...options.map(item=>new Option(item.names[lang],item.id)));
  semesterPicker.value = chosen?.id || '';
  semesterPicker.disabled = options.length === 0;
  const courses = chosen?.courses || [];
  const subjectOptions = courses.map(course=>new Option(`${course.names[lang]} · ${course.credits} ECTS`,course.id));
  subjectPicker.replaceChildren(new Option(t(72),''),...subjectOptions);
  subjectPicker.value = courses.some(course=>course.id===subject) ? subject : '';
  subjectPicker.disabled = !chosen;
  renderPlanCatalogNote(chosen, options.length === 0);
}

function plannerSemesters(faculty, year) {
  const blocks = gradebookFacultyCatalog.find(item=>item.id===faculty)?.years[year] || [];
  const semesters = new Map();
  for(const block of blocks) {
    const secondYearIma = faculty === 'informatics' && year === 2;
    const id = block.semesterGroup || (secondYearIma ? block.names[0].split(' · ')[0] : block.id);
    if(!semesters.has(id)) semesters.set(id,{
      id, names:block.semesterNames || (secondYearIma ? [id,id,id,id] : block.names), courses:[], block
    });
    semesters.get(id).courses.push(...block.courses);
  }
  return [...semesters.values()];
}

function renderPlanCatalogNote(selection, missing = false) {
  const note = $('plan-catalog-note');
  note.replaceChildren();
  if(missing) note.textContent = t(207);
  if(selection?.block.notice) note.textContent = selection.block.notice[lang]+' ';
  if(selection) {
    const url = academicPlanSource(selection.block);
    if(url) {
      const link = node('a',t(208));
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      note.append(link);
    }
  }
  note.hidden = !note.textContent.trim();
}

function renderCoursePickers(semesterPicker, subjectPicker, legacyName = '', selection = null) {
  const semesterId = selection?.semester ?? semesterPicker.value;
  const row = selection ? String(selection.row) : subjectPicker.value;
  const semester = curriculum.find(item => item.id === semesterId);
  const legacy = legacyName && semesterId === 'previous';
  const semesterOptions = curriculum.map(item => new Option(item.id, item.id));
  if (legacyName) semesterOptions.push(new Option(t(89), 'previous'));
  semesterPicker.replaceChildren(new Option(t(81), ''), ...semesterOptions);
  semesterPicker.value = legacy ? 'previous' : semester?.id ?? '';
  const subjects = semester?.blocks.flatMap(block => block.courses) ?? [];
  const options = subjects.map(course => new Option(course.names[lang], String(course.row)));
  if (legacy) options.push(new Option(legacyName, 'previous'));
  subjectPicker.replaceChildren(new Option(t(72), ''), ...options);
  subjectPicker.value = options.some(option => option.value === row) ? row : '';
  subjectPicker.disabled = !semester && !legacy;
}

function renderPlan() {
  const row = $('plan-subject').value;
  $('plan-content').hidden = !row;
  $('plan-message').hidden = planMessage === null;
  $('plan-message').textContent = planMessage === null ? '' : t(planMessage);
  if (!row) return;

  const items = selectedPlan();
  const {weight, points} = planTotals(items);
  const finished = weight === 100;
  const hasFinal = items.some(item => item.final);
  const finalGrade = Math.round(points / 100) / 100;
  const workbookField = yearFields.get(Number(row));
  const saved = workbookField ? savedYearGrades[row] : null;
  $('plan-score-label').textContent = t(finished ? 78 : 64);
  $('plan-score').textContent = items.length ? `${fmt(finished ? finalGrade : points / 10000)} / 20` : '—';
  $('plan-total').textContent = `${weight}%`;
  $('plan-remaining').textContent = `${100 - weight}%`;
  $('plan-current').textContent = weight ? `${fmt(points / (100 * weight))} / 20` : '—';
  const remainingTarget = $('plan-next-target');
  remainingTarget.hidden = !weight || finished;
  if (weight && !finished) {
    const goal = Number($('plan-target').value);
    const target = gradebookCore.requiredRemainingGrade(points / 10000, 100 - weight, goal);
    $('plan-next-grade').textContent = target.status === 'impossible'
      ? t(23) : `${fmt(target.required, Number.isInteger(target.required) ? 0 : 1)} / 20`;
    $('plan-next-note').textContent = target.status === 'secured' ? t(24) : t(213);
  }
  $('plan-progress-fill').style.width = `${Math.min(100, weight)}%`;
  $('plan-saved').textContent = Number.isFinite(saved) ? `${t(79)} · ${fmt(saved)} / 20` : '';
  $('plan-apply').hidden = !workbookField || !finished || saved === finalGrade;
  $('plan-final-form').hidden = !items.length || finished || hasFinal || planEditing >= 0;
  $('plan-form').hidden = (hasFinal || finished) && planEditing < 0;
  $('plan-weight').disabled = planEditing >= 0 && items[planEditing]?.final === true;
  $('plan-submit').textContent = t(planEditing < 0 ? 10 : 27);
  $('plan-cancel').hidden = planEditing < 0;

  const list = $('plan-items');
  list.replaceChildren();
  items.forEach((item, index) => {
    const card = node('div', '', 'grade-row');
    const caption = node('div', '');
    const title = item.final ? t(75) : item.name || `${t(74)} ${index + 1}`;
    caption.append(node('b', title), node('small', `${fmt(item.grade)} / 20 · ${item.weight}%`));
    const actions = node('div', '', 'actions');
    const edit = button(t(13), () => {
      planEditing = index;
      planMessage = null;
      $('plan-name').value = item.name;
      $('plan-name').disabled = item.final;
      $('plan-grade').value = item.grade;
      resetGradeValidation($('plan-grade'));
      $('plan-weight').value = String(item.weight);
      renderPlan();
      $('plan-grade').focus();
    });
    const remove = button(t(14), () => {
      const revised = items.filter((_, position) => position !== index);
      savePlan(rebalancePlan(revised));
      ($('plan-form').hidden ? $('plan-subject') : $('plan-grade')).focus();
    });
    edit.setAttribute('aria-label', `${t(13)} · ${title}`);
    remove.setAttribute('aria-label', `${t(14)} · ${title}`);
    actions.append(edit, remove);
    card.append(caption, actions);
    list.append(card);
  });
}

function rebalancePlan(items) {
  const finalWeight = 100 - planTotals(items.filter(item => !item.final)).weight;
  return items.flatMap(item => !item.final ? [item] : finalWeight > 0 ? [{...item, weight: finalWeight}] : []);
}

function savePlan(items) {
  plans[$('plan-subject').value] = items;
  set(planKey, JSON.stringify(plans));
  resetPlanEditor();
  planMessage = null;
  renderPlan();
}

function changePlanSelection(resetSemester = false) {
  if (resetSemester) $('plan-semester').value = '';
  $('plan-subject').value = '';
  resetPlanEditor();
  planMessage = null;
  renderPlanSelects();
  renderPlan();
}
$('plan-faculty').onchange = () => changePlanSelection(true);
$('plan-year').onchange = () => changePlanSelection(true);
$('plan-semester').onchange = () => changePlanSelection();
$('plan-subject').onchange = () => {
  resetPlanEditor();
  planMessage = null;
  renderPlan();
};
$('plan-cancel').onclick = () => {
  resetPlanEditor();
  planMessage = null;
  renderPlan();
  $('plan-subject').focus();
};
$('plan-form').onsubmit = event => {
  event.preventDefault();
  if (!$('plan-subject').value) return;
  const items = selectedPlan();
  const prior = items[planEditing];
  const grade = num('plan-grade');
  const weight = prior?.final ? prior.weight : Number($('plan-weight').value);
  if (!gradebookCore.isHalfPoint(grade) || (!prior?.final && !planWeights.includes(weight))) return;
  const next = {name: $('plan-name').value.trim(), grade, weight, final: prior?.final === true};
  const revised = [...items];
  if (planEditing < 0) {
    if (!canAddPlanItem(items, next)) { planMessage = 68; renderPlan(); return; }
    revised.push(next);
  } else revised[planEditing] = next;
  if (planTotals(revised.filter(item => !item.final)).weight > 100 ||
      (revised.some(item => item.final) && planTotals(revised.filter(item => !item.final)).weight === 100)) {
    planMessage = 68;
    renderPlan();
    return;
  }
  savePlan(rebalancePlan(revised));
  ($('plan-form').hidden ? $('plan-subject') : $('plan-grade')).focus();
};
$('plan-final-form').onsubmit = event => {
  event.preventDefault();
  if (!$('plan-subject').value) return;
  const grade = num('plan-final');
  const items = selectedPlan();
  const weight = 100 - planTotals(items).weight;
  if (!gradebookCore.isHalfPoint(grade) || weight <= 0 || items.some(item => item.final)) return;
  savePlan([...items, {name: '', grade, weight, final: true}]);
  ($('plan-apply').hidden ? $('plan-subject') : $('plan-apply')).focus();
};
$('plan-apply').onclick = () => {
  const row = $('plan-subject').value;
  const field = yearFields.get(Number(row));
  const {weight, points} = planTotals(selectedPlan());
  const grade = Math.round(points / 100) / 100;
  if (!field || weight !== 100 || savedYearGrades[row] === grade) return;
  if (Number.isFinite(savedYearGrades[row]) && !confirm(t(80))) return;
  field.value = String(grade);
  resetGradeValidation(field);
  field.oninput();
  planMessage = 70;
  renderPlan();
  $('plan-subject').focus();
};
