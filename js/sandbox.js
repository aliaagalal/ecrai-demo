/* Workflow 2: sandbox, all nine steps. request.step is the journey index of the current step. */
const SBX_STEPS = [
 [['تسجيل الشركة','Company registration'],['تحقق آلي من السجل التجاري والبطاقة الضريبية','Automatic commercial register and tax card check']],
 [['تقديم الطلب','Application'],['وصف النظام ومبرر الاختبار','System and justification']],
 [['الفحص الأولي','Initial screening'],['فريق البيئة: اكتمال وأهلية','Sandbox team: completeness and eligibility']],
 [['التقييم','Evaluation'],['مسؤول الملف مع فحص مزدوج ورأي الجهات','Case officer, double check, relevant bodies']],
 [['قرار اللجنة','Committee decision'],['قبول أو رفض مسبب','Acceptance or reasoned rejection']],
 [['الإعداد','Preparation'],['توقيع خطة الاختبار والشروط والمدة','Test plan, conditions and duration signed']],
 [['الاختبار','Testing'],['تحت إشراف المركز مع تقارير دورية','Supervised, with periodic reports']],
 [['الخروج','Exit'],['تقرير خروج وشهادة اجتياز','Exit report and pass certificate']],
 [['ما بعد الخروج','After exit'],['إطلاق أو تعديل ثم إطلاق أو عدم إطلاق','Launch, modify then launch, or do not launch']]
];
const NEXT = [['أطلق النظام','Launch the system'],['عدّل ثم أطلق','Modify, then launch'],['لا تطلق','Do not launch']];
const REGISTRY = [['SBX-2026-0031',['مساعد فرز الاستفسارات','Enquiry triage assistant'],['جهة حكومية تجريبية','Sample government entity'],['قيد الاختبار','Testing']],['SBX-2026-0018',['التنبؤ بأعطال المعدات','Equipment failure prediction'],['جهة حكومية تجريبية','Sample government entity'],['خرج بنجاح','Exited successfully']]];
function patchReq(id,patch){
  const list=Store.get('requests',[]), r=list.find(x=>x.id===id); if(!r) return;
  if(patch.status&&patch.status!==r.status) r.log.push({d:today(),s:patch.status});
  Object.assign(r,patch); Store.set('requests',list); logAct(`${id} step ${r.step+1} ${r.status}`);
}

App.pages.sandbox = (kind='ind') => {
  const gov=kind==='gov';
  const intro=head(gov?T('البيئة التجريبية التنظيمية الحكومية','Government regulatory sandbox'):T('البيئة التجريبية للابتكار والأعمال','Industry sandbox'),T('لا يبدأ أي اختبار حي قبل اجتياز الفحص الأولي والتقييم وقرار اللجنة وتوقيع خطة الاختبار.','No live test starts before screening, evaluation, committee decision and a signed test plan.'));
  const tabs=`<div class="chips"><a class="chip" aria-pressed="${!gov}" href="#/sandbox/ind">${T('للشركات','Companies')}</a><a class="chip" aria-pressed="${gov}" href="#/sandbox/gov">${T('للجهات الحكومية','Government')}</a></div>`;
  const gate=needRole([gov?'gov':'company']), company=Store.get('company');
  const mine=Store.get('requests',[]).find(r=>r.service==='sandbox-'+kind);
  const closed=mine&&mine.status==='rejected';
  const passed=allCerts().filter(c=>c.type==='sbx');
  const reg=`<form class="panel" id="cr"><h2>${T('تسجيل الشركة','Company registration')}</h2><p class="muted">${T('تتحقق البوابة آليًا من السجل التجاري والبطاقة الضريبية (محاكاة).','The portal verifies the commercial register and tax card automatically (simulated).')}</p><div class="grid2">${field('company',T('اسم الشركة','Company name'))}${field('size',T('حجم الشركة','Company size'),'select',[['ناشئة','Startup'],['صغيرة ومتوسطة','SME'],['كبيرة','Large']])}${field('cr',T('رقم السجل التجاري','Commercial register no.'))}${field('tax',T('رقم البطاقة الضريبية','Tax card no.'))}</div><button class="btn">${T('تحقق وإنشاء الحساب','Verify and create account')}</button></form>`;
  const form=`<form class="panel" id="sf"><h2>${T('طلب الانضمام','Application to join')}</h2>${closed?`<div class="note bad" style="margin-bottom:12px">${esc(mine.reason||'')} ${T('يمكنك التقدم مرة أخرى.','You may apply again.')}</div>`:''}
    ${field('system',T('اسم النظام المراد اختباره','System to be tested'))}${field('why',T('مبرر استخدام البيئة التجريبية','Why the sandbox is needed'),'area')}
    <div class="grid2">${field('sector',T('القطاع','Sector'),'select',[['الصحة','Health'],['التعليم','Education'],['الزراعة','Agriculture'],['الخدمات المالية','Financial services'],['النقل','Transport']])}${field('months',T('مدة الاختبار المقترحة (شهور)','Proposed duration (months)'),'number')}</div>
    ${gov?field('exempt',T('الإعفاءات المؤقتة المطلوبة وضوابطها','Temporary exemptions and controls requested'),'area'):''}
    <label class="f">${T('المرفقات','Attachments')}<input type="file" multiple></label><button class="btn">${T('تقديم الطلب','Submit application')}</button></form>`;
  const track=mine&&`<div class="panel"><div class="row between"><h2>${esc(mine.title)}</h2>${statusTag(mine.status)}</div><p>${T('طلبك برقم','Application number')} <b class="code">${mine.id}</b>. ${T('الخطوة الحالية:','Current step:')} ${L(SBX_STEPS[Math.min(mine.step,8)][0])}.</p><a class="btn" href="#/requests/${mine.id}">${T('متابعة الطلب','Track application')}</a></div>`;
  const body=gate?gate:(!gov&&!company)?reg:(mine&&!closed)?track:form;
  const registry=gov?`<div class="panel"><h3>${T('سجل التجارب الحكومية','Government trial registry')}</h3>${[...(mine?[[mine.id,mine.title,L(ENTITY),L(STATUS[mine.status][0])]]:[]),...REGISTRY].map(([id,n,e,s])=>`<div class="res"><div><b>${esc(L(n))}</b><div class="small muted">${esc(L(e))}, <span class="code">${id}</span></div></div>${tag(L(s))}</div>`).join('')}</div>`:'';
  return {
    html: intro+`<section class="band"><div class="wrap">${tabs}<div class="side"><aside class="panel"><h3>${T('خطوات المسار','Steps')}</h3>${journey(SBX_STEPS,mine&&!closed?mine.step:company||gov?1:0)}
    <p class="small muted">${T('قد يوقف المركز الاختبار أو ينهيه عند مخالفة الخطة أو ظهور خطر لا يمكن احتواؤه.','ECRAI may suspend or end testing if the plan is breached or a risk cannot be contained.')}</p></aside>
    <div class="stack">${body}${registry}<div class="panel"><h3>${T('دليل المجتازين','Directory of systems that passed')}</h3>${passed.map(c=>`<div class="res"><div><b>${esc(L(c.name))}</b><div class="small muted">${esc(L(c.holder))}</div></div><a href="#/verify/${c.id}" class="code">${c.id}</a></div>`).join('')}</div></div></div></div></section>`,
    init(root){
      const cr=$('#cr',root); if(cr) cr.onsubmit=e=>{e.preventDefault(); Store.set('company',{name:cr.company.value}); logAct('company verified'); App.render(); toast(T('تم التحقق وإنشاء الحساب','Verified, account created'))};
      const f=$('#sf',root); if(f) f.onsubmit=e=>{e.preventDefault(); const name=company?.name||''; const id=addRequest('SBX','sandbox-'+kind,f.system.value,{step:2,entity:gov?ENTITY:[name,name]}); App.render(); toast(T('سُجل الطلب برقم ','Application registered as ')+id)};
    }
  };
};

/* ECRAI side of each step */
function sandboxCard(r){
  const area=(l)=>`<label class="f">${l}<textarea name="txt" required></textarea></label>`;
  const btn=(v,t,ghost)=>`<button class="btn ${ghost?'ghost':''}" name="d" value="${v}">${t}</button>`;
  let body='';
  if(r.status==='rejected'||r.step>=8) body=`<p class="muted">${esc(r.reason||r.exit||'')}</p>${r.cert?`<a class="code" href="#/verify/${r.cert}">${r.cert}</a>`:''}`;
  else if(r.status==='clarify') body=`<p class="muted">${T('بانتظار استكمال مقدم الطلب.','Waiting for the applicant to complete the file.')}</p>`;
  else if(r.step===2) body=`${area(T('ملاحظات الفحص أو النواقص','Screening notes or missing items'))}<div class="row">${btn('screen',T('مكتمل ومؤهل','Complete and eligible'))}${btn('missing',T('طلب استكمال','Request completion'),1)}</div>`;
  else if(r.step===3) body=`${area(T('تقرير التقييم ورأي الجهات','Evaluation report and bodies’ input'))}<div class="row">${btn('eval',T('رفع للجنة','Send to committee'))}</div>`;
  else if(r.step===4) body=`${area(T('حيثيات القرار المكتوبة','Written grounds'))}<div class="row">${btn('accept',T('قبول','Accept'))}${btn('reject',T('رفض مسبب','Reject with grounds'),1)}</div>`;
  else if(r.step===5) body=r.plan?`<p class="muted">${T('بانتظار توقيع مقدم الطلب على خطة الاختبار.','Waiting for the applicant to sign the test plan.')}</p>`:`${area(T('خطة الاختبار والشروط والمدة','Test plan, conditions and duration'))}<div class="row">${btn('plan',T('إرسال الخطة للتوقيع','Send plan for signature'))}</div>`;
  else if(r.step===6) body=`<p class="small">${T('التقارير الدورية:','Periodic reports:')} ${(r.reports||[]).map(esc).join(' | ')||T('لا توجد بعد','none yet')}</p>${area(T('ملاحظات الإشراف أو سبب الإيقاف','Supervision notes or reason to stop'))}<div class="row">${btn('end',T('إنهاء الاختبار','End testing'))}${btn('suspend',T('إيقاف أو إنهاء استثنائي','Suspend or terminate'),1)}</div>`;
  else body=`${area(T('تقرير الخروج','Exit report'))}<label class="f">${T('التوصية','Recommendation')}<select name="rec">${NEXT.map((n,i)=>`<option value="${i}">${L(n)}</option>`).join('')}</select></label><div class="row">${btn('pass',T('اجتاز: إصدار الشهادة','Passed: issue certificate'))}${btn('fail',T('لم يجتز','Did not pass'),1)}</div>`;
  return `<div class="panel"><div class="row between"><h3>${esc(r.title)}</h3>${statusTag(r.status)}</div><p class="small"><span class="code">${r.id}</span> ${esc(L(r.entity))}. ${L(SBX_STEPS[Math.min(r.step,8)][0])}</p><form data-sbx="${r.id}">${body}</form></div>`;
}
function sandboxAct(id,d,txt,rec){
  const r=Store.get('requests',[]).find(x=>x.id===id);
  if(d==='screen') patchReq(id,{step:3,status:'review'});
  if(d==='missing') patchReq(id,{status:'clarify',question:txt});
  if(d==='eval') patchReq(id,{step:4,status:'review',evaluation:txt});
  if(d==='accept') patchReq(id,{step:5,status:'review',decision:txt});
  if(d==='reject') patchReq(id,{status:'rejected',reason:txt});
  if(d==='plan') patchReq(id,{plan:txt});
  if(d==='end') patchReq(id,{step:7});
  if(d==='suspend') patchReq(id,{status:'rejected',reason:T('أوقف الاختبار: ','Testing stopped: ')+txt});
  if(d==='fail') patchReq(id,{status:'rejected',reason:txt,exit:txt});
  if(d==='pass'){
    const cert='EGAI-SBX-'+id.slice(4), y=today();
    Store.set('certs',[{id:cert,type:'sbx',name:r.title,holder:r.entity,from:y,to:(+y.slice(0,4)+2)+y.slice(4),risk:null},...Store.get('certs',[])]);
    patchReq(id,{step:8,status:'approved',exit:txt,rec:+rec,cert});
  }
}

/* applicant side, shown on the request page */
function sandboxApplicant(r){
  let h='';
  if(r.decision) h+=`<div class="note">${T('قرار اللجنة: ','Committee decision: ')}${esc(r.decision)}</div>`;
  if(r.step===5&&r.plan&&r.status!=='rejected') h+=`<form data-do="sign"><h3>${T('خطة الاختبار','Test plan')}</h3><p>${esc(r.plan)}</p><label class="check"><input type="checkbox" required><span>${T('أوافق على الخطة والشروط والمدة.','I accept the plan, conditions and duration.')}</span></label><button class="btn">${T('توقيع خطة الاختبار','Sign test plan')}</button></form>`;
  if(r.step===6&&r.status!=='rejected') h+=`<form data-do="rep"><label class="f">${T('تقرير دوري','Periodic report')}<textarea name="txt" required></textarea></label><button class="btn">${T('إرسال التقرير','Send report')}</button></form>`;
  if(r.exit) h+=`<div class="note">${T('تقرير الخروج: ','Exit report: ')}${esc(r.exit)}${r.rec!=null?`<br>${T('التوصية: ','Recommendation: ')}${L(NEXT[r.rec])}`:''}</div>`;
  if(r.step===8&&r.status==='approved') h+=`<h3>${T('قرارك بعد الخروج','Your decision after exit')}</h3><div class="row">${NEXT.map((n,i)=>`<button class="btn ghost sm" data-after="${i}">${L(n)}</button>`).join('')}</div>`;
  if(r.after!=null) h+=`<p>${tag(L(NEXT[r.after]),'ok')}</p>`;
  return h?`<div class="panel stack">${h}</div>`:'';
}
function sandboxApplicantInit(root,r){
  $$('[data-do]',root).forEach(f=>f.onsubmit=e=>{e.preventDefault(); f.dataset.do==='sign'?patchReq(r.id,{step:6}):patchReq(r.id,{reports:[...(r.reports||[]),f.txt.value]}); App.render(); toast(T('تم الإرسال','Sent'))});
  $$('[data-after]',root).forEach(b=>b.onclick=()=>{patchReq(r.id,{step:9,after:+b.dataset.after}); App.render(); toast(T('سُجل قرارك','Decision recorded'))});
}
