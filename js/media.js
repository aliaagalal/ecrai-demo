/* Media center, and E³A Lab audit with training. News headlines follow ai.gov.eg resource dates; events and sessions are samples. */
const NEWS = [
 ['n1','2026-11-23',['إصدارات','Publications'],['نشر نموذج طلب الموافقة على نظام ذكاء اصطناعي','AI system approval request form published'],['نموذج لطلبات الموافقة على تطوير أو شراء أو تشغيل أنظمة الذكاء الاصطناعي بالجهات الحكومية، يوثق بيانات المشروع ومخاطره والمسؤوليات المؤسسية.','A form for approval requests to develop, buy or run AI systems in government, documenting the project, its risks and responsibilities.']],
 ['n2','2026-11-18',['سياسات','Policy'],['اعتماد الدليل الإرشادي المصري لمشتريات أنظمة الذكاء الاصطناعي','Egyptian AI procurement guide adopted'],['إطار عملي يدعم الجهات الحكومية في تخطيط وشراء وتقييم وتنفيذ حلول الذكاء الاصطناعي والإشراف عليها طوال دورة حياتها.','A practical framework helping government plan, buy, evaluate, implement and oversee AI across its lifecycle.']],
 ['n3','2026-11-18',['سياسات','Policy'],['إصدار سياسة الاستخدام المسؤول للذكاء الاصطناعي في الجهات الحكومية','Responsible AI use policy for government issued'],['تحدد المبادئ الحاكمة وضوابط الاستخدامات المسموح بها والمقيدة والمحظورة، ومتطلبات الحوكمة والمساءلة والإشراف البشري.','Sets principles, permitted, restricted and prohibited uses, and requirements for governance, accountability and human oversight.']],
 ['n4','2025-12-24',['المركز','Center'],['أول إصدارات المركز: دراسة مقارنة لأطر الحوكمة العالمية','First center publication: global governance frameworks study'],['تحليل مقارن لـ35 إطارًا لحوكمة الذكاء الاصطناعي على المستويات الدولية والوطنية والقطاعية.','A comparison of 35 AI governance frameworks at international, national and sector level.']]
];
const EVENTS = [
 ['e1','2027-01-14',['ورشة عمل','Workshop'],['استخدام AI Playbook لضباط الاتصال','AI Playbook for liaison officers'],['القاهرة (مثال)','Cairo (sample)']],
 ['e2','2027-02-08',['لقاء مفتوح','Open session'],['البيئة التجريبية للشركات','The industry sandbox'],['عبر الإنترنت','Online']],
 ['e3','2027-03-21',['منتدى','Forum'],['منتدى الذكاء الاصطناعي المسؤول','Responsible AI forum'],['القاهرة (مثال)','Cairo (sample)']]
];
const GALLERY = [['معرض الصور','Photo gallery','https://ai.gov.eg/gallery/photo'],['مكتبة الفيديو','Video library','https://ai.gov.eg/gallery/video']];

App.pages.media = (id) => {
  const n=NEWS.find(x=>x[0]===id);
  if(n) return head(L(n[3]),`${L(n[2])}، <span dir="ltr">${n[1]}</span>`)+`<section class="band"><div class="wrap"><div class="panel"><p>${L(n[4])}</p><a class="btn ghost" href="#/media">${T('العودة للمركز الإعلامي','Back to media center')}</a></div></div></section>`;
  const done=Store.get('events',[]);
  return {
  html: head(T('المركز الإعلامي','Media center'),T('أخبار المركز وأجندة الفعاليات الوطنية.','Center news and the national events agenda.'))+
  `<section class="band"><div class="wrap stack"><h2>${T('الأخبار','News')}</h2><div class="newsgrid">${NEWS.map(([k,d,c,t,s],i)=>`<a class="news" href="#/media/${k}"><span class="row between">${tag(L(c))}<span class="small muted" dir="ltr">${d}</span></span><h3>${L(t)}</h3>${i?'':`<p>${L(s)}</p>`}</a>`).join('')}</div>
  <h2>${T('أجندة الفعاليات (أمثلة)','Events agenda (samples)')}</h2><div class="panel">${EVENTS.map(([k,d,c,t,w])=>`<div class="res"><div><b>${L(c)}: ${L(t)}</b><div class="small muted"><span dir="ltr">${d}</span>، ${L(w)}</div></div>${done.includes(k)?tag(T('مسجل','Registered'),'ok'):`<button class="btn sm ghost" data-ev="${k}">${T('سجّل','Register')}</button>`}</div>`).join('')}
  <p class="small" style="margin-top:12px"><a href="#/service/audit">${T('التدريب على التدقيق ومواعيده المتاحة','Audit training and available sessions')}</a></p></div>
  <h2>${T('الصور والفيديو','Photos and video')}</h2><div class="row">${GALLERY.map(([a,e,u])=>`<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${T(a,e)} (ai.gov.eg)</a>`).join('')}<a class="btn ghost" href="#/contact">${T('استفسارات الإعلام','Media enquiries')}</a></div></div></section>`,
  init(root){ $$('[data-ev]',root).forEach(b=>b.onclick=()=>{Store.set('events',[...done,b.dataset.ev]); App.render(); toast(T('تم تسجيلك','You are registered'))}) }
  };
};

/* ---------- audit lab ---------- */
const SESSIONS = [
 {id:'TR-01',n:['أساسيات تدقيق الخوارزميات','Algorithmic audit fundamentals'],date:'2027-01-20',mode:['حضوري','In person'],days:2,seats:25,taken:11},
 {id:'TR-02',n:['فحص التحيز والعدالة','Bias and fairness testing'],date:'2027-02-17',mode:['عبر الإنترنت','Online'],days:1,seats:40,taken:33},
 {id:'TR-03',n:['تقييم الأثر الأخلاقي','Ethical impact assessment'],date:'2027-03-10',mode:['حضوري','In person'],days:3,seats:20,taken:20}
];
const sessions = () => [...SESSIONS,...Store.get('sessions',[])];
const joined = () => Store.get('joined',[]);

App.pages.audit = (tab='request') => {
  const role=Store.get('role');
  const tabs=`<div class="chips">${[['request','طلب تدقيق','Request an audit'],['training','طلب تدريب على التدقيق','Request audit training'],['sessions','الدورات المتاحة','Available sessions']].map(([k,a,e])=>`<a class="chip" aria-pressed="${tab===k}" href="#/service/audit/${k}">${T(a,e)}</a>`).join('')}</div>`;
  const s=DATA.services.find(x=>x.id==='audit');
  let body;
  if(tab==='sessions') body=`<div class="panel"><h2>${T('دورات التدقيق المتاحة (أمثلة)','Available audit courses (samples)')}</h2><p class="muted">${T('التسجيل متاح لموظفي الجهات الحكومية متى وُجدت مقاعد.','Government employees can join while seats remain.')}</p>
    ${sessions().map(x=>{const mine=joined().includes(x.id), left=x.seats-x.taken-(mine?1:0); return `<div class="res"><div><b>${esc(L(x.n))}</b><div class="small muted"><span dir="ltr">${x.date}</span>، ${L(x.mode)}، ${x.days} ${T('يوم','days')}، ${T('المقاعد المتبقية:','seats left:')} ${left}</div></div>
    ${mine?tag(T('أنت مسجل','You are enrolled'),'ok'):left<=0?tag(T('مكتملة العدد','Full'),'bad'):role==='gov'?`<button class="btn sm" data-join="${x.id}">${T('انضم','Join')}</button>`:`<button class="btn sm ghost" data-role="gov">${T('ادخل كموظف حكومي للانضمام','Sign in as government to join')}</button>`}</div>`}).join('')}<div id="jf"></div></div>`;
  else {
    const gate=needRole(['gov','company']);
    body=gate||(tab==='training'?`<form class="panel" id="tr"><h2>${T('طلب تدريب على التدقيق','Request audit training')}</h2><div class="grid2">${field('title',T('موضوع التدريب','Training topic'),'select',SESSIONS.map(x=>x.n))}${field('count',T('عدد المتدربين','Number of trainees'),'number')}${field('level',T('المستوى','Level'),'select',[['تمهيدي','Introductory'],['متوسط','Intermediate'],['متقدم','Advanced']])}${field('when',T('الموعد المفضل','Preferred date'),'date')}</div>${field('detail',T('الاحتياج التدريبي','Training need'),'area')}<button class="btn">${T('إرسال طلب التدريب','Send training request')}</button></form>`
    :`<form class="panel" id="au"><h2>${T('طلب تدقيق واعتماد','Request audit and certification')}</h2><div class="note" style="margin-bottom:14px">${T('يشمل الفحص: التحيز، الشفافية، المتانة، الأمان، وتقييم الأثر الأخلاقي.','Covers bias, transparency, robustness, security and ethical impact.')}</div>${field('title',T('اسم النظام','System name'))}${field('kind',T('نوع النموذج','Model type'),'select',[['تصنيف','Classification'],['رؤية حاسوبية','Computer vision'],['نموذج لغوي','Language model'],['توصية','Recommender']])}${field('access',T('إتاحة النظام للفحص','Access for testing'),'select',[['واجهة برمجية','API'],['بيئة معزولة','Isolated environment']])}${field('detail',T('ما الذي تريد التأكد منه؟','What do you want verified?'),'area')}<button class="btn">${T('تقديم طلب التدقيق','Request audit')}</button></form>`);
  }
  return { html: head(L(s.name),L(s.desc))+`<section class="band"><div class="wrap">${tabs}${body}</div></section>`, init(root){
    const au=$('#au',root); if(au) au.onsubmit=e=>{e.preventDefault(); const id=addRequest('E3A','audit',au.title.value); location.hash='#/requests/'+id; toast(T('سُجل طلبك برقم ','Registered as ')+id)};
    const tr=$('#tr',root); if(tr) tr.onsubmit=e=>{e.preventDefault(); const id=addRequest('TRN','training',`${tr.title.value} (${tr.count.value})`); location.hash='#/requests/'+id; toast(T('سُجل طلب التدريب برقم ','Training request ')+id)};
    $$('[data-join]',root).forEach(b=>b.onclick=()=>{
      $('#jf',root).innerHTML=`<form id="join" style="margin-top:16px"><div class="grid2">${field('name',T('اسم الموظف','Employee name'))}${field('job',T('المسمى الوظيفي','Job title'))}</div><button class="btn">${T('تأكيد الانضمام','Confirm enrolment')}</button></form>`;
      $('#join',root).onsubmit=e=>{e.preventDefault(); Store.set('joined',[...joined(),b.dataset.join]); logAct('joined '+b.dataset.join); App.render(); toast(T('تم انضمامك للدورة','You joined the course'))};
    });
  }};
};
