/* Workflow 4: strategy follow-up, owned by ECRAI. Initiative names, figures and dates are samples. */
const ENTITIES = [
 {n:ENTITY,min:['الصحة','Health'],sec:['الصحة','Health']},
 {n:['وزارة الاتصالات وتكنولوجيا المعلومات','Ministry of Communications and IT'],min:['الاتصالات','Communications'],sec:['التكنولوجيا','Technology']},
 {n:['وزارة التعليم العالي والبحث العلمي','Ministry of Higher Education'],min:['التعليم العالي','Higher education'],sec:['التعليم','Education']},
 {n:['وزارة الزراعة واستصلاح الأراضي','Ministry of Agriculture'],min:['الزراعة','Agriculture'],sec:['الزراعة','Agriculture']}
];
/* [pillar, entity, name, kpi, target 2030, actual, status] */
const INIT_ROWS = [
 [0,0,['تطبيق ضوابط الاستخدام المسؤول في المنشآت الصحية','Apply responsible use controls in health facilities'],['منشآت ملتزمة','Compliant facilities'],200,64,'draft'],
 [2,0,['إتاحة بيانات صحية مجهلة للبحث','Publish anonymised health data for research'],['مجموعات بيانات','Datasets'],40,22,'draft'],
 [5,0,['تدريب العاملين بالصحة على الذكاء الاصطناعي','Train health staff in AI'],['متدربون','Trainees'],5000,3150,'approved'],
 [1,0,['نشر حلول ذكية للكشف المبكر','Deploy early-detection solutions'],['حلول مطبقة','Solutions in use'],12,3,'clarify'],
 [0,1,['تفعيل الأطر التنظيمية للذكاء الاصطناعي المسؤول','Activate responsible AI regulatory frameworks'],['جهات تطبق الإطار','Entities applying the framework'],60,34,'approved'],
 [0,1,['إطار تصنيف المخاطر','Risk classification framework'],['أنظمة مصنفة','Classified systems'],300,95,'approved'],
 [0,1,['برنامج الاعتماد والشهادات','Certification programme'],['شهادات صادرة','Certificates issued'],150,28,'approved'],
 [1,1,['تطوير نموذج أساس وطني','Develop a national foundation model'],['مراحل مكتملة','Milestones done'],10,6,'approved'],
 [1,3,['تطبيقات ذكية للزراعة','AI applications in agriculture'],['تطبيقات','Applications'],20,7,'approved'],
 [1,2,['مراكز تميز بحثية','Research centres of excellence'],['مراكز','Centres'],8,3,'approved'],
 [2,1,['إتاحة مجموعات بيانات حكومية مفتوحة','Publish open government datasets'],['مجموعات منشورة','Datasets published'],120,88,'approved'],
 [2,3,['منصة بيانات المحاصيل','Crop data platform'],['محافظات مغطاة','Governorates covered'],27,11,'approved'],
 [3,1,['توسيع قدرات الحوسبة المشتركة','Expand shared compute capacity'],['وحدات معالجة','GPUs'],400,140,'approved'],
 [3,1,['سحابة حكومية للذكاء الاصطناعي','Government AI cloud'],['جهات مستفيدة','Entities served'],80,18,'approved'],
 [3,2,['شبكة حوسبة للجامعات','University compute network'],['جامعات مرتبطة','Universities connected'],30,9,'approved'],
 [4,1,['دعم الشركات الناشئة','Support AI startups'],['شركات مدعومة','Startups supported'],250,92,'approved'],
 [4,1,['شراكات دولية وإقليمية','International and regional partnerships'],['اتفاقيات','Agreements'],25,12,'approved'],
 [4,3,['حاضنة التقنيات الزراعية','Agritech incubator'],['مشروعات محتضنة','Incubated projects'],50,14,'approved'],
 [5,1,['تدريب الموظفين الحكوميين','Train government employees'],['متدربون','Trainees'],20000,6200,'approved'],
 [5,2,['مناهج الذكاء الاصطناعي بالجامعات','AI curricula in universities'],['برامج','Programmes'],60,31,'approved'],
 [5,2,['منح الدراسات العليا','Postgraduate scholarships'],['منح','Scholarships'],1000,260,'approved']
];
const DUE = ['2026-12-20','2026-12-15','2026-12-31','2026-11-30'];
const initiatives = () => Store.get('inits2', INIT_ROWS.map(([p,e,n,kpi,target,actual,st],i)=>({id:'I-'+(i+1),p,e,n,kpi,target,actual,st,due:DUE[i%4]})));
const saveInit = (id,patch) => Store.set('inits2',initiatives().map(i=>i.id===id?{...i,...patch}:i));
const daysTo = d => Math.ceil((new Date(d)-new Date(today()))/864e5);
const pct = x => Math.min(100,Math.round(x.actual/x.target*100));
const REPORTS = [['REP-2026-Q3','2026-10-10',['تقرير تقدم الربع الثالث 2026','Q3 2026 progress report']],['REP-2026-Q2','2026-07-12',['تقرير تقدم الربع الثاني 2026','Q2 2026 progress report']],['REP-2026-Q1','2026-04-09',['تقرير تقدم الربع الأول 2026','Q1 2026 progress report']]];
const allReports = () => [...Store.get('reports',[]),...REPORTS];

function targets2030(){
  const l=initiatives().filter(x=>x.st==='approved');
  return DATA.pillars.map((p,i)=>{const m=l.filter(x=>x.p===i); return [p, m.length?Math.round(m.reduce((a,x)=>a+pct(x),0)/m.length):0]});
}
const meterList = () => targets2030().map(([p,v])=>`<div><div class="row between"><b>${L(p)}</b><span>${v}%</span></div><div class="bar-meter"><i style="width:${v}%"></i></div></div>`).join('');

function reportHTML(r){
  const ok=initiatives().filter(x=>x.st==='approved');
  return `<div class="panel" id="repView"><h2>${L(r[2])}</h2><p class="small muted">${r[0]}، <span dir="ltr">${r[1]}</span>. ${T('تقرير تجريبي من البيانات المعتمدة الحالية.','Sample report built from the currently approved data.')}</p>
  <div class="scroll"><table><thead><tr><th>${T('المبادرة','Initiative')}</th><th>${T('الركيزة','Pillar')}</th><th>${T('الفعلي / مستهدف 2030','Actual / 2030 target')}</th><th>%</th></tr></thead><tbody>${ok.map(x=>`<tr><td>${L(x.n)}</td><td>${L(DATA.pillars[x.p])}</td><td dir="ltr">${x.actual} / ${x.target}</td><td>${pct(x)}</td></tr>`).join('')}</tbody></table></div>
  <button class="btn ghost sm noprint" onclick="print()">${T('طباعة أو حفظ PDF','Print or save as PDF')}</button></div>`;
}

App.pages.strategy = (sub) => {
  if(sub==='report') return h2Report();
  const intro=head(T('متابعة تنفيذ الاستراتيجية الوطنية 2025 – 2030','National AI Strategy 2025 – 2030 follow-up'),T('ستة ركائز و21 مبادرة. يدخل ضباط الاتصال التقدم والأدلة، ويراجعها فريق المركز قبل النشر.','Six pillars and 21 initiatives. Liaison officers enter progress and evidence; the ECRAI team reviews it before publication.'));
  const officer=Store.get('role')==='gov', profile=Store.get('liaison');
  const mine=initiatives().filter(x=>x.e===0);
  const flow=[[['ملف الجهة وضباط الاتصال','Entity profile and liaison officers'],['الدخول بالهوية الرقمية الوطنية','National digital identity sign-in']],[['ربط الجهة بالمبادرات','Link entity to initiatives'],['المبادرات ومؤشراتها المستهدفة','Initiatives and target indicators']],[['تذكير بالمواعيد','Deadline reminders'],['إشعارات قبل الاستحقاق','Notices before due dates']],[['إدخال بيانات التقدم','Progress entry'],['نموذج التقرير والأدلة','Report model and evidence']],[['المراجعة','Review'],['قائمة المراجعة وطلبات التوضيح','Review queue and clarifications']],[['النشر في لوحة التنفيذ','Publication'],['البيانات المعتمدة فقط','Approved data only']],[['التقارير الدورية','Periodic reports'],['أرشيف PDF معتمد','Certified PDF archive']]];
  let work;
  if(!officer) work=`<div class="panel"><h3>${T('بوابة ضباط الاتصال','Liaison officer portal')}</h3><p>${T('الدخول في النظام الفعلي بالهوية الرقمية الوطنية. هنا محاكاة بدون بيانات شخصية.','The live system signs in with national digital identity. This is a simulation with no personal data.')}</p><button class="btn" data-role="gov">${T('دخول تجريبي بالهوية الرقمية','Demo digital identity sign-in')}</button></div>`;
  else if(!profile) work=`<form class="panel" id="lp"><h2>${T('ملف الجهة وترشيح ضابط الاتصال','Entity profile and liaison nomination')}</h2><div class="grid2">${field('entity',T('اسم الجهة','Entity name'))}${field('officer',T('اسم ضابط الاتصال','Liaison officer name'))}${field('title',T('المسمى الوظيفي','Job title'))}${field('perm',T('الصلاحية','Permission'),'select',[['إدخال وتحديث','Enter and update'],['اطلاع فقط','View only']])}</div><button class="btn">${T('تفعيل ضابط الاتصال','Activate liaison officer')}</button></form>`;
  else {
    const due=mine.filter(x=>x.st!=='approved'&&daysTo(x.due)<=30);
    work=`<div class="panel"><div class="row between"><h2>${T('مبادرات جهتك','Your entity’s initiatives')}</h2>${tag(T('ضابط الاتصال: ','Liaison: ')+profile.officer,'ok')}</div><p class="muted small">${L(ENTITY)}. ${T('ترى بيانات جهتك فقط.','You see your entity’s data only.')}</p>
    ${due.map(x=>`<div class="note ${daysTo(x.due)<0?'bad':'warn'}" style="margin-bottom:8px">${daysTo(x.due)<0?T('متأخر: ','Overdue: '):T('تذكير: ','Reminder: ')}${L(x.n)}، <span dir="ltr">${x.due}</span></div>`).join('')}
    <div class="scroll"><table><thead><tr><th>${T('المبادرة والمؤشر','Initiative and indicator')}</th><th>${T('الفعلي / المستهدف','Actual / target')}</th><th>${T('الموعد','Due')}</th><th>${T('الحالة','Status')}</th><th></th></tr></thead><tbody>
    ${mine.map(x=>`<tr><td><b>${L(x.n)}</b><div class="small muted">${L(DATA.pillars[x.p])}: ${L(x.kpi)}</div></td><td dir="ltr">${x.actual} / ${x.target}</td><td dir="ltr">${x.due}</td><td>${statusTag(x.st)}</td><td><button class="btn sm ghost" data-edit="${x.id}" ${profile.view?'disabled':''}>${T('تحديث','Update')}</button></td></tr>`).join('')}</tbody></table></div></div><div id="editor"></div>`;
  }
  const opt=(arr,label)=>`<option value="">${label}</option>`+arr.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('');
  return { html:intro+`<section class="band"><div class="wrap"><div class="side"><aside class="panel"><h3>${T('خطوات المتابعة','Follow-up steps')}</h3>${journey(flow,!officer?0:!profile?0:3)}</aside><div class="stack"><div class="panel cta"><h2>${T('نموذج إنجازات النصف الثاني 2026','H2 2026 achievements form')}</h2><p>${T('بيانات الجهة ثم ركائز الاستراتيجية الست بالترتيب.','Entity details, then the six strategy pillars in order.')}</p><a class="btn" href="#/strategy/report">${T('ملء النموذج','Fill in the form')}</a></div>${work}
    <div class="panel"><h2>${T('التقدم نحو مستهدفات 2030','Progress towards 2030 targets')}</h2><div class="grid3">${meterList()}</div></div></div></div>
    <div class="panel" style="margin-top:22px"><h2>${T('لوحة التنفيذ العامة','Public implementation dashboard')}</h2><p class="muted small">${T('تظهر البيانات المعتمدة فقط. أسماء المبادرات والأرقام أمثلة توضيحية.','Only approved data appears. Initiative names and figures are samples.')}</p>
    <div class="grid2"><label class="f">${T('الركيزة','Pillar')}<select data-f="p">${opt(DATA.pillars.map((p,i)=>[i,L(p)]),T('كل الركائز','All pillars'))}</select></label><label class="f">${T('المبادرة','Initiative')}<select data-f="id">${opt(initiatives().map(x=>[x.id,L(x.n)]),T('كل المبادرات','All initiatives'))}</select></label>
    <label class="f">${T('الوزارة','Ministry')}<select data-f="m">${opt(ENTITIES.map((e,i)=>[i,L(e.min)]),T('كل الوزارات','All ministries'))}</select></label><label class="f">${T('القطاع','Sector')}<select data-f="s">${opt(ENTITIES.map((e,i)=>[i,L(e.sec)]),T('كل القطاعات','All sectors'))}</select></label></div><div id="dash"></div></div>
    <div class="panel" style="margin-top:22px"><h2>${T('من نماذج النصف الثاني 2026','From the H2 2026 forms')}</h2>${h2Published()}</div>
    <div class="panel" style="margin-top:22px"><h2>${T('أرشيف التقارير الدورية','Periodic report archive')}</h2>${allReports().map((r,i)=>`<div class="res"><b>${L(r[2])}</b><span class="row"><span class="small muted" dir="ltr">${r[1]}</span><button class="btn sm ghost" data-rep="${i}">${T('عرض','Open')}</button></span></div>`).join('')}<div id="rep" style="margin-top:14px"></div></div></div></section>`,
  init(root){
    const draw=()=>{
      const v=Object.fromEntries($$('[data-f]',root).map(s=>[s.dataset.f,s.value]));
      const l=initiatives().filter(x=>x.st==='approved'&&(!v.p||x.p==v.p)&&(!v.id||x.id===v.id)&&(!v.m||x.e==v.m)&&(!v.s||x.e==v.s));
      $('#dash',root).innerHTML=l.map(x=>`<div class="res" style="display:block"><div class="row between"><b>${L(x.n)}</b><span>${pct(x)}%</span></div><div class="bar-meter"><i style="width:${pct(x)}%"></i></div><span class="small muted">${L(ENTITIES[x.e].n)}. ${L(x.kpi)}: ${T('فعلي','actual')} ${x.actual}، ${T('مستهدف','target')} ${x.target}</span></div>`).join('')||`<p class="muted">${T('لا توجد بيانات معتمدة لهذا الاختيار. غيّر عوامل التصفية.','No approved data for this selection. Change the filters.')}</p>`;
    };
    $$('[data-f]',root).forEach(s=>s.onchange=draw); draw();
    $$('[data-rep]',root).forEach(b=>b.onclick=()=>{$('#rep',root).innerHTML=reportHTML(allReports()[+b.dataset.rep])});
    const lp=$('#lp',root); if(lp) lp.onsubmit=e=>{e.preventDefault(); Store.set('liaison',{officer:lp.officer.value,view:lp.perm.selectedIndex===2}); logAct('liaison activated'); App.render(); toast(T('تم تفعيل ضابط الاتصال','Liaison officer activated'))};
    $$('[data-edit]',root).forEach(b=>b.onclick=()=>{
      const x=initiatives().find(i=>i.id===b.dataset.edit);
      $('#editor',root).innerHTML=`<form class="panel" id="ef" style="margin-top:18px"><h3>${T('نموذج تقرير التقدم: ','Progress report: ')}${L(x.n)}</h3>${x.st==='clarify'?`<div class="note warn" style="margin-bottom:12px">${esc(x.question||T('يرجى توضيح مصدر القيمة الفعلية ودليلها.','Please explain the source and evidence of the actual value.'))}</div>`:''}
      <div class="grid2"><label class="f">${L(x.kpi)} (${T('القيمة الفعلية','actual')})<input type="number" name="actual" min="0" value="${x.actual}" required></label>${field('status',T('حالة التنفيذ','Implementation status'),'select',[['حسب الخطة','On plan'],['متأخر','Delayed'],['مكتمل','Complete']])}
      ${field('uptime',T('مؤشر أداء تشغيلي: نسبة الإتاحة %','Operational indicator: availability %'),'number')}${field('users',T('مؤشر أداء تشغيلي: عدد المستفيدين','Operational indicator: beneficiaries'),'number')}
      <label class="f">${T('دليل الامتثال','Compliance evidence')}<input type="file" required></label><label class="f">${T('مستندات داعمة','Supporting documents')}<input type="file" multiple></label></div>
      ${field('note',T('الإنجازات والتحديات','Achievements and obstacles'),'area')}<button class="btn">${T('إرسال للمراجعة','Send for review')}</button></form>`;
      $('#ef',root).scrollIntoView({behavior:'smooth',block:'center'});
      $('#ef',root).onsubmit=e=>{e.preventDefault(); const f=e.target; saveInit(x.id,{actual:+f.actual.value,st:'review',note:f.note.value,sent:today(),late:today()>x.due}); logAct('progress submitted '+x.id); App.render(); toast(T('أُرسل التحديث للمراجعة','Update sent for review'))};
    });
  }};
};

/* ECRAI team view, used inside the review console */
function strategyConsole(){
  const l=initiatives(), pend=l.filter(x=>x.st==='review');
  return {
    html:`<h2>${T('الاستراتيجية: قائمة المراجعة','Strategy: review queue')}</h2><div class="panel">${pend.map(x=>`<div class="res"><div><b>${L(x.n)}</b><div class="small muted">${L(ENTITIES[x.e].n)}. ${L(x.kpi)}: <span dir="ltr">${x.actual} / ${x.target}</span> ${esc(x.note||'')}</div></div><span class="row"><button class="btn sm" data-ok="${x.id}">${T('اعتماد ونشر','Approve and publish')}</button><button class="btn sm ghost" data-ask="${x.id}">${T('طلب توضيح','Ask to clarify')}</button></span></div>`).join('')||`<p class="muted">${T('لا توجد تحديثات معلقة.','No updates pending.')}</p>`}</div>
    <h2>${T('التزام الجهات بالمواعيد','Entity deadline compliance')}</h2><div class="panel scroll"><table><thead><tr><th>${T('الجهة','Entity')}</th><th>${T('المبادرات','Initiatives')}</th><th>${T('معتمدة','Approved')}</th><th>${T('متأخرة','Overdue')}</th></tr></thead><tbody>${ENTITIES.map((e,i)=>{const m=l.filter(x=>x.e===i), late=m.filter(x=>x.st!=='approved'&&daysTo(x.due)<0).length; return `<tr><td>${L(e.n)}</td><td>${m.length}</td><td>${m.filter(x=>x.st==='approved').length}</td><td>${late?tag(late,'bad'):tag('0','ok')}</td></tr>`}).join('')}</tbody></table>
    <button class="btn sm" id="newRep" style="margin-top:12px">${T('إصدار تقرير دوري','Issue periodic report')}</button></div>
    <h2>${T('سجل التدقيق (لفريق المركز فقط)','Audit trail (ECRAI team only)')}</h2><div class="panel">${Store.get('audit',[]).slice(0,15).map(a=>`<div class="res small"><span dir="ltr">${esc(a.what)}</span><span class="muted">${L(ROLES[a.who]||['زائر','Visitor'])}، <span dir="ltr">${a.at}</span></span></div>`).join('')||`<p class="muted">${T('لا توجد إجراءات بعد.','No actions yet.')}</p>`}</div>`,
    init(root,done){
      $$('[data-ok]',root).forEach(b=>b.onclick=()=>{saveInit(b.dataset.ok,{st:'approved'}); logAct('approved '+b.dataset.ok); done(T('اعتُمد ونُشر','Approved and published'))});
      $$('[data-ask]',root).forEach(b=>b.onclick=()=>{saveInit(b.dataset.ask,{st:'clarify'}); logAct('clarification '+b.dataset.ask); done(T('أُرسل طلب التوضيح','Clarification requested'))});
      $('#newRep',root).onclick=()=>{const n=Store.get('reports',[]).length+1; Store.set('reports',[[`REP-2026-S${n}`,today(),['تقرير تقدم دوري جديد','New periodic progress report']],...Store.get('reports',[])]); logAct('report issued'); done(T('أُضيف التقرير إلى الأرشيف','Report added to the archive'))};
    }
  };
}
