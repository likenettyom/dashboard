const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function workbookContext() {
  const blocks = [];
  let saves = 0;
  const context = vm.createContext({
    t: key => String(key),
    fmt: value => value.toFixed(2),
    localizedGradebookName: names => names[0],
    gradebookBlocks: () => blocks,
    gradebookAssessmentRecords: weights => (weights || [40, 60]).map(weight => ({weight, grade: ''})),
    createGradebookBlock: () => ({templateId: '', subjects: []}),
    newGradebookId: () => 'saved-subject',
    saveGradebook: () => { saves++; },
  });
  for (const file of ['curriculum.js', 'verified-weights.js', 'masters-catalog.js', 'weighted-gpa-core.js', 'catalog-workbook.js']) {
    vm.runInContext(readFileSync(join(__dirname, '..', file), 'utf8'), context, {filename: file});
  }
  return {context, blocks, saves: () => saves, core: context.UFARGradebookCore};
}

test('catalogue workbooks use both semesters and keep each verified module and course', () => {
  const {context} = workbookContext();
  for (const faculty of ['law', 'informatics', 'finance', 'management', 'marketing']) {
    for (let year = 1; year <= 6; year++) {
      const templates = context.workbookTemplates(faculty, year);
      assert.ok(templates.some(item => context.workbookSemesterNumber(item, faculty, year) === 1), `${faculty} ${year} S1`);
      assert.ok(templates.some(item => context.workbookSemesterNumber(item, faculty, year) === 2), `${faculty} ${year} S2`);
      for (const template of templates) {
        const received = context.workbookCourseGroups(template).flatMap(group => group.courses.map(course => course.id));
        assert.equal(received.sort().join(','), template.courses.map(course => course.id).sort().join(','), template.id);
      }
    }
  }
  const law = context.workbookTemplates('law', 2)[0];
  assert.ok(context.workbookCourseGroups(law).length > 1);
  assert.equal(context.workbookTemplates('law', 3)[1].courses.find(course => course.id === 'law-y3-s4-12').credits, 2);
});

test('workbook grades update the existing record, keep its assessments, and weigh a saved zero', () => {
  const {context, blocks, core, saves} = workbookContext();
  const template = context.workbookTemplates('law', 1)[0];
  const [course, otherCourse] = template.courses;
  const assessments = [{weight: 30, grade: '15'}, {weight: 60, grade: '10'}, {weight: 10, grade: '10'}];
  const original = {catalogId: course.id, name: course.names[0], credits: String(course.credits), assessments};
  blocks.push({templateId: template.id, subjects: [original]});
  context.setWorkbookFinalGrade(template, course, '0');
  context.setWorkbookFinalGrade(template, otherCourse, '12.5');
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0].subjects.length, 2);
  assert.equal(original.assessments, assessments);
  assert.equal(core.summarizeWeightedSubject(original).finalGrade, 0);
  const total = core.summarizeWeightedSubjects(blocks[0].subjects);
  assert.equal(total.average, 12.5 * otherCourse.credits / (course.credits + otherCourse.credits));
  context.setWorkbookFinalGrade(template, course, '');
  assert.equal(core.summarizeWeightedSubject(original).finalGrade, 11.5);
  assert.equal(saves(), 3);
});

test('electives stay out until chosen and a paired option keeps its second course in the plan', () => {
  const {context} = workbookContext();
  const templates = context.workbookTemplates('informatics', 6);
  const template = templates.find(item => item.id.endsWith('-m5'));
  const pair = template.courses.filter(course => course.choiceVariant === 'paired');
  const ids = () => context.workbookCalculatedSubjects([template], context.workbookSelectedElectives([template])).map(course => course.catalogId);
  assert.equal(ids().includes(pair[0].id), false);
  context.setWorkbookFinalGrade(template, pair[0], '14');
  assert.equal(ids().includes(pair[0].id), true);
  assert.equal(ids().includes(pair[1].id), true);
  const internship = templates.find(item => item.id.endsWith('-m8')).courses[0];
  assert.equal(internship.credits, 15);
});
