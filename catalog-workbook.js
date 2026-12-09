// Module numbers transcribed from the matching Moodle study plans.
const catalogWorkbookModules = {
  "law-y2-s1": [{"module":"2.1","courseIds":["law-y2-s1-01","law-y2-s1-02","law-y2-s1-03","law-y2-s1-04"]},{"module":"2.2","courseIds":["law-y2-s1-05"]},{"module":"2.3","courseIds":["law-y2-s1-06","law-y2-s1-07","law-y2-s1-08","law-y2-s1-09","law-y2-s1-10","law-y2-s1-11","law-y2-s1-12","law-y2-s1-13"]}],
  "law-y2-s2": [{"module":"2.4","courseIds":["law-y2-s2-01","law-y2-s2-02","law-y2-s2-03","law-y2-s2-04","law-y2-s2-05","law-y2-s2-06"]},{"module":"2.5","courseIds":["law-y2-s2-07"]},{"module":"2.6","courseIds":["law-y2-s2-08","law-y2-s2-09","law-y2-s2-10","law-y2-s2-11","law-y2-s2-12","law-y2-s2-13","law-y2-s2-14"]}],
  "law-y3-s3": [{"module":"3.1","courseIds":["law-y3-s3-01","law-y3-s3-02","law-y3-s3-03","law-y3-s3-04","law-y3-s3-05"]},{"module":"3.2","courseIds":["law-y3-s3-06","law-y3-s3-07","law-y3-s3-08","law-y3-s3-09","law-y3-s3-10"]},{"module":"3.3","courseIds":["law-y3-s3-11","law-y3-s3-12"]}],
  "law-y3-s4": [{"module":"3.4","courseIds":["law-y3-s4-01","law-y3-s4-02","law-y3-s4-03","law-y3-s4-04","law-y3-s4-13"]},{"module":"3.5","courseIds":["law-y3-s4-05","law-y3-s4-06","law-y3-s4-07","law-y3-s4-08","law-y3-s4-12","law-y3-s4-14"]},{"module":"3.6","courseIds":["law-y3-s4-09","law-y3-s4-10","law-y3-s4-11"]}],
  "law-y4-s5": [{"module":"4.1","courseIds":["law-y4-s5-01","law-y4-s5-02","law-y4-s5-03","law-y4-s5-11","law-y4-s5-12"]},{"module":"4.2","courseIds":["law-y4-s5-04","law-y4-s5-05","law-y4-s5-06","law-y4-s5-07","law-y4-s5-08","law-y4-s5-13"]},{"module":"4.3","courseIds":["law-y4-s5-09","law-y4-s5-10"]}],
  "law-y4-s6": [{"module":"4.4","courseIds":["law-y4-s6-01","law-y4-s6-02","law-y4-s6-03","law-y4-s6-08"]},{"module":"4.5","courseIds":["law-y4-s6-04","law-y4-s6-05","law-y4-s6-09","law-y4-s6-10"]},{"module":"4.6","courseIds":["law-y4-s6-06"]},{"module":"4.7","courseIds":["law-y4-s6-07"]}],
  "finance-business-y2-s1": [{"module":"2.1","courseIds":["finance-business-y2-s1-01","finance-business-y2-s1-02","finance-business-y2-s1-03"]},{"module":"2.2","courseIds":["finance-business-y2-s1-04"]},{"module":"2.3","courseIds":["finance-business-y2-s1-05","finance-business-y2-s1-06","finance-business-y2-s1-07","finance-business-y2-s1-08","finance-business-y2-s1-09","finance-business-y2-s1-10","finance-business-y2-s1-11","finance-business-y2-s1-12","finance-business-y2-s1-13"]}],
  "finance-business-y2-s2": [{"module":"2.4","courseIds":["finance-business-y2-s2-01","finance-business-y2-s2-02","finance-business-y2-s2-03","finance-business-y2-s2-04"]},{"module":"2.5","courseIds":["finance-business-y2-s2-05"]},{"module":"2.6","courseIds":["finance-business-y2-s2-06","finance-business-y2-s2-07","finance-business-y2-s2-08","finance-business-y2-s2-09","finance-business-y2-s2-10","finance-business-y2-s2-11","finance-business-y2-s2-12","finance-business-y2-s2-13","finance-business-y2-s2-14"]}],
  "finance-business-y3-s1": [{"module":"3.1","courseIds":["finance-business-y3-s1-01","finance-business-y3-s1-02","finance-business-y3-s1-03","finance-business-y3-s1-04"]},{"module":"3.2","courseIds":["finance-business-y3-s1-05","finance-business-y3-s1-06"]},{"module":"3.3","courseIds":["finance-business-y3-s1-07","finance-business-y3-s1-08","finance-business-y3-s1-09","finance-business-y3-s1-10"]}],
  "finance-business-y3-s2": [{"module":"3.4","courseIds":["finance-business-y3-s2-01","finance-business-y3-s2-02","finance-business-y3-s2-03"]},{"module":"3.5","courseIds":["finance-business-y3-s2-04","finance-business-y3-s2-05"]},{"module":"3.6","courseIds":["finance-business-y3-s2-06","finance-business-y3-s2-07","finance-business-y3-s2-08","finance-business-y3-s2-09"]}],
  "management-business-y2-s1": [{"module":"2.1","courseIds":["management-business-y2-s1-01","management-business-y2-s1-02","management-business-y2-s1-03"]},{"module":"2.2","courseIds":["management-business-y2-s1-04"]},{"module":"2.3","courseIds":["management-business-y2-s1-05","management-business-y2-s1-06","management-business-y2-s1-07","management-business-y2-s1-08","management-business-y2-s1-09","management-business-y2-s1-10","management-business-y2-s1-11","management-business-y2-s1-12","management-business-y2-s1-13"]}],
  "management-business-y2-s2": [{"module":"2.4","courseIds":["management-business-y2-s2-01","management-business-y2-s2-02","management-business-y2-s2-03","management-business-y2-s2-04"]},{"module":"2.5","courseIds":["management-business-y2-s2-05"]},{"module":"2.6","courseIds":["management-business-y2-s2-06","management-business-y2-s2-07","management-business-y2-s2-08","management-business-y2-s2-09","management-business-y2-s2-10","management-business-y2-s2-11","management-business-y2-s2-12","management-business-y2-s2-13","management-business-y2-s2-14"]}],
  "management-business-y3-s1": [{"module":"3.1","courseIds":["management-business-y3-s1-01","management-business-y3-s1-02","management-business-y3-s1-03","management-business-y3-s1-04"]},{"module":"3.2","courseIds":["management-business-y3-s1-05","management-business-y3-s1-06"]},{"module":"3.3","courseIds":["management-business-y3-s1-07","management-business-y3-s1-08","management-business-y3-s1-09","management-business-y3-s1-10"]}],
  "management-business-y3-s2": [{"module":"3.4","courseIds":["management-business-y3-s2-01","management-business-y3-s2-02","management-business-y3-s2-03"]},{"module":"3.5","courseIds":["management-business-y3-s2-04","management-business-y3-s2-05"]},{"module":"3.6","courseIds":["management-business-y3-s2-06","management-business-y3-s2-07","management-business-y3-s2-08","management-business-y3-s2-09"]}],
  "finance-y4-s1": [{"module":"4.1","courseIds":["finance-y4-s1-01","finance-y4-s1-02","finance-y4-s1-03","finance-y4-s1-04","finance-y4-s1-05"]},{"module":"4.2","courseIds":["finance-y4-s1-06","finance-y4-s1-07"]},{"module":"4.3","courseIds":["finance-y4-s1-08","finance-y4-s1-09"]}],
  "finance-y4-s2": [{"module":"4.4","courseIds":["finance-y4-s2-01","finance-y4-s2-02","finance-y4-s2-03","finance-y4-s2-04"]},{"module":"4.5","courseIds":["finance-y4-s2-05"]},{"module":"4.6","courseIds":["finance-y4-s2-06","finance-y4-s2-07","finance-y4-s2-08"]},{"module":"4.7","courseIds":["finance-y4-s2-09"]}],
  "management-y4-s1": [{"module":"4.1","courseIds":["management-y4-s1-01","management-y4-s1-02","management-y4-s1-03"]},{"module":"4.2","courseIds":["management-y4-s1-04","management-y4-s1-05"]},{"module":"4.3","courseIds":["management-y4-s1-06","management-y4-s1-07","management-y4-s1-08"]}],
  "management-y4-s2": [{"module":"4.4","courseIds":["management-y4-s2-01","management-y4-s2-02","management-y4-s2-03"]},{"module":"4.5","courseIds":["management-y4-s2-04"]},{"module":"4.6","courseIds":["management-y4-s2-05","management-y4-s2-06","management-y4-s2-07"]},{"module":"4.7","courseIds":["management-y4-s2-08"]}],
  "marketing-y2-s1": [{"module":"2.1","courseIds":["marketing-y2-s1-01","marketing-y2-s1-02","marketing-y2-s1-03"]},{"module":"2.2","courseIds":["marketing-y2-s1-04"]},{"module":"2.3","courseIds":["marketing-y2-s1-05","marketing-y2-s1-06","marketing-y2-s1-07","marketing-y2-s1-08","marketing-y2-s1-09","marketing-y2-s1-10","marketing-y2-s1-11","marketing-y2-s1-12","marketing-y2-s1-13","marketing-y2-s1-14"]}],
  "marketing-y2-s2": [{"module":"2.4","courseIds":["marketing-y2-s2-01","marketing-y2-s2-02","marketing-y2-s2-03","marketing-y2-s2-04"]},{"module":"2.5","courseIds":["marketing-y2-s2-05"]},{"module":"2.6","courseIds":["marketing-y2-s2-06","marketing-y2-s2-07","marketing-y2-s2-08","marketing-y2-s2-09","marketing-y2-s2-10","marketing-y2-s2-11","marketing-y2-s2-12","marketing-y2-s2-13","marketing-y2-s2-14"]}],
  "marketing-y3-s1": [{"module":"3.1","courseIds":["marketing-y3-s1-01","marketing-y3-s1-02","marketing-y3-s1-03"]},{"module":"3.2","courseIds":["marketing-y3-s1-04","marketing-y3-s1-05","marketing-y3-s1-06"]},{"module":"3.3","courseIds":["marketing-y3-s1-07","marketing-y3-s1-08"]}],
  "marketing-y3-s2": [{"module":"3.4","courseIds":["marketing-y3-s2-01","marketing-y3-s2-02","marketing-y3-s2-03","marketing-y3-s2-04","marketing-y3-s2-05"]},{"module":"3.5","courseIds":["marketing-y3-s2-06","marketing-y3-s2-07","marketing-y3-s2-08","marketing-y3-s2-09"]},{"module":"3.6","courseIds":["marketing-y3-s2-10","marketing-y3-s2-11"]}],
  "marketing-y4-s1": [{"module":"1","courseIds":["marketing-y4-s1-01","marketing-y4-s1-02","marketing-y4-s1-03","marketing-y4-s1-04"]},{"module":"2","courseIds":["marketing-y4-s1-05","marketing-y4-s1-06","marketing-y4-s1-07"]},{"module":"3","courseIds":["marketing-y4-s1-08","marketing-y4-s1-09"]}],
  "marketing-y4-s2": [{"module":"4","courseIds":["marketing-y4-s2-01","marketing-y4-s2-02","marketing-y4-s2-03"]},{"module":"5","courseIds":["marketing-y4-s2-04","marketing-y4-s2-05","marketing-y4-s2-06","marketing-y4-s2-07"]},{"module":"6","courseIds":["marketing-y4-s2-08"]},{"module":"7","courseIds":["marketing-y4-s2-09"]}]
};
const catalogWorkbookElectives = {
  "law-y2-s1": {"law-y2-s1-08":"law-y2-s1-elective","law-y2-s1-09":"law-y2-s1-elective","law-y2-s1-10":"law-y2-s1-elective","law-y2-s1-11":"law-y2-s1-elective","law-y2-s1-12":"law-y2-s1-elective","law-y2-s1-13":"law-y2-s1-elective"},
  "law-y2-s2": {"law-y2-s2-09":"law-y2-s2-elective","law-y2-s2-10":"law-y2-s2-elective","law-y2-s2-11":"law-y2-s2-elective","law-y2-s2-12":"law-y2-s2-elective","law-y2-s2-13":"law-y2-s2-elective","law-y2-s2-14":"law-y2-s2-elective"},
  "law-y3-s4": {"law-y3-s4-12":"law-y3-s4-elective","law-y3-s4-13":"law-y3-s4-elective","law-y3-s4-14":"law-y3-s4-elective"},
  "law-y4-s5": {"law-y4-s5-11":"law-y4-s5-elective","law-y4-s5-12":"law-y4-s5-elective","law-y4-s5-13":"law-y4-s5-elective"},
  "law-y4-s6": {"law-y4-s6-08":"law-y4-s6-elective","law-y4-s6-09":"law-y4-s6-elective","law-y4-s6-10":"law-y4-s6-elective"},
  "finance-business-y2-s1": {"finance-business-y2-s1-08":"finance-business-y2-s1-elective","finance-business-y2-s1-09":"finance-business-y2-s1-elective","finance-business-y2-s1-10":"finance-business-y2-s1-elective","finance-business-y2-s1-11":"finance-business-y2-s1-elective","finance-business-y2-s1-12":"finance-business-y2-s1-elective","finance-business-y2-s1-13":"finance-business-y2-s1-elective"},
  "finance-business-y2-s2": {"finance-business-y2-s2-09":"finance-business-y2-s2-elective","finance-business-y2-s2-10":"finance-business-y2-s2-elective","finance-business-y2-s2-11":"finance-business-y2-s2-elective","finance-business-y2-s2-12":"finance-business-y2-s2-elective","finance-business-y2-s2-13":"finance-business-y2-s2-elective","finance-business-y2-s2-14":"finance-business-y2-s2-elective"},
  "management-business-y2-s1": {"management-business-y2-s1-08":"management-business-y2-s1-elective","management-business-y2-s1-09":"management-business-y2-s1-elective","management-business-y2-s1-10":"management-business-y2-s1-elective","management-business-y2-s1-11":"management-business-y2-s1-elective","management-business-y2-s1-12":"management-business-y2-s1-elective","management-business-y2-s1-13":"management-business-y2-s1-elective"},
  "management-business-y2-s2": {"management-business-y2-s2-09":"management-business-y2-s2-elective","management-business-y2-s2-10":"management-business-y2-s2-elective","management-business-y2-s2-11":"management-business-y2-s2-elective","management-business-y2-s2-12":"management-business-y2-s2-elective","management-business-y2-s2-13":"management-business-y2-s2-elective","management-business-y2-s2-14":"management-business-y2-s2-elective"},
  "marketing-y2-s1": {"marketing-y2-s1-08":"marketing-y2-s1-elective","marketing-y2-s1-09":"marketing-y2-s1-elective","marketing-y2-s1-10":"marketing-y2-s1-elective","marketing-y2-s1-11":"marketing-y2-s1-elective","marketing-y2-s1-12":"marketing-y2-s1-elective","marketing-y2-s1-13":"marketing-y2-s1-elective","marketing-y2-s1-14":"marketing-y2-s1-elective"},
  "marketing-y2-s2": {"marketing-y2-s2-09":"marketing-y2-s2-elective","marketing-y2-s2-10":"marketing-y2-s2-elective","marketing-y2-s2-11":"marketing-y2-s2-elective","marketing-y2-s2-12":"marketing-y2-s2-elective","marketing-y2-s2-13":"marketing-y2-s2-elective","marketing-y2-s2-14":"marketing-y2-s2-elective"}
};
const workbookSemesterSelection = new Map();
let catalogWorkbookView = null;

function workbookSemesterNumber(template, faculty, year) {
  if (faculty === 'informatics' && year === 2) {
    return template.names[0].startsWith('B2') ? 2 : 1;
  }
  const match = (template.semesterGroup || template.id).match(/(?:^|-)[sa](\d+)(?:-|$)/);
  return match && Number(match[1]) % 2 === 0 ? 2 : 1;
}

function workbookSemesterName(faculty, year, number) {
  if (year === 1 && ['law', 'marketing'].includes(faculty)) return 'A' + number;
  if (year === 2 && faculty === 'informatics') return 'B' + number;
  return `${t(62)} ${number}`;
}

function workbookTemplates(faculty, year) {
  return gradebookFacultyCatalog.find(item => item.id === faculty)?.years[year] || [];
}

function workbookCourseGroups(template) {
  const mapped = catalogWorkbookModules[template.id];
  if (!mapped) return [{template, title: localizedGradebookName(template.names), courses: template.courses}];
  return mapped.map(({module, courseIds}) => ({
    template,
    title: `${t(52)} ${module}`,
    courses: courseIds.map(id => template.courses.find(course => course.id === id)).filter(Boolean),
  }));
}

function workbookChoiceGroup(template, course) {
  return course.choiceGroup || catalogWorkbookElectives[template.id]?.[course.id];
}

function isWorkbookElective(template, course) {
  return Boolean(workbookChoiceGroup(template, course)) || /elective|\boptional\b/i.test(course.names[0]);
}

function workbookSavedSubject(templateId, courseId) {
  return gradebookBlocks()
    .filter(block => block.templateId === templateId)
    .flatMap(block => block.subjects)
    .find(subject => subject.catalogId === courseId);
}

function workbookFinalText(subject) {
  return subject?.workbookFinal ?? '';
}

function workbookHasGrade(subject) {
  return workbookFinalText(subject) !== ''
    || subject?.assessments.some(item => item.grade !== '') === true;
}

function workbookSubjectForCalculation(template, course) {
  const saved = workbookSavedSubject(template.id, course.id);
  return {
    ...saved,
    name: localizedGradebookName(course.names),
    catalogId: course.id,
    credits: String(course.credits),
    assessments: saved?.assessments || gradebookAssessmentRecords(course.assessmentWeights),
  };
}

function setWorkbookFinalGrade(template, course, value) {
  let subject = workbookSavedSubject(template.id, course.id);
  if (!subject && value === '') return;
  if (!subject) {
    const blocks = gradebookBlocks();
    let block = blocks.find(item => item.templateId === template.id);
    if (!block) {
      block = blocks.find(item => !item.templateId && !item.subjects.length);
      if (!block) {
        block = createGradebookBlock();
        blocks.push(block);
      }
      block.templateId = template.id;
      block.name = localizedGradebookName(template.names);
    }
    subject = workbookSubjectForCalculation(template, course);
    subject.id = newGradebookId('subject');
    block.subjects.push(subject);
  }
  subject.workbookFinal = value;
  saveGradebook();
}

function workbookFormatGrade(grade) {
  return grade === null ? '—' : `${fmt(grade)} / 20`;
}

function workbookAverageText(summary, missingOption = false) {
  if (summary.average === null) return '—';
  return summary.validCount === summary.totalCount && !missingOption
    ? workbookFormatGrade(summary.average)
    : `${workbookFormatGrade(summary.average)} · ${t(222)}`;
}

function workbookTrackFromSaved(templates) {
  for (const year of [selectedGradebookYear, selectedGradebookYear === 5 ? 6 : 5]) {
    const yearTemplates = workbookTemplates(selectedGradebookFacultyId, year);
    for (const block of gradebookBlocks(year)) {
      const template = yearTemplates.find(item => item.id === block.templateId && item.track);
      if (template && block.subjects.length) return template.track;
    }
  }
  return templates[0]?.track;
}

function renderCatalogWorkbook() {
  const faculty = selectedGradebookFacultyId;
  const year = selectedGradebookYear;
  const templates = workbookTemplates(faculty, year);
  const trackPicker = $('catalog-track');
  const hasTracks = templates.some(template => template.track);
  $('catalog-track-label').hidden = !hasTracks;
  let track;
  if (hasTracks) {
    track = pref('ufar-workbook-law-track', '') || workbookTrackFromSaved(templates);
    if (!templates.some(template => template.track === track)) track = templates[0].track;
    trackPicker.replaceChildren(option('private', t(216)), option('public', t(217)));
    trackPicker.value = track;
    trackPicker.onchange = () => {
      set('ufar-workbook-law-track', trackPicker.value);
      renderCatalogWorkbook();
    };
  }

  const selectionKey = [faculty, year, track].join(':');
  const currentSemester = workbookSemesterSelection.get(selectionKey) || 1;
  const activeTemplates = templates.filter(template => !hasTracks || template.track === track);
  const semesterTemplates = activeTemplates.filter(template => workbookSemesterNumber(template, faculty, year) === currentSemester);
  const semesters = $('catalog-semesters');
  semesters.setAttribute('aria-label', t(62));
  semesters.replaceChildren(...[1, 2].map(number => {
    const picker = button(workbookSemesterName(faculty, year, number), () => {
      workbookSemesterSelection.set(selectionKey, number);
      renderCatalogWorkbook();
      semesters.children[number - 1].focus();
    });
    picker.setAttribute('aria-pressed', String(number === currentSemester));
    picker.setAttribute('aria-controls', 'catalog-workbook-blocks');
    return picker;
  }));

  const source = $('catalog-workbook-source');
  const sourceTemplate = semesterTemplates.find(template => template.notice)
    || semesterTemplates.find(template => template.sourceFile || template.sourceUrl);
  source.textContent = sourceTemplate?.notice ? sourceTemplate.notice[lang] + ' ' : '';
  if (sourceTemplate) {
    const url = academicPlanSource(sourceTemplate);
    if (url) {
      const link = node('a', t(208));
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      source.append(link);
    }
  }
  source.hidden = !source.textContent.trim();

  const area = $('catalog-workbook-blocks');
  const semesterResult = node('strong', '—');
  const semesterSummary = node('div', '', 'answer catalog-semester-result');
  semesterSummary.setAttribute('aria-live', 'polite');
  semesterSummary.append(node('small', t(53)), semesterResult);
  const grid = node('div', '', 'catalog-block-grid');
  const groups = semesterTemplates.flatMap(workbookCourseGroups)
    .map(group => ({...group, courses: group.courses.filter(course => course.credits > 0 && !course.excludeFromGpa)}))
    .filter(group => group.courses.length);
  area.replaceChildren(semesterSummary, grid);
  const notes = groups.some(group => group.courses.some(course => isWorkbookElective(group.template, course)));
  if (notes) area.append(node('p', t(214), 'muted catalog-workbook-note'));

  catalogWorkbookView = {
    groups: groups.map(group => makeCatalogWorkbookBlock(group, grid)),
    activeTemplates, semesterTemplates, semesterResult,
  };
  if (typeof installGradeStepper === 'function') {
    area.querySelectorAll('input[type="number"]').forEach(installGradeStepper);
    translateGradeSteppers();
  }
  updateCatalogWorkbook();
}

function makeCatalogWorkbookBlock(group, grid) {
  const card = node('section', '', 'year-block');
  const title = node('h4', group.title);
  const value = node('strong', '—');
  const standing = node('span', '', 'block-status');
  const header = node('div', '', 'catalog-block-header');
  const credits = node('small', '', 'muted');
  const headerTitle = node('div', '');
  headerTitle.append(title, credits);
  header.append(headerTitle, value);
  const rowGrid = node('div', '', 'catalog-course-grid');
  card.append(header, standing, rowGrid);
  const rows = group.courses.map(course => {
    const name = localizedGradebookName(course.names);
    const field = node('label', '', 'year-course');
    const caption = node('span', name);
    const elective = isWorkbookElective(group.template, course);
    caption.append(node('small', `${course.credits} ECTS${elective ? ' · ' + t(220) : ''}`));
    const input = node('input', '');
    input.type = 'number';
    input.min = '0';
    input.max = '20';
    input.step = '0.5';
    input.inputMode = 'decimal';
    input.dataset.catalogCourse = course.id;
    input.setAttribute('aria-label', `${name} · ${t(205)}`);
    input.value = workbookFinalText(workbookSavedSubject(group.template.id, course.id));
    input.oninput = () => {
      if (!input.validity.valid) return;
      if (input.value !== '' && !gradebookCore.isHalfPoint(input.valueAsNumber)) return;
      setWorkbookFinalGrade(group.template, course, input.value);
      updateGradebookOutputs();
    };
    field.append(caption, input);
    rowGrid.append(field);
    return {course, input, choiceGroup: workbookChoiceGroup(group.template, course)};
  });
  const hint = node('div', '', 'muted block-hint');
  hint.setAttribute('aria-live', 'polite');
  card.append(hint);
  grid.append(card);
  return {template: group.template, rows, value, credits, standing, hint};
}

function workbookSelectedElectives(templates) {
  const chosen = new Map();
  for (const template of templates) for (const course of template.courses) {
    const key = workbookChoiceGroup(template, course);
    if (!key || !workbookHasGrade(workbookSavedSubject(template.id, course.id))) continue;
    if (!chosen.has(key)) chosen.set(key, new Set());
    chosen.get(key).add(course.choiceVariant || course.id);
  }
  return chosen;
}

function workbookIncludesCourse(template, course, selected) {
  return !isWorkbookElective(template, course)
    || workbookHasGrade(workbookSavedSubject(template.id, course.id))
    || Boolean(course.choiceVariant && selected.get(workbookChoiceGroup(template, course))?.has(course.choiceVariant));
}

function workbookCalculatedSubjects(templates, selected) {
  return templates.flatMap(template => template.courses
    .filter(course => course.credits > 0 && !course.excludeFromGpa
      && workbookIncludesCourse(template, course, selected))
    .map(course => workbookSubjectForCalculation(template, course)));
}

function workbookMissingElective(template, course, selected) {
  const key = workbookChoiceGroup(template, course);
  return Boolean(key && !selected.has(key));
}

function workbookHasMissingElective(templates, selected) {
  return templates.some(template => template.courses.some(course => workbookMissingElective(template, course, selected)));
}

function updateCatalogWorkbook() {
  if (!catalogWorkbookView || $('catalog-workbook').hidden) return;
  const {groups, activeTemplates, semesterTemplates, semesterResult} = catalogWorkbookView;
  const selectedOptions = workbookSelectedElectives(activeTemplates);
  for (const group of groups) {
    const subjects = [];
    for (const {course, input, choiceGroup} of group.rows) {
      const saved = workbookSavedSubject(group.template.id, course.id);
      const hasGrade = workbookHasGrade(saved);
      const taken = selectedOptions.get(choiceGroup);
      const variant = course.choiceVariant || course.id;
      input.disabled = Boolean(!hasGrade && taken?.size && !taken.has(variant));
      input.closest('.grade-step-field')?.querySelectorAll('button').forEach(button => {
        button.disabled = input.disabled;
      });
      const subject = workbookSubjectForCalculation(group.template, course);
      const fallback = gradebookCore.summarizeWeightedSubject({...subject, workbookFinal:''});
      input.placeholder = fallback.complete ? fmt(fallback.finalGrade) : '—';
      input.title = fallback.complete ? `${t(223)} · ${workbookFormatGrade(fallback.finalGrade)}` : '';
      if (fallback.complete && workbookFinalText(saved) === '') input.setAttribute('aria-description', input.title);
      else input.removeAttribute('aria-description');
      if (workbookIncludesCourse(group.template, course, selectedOptions)) subjects.push(subject);
    }
    const missingOption = group.rows.some(row => workbookMissingElective(group.template, row.course, selectedOptions));
    updateCatalogBlock(group, subjects, missingOption);
  }
  semesterResult.textContent = workbookAverageText(gradebookSummary(workbookCalculatedSubjects(semesterTemplates, selectedOptions)),
    workbookHasMissingElective(semesterTemplates, selectedOptions));
  $('catalog-annual-grade').textContent = workbookAverageText(gradebookSummary(workbookCalculatedSubjects(activeTemplates, selectedOptions)),
    workbookHasMissingElective(activeTemplates, selectedOptions));
}

function updateCatalogBlock(group, subjects, missingOption) {
  const summary = gradebookBlockSummary(subjects);
  const ready = summary.complete && summary.average !== null && !missingOption;
  const hasRegisteredGrade = subjects.some(workbookHasGrade);
  group.credits.textContent = `${summary.totalCredits} ECTS`;
  group.value.textContent = ready ? workbookFormatGrade(summary.average) : '—';
  group.standing.textContent = ready ? t(summary.passing ? 54 : 55) : t(56);
  group.standing.dataset.state = ready ? summary.passing ? 'good' : 'bad' : '';
  group.hint.replaceChildren();
  if (ready || missingOption || !hasRegisteredGrade || summary.invalidCount || summary.requiredRemainingAverage === null) return;
  const needed = Math.ceil(summary.requiredRemainingAverage * 2) / 2;
  if (needed > 20) {
    group.hint.append(node('strong', t(23)));
    return;
  }
  const remaining = summary.details.filter(item => !item.result.complete);
  const targets = node('dl', '');
  for (const item of remaining) {
    const target = node('div', '');
    target.append(node('dt', item.subject.name), node('dd', workbookFormatGrade(needed)));
    targets.append(target);
  }
  group.hint.append(node('strong', t(remaining.length > 1 ? 83 : 59)), targets);
}
