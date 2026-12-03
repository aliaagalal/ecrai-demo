/* Simple services, request tracking, review console. */
/* ---------- single-form services ---------- */
const FORMS = {
  consult:{prefix:'ADV',roles:['gov','company'],button:['طلب استشارة','Request consultation'],note:['استشارات متخصصة ومراجعة سياسات الذكاء الاصطناعي.','Specialist advice and AI policy review.'],
    fields:[['title',['موضوع الاستشارة','Subject']],['kind',['نوع الطلب','Type'],'select',[['استشارة متخصصة','Specialist consultation'],['مراجعة سياسة','Policy review']]],['detail',['وصف الاحتياج','Describe the need'],'area']]},
  audit:{prefix:'E3A',roles:['gov','company'],button:['تقديم طلب التدقيق','Request audit'],note:['يشمل الفحص: التحيز، الشفافية، المتانة، الأمان، وتقييم الأثر الأخلاقي.','Covers bias, transparency, robustness, security and ethical impact.'],
    fields:[['title',['اسم النظام','System name']],['kind',['نوع النموذج','Model type'],'select',[['تصنيف','Classification'],['رؤية حاسوبية','Computer vision'],['نموذج لغوي','Language model'],['توصية','Recommender']]],['access',['طريقة إتاحة النظام للفحص','Access for testing'],'select',[['واجهة برمجية','API'],['بيئة معزولة','Isolated environment']]],['detail',['ما الذي يقلقك أو تريد التأكد منه؟','What do you want verified?'],'area']]},
  report:{prefix:'TKT',roles:null,button:['إرسال البلاغ','Send report'],note:['البلاغ يحصل على رقم تتبع. لا تكتب بيانات شخصية لا يلزمها البلاغ.','You get a tracking number. Leave out personal data the report does not need.'],
    fields:[['kind',['نوع البلاغ','Issue type'],'select',[['تحيز خوارزمي','Algorithmic bias'],['انتهاك خصوصية','Privacy violation'],['تضليل أو تزييف','Deception or deepfake'],['ادعاء اعتماد كاذب','False accreditation claim'],['خطر على السلامة','Safety risk']]],['title',['النظام أو الجهة محل البلاغ','System or organisation concerned']],['detail',['ماذا حدث؟','What happened?'],'area'],['contact',['وسيلة تواصل (اختياري)','Contact (optional)'],'text',null,false]]},
  compute:{prefix:'GPU',roles:['company','gov'],button:['حجز الموارد','Request compute'],note:['تخصص الحصص للنماذج الوطنية والأبحاث المعتمدة.','Quotas go to national models and approved research.'],
    fields:[['title',['اسم المشروع البحثي','Research project']],['gpu',['عدد وحدات GPU','Number of GPUs'],'number'],['hours',['ساعات الحوسبة التقديرية','Estimated hours'],'number'],['start',['تاريخ البدء المطلوب','Start date'],'date'],['detail',['وصف التجربة والبيانات','Experiment and data'],'area']]},
  data:{prefix:'DAT',roles:['gov','company'],button:['تقديم طلب البيانات','Request data'],note:['وفق القانون 151 لسنة 2020 لحماية البيانات الشخصية، مع إخفاء الهوية.','Under Personal Data Protection Law 151 of 2020, with anonymisation.'],
    fields:[['title',['مجموعة البيانات المطلوبة','Dataset requested']],['sector',['القطاع','Sector'],'select',[['الصحة','Health'],['الزراعة','Agriculture'],['النقل','Transport'],['التعليم','Education']]],['anon',['أسلوب إخفاء الهوية','Anonymisation method'],'select',[['إخفاء كامل','Full anonymisation'],['ترميز مستعار','Pseudonymisation'],['بيانات مجمعة','Aggregated']]],['detail',['الغرض ومدة الاستخدام','Purpose and retention'],'area']]},
  accredit:{prefix:'PRO',roles:null,button:['التقدم للاعتماد','Apply'],note:['أربعة مستويات وفق الإطار الوطني للمهارات.','Four levels under the national skills framework.'],
    fields:[['title',['الاسم بالكامل','Full name']],['level',['المستوى','Level'],'select',[['الوعي (من ساعتين إلى أقل من 16 ساعة)','Awareness (2 to under 16 hours)'],['ممارس (من 16 ساعة إلى أقل من 4 أشهر)','Practitioner (16 hours to under 4 months)'],['متخصص (من 4 إلى أقل من 9 أشهر)','Specialist (4 to under 9 months)'],['محترف (9 أشهر أو أكثر)','Professional (9 months or more)']]],['years',['سنوات الخبرة','Years of experience'],'number'],['detail',['ملخص الخبرة والمشروعات','Experience and projects'],'area']]}
};
App.pages.service = id => {
  if(id==='audit') return App.pages.audit(location.hash.split('/')[3]);
  const s=DATA.services.find(x=>x.id===id), f=FORMS[id];
  if(!s||!f) return App.pages.services();
  const intro=head(L(s.name),L(s.desc));
  const gate=f.roles&&needRole(f.roles);
  const steps=[[['تقديم الطلب','Submit'],['رقم تتبع فوري','Instant tracking number']],[['الفرز','Triage'],['فريق المركز','ECRAI team']],[['المراجعة','Review'],['الإدارة المختصة','Responsible department']],[['القرار والإشعار','Decision and notice'],['إشعار بكل تغير في الحالة','You are told of every change']]];
  return { html:intro+`<section class="band"><div class="wrap side"><aside class="panel"><span class="code">${s.code}</span><p>${tag(L(s.who))}</p>${journey(steps,0)}</aside>
    ${gate?`<div>${gate}</div>`:`<form class="panel" id="gf"><div class="note" style="margin-bottom:16px">${L(f.note)}</div>${f.fields.map(([k,l,kind,o,req])=>field(k,L(l),kind,o,req!==false)).join('')}<button class="btn">${L(f.button)}</button></form>`}</div></section>`,
    init(root){ const form=$('#gf',root); if(!form) return; form.onsubmit=e=>{e.preventDefault(); const rid=addRequest(f.prefix,id,form.title.value||L(s.name)); location.hash='#/requests/'+rid; toast(T('سُجل طلبك برقم ','Registered as ')+rid)} }
  };
};

const serviceName = id => L(DATA.services.find(s=>s.id===id)?.name || (id==='training'?['طلب تدريب على التدقيق','Audit training request']:id==='h2report'?['نموذج إنجازات النصف الثاني 2026','H2 2026 achievements form']:['رسالة تواصل','Contact message']));

App.pages.requests = id => {
  const all=Store.get('requests',[]), r=all.find(x=>x.id===id);
  const intro=head(T('طلباتي وتتبع التذاكر','My requests and tickets'),T('كل طلب له رقم وسجل بتغير حالته.','Each request has a number and a status history.'));
  if(!r) return { html:intro+`<section class="band"><div class="wrap"><form class="row" id="tf" style="margin-bottom:18px"><input style="max-width:320px" dir="ltr" name="n" placeholder="TKT-2026-1001" aria-label="${T('رقم التتبع','Tracking number')}" required><button class="btn">${T('تتبع','Track')}</button></form>
    <div class="panel">${all.length?`<div class="scroll"><table><tbody>${all.map(x=>`<tr><td><a class="code" href="#/requests/${x.id}">${x.id}</a></td><td>${esc(x.title)}<div class="small muted">${serviceName(x.service)}</div></td><td dir="ltr">${x.date}</td><td>${statusTag(x.status)}</td></tr>`).join('')}</tbody></table></div>`:`<p>${T('لا توجد طلبات بعد. ابدأ من صفحة الخدمات.','No requests yet. Start from the services page.')}</p><a class="btn" href="#/services">${T('استعرض الخدمات','See services')}</a>`}</div></div></section>`,
    init(root){ $('#tf',root).onsubmit=e=>{e.preventDefault(); const n=e.target.n.value.trim().toUpperCase(); if(all.some(x=>x.id===n)) location.hash='#/requests/'+n; else toast(T('لا يوجد طلب بهذا الرقم في هذا المتصفح','No request with that number in this browser'))} }
  };
  const prc=r.service==='procurement';
  const now=prc?({received:2,review:3,clarify:4,approved:6,rejected:6}[r.status]):null;
  const cert=r.cert&&allCerts().find(c=>c.id===r.cert);
  const sbx=r.service.startsWith('sandbox');
  const report=prc&&['approved','rejected'].includes(r.status)?`<div class="panel"><h3>${T('التقرير النهائي','Final report')}</h3><p><b>${T('القرار:','Decision:')}</b> ${L(STATUS[r.status][0])}</p><p><b>${T('فئة الخطورة المعتمدة:','Approved risk class:')}</b> ${L(DATA.risk[r.risk].k)}</p><p><b>${T('الشروط أو الأسباب:','Conditions or reasons:')}</b> ${esc(cert?.cond||r.reason||'')}</p></div>`:'';
  return { html:intro+`<section class="band"><div class="wrap split"><div class="stack"><div class="panel"><div class="row between"><h2>${esc(r.title)}</h2>${statusTag(r.status)}</div><p><span class="code">${r.id}</span> ${serviceName(r.service)}</p>
    ${r.risk!=null?`<p>${T('فئة الخطورة المقترحة:','Proposed risk class:')} ${tag(L(DATA.risk[r.risk].k),DATA.risk[r.risk].tone)}</p>`:''}
    ${r.service==='h2report'?`${r.status==='clarify'?`<div class="note warn">${esc(r.question)}</div><p><a class="btn" href="#/strategy/report">${T('تعديل النموذج وإعادة الإرسال','Edit and resubmit')}</a></p>`:''}<details><summary>${T('عرض الإجابات','View answers')}</summary>${reportSummary(r.data)}</details>`:''}
    ${r.status==='clarify'&&r.service!=='h2report'?`<form id="cl"><div class="note warn">${esc(r.question||T('يرجى التوضيح.','Please clarify.'))}</div><label class="f" style="margin-top:10px">${T('ردك','Your response')}<textarea name="a" required></textarea></label><label class="f">${T('مستند داعم','Supporting document')}<input type="file"></label><button class="btn">${T('إرسال الرد','Send response')}</button></form>`:''}
    ${r.reason?`<div class="note bad">${esc(r.reason)}</div>`:''}
    <button class="btn ghost sm noprint" id="pdf">${T('طباعة أو حفظ PDF','Print or save as PDF')}</button></div>${report}${sbx?sandboxApplicant(r):''}${cert?certCard(cert):''}</div>
    <div class="panel"><h3>${T('سجل الحالة والإشعارات','Status history and notifications')}</h3><p class="small muted">${T('يُرسل إشعار إلكتروني بكل تغير في الحالة (محاكاة).','An electronic notice goes out on every status change (simulated).')}</p>${r.log.map(l=>`<div class="res">${statusTag(l.s)}<span class="small muted" dir="ltr">${l.d}</span></div>`).join('')}${prc?`<h3 style="margin-top:18px">${T('المسار','Path')}</h3>${journey(PRC_STEPS,now)}<p class="small muted">${T('لا يمكن تعديل الطلب بعد بدء المراجعة، ولا تظهر أسماء جهات المراجعة للجهة الطالبة.','The request cannot be edited once review starts, and reviewer names are not shown to the requester.')}</p>`:''}</div></div></section>`,
    init(root){ if(sbx) sandboxApplicantInit(root,r); $('#pdf',root).onclick=()=>print(); const c=$('#cl',root); if(c) c.onsubmit=e=>{e.preventDefault(); setStatus(r.id,'review',{answer:c.a.value}); App.render(); toast(T('أُرسل الرد للمراجعين','Response sent to reviewers'))} }
  };
};

/* ---------- review console ---------- */
const AGENCIES = [['جهة المراجعة أ','Reviewer agency A'],['جهة المراجعة ب','Reviewer agency B']];
const DIMS = [['الجدوى','Feasibility'],['المخاطر','Risk'],['حساسية البيانات','Data sensitivity'],['الضوابط الأمنية','Security controls']];
const RECS = [['موافقة','Approve'],['موافقة مشروطة','Approve with conditions'],['عدم موافقة','Do not approve']];

App.pages.console = () => {
  const intro=head(T('لوحة المراجعة','Review console'),T('مساحة عمل جهات المراجعة وفريق المركز.','Workspace for reviewer agencies and the ECRAI team.'));
  const gate=needRole(['reviewer','admin']); if(gate) return intro+gate;
  const admin=Store.get('role')==='admin';
  const reqs=Store.get('requests',[]).filter(r=>r.service!=='contact');
  const prc=reqs.filter(r=>r.service==='procurement');
  const open=r=>!['approved','rejected'].includes(r.status);
  const queue = admin ? prc : prc.filter(r=>r.assigned&&open(r));
  const me=Store.get('agency',0);
  const sbxList=reqs.filter(r=>r.service.startsWith('sandbox'));
  const strat=admin?strategyConsole():null;
  const pb=Store.get('pb');
  const prcCard=r=>{
    const rv=r.reviews||{};
    let body='';
    if(!open(r)) body=r.cert?`<a class="code" href="#/verify/${r.cert}">${r.cert}</a>`:`<p class="muted">${esc(r.reason||'')}</p>`;
    else if(admin){
      body=!r.assigned?`<button class="btn" data-assign="${r.id}">${T('إسناد لجهتي المراجعة','Assign to the two reviewer agencies')}</button>`
      :`${AGENCIES.map((a,i)=>`<div class="res"><b>${L(a)}</b>${rv[i]?`<span>${L(RECS[rv[i].rec])}: <span class="muted">${esc(rv[i].why)}</span></span>`:tag(T('لم تصل المراجعة','Pending'),'warn')}</div>`).join('')}
        <form data-final="${r.id}" style="margin-top:12px"><div class="grid2"><label class="f">${T('فئة الخطورة المعتمدة','Approved risk class')}<select name="risk">${DATA.risk.map((x,i)=>`<option value="${i}" ${i===r.risk?'selected':''}>${L(x.k)}</option>`).join('')}</select></label>
        <label class="f">${T('الشروط (من مبررات المراجعين)','Conditions (from reviewer reasons)')}<input name="cond" value="${esc(Object.values(rv).map(x=>x.why).join(T('؛ ','; ')))}"></label></div>
        <div class="row"><button class="btn" name="d" value="ok">${T('اعتماد وإصدار الشهادة','Approve and issue certificate')}</button><button class="btn ghost" name="d" value="no">${T('رفض','Reject')}</button></div></form>`;
    } else {
      body=`${r.data?`<details><summary>${T('عرض بيانات الطلب','View request data')}</summary><table><tbody>${Object.entries(r.data).filter(([k])=>!/^(r_|d\d)/.test(k)).map(([k,v])=>`<tr><th dir="ltr">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></details>`:''}
      ${r.answer?`<div class="note">${T('رد الجهة:','Entity response:')} ${esc(r.answer)}</div>`:''}
      ${AGENCIES.map((a,i)=>i!==me?'':rv[i]?`<p>${tag(T('أُرسلت مراجعة ','Submitted: ')+L(a),'ok')}</p>`:`<form data-review="${r.id}" data-ag="${i}" style="margin-top:14px"><h4>${L(a)}</h4>
       <div class="grid2">${DIMS.map(d=>`<label class="f">${L(d)}<select>${[['مقبول','Acceptable'],['يحتاج ضوابط','Needs controls'],['غير مقبول','Unacceptable']].map(o=>`<option>${L(o)}</option>`).join('')}</select></label>`).join('')}</div>
       <label class="f">${T('التوصية','Recommendation')}<select name="rec">${RECS.map((x,n)=>`<option value="${n}">${L(x)}</option>`).join('')}</select></label>
       <label class="f">${T('المبرر أو سؤال التوضيح','Justification or clarification question')}<textarea name="why" required></textarea></label>
       <div class="row"><button class="btn" name="d" value="send">${T('إرسال المراجعة','Submit review')}</button><button class="btn ghost" name="d" value="ask">${T('طلب توضيح','Ask for clarification')}</button></div></form>`).join('')}
      <p class="small muted">${T('ترى كل جهة الطلبات المسندة إليها ومراجعتها فقط.','Each agency sees only its assigned requests and its own review.')}</p>`;
    }
    return `<div class="panel"><div class="row between"><h3>${esc(r.title)}</h3>${statusTag(r.status)}</div><p class="small"><span class="code">${r.id}</span> ${esc(L(r.entity||ENTITY))}</p>${body}</div>`;
  };
  const others=reqs.filter(r=>!['procurement','h2report'].includes(r.service)&&!r.service.startsWith('sandbox'));
  return { html:intro+`<section class="band"><div class="wrap stack">
    ${admin?'':`<div class="chips">${AGENCIES.map((a,i)=>`<button class="chip" data-agency="${i}" aria-pressed="${i===me}">${L(a)}</button>`).join('')}</div>`}<h2>${T('طلبات الشراء','Procurement requests')}</h2>${queue.map(prcCard).join('')||`<div class="panel"><p>${admin?T('لا توجد طلبات. قدّم طلبًا بصفة جهة حكومية ليظهر هنا.','No requests. Submit one as a government entity and it appears here.'):T('لا توجد طلبات مسندة إليك. يسندها فريق المركز.','Nothing is assigned to you. The ECRAI team assigns requests.')}</p><a class="btn ghost" href="#/login">${T('تبديل الدور','Switch role')}</a></div>`}
    ${admin?`<h2>${T('البيئة التجريبية','Sandbox')}</h2>${sbxList.map(sandboxCard).join('')||`<div class="panel"><p class="muted">${T('لا توجد طلبات.','No applications.')}</p></div>`}
    <h2>AI Playbook</h2><div class="panel">${pb?.status==='submitted'?`<p><b>${L(ENTITY)}</b>: ${esc(pb.system||'')}</p><p class="small muted">${T('أدلة مرفقة:','Evidence files:')} ${Object.values(pb.scores).filter(s=>s.file).length}</p><label class="f">${T('ملاحظة عند الإعادة','Note if returning')}<input id="pbNote"></label><div class="row"><button class="btn sm" id="pbOk">${T('الأدلة كافية: اعتماد','Evidence sufficient: approve')}</button><button class="btn sm ghost" id="pbBack">${T('إعادة البنود','Return items')}</button></div>`:`<p class="muted">${pb?.locked?T('نتيجة هذا النصف معتمدة ومقفلة للجهة التجريبية.','This half-year’s result is approved and locked for the demo entity.'):T('لا توجد تقييمات بانتظار الاعتماد.','No assessments awaiting approval.')}</p>`}</div>
    <h2>${T('طلبات الخدمات الأخرى','Other service requests')}</h2><div class="panel">${others.map(r=>`<div class="res"><div><b>${esc(r.title)}</b><div class="small muted"><span class="code">${r.id}</span> ${serviceName(r.service)}</div></div><span class="row">${statusTag(r.status)}${open(r)?`<button class="btn sm" data-st="${r.id}" data-to="approved">${T('قبول','Accept')}</button><button class="btn sm ghost" data-st="${r.id}" data-to="rejected">${T('رفض','Reject')}</button>`:''}</span></div>`).join('')||`<p class="muted">${T('لا توجد طلبات.','No requests.')}</p>`}</div>
    ${h2Console()}
    ${strat.html}`:''}</div></section>`,
  init(root){
    const done=m=>{App.render(); toast(m)};
    if(strat) strat.init(root,done);
    h2ConsoleInit(root,done);
    $$('[data-agency]',root).forEach(b=>b.onclick=()=>{Store.set('agency',+b.dataset.agency); App.render()});
    $$('[data-sbx]',root).forEach(f=>f.onsubmit=e=>{e.preventDefault(); sandboxAct(f.dataset.sbx,e.submitter.value,f.txt?.value||'',f.rec?.value); done(T('تم تحديث الطلب','Application updated'))});
    if($('#pbOk',root)){
      $('#pbOk',root).onclick=()=>{Store.set('pb',{...pb,status:'approved',locked:true,step:5}); logAct('playbook approved'); done(T('اعتُمدت النتيجة','Result approved'))};
      $('#pbBack',root).onclick=()=>{const note=$('#pbNote',root).value||T('الأدلة غير كافية.','Evidence is insufficient.'); Store.set('pb',{...pb,status:null,returned:note,step:3}); logAct('playbook returned'); done(T('أعيدت البنود للجهة','Returned to the entity'))};
    }
    root.firstElementChild && root.querySelectorAll('[data-assign]').forEach(b=>b.onclick=()=>{setStatus(b.dataset.assign,'review',{assigned:true}); done(T('أُسند الطلب','Request assigned'))});
    $$('[data-st]',root).forEach(b=>b.onclick=()=>{
      const to=b.dataset.to, extra={}; if(to==='rejected') extra.reason=T('رفض مسبب (نص تجريبي). يمكن التقدم مرة أخرى.','Rejected with reasons (sample). You may reapply.');
      setStatus(b.dataset.st,to,extra); done(T('تم تحديث الحالة','Status updated'));
    });
    $$('[data-review]',root).forEach(f=>f.onsubmit=e=>{
      e.preventDefault(); const id=f.dataset.review, why=f.why.value;
      if(e.submitter.value==='ask'){ setStatus(id,'clarify',{question:why}); return done(T('أُرسل سؤال التوضيح للجهة','Question sent to the entity')) }
      const list=Store.get('requests',[]), r=list.find(x=>x.id===id); r.reviews={...r.reviews,[f.dataset.ag]:{rec:+f.rec.value,why}}; Store.set('requests',list); done(T('أُرسلت المراجعة','Review submitted'));
    });
    $$('[data-final]',root).forEach(f=>f.onsubmit=e=>{
      e.preventDefault(); const id=f.dataset.final, r=Store.get('requests',[]).find(x=>x.id===id), risk=+f.risk.value;
      if(e.submitter.value==='no'){ setStatus(id,'rejected',{risk,reason:f.cond.value||T('لم تتم الموافقة.','Not approved.')}); return done(T('صدر قرار الرفض','Rejection issued')) }
      if(risk===3) return toast(T('لا يمكن اعتماد نظام من الفئة المحظورة','A prohibited-class system cannot be approved'));
      if(Object.keys(r.reviews||{}).length<2) return toast(T('انتظر وصول مراجعتي الجهتين','Wait for both agency reviews'));
      const cert='EGAI-PRC-'+id.slice(4); const y=today(), to=(+y.slice(0,4)+2)+y.slice(4);
      Store.set('certs',[{id:cert,type:'prc',name:r.title,holder:r.entity||ENTITY,from:y,to,risk,cond:f.cond.value},...Store.get('certs',[])]);
      setStatus(id,'approved',{risk,cert}); done(T('صدرت الشهادة ','Certificate issued: ')+cert);
    });
  }};
};
