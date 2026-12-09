// Manually checked against the first-semester Moodle coefficient sheets, page 1.
// Existing saved assessments keep their original weights and grades.
const moodleWeightSets = {};
function verifiedWeightSet(id, weights, file) {
  moodleWeightSets[id] = {weights, file};
}
for (const suffix of ['101','102','103','201']) verifiedWeightSet('it-a1-'+suffix,[40,60],'IMA 1.pdf');
for (const suffix of ['202','203','405','406']) verifiedWeightSet('it-a1-'+suffix,[70,30],'IMA 1.pdf');
verifiedWeightSet('it-a1-401',[80,20],'IMA 1.pdf');
for (const suffix of ['402','403','404','407','408']) verifiedWeightSet('it-a1-'+suffix,[100],'IMA 1.pdf');
const lawWeights = [[30,60,10],[35,50,15],[40,60],[100],[80,20],[80,20],[100],[80,20],[80,20],[100],[100],[100]];
lawWeights.forEach((weights,i)=>verifiedWeightSet('law-a1-'+(101+i),weights,'Droit 1.pdf'));
for (const faculty of ['finance','management','marketing']) {
  const prefix = faculty+(faculty==='marketing'?'-a1-':'-s1-');
  const file = {finance:'Finances 1.pdf',management:'Gestion 1.pdf',marketing:'Marketing 1.pdf'}[faculty];
  const weights = [[40,60],[faculty==='marketing'?40:50,faculty==='marketing'?60:50],[40,60],[100],[80,20],[80,20],[40,60],[80,20],[80,20],[100],[100],[100]];
  if(faculty==='management') weights[4]=[100];
  weights.forEach((value,i)=>verifiedWeightSet(prefix+(101+i),value,file));
}
// The source header for this second-year plan also prints 2024–2025.
// Keep that provenance in the module label and expose the complete PDF in Scolarité.
const imaYearTwo = [
  ['B1','7',[['Applied Statistics','Կիրառական վիճակագրություն',3,[40,60]],['Discrete Mathematics','Դիսկրետ մաթեմատիկա',3,[40,60]]]],
  ['B1','8',[['C Programming','C ծրագրավորում',3,[30,50,20]],['Computer Science','Համակարգչային գիտություն',3,[20,80]]]],
  ['B1','9',[['Physics','Ֆիզիկա',6,[40,50,10]]]],
  ['B1','10',[['Management','Կառավարում',3,[20,80]],['Project S1 · Digital manufacturing','Նախագիծ S1 · թվային արտադրություն',3,[100]]]],
  ['B1','11',[['French 3','Ֆրանսերեն 3',4,[80,20]]]],
  ['B1','12',[['English 3','Անգլերեն 3',2,[80,20]]]],
  ['B2','13',[['Numerical Methods','Թվային մեթոդներ',3,[100]],['Logic 1','Տրամաբանություն 1',3,[100]]]],
  ['B2','14',[['Information Theory','Ինֆորմացիայի տեսություն',3,[100]],['Computer Architecture 1','Համակարգիչների ճարտարապետություն 1',3,[100]]]],
  ['B2','15',[['Algorithms','Ալգորիթմներ',6,[100]]]],
  ['B2','16',[['Applied Physics for Computer Science','Կիրառական ֆիզիկա ինֆորմատիկայի համար',3,[100]],['Project S2','Նախագիծ S2',3,[100]]]],
  ['B2','17',[['French 4','Ֆրանսերեն 4',4,[100]]]],
  ['B2','18',[['English 4','Անգլերեն 4',2,[100]]]],
];
addGradebookYear('informatics',2,imaYearTwo.map(([semester,block,rows])=>({
  id:'moodle-it-y2-'+block,
  names:[`${semester} · Module ${block}`,`${semester} · Մոդուլ ${block}`,`${semester} · Модуль ${block}`,`${semester} · Module ${block}`],
  source:'Maquettes_IMA_2026-2027.pdf · page 2 (header 2024–2025)',
  courses:rows.map(([en,hy,credits,weights],i)=>{
    const id='moodle-it-y2-'+block+'-'+i;
    if(semester==='B1' && block!=='10' || semester==='B1' && i===0) verifiedWeightSet(id,weights,'IMA 2.pdf');
    return {id,names:[en,hy,en,en],credits,assessmentWeights:weights,weightMode:semester==='B2'||block==='10'&&i===1?'final':'source'};
  }),
})));
for(const faculty of gradebookFacultyCatalog) {
  for(const blocks of Object.values(faculty.years)) {
    for(const block of blocks) for(const course of block.courses) {
      const source=moodleWeightSets[course.id];
      if(source) {
        course.assessmentWeights=source.weights.slice();
        course.weightSource=source.file;
      }
    }
  }
}
