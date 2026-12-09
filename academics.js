const academicText = {
  title: ['Academic desk','Ուսումնական մաս','Учебный раздел','Scolarité'],
  intro: ['Your timetable, study plans and assessment weights.','Դասացուցակ, ուսումնական պլաններ ու գնահատման կշիռներ։','Расписание, учебные планы и веса оценок.','Emplois du temps, maquettes et coefficients.'],
  schedule:['Timetable','Դասացուցակ','Расписание','Emploi du temps'],
  plans:['Study plans','Ուսումնական պլաններ','Учебные планы','Maquettes'],
  weights:['Assessment weights','Գնահատման կշիռներ','Веса оценок','Coefficients'],
  rules:['Exam rules','Քննությունների կարգեր','Правила экзаменов','Règlements'],
  faculty:['Faculty','Ֆակուլտետ','Факультет','Faculté'],
  year:['Year','Կուրս','Курс','Année'],
  week:['Week','Շաբաթ','Неделя','Semaine'],
  search:['Find a document','Փնտրել փաստաթուղթ','Найти документ','Rechercher un document'],
  all:['All','Բոլորը','Все','Tous'],
  common:['Shared document','Համատեղ փաստաթուղթ','Общий документ','Document commun'],
  empty:['No matching documents. Change the filters.','Փաստաթուղթ չկա։ Փոխիր ֆիլտրերը։','Документы не найдены. Измените фильтры.','Aucun document. Modifiez les filtres.'],
  open:['View PDF','Դիտել PDF-ը','Открыть PDF','Voir le PDF'],
  download:['Download','Ներբեռնել','Скачать','Télécharger'],
  openTab:['Open PDF in a new tab','Բացել PDF-ը նոր պատուհանում','Открыть PDF в новой вкладке','Ouvrir le PDF dans un nouvel onglet'],
  close:['Close','Փակել','Закрыть','Fermer'],
  source:['Open Moodle ↗','Բացել Moodle-ը ↗','Открыть Moodle ↗','Ouvrir Moodle ↗'],
  asof:['Files collected on 8 Dec 2026','Ֆայլերը հավաքվել են 08.12.2026-ին','Файлы собраны 08.12.2026','Documents récupérés le 08/12/2026'],
  note:['Schedules can change. Check Moodle for updates. Plans keep their original programme and year labels.','Դասացուցակը կարող է փոխվել։ Թարմացումները ստուգիր Moodle-ում։ Պլաններում պահպանված են բնօրինակ ծրագրերի ու տարիների նշումները։','Расписание может меняться. Проверяйте обновления в Moodle. В планах сохранены исходные названия программ и годов.','Les horaires peuvent changer. Consultez Moodle pour les mises à jour. Les maquettes conservent les programmes et années d’origine.'],
  corrected:['Corrected version','Ուղղված տարբերակ','Исправленная версия','Rectificatif'],
  count:['documents','փաստաթուղթ','документов','documents'],
  verified:['Weights checked against Moodle','Կշիռները ստուգված են Moodle-ի ֆայլով','Веса сверены с файлом Moodle','Coefficients vérifiés dans Moodle'],
  example:['Editable example weights','Կշիռների կարգավորվող օրինակ','Пример весов, можно изменить','Exemple de coefficients modifiables'],
  assessment:['Assessment','Գնահատում','Оценивание','Évaluation'],
  weightsDetail:['View assessment source','Դիտել կշիռների աղբյուրը','Источник весов оценок','Source des coefficients'],
  import:['Open your Moodle folder','Բացիր քո Moodle պանակը','Открыть папку Moodle','Ouvrir le dossier Moodle'],
  importHelp:['Select the extracted Moodle folder to view PDFs on this device.','PDF-ները այս սարքում դիտելու համար ընտրիր ZIP-ից հանած Moodle պանակը։','Выберите распакованную папку Moodle, чтобы просмотреть PDF на устройстве.','Sélectionnez le dossier Moodle décompressé pour consulter les PDF sur cet appareil.'],
  imported:['PDFs available','PDF հասանելի է','PDF доступно','PDF disponibles'],
  unavailable:['Select your Moodle folder to view','Ընտրիր Moodle պանակը՝ դիտելու համար','Выберите папку Moodle для просмотра','Sélectionnez le dossier Moodle pour consulter le PDF'],
};
let academicCategory='schedule';
const academicLabel = key => academicText[key][lang];
const importedAcademicUrls = new Map();
const academicMoodleUrl = 'https://moodle.ufar.am/course/view.php?id=167';
function availableAcademicUrl(path){
  if(bundledAcademicFiles) return path;
  return importedAcademicUrls.get(decodeURIComponent(path)) || '';
}
function academicSourceUrl(path){
  return availableAcademicUrl(path) || academicMoodleUrl;
}
function importAcademicFolder(files){
  for(const url of importedAcademicUrls.values()) URL.revokeObjectURL(url);
  importedAcademicUrls.clear();
  const indexed = new Map(academicDocuments.map(doc=>[decodeURIComponent(doc.url).slice('moodle-files/'.length),doc.url]));
  for(const file of files){
    const relative = file.webkitRelativePath.split('/').slice(1).join('/');
    const path = indexed.get(relative);
    if(path) importedAcademicUrls.set(decodeURIComponent(path),URL.createObjectURL(file));
  }
  render();
}
function academicOption(select,value,label) { const opt=document.createElement('option'); opt.value=value; opt.textContent=label; select.append(opt); }
function renderAcademics() {
  document.querySelectorAll('[data-academic]').forEach(el=>{el.textContent=academicLabel(el.dataset.academic);});
  const faculty=$('academic-faculty'), year=$('academic-year'), week=$('academic-week');
  const selected=[faculty.value,year.value,week.value];
  faculty.replaceChildren(); year.replaceChildren(); week.replaceChildren();
  academicOption(faculty,'all',academicLabel('all'));
  gradebookFacultyCatalog.forEach(item=>academicOption(faculty,item.id,item.names[lang]));
  academicOption(year,'',academicLabel('all'));
  for(let i=1;i<=6;i++) academicOption(year,String(i),i<=4?String(i):'M'+(i-4));
  const weeks=[...new Set(academicDocuments.map(d=>d.week).filter(Boolean))].sort((a,b)=>{
    const key=v=>v.slice(6,10)+v.slice(3,5)+v.slice(0,2);return key(b).localeCompare(key(a));
  });
  weeks.forEach(w=>academicOption(week,w,w));
  faculty.value=selected[0]||'all';year.value=selected[1]; week.value=selected[2]||weeks[0];
  $('academic-tabs').replaceChildren();
  for(const kind of ['schedule','plans','weights','rules']) {
    const control=document.createElement('button'); control.type='button';control.textContent=academicLabel(kind);
    control.setAttribute('aria-pressed',String(academicCategory===kind));
    control.onclick=()=>{academicCategory=kind; renderAcademics();};$('academic-tabs').append(control);
  }
  $('academic-tabs').setAttribute('aria-label',academicLabel('title'));
  $('academic-year-label').hidden=!['schedule','weights'].includes(academicCategory);
  $('academic-week-label').hidden=academicCategory!=='schedule';
  $('academic-import').hidden=bundledAcademicFiles;
  $('academic-import-count').textContent=bundledAcademicFiles ? '' : `${importedAcademicUrls.size} ${academicLabel('imported')}`;
  renderAcademicResults();
}
function renderAcademicResults() {
  const faculty=$('academic-faculty').value, year=$('academic-year').value;
  const query=$('academic-search').value.trim().toLocaleLowerCase();
  const docs=academicDocuments.filter(d=>d.category===academicCategory
    && (faculty==='all'||d.faculty==='all'||d.faculty===faculty)
    && (!['schedule','weights'].includes(academicCategory)||!year||!d.year||d.year===year)
    && (academicCategory!=='schedule'||d.week===$('academic-week').value)
    && (!query||d.name.toLocaleLowerCase().includes(query)));
  const results=$('academic-results');results.replaceChildren();
  $('academic-count').textContent=docs.length+' '+academicLabel('count');
  if(!docs.length) results.append(node('p',academicLabel('empty'),'academic-empty'));
  for(const doc of docs) {
    const card=node('article','','academic-card');
    const meta=node('div','','academic-card-meta');
    meta.append(node('span','PDF'),node('span',doc.corrected?academicLabel('corrected'):doc.year?(Number(doc.year)>4?'M'+(Number(doc.year)-4):academicLabel('year')+' '+doc.year):academicLabel(doc.category)));
    const faculty=gradebookFacultyCatalog.find(f=>f.id===doc.faculty);
    card.append(meta,node('h2',doc.category==='schedule'?(faculty?faculty.names[lang]:academicLabel('common')):doc.name.replaceAll('_',' ')));
    card.append(node('p',doc.category==='schedule'?doc.week:faculty?.names[lang]||'UFAR','academic-card-description'));
    if(doc.category==='schedule') card.append(node('small',doc.name,'academic-filename'));
    const actions=node('div','','academic-card-actions');
    const url=availableAcademicUrl(doc.url);
    if(url){
      const open=document.createElement('button');open.type='button';open.textContent=academicLabel('open');open.onclick=()=>openAcademicDocument(doc);
      const download=document.createElement('a');download.href=url;download.download=doc.name+'.pdf';download.textContent=academicLabel('download');
      actions.append(open,download);
    } else actions.append(node('small',academicLabel('unavailable'),'muted'));
    card.append(actions);results.append(card);
  }
}
function openAcademicDocument(doc) {
  $('academic-viewer-title').textContent=doc.name.replaceAll('_',' ');
  const url=availableAcademicUrl(doc.url);
  if(!url)return;
  $('academic-frame').title=doc.name;$('academic-frame').src=url;
  $('academic-direct').href=url;$('academic-viewer').showModal();
}
for(const id of ['academic-faculty','academic-year','academic-week']) $(id).addEventListener('change',renderAcademicResults);
$('academic-search').addEventListener('input',renderAcademicResults);
$('academic-folder').addEventListener('change',event=>importAcademicFolder(event.target.files));
$('academic-close').onclick=()=>{$('academic-viewer').close();};
$('academic-viewer').addEventListener('close',()=>{$('academic-frame').removeAttribute('src');});
