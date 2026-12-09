const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');

function setup(){
  const elements=new Map();
  const $=id=>{
    if(!elements.has(id)) elements.set(id, {
      value:'', children:[], textContent:'', style:{},
      append(...nodes){this.children.push(...nodes);},
      replaceChildren(...nodes){this.children=nodes;this.textContent='';},
      focus(){},reset(){},
    });
    return elements.get(id);
  };
  function Option(text,value){this.textContent=text;this.value=value;}
  const old=[{name:'Legacy A1',grade:12.5,weight:40}];
  const saved=new Map([['ufar-assessments-v1',JSON.stringify({4:old})]]);
  const ctx=vm.createContext({$,Option,lang:1,t:key=>String(key),
    pref:(id,fallback)=>saved.get(id)||fallback,set:(id,value)=>saved.set(id,value),
    selectedGradebookFacultyId:'informatics',selectedGradebookYear:1,
    yearFields:new Map([[4,{}]]),savedYearGrades:{},fmt:n=>n.toFixed(2),
    node:(_tag,text)=>({textContent:text,append(){}}),button:()=>({setAttribute(){}}),
    availableAcademicUrl:path=>path,academicMoodleUrl:'https://moodle.ufar.am/',num:id=>Number($(id).value),
  });
  for(const file of ['curriculum.js','verified-weights.js','masters-catalog.js','weighted-gpa-core.js']){
    vm.runInContext(readFileSync(join(__dirname,'..',file),'utf8'),ctx);
  }
  vm.runInContext('const gradebookCore=UFARGradebookCore',ctx);
  vm.runInContext(readFileSync(join(__dirname,'..','course-planner.js'),'utf8'),ctx);
  return {ctx,$,saved,old};
}

test('planner exposes every faculty and course year and preserves original IMA planner keys',()=>{
  const {ctx,$,old,saved}=setup();
  ctx.renderPlanSelects();
  assert.equal($('plan-faculty').children.length,5);
  assert.equal($('plan-year').children.length,6);
  $('plan-semester').value='A1';
  ctx.renderPlanSelects();
  assert.ok($('plan-subject').children.some(o=>o.value==='4'));
  $('plan-subject').value='4';
  assert.equal(JSON.stringify(ctx.selectedPlan()),JSON.stringify(old));
  const programmeIds=['informatics','law','finance','marketing','management'];
  for(const id of programmeIds) for(let year=1;year<=6;year++){
    if(id==='informatics'&&year===1) continue;
    const options=ctx.plannerSemesters(id,year);
    assert.ok(options.length>=2,`${id} ${year}`);
    assert.ok(options.every(s=>s.courses.length>0));
  }
  $('plan-faculty').value='law';$('plan-year').value='5';ctx.changePlanSelection(true);
  assert.equal($('plan-subject').value,'');
  assert.equal($('plan-semester').children.length,5);
  $('plan-semester').value='moodle-law-y5-private-s1';
  ctx.changePlanSelection();
  const law=$('plan-subject').children[1].value;
  $('plan-subject').value=law;
  $('plan-grade').value='12.5';$('plan-weight').value='40';$('plan-name').value='Coursework';
  $('plan-form').onsubmit({preventDefault(){}});
  assert.equal($('plan-next-grade').textContent,'8.50 / 20');
  $('plan-target').value='20';
  $('plan-target').onchange();
  assert.equal($('plan-next-grade').textContent,'23','the 20/20 target is unreachable in this case');
  $('plan-final').value='10';
  $('plan-final-form').onsubmit({preventDefault(){}});
  assert.equal($('plan-score').textContent,'11.00 / 20');
  assert.equal($('plan-apply').hidden,true);
  assert.deepEqual(JSON.parse(saved.get('ufar-assessments-v1'))[4],old);
  assert.equal(JSON.parse(saved.get('ufar-assessments-v1'))[law].length,2);
});

test('master plans preserve ECTS and permit the verified 15-credit internship',()=>{
  const {ctx}=setup();
  for(const faculty of ['law','finance','management','marketing']) for(const year of [5,6]){
    for(const semester of ctx.plannerSemesters(faculty,year)){
      assert.equal(semester.courses.reduce((sum,course)=>sum+course.credits,0),30);
    }
  }
  const internship=ctx.plannerSemesters('informatics',6)[1].courses.find(course=>course.credits===15);
  assert.ok(internship);
  const grade={name:'Stage',catalogId:internship.id,credits:'15',assessments:[{weight:100,grade:'12.5'}]};
  assert.equal(ctx.UFARGradebookCore.summarizeWeightedSubject(grade).earnedCreditPoints,187.5);
  assert.equal(ctx.UFARGradebookCore.isValidSubjectInfo({...grade,catalogId:''}),false);
  assert.equal(ctx.plannerSemesters('informatics',6)[1].block.notice.length,4);
});
