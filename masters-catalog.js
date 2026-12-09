// Transcribed from the supplied Moodle study plans, December 8, 2026.
// Original French titles are retained in EN/RU when no translated title exists.
// [100] means final-result entry; component weights have not been verified.
const masterSources={management:'Maquettes_Gestion_rectif_2026-2027.pdf',marketing:'Maquettes_Marketing_2026-2027.pdf',informatics:'Maquettes_IMA_2026-2027.pdf',private:'Maquettes_Master 1,2_Droit_IntI PRIVE_2026-2027.pdf',public:'Maquettes_Master 1,2_Droit_IntI PUBLIC et PENAL.pdf'};
function academicBlock(faculty,year,code,label,rows,source,page,extra={}) {
  const id=`moodle-${faculty}-y${year}-${code}`;
  const block={id,names:label,source:source+' · p. '+page,sourceFile:source,sourcePage:page,...extra,
    courses:rows.map(([fr,hy,credits,options={}],i)=>({id:id+'-'+(i+1),names:[fr,hy,fr,fr],credits,assessmentWeights:[100],weightMode:'final',...options}))};
  const f=gradebookFacultyCatalog.find(f=>f.id===faculty);(f.years[year]??=[]).push(block);return block;
}
const semNames=(m,s)=>[`M${m} · Semester ${s}`,`Մ${m} · Կիսամյակ ${s}`,`М${m} · Семестр ${s}`,`M${m} · Semestre ${s}`];
const french=(n)=>['Français','Ֆրանսերեն',n];
const methodology=['Méthodologie et préparation de la note de synthèse (Lyon 3)','Ամփոփիչ աշխատանքի մեթոդոլոգիա (Լիոն 3)',0];
const managementMasters=[
  [5,1,[
    ["Financement de l’entreprise (Lyon 3)",'Ձեռնարկության ֆինանսավորում (Լիոն 3)',5],
    ['Gestion de trésorerie (Lyon 3)','Դրամական միջոցների կառավարում (Լիոն 3)',5],
    ["Évaluation d’entreprise",'Ձեռնարկության գնահատում',4],['Normes IFRS','Հաշվապահական հաշվառման միջազգային ստանդարտներ',4],
    ["Théorie financière et choix d’investissements",'Ֆինանսների տեսություն և ներդրումներ',4],
    ['Digitalisation du management et WEB 3.0 (N2)','Կառավարման թվայնացում և WEB 3.0',3],
    ['Management interculturel','Միջմշակութային կառավարում',3],french(2),methodology]],
  [5,2,[['RSE et développement durable (Lyon 3)','Սոցիալական պատասխանատվություն և կայուն զարգացում (Լիոն 3)',5],
    ['Stratégie financière (Lyon 3)','Ֆինանսական ռազմավարություն (Լիոն 3)',5],['Conduite du changement','Փոփոխությունների կառավարում',4],
    ['Stratégie bancaire','Բանկային ռազմավարություն',4],['Analyse financière : tableaux de flux','Ֆինանսական վերլուծություն․ հոսքերի աղյուսակներ',5],french(3),
    ['Stage, note de synthèse et soutenance','Պրակտիկա, ամփոփիչ աշխատանք և պաշտպանություն',4]]],
  [6,1,[['Contrôle de gestion (Lyon 3)','Կառավարչական վերահսկողություն (Լիոն 3)',4],['Finance internationale (Lyon 3)','Միջազգային ֆինանսներ (Լիոն 3)',4],
    ['Ingénierie patrimoniale (Lyon 3)','Գույքային ինժեներիա (Լիոն 3)',4],['Assurances','Ապահովագրություն',3],
    ['Audits internes et externes','Ներքին և արտաքին աուդիտ',3],['Comptes consolidés','Համախմբված հաշվետվություններ',3],
    ['Gestion des risques financiers','Ֆինանսական ռիսկերի կառավարում',3],['Excel avancé','Excel-ի բարձրագույն հմտություններ',3],french(3),methodology]],
  [6,2,[['Diagnostic de la performance et de la situation financière (Lyon 3)','Գործունեության արդյունքների և ֆինանսական վիճակի ախտորոշում (Լիոն 3)',4],
    ['Ingénierie financière (Lyon 3)','Ֆինանսական ինժեներիա (Լիոն 3)',4],["Jeu d’entreprise (Lyon 3)",'Ձեռնարկատիրական խաղ (Լիոն 3)',3],
    ['Financement de marché','Ֆինանսական շուկաներ',2],['Fiscalité des décisions financières','Ֆինանսական որոշումների հարկում',2],
    ['Fiscalité internationale','Միջազգային հարկեր',3],french(2),['Parcours en entreprise tutoré · écrit 2 / oral 8 ECTS','Պրակտիկա և պաշտպանություն · գրավոր 2 / բանավոր 8 ECTS',10]]]
];
managementMasters.forEach(([y,s,rows])=>academicBlock('management',y,'s'+s,semNames(y-4,s),rows,masterSources.management,y===5?5:6));
// UFAR links this plan from Finance and Control. Its headings say Master de Gestion.
const financeMasterSource='https://www.ufar.am/storage/uploads/Maquettes_Finance_Master.pdf';
const financeMasterNotice=['UFAR links this plan from Finance, while the PDF heading says Management.','ՀՖՀՀ-ի Ֆինանսների էջը հղում է այս պլանին։ PDF-ի վերնագրում գրված է «Կառավարում»։','УФАР ссылается на этот план со страницы финансовой программы. В PDF указано «Управление».','La page Finance de l’UFAR renvoie vers ce plan, dont le titre indique « Gestion ».'];
managementMasters.forEach(([y,s,rows])=>academicBlock('finance',y,'s'+s,semNames(y-4,s),rows,'Maquettes_Finance_Master.pdf',y-4,{sourceUrl:financeMasterSource,notice:financeMasterNotice}));
const marketingMasters=[
 [5,1,[["Approche de la vente en multicanal (Lyon 3)",'Բազմալիքային վաճառքի մոտեցում (Լիոն 3)',4],['Marketing bancaire','Բանկային մարքեթինգ',4],
 ['Gestion de la relation client et outils CRM (Lyon 3)','Հաճախորդների հետ հարաբերությունների կառավարում և CRM (Լիոն 3)',4],
 ['Management interculturel','Միջմշակութային կառավարում',3],['Économie des médias','Մեդիա էկոնոմիկա',4],['Comportement du consommateur','Սպառողի վարքագիծ',4],
 ['Budget stratégique marketing (Lyon 3)','Ռազմավարական մարքեթինգային բյուջե (Լիոն 3)',5],methodology,french(2)]],
 [5,2,[['Marketing alimentaire (Lyon 3)','Սննդամթերքի մարքեթինգ (Լիոն 3)',4],['Luxury & Fashion marketing','Լյուքս դասի ապրանքների և նորաձևության մարքեթինգ',4],
 ['Conduite du changement','Փոփոխությունների կառավարում',4],['Marketing international (Lyon 3)','Միջազգային մարքեթինգ (Լիոն 3)',4],
 ['RSE et développement durable (Lyon 3)','Սոցիալական պատասխանատվություն և կայուն զարգացում (Լիոն 3)',4],['Publicité','Գովազդ',4],french(2),
 ['Stage, note de synthèse et soutenance','Պրակտիկա, ամփոփիչ աշխատանք և պաշտպանություն',4]]],
 [6,1,[['Design et packaging','Դիզայն և փաթեթավորում',4],['Analyse des données de panels (Lyon 3)','Հարցումների տվյալների վերլուծություն (Լիոն 3)',4],
 ["Management des forces de vente et plan d’actions commerciales (Lyon 3)",'Վաճառքի աշխատուժի կառավարում և առևտրային գործունեություն (Լիոն 3)',4],
 ['Creative / Content / Digital marketing','Կրեատիվ, քոնթենթ և թվային մարքեթինգ',3],['Neuromarketing (Lyon 3)','Նեյրոմարքեթինգ (Լիոն 3)',3],
 ['Transports internationaux et logistique','Միջազգային տրանսպորտ և լոգիստիկա',2],['Event marketing','Իվենթ մարքեթինգ',3],['Droit du marketing','Մարքեթինգի ոլորտի իրավունք',2],
 ['Conception et lancement de nouveaux produits','Նոր ապրանքների մշակում և թողարկում',3],french(2),['Méthodologie du mémoire (Lyon 3)','Դիպլոմային աշխատանքի մեթոդոլոգիա (Լիոն 3)',0]]],
 [6,2,[['Marketing cross canal et expérience client (Lyon 3)','Միջալիքային մարքեթինգ և հաճախորդների փորձ (Լիոն 3)',4],["Jeu d’entreprise (Lyon 3)",'Ձեռնարկատիրական խաղ (Լիոն 3)',3],
 ['Gestion de la marque (Lyon 3)','Ապրանքանիշի կառավարում (Լիոն 3)',4],['Achats internationaux','Միջազգային գնումներ',3],
 ['Marketing des organisations touristiques','Տուրիստական կազմակերպությունների մարքեթինգ',4],french(2),
 ['Stage · mémoire écrit','Պրակտիկա · գրավոր աշխատանք',2],['Stage · soutenance orale','Պրակտիկա · բանավոր պաշտպանություն',8]]]
];
marketingMasters.forEach(([y,s,rows])=>academicBlock('marketing',y,'s'+s,semNames(y-4,s),rows,masterSources.marketing,y===5?5:6));

const lawCommon={
 '5-1':[['Droit international privé','Միջազգային մասնավոր իրավունք',4],['Droit pénal des affaires','Տնտեսական գործունեության դեմ ուղղված հանցագործություններ',4],
 ["Droit international privé de l’UE (Lyon 3)",'ԵՄ միջազգային մասնավոր իրավունք (Լիոն 3)',5],['Culture numérique, droit et éthique (Lyon 3)','Թվային մշակույթ, իրավունք և էթիկա (Լիոն 3)',3],french(2)],
 '5-2':[['Droit du numérique','Նորագույն տեխնոլոգիաներ և իրավունք',5],['Grands systèmes juridiques contemporains (Lyon 3)','Ժամանակակից իրավական համակարգեր (Լիոն 3)',4],
 ['Droit pénal des affaires internationales','Միջազգային ձեռնարկատիրական քրեական իրավունք',3],['Techniques et habiletés de négociation','Բանակցային հմտություններ',2],french(2),['Stage et présentation orale','Պրակտիկա և բանավոր պաշտպանություն',5]],
 '6-1':[['Common Law (en anglais)','Նախադեպային իրավունք (անգլերեն)',4],['Arbitrage international et MARD','Միջազգային արբիտրաժ և վեճերի այլընտրանքային լուծում',4],
 ['Méthodologie du mémoire (Lyon 3)','Դիպլոմային աշխատանքի մեթոդոլոգիա (Լիոն 3)',0],['Droit du numérique : approche comparée internationale et européenne (Lyon 3)','Թվային իրավունք․ միջազգային և եվրոպական համեմատական մոտեցում (Լիոն 3)',5],
 ['Techniques contractuelles','Պայմանագրերի կազմման տեխնիկա',3],french(2)],
 '6-2':[['Droit fiscal international (Lyon 3)','Միջազգային հարկային իրավունք (Լիոն 3)',5],['Économie et commerce internationaux','Միջազգային տնտեսագիտություն և առևտուր',2],
 ['Droit économique européen et international et droit des investissements','Եվրոպական և միջազգային տնտեսական իրավունք և ներդրումների իրավունք',3],french(2),['Stage, mémoire écrit et soutenance','Պրակտիկա, դիպլոմային աշխատանք և պաշտպանություն',10]]
};
const lawSpecial={private:{
 '5-1':[['Droit des sûretés','Պարտավորությունների կատարման ապահովման իրավունք',2],['Introduction à la comptabilité','Հաշվապահության հիմունքներ',2],['Financement des entreprises','Կորպորատիվ ֆինանսների իրավունք',3],['Droit de la concurrence','Մրցակցային իրավունք',5]],
 '5-2':[['Droit de la propriété industrielle : marques et signes distinctifs (Lyon 3)','Արդյունաբերական սեփականության իրավունք․ ապրանքային նշաններ (Լիոն 3)',5],['Droit civil : les successions','Քաղաքացիական իրավունք․ ժառանգություն',4]],
 '6-1':[['Droit douanier','Մաքսային իրավունք',3],['Contrats du commerce international','Միջազգային առևտրային պայմանագրեր',5],['Fiscalité des sociétés','Ընկերությունների հարկեր',2],['Droit de la construction','Շինարարական իրավունք',2]],
 '6-2':[['Procédure collective','Սնանկության ընթացակարգեր',3],['Droit européen des entreprises (Lyon 3)','ԵՄ ձեռնարկատիրական իրավունք (Լիոն 3)',5]]
},public:{
 '5-1':[['Droit pénal international (Lyon 3)','Միջազգային քրեական իրավունք (Լիոն 3)',5],['DIP approfondi : obligations et responsabilités internationales','Միջազգային հանրային իրավունք․ պարտավորություններ և պատասխանատվություն',4],['Droit approfondi de la Convention EDH','Մարդու իրավունքների եվրոպական կոնվենցիայի խորացված իրավունք',3]],
 '5-2':[['Culture juridique et philosophie du droit (Lyon 3)','Իրավական մշակույթ և իրավունքի փիլիսոփայություն (Լիոն 3)',3],['Droit international humanitaire et sécurité internationale','Միջազգային մարդասիրական իրավունք և անվտանգություն',3],['Cybersécurité et droit des institutions policières internationales','Կիբեռանվտանգություն և ոստիկանական միջազգային կառույցների իրավունք',3]],
 '6-1':[['Droit des contrats publics (Lyon 3)','Հանրային պայմանագրերի իրավունք (Լիոն 3)',3],['Justice pénale pour mineurs : approche comparée','Անչափահասների քրեական արդարադատություն․ համեմատական մոտեցում',3],['Droit pénal avancé et comparé et nouvelles formes de criminalité','Խորացված և համեմատական քրեական իրավունք և հանցագործության նոր ձևեր',4],['Droit de la sécurité intérieure','Ներքին անվտանգության իրավունք',2]],
 '6-2':[['Justice réparatrice en droit pénal','Վերականգնողական արդարադատություն քրեական իրավունքում',3],["Droit de l’urbanisme (Lyon 3)",'Քաղաքաշինության իրավունք (Լիոն 3)',5]]
}};
for(const track of ['private','public'])for(const y of [5,6])for(const s of [1,2]){
 const name=track==='private'?['Private & comparative law','Մասնավոր և համեմատական իրավունք','Частное и сравнительное право','Droit privé et comparé']:['Public & criminal law','Հանրային և քրեական իրավունք','Публичное и уголовное право','Droit public et pénal'];
 academicBlock('law',y,track+'-s'+s,semNames(y-4,s).map((v,i)=>name[i]+' · '+v),[...lawCommon[y+'-'+s],...lawSpecial[track][y+'-'+s]],masterSources[track],y-4,{track});
}

const imaBachelor={
 '3-1':[['Systèmes 1','Օպերացիոն համակարգեր 1',3],['Architecture des machines 2','Համակարգիչների ճարտարապետություն 2',3],['Logique 2','Մաթեմատիկական տրամաբանություն 2',3],
 ["Maths pour l’informatique : algèbre et modélisation",'Մաթեմատիկան ինֆորմատիկայում․ հանրահաշիվ և մոդելավորում',3],['Réseaux 1','Համակարգչային ցանցեր 1',3],['Interaction homme-machine','Մարդ-համակարգիչ փոխազդեցություն',3],
 ['Algorithmique et programmation','Ալգորիթմներ և ծրագրավորման լեզուներ',6],['Projet S3','Նախագիծ S3',3],['Français 5','Ֆրանսերեն 5',2],['Anglais 5','Անգլերեն 5',1]],
 '3-2':[['Systèmes 2','Օպերացիոն համակարգեր 2',3],['Architecture des machines 3','Համակարգիչների ճարտարապետություն 3',3],['Complexité','Բարդության տեսություն',3],['Bases de données 1','Տվյալների հենքեր 1',3],
 ['Réseaux 2','Համակարգչային ցանցեր 2',3],['Programmation orientée objet 1','Օբյեկտ-կողմնորոշված ծրագրավորում 1',3],['Structures de données','Տվյալների կառուցվածքներ',6],['Projet S4','Նախագիծ S4',3],['Français 6 (B1)','Ֆրանսերեն 6 (B1)',2],['Anglais 6','Անգլերեն 6',1]],
 '4-1':[['Programmation système','Համակարգային ծրագրավորում',3],['Programmation parallèle','Զուգահեռ ծրագրավորում',3],['Programmation fonctionnelle et types abstraits','Ֆունկցիոնալ ծրագրավորում և վերացական տվյալների տիպեր',3],
 ['Probabilités et statistiques','Հավանականությունների տեսություն և վիճակագրություն',3],['Graphes','Գրաֆների տեսություն',3],['Langages et automates','Ավտոմատների տեսություն և ֆորմալ լեզուներ',3],['Réseaux 3','Համակարգչային ցանցեր 3',3],
 ['Programmation orientée objet 2','Օբյեկտ-կողմնորոշված ծրագրավորում 2',3],['Projet S5','Նախագիծ S5',3],['Français 7','Ֆրանսերեն 7',2],['Anglais 7','Անգլերեն 7',1]],
 '4-2':[['Informatique graphique, traitement et analyse d’image','Համակարգչային գրաֆիկա, պատկերների մշակում և վերլուծություն',3],['Types abstraits et programmation fonctionnelle avancée','Ընդլայնված ֆունկցիոնալ ծրագրավորում և վերացական տվյալների տիպեր',3],
 ['Traitement du signal','Ազդանշանի մշակում',3],['Génie logiciel','Ծրագրային ճարտարագիտություն',3],['Sécurité informatique','Համակարգչային անվտանգություն',3],['Bases de données 2','Տվյալների հենքեր 2',3],['Intelligence artificielle','Արհեստական բանականություն',3],['Stage','Արտադրական պրակտիկա',6],['Français 8','Ֆրանսերեն 8',3]]
};
for(const [key,rows]of Object.entries(imaBachelor)){const[y,s]=key.split('-').map(Number);academicBlock('informatics',y,'s'+s,[`Year ${y} · Semester ${s}`,`${y}-րդ կուրս · Կիսամյակ ${s}`,`Курс ${y} · Семестр ${s}`,`Année ${y} · Semestre ${s}`],rows,masterSources.informatics,y);}
const choice=(group,variant)=>({choiceGroup:group,choiceVariant:variant});
function imaMasterBlock(year,semester,module,rows,notice){
 const semesterNames=semNames(year-4,semester);
 const labels=semesterNames.map((name,i)=>name+' · '+['Module','Մոդուլ','Модуль','Module'][i]+' '+module);
 academicBlock('informatics',year,'m'+module,labels,rows,masterSources.informatics,year,{semesterGroup:'ima-master-s'+semester,semesterNames,notice});
}
imaMasterBlock(5,1,1,[
 ['Parallélisme','Զուգահեռ ծրագրավորում',6],['Calcul scientifique et apprentissage automatique','Գիտական ծրագրավորում և մեքենայական ուսուցում',6],['Algorithmique avancée','Ընդլայնված ալգորիթմներ',6],
 ['Théorie des langages','Ֆորմալ լեզուների տեսություն',6],['Modélisation, conception et développement collaboratif','Մոդելավորում, նախագծում և համատեղ մշակում',6],
 ['Langue vivante · facultatif, supplément au diplôme','Օտար լեզու · կամընտրական, դիպլոմի հավելված',2,{excludeFromGpa:true}]
]);
imaMasterBlock(5,2,2,[
 ['Traitement de données 1 : image, son et texte','Տվյալների մշակում 1․ պատկեր, ձայն և տեքստ',6],['Intelligence artificielle 1','Արհեստական բանականություն 1',6],
 ['Informatique graphique 1 · option A','Համակարգչային գրաֆիկա 1 · ընտրովի A',3,choice('m1-graphics')],['Systèmes multi-agents · option A','Բազմագործակալ համակարգեր · ընտրովի A',3,choice('m1-graphics')]
]);
imaMasterBlock(5,2,3,[
 ['Travaux d’initiation à la recherche-projet','Հետազոտական նախագիծ',6],['Stage · option B','Պրակտիկա · ընտրովի B',6,choice('m1-project')],['Travaux d’étude et de recherche · option B','Գիտահետազոտական նախագիծ · ընտրովի B',6,choice('m1-project')]
]);
imaMasterBlock(5,2,4,[['Langue vivante','Օտար լեզու',3]]);
const imaM2Note=['Source totals conflict; verify your selected options with the programme.','Աղբյուրի հանրագումարները հակասում են․ ընտրովի առարկաները ճշտիր ծրագրով։','Итоги в источнике расходятся; уточните выбранные дисциплины.','Les totaux de la source divergent ; vérifiez vos options.'];
imaMasterBlock(6,1,5,[
 ['Chef d’œuvre','Մագիստրոսական թեզ',3],['Intelligence artificielle 2','Արհեստական բանականություն 2',6],['Traitement des données 2 : son, images et vision','Տվյալների մշակում 2․ ձայն, պատկեր և համակարգչային տեսողություն',6],
 ['Graph mining et modèles pour les mégadonnées','Գրաֆների բացահայտում և մոդելներ մեծ տվյալների համար',6],['Informatique graphique 2 · option','Համակարգչային գրաֆիկա 2 · ընտրովի',6,choice('m2-s1')],
 ['Traitement du signal et applications en imagerie · option','Ազդանշանի մշակում և կիրառություններ պատկերներում · ընտրովի',6,choice('m2-s1')],['Traitement automatique du langage naturel · option','Բնական լեզվի մշակում · ընտրովի',3,choice('m2-s1','paired')],
 ['IA et décision · option','ԱԲ և որոշումների կայացում · ընտրովի',3,choice('m2-s1','paired')]
],imaM2Note);
imaMasterBlock(6,1,6,[['Langue vivante','Օտար լեզու',3]],imaM2Note);
imaMasterBlock(6,2,7,[
 ['Chef d’œuvre','Մագիստրոսական թեզ',3],['Intelligence artificielle 3 · option A','Արհեստական բանականություն 3 · ընտրովի A',3,choice('m2-s2-a')],['Imagerie computationnelle · option A','Հաշվարկային պատկերների մշակում · ընտրովի A',3,choice('m2-s2-a')],
 ['Informatique graphique 3 · option B','Համակարգչային գրաֆիկա 3 · ընտրովի B',3,choice('m2-s2-b')],['Représentation des connaissances en logique · option B','Գիտելիքների ներկայացում տրամաբանությամբ · ընտրովի B',3,choice('m2-s2-b')],
 ['Systèmes de traitement des requêtes parallèles et inférences · option C','Զուգահեռ հարցումների մշակման և արտածման համակարգեր · ընտրովի C',6,choice('m2-s2-c')],['Vision par ordinateur · option C','Համակարգչային տեսողություն · ընտրովի C',3,choice('m2-s2-c','paired')],['Traitement automatique de la parole · option C','Խոսքի ավտոմատ մշակում · ընտրովի C',3,choice('m2-s2-c','paired')]
],imaM2Note);
imaMasterBlock(6,2,8,[['Stage · 5 mois','Պրակտիկա · 5 ամիս',15]],imaM2Note);

function academicPlanSource(block){
 if(block.sourceUrl)return block.sourceUrl+'#page='+block.sourcePage;
 if(block.sourceFile){
  const url=availableAcademicUrl('moodle-files/01_Curricula/'+encodeURIComponent(block.sourceFile));
  return url ? url+'#page='+block.sourcePage : academicMoodleUrl;
 }
 return '';
}

function lookupAcademicCourse(id){for(const f of gradebookFacultyCatalog)for(const blocks of Object.values(f.years))for(const b of blocks){const c=b.courses.find(c=>c.id===id);if(c)return c;}return null;}
