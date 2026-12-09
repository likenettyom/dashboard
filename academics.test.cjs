const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
class Element {
  constructor(){this.children=[];this.value='';this.dataset={};this.attributes={};this.listeners={};}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  setAttribute(k,v){this.attributes[k]=v;}
  removeAttribute(k){delete this.attributes[k];}
  addEventListener(k,v){this.listeners[k]=v;}
  showModal(){this.open=true;}
}
function harness({bundled}={}){
  const ids=new Map();
  const $=id=>{if(!ids.has(id))ids.set(id,new Element());return ids.get(id);};
  const c=vm.createContext({lang:1,$,document:{createElement:()=>new Element(),querySelectorAll:()=>[]},node:(tag,text)=>Object.assign(new Element(),{textContent:text}),
    URL:{createObjectURL:file=>'blob:'+file.webkitRelativePath,revokeObjectURL(){}},
  });
  for(const file of ['curriculum.js','verified-weights.js','academic-data.js','academics.js']){
    let source=fs.readFileSync(path.join(root,file),'utf8');
    if(file==='academic-data.js' && bundled!==undefined){
      source=source.replace(/const bundledAcademicFiles = (true|false);/,`const bundledAcademicFiles = ${bundled};`);
    }
    vm.runInContext(source,c);
  }
  vm.runInContext('globalThis.data={catalog:gradebookFacultyCatalog,docs:academicDocuments,weights:moodleWeightSets,bundled:bundledAcademicFiles};function render(){renderAcademics()}',c);
  return {c,$};
}
test('121 source PDFs and all verified assessment weights resolve to actual files and courses',()=>{
  const {c}=harness(),{docs,catalog,weights,bundled}=c.data;
  assert.equal(docs.length,121);assert.equal(new Set(docs.map(d=>d.url)).size,121);
  for(const doc of docs){
    const pathOnDisk=path.join(root,decodeURIComponent(doc.url));
    if(bundled)assert.equal(fs.readFileSync(pathOnDisk).subarray(0,4).toString(),'%PDF');
    else assert.equal(fs.existsSync(pathOnDisk),false);
  }
  const courses=catalog.flatMap(f=>Object.values(f.years).flatMap(b=>b.flatMap(b=>b.courses)));
  for(const [id,source] of Object.entries(weights)){
    assert.ok(courses.some(s=>s.id===id),id);
    assert.equal(source.weights.reduce((a,b)=>a+b,0),100);
    assert.ok(docs.some(doc=>doc.category==='weights'&&doc.name+'.pdf'===source.file));
  }
  const ima=catalog.find(f=>f.id==='informatics').years[2];
  for(const sem of ['B1','B2'])assert.equal(ima.filter(b=>b.names[0].startsWith(sem)).flatMap(b=>b.courses).reduce((a,b)=>a+b.credits,0),30);
});
test('library filters, four languages, empty results and document dialog work in a simulated DOM',()=>{
  const {c,$}=harness({bundled:true});vm.runInContext('renderAcademics()',c);
  assert.equal($('academic-week').value,'07.12.2026-12.12.2026');
  assert.ok($('academic-results').children.length>0);
  $('academic-faculty').value='law';
  vm.runInContext("academicCategory='weights';renderAcademics()",c);
  assert.equal($('academic-results').children.length,2);
  $('academic-year').value='1';$('academic-year').listeners.change();
  assert.equal($('academic-results').children.length,1);
  const doc=c.data.docs.find(d=>d.category==='weights'&&d.faculty==='law'&&d.year==='1');
  $('academic-results').children[0].children.at(-1).children[0].onclick();
  assert.equal($('academic-frame').src,doc.url);assert.equal($('academic-viewer').open,true);
  for(let lang=0;lang<4;lang++){
    c.lang=lang;vm.runInContext('renderAcademics()',c);
    assert.equal($('academic-faculty').value,'law');
    assert.equal($('academic-tabs').children[0].textContent,['Timetable','Դասացուցակ','Расписание','Emploi du temps'][lang]);
  }
  $('academic-search').value='no-such-document';$('academic-search').listeners.input();
  assert.equal($('academic-count').textContent,'0 documents');
});

test('public edition imports matching local paths, including duplicate filenames in different weeks',()=>{
  const {c,$}=harness({bundled:false});
  const documents=c.data.docs.filter(doc=>doc.name==='1_12.10.2026-17.10.2026');
  assert.equal(documents.length,2);
  const files=documents.map(doc=>({webkitRelativePath:decodeURIComponent(doc.url).replace('moodle-files/','Moodle/')}));
  assert.equal(c.availableAcademicUrl(documents[0].url),'');
  c.importAcademicFolder(files);
  assert.equal($('academic-import').hidden,false);
  assert.equal(c.availableAcademicUrl(documents[0].url),'blob:'+files[0].webkitRelativePath);
  assert.equal(c.availableAcademicUrl(documents[1].url),'blob:'+files[1].webkitRelativePath);
});
