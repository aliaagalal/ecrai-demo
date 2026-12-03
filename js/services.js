/* Procurement, sandbox, AI Playbook. */
const journey = (steps,now) => `<ol class="journey">${steps.map(([t,w],i)=>`<li class="${i<now?'done':i===now?'now':''}"><b>${L(t)}</b><span>${L(w)}</span></li>`).join('')}</ol>`;
const field = (k,label,kind='text',opts,req=true) => {
  const r=req?'required':'';
  if(kind==='select') return `<label class="f">${label}<select name="${k}" ${r}><option value="">${T('اختر','Select')}</option>${opts.map(o=>`<option>${L(o)}</option>`).join('')}</select></label>`;
  if(kind==='area') return `<label class="f">${label}<textarea name="${k}" ${r}></textarea></label>`;
  return `<label class="f">${label}<input type="${kind}" name="${k}" ${r}></label>`;
};

/* ---------- procurement ---------- */
const PRC_STEPS = [
 [['التسجيل وتفعيل الحساب','Registration'],['الجهة والمركز','Entity and ECRAI']],[['تقديم الطلب','Submission'],['الجهة: رقم تلقائي ونسخة PDF','Entity: automatic number and PDF']],
 [['الإسناد للمراجعين','Assignment'],['المركز','ECRAI']],[['المراجعة المستقلة','Independent review'],['جهات المراجعة','Reviewer agencies']],
 [['التوضيحات عند الحاجة','Clarifications'],['المراجعون والجهة','Reviewers and entity']],[['التقرير النهائي والشهادة','Final report and certificate'],['المركز: EGAI-PRC','ECRAI: EGAI-PRC']]
];
const PRC_SECTIONS = [['البيانات الأساسية','Basics'],['وصف المشروع','Project'],['موارد الحوسبة','Compute'],['مجموعات البيانات','Datasets'],['المخاطر والأثر','Risk and impact'],['الإقرارات','Declarations']];
const RISK_Q = [
 ['rights',['هل يؤثر النظام على حقوق أفراد أو استحقاقهم لخدمة؟','Does the system affect rights or access to services?'],3],
 ['sensitive',['هل يعالج بيانات شخصية حساسة؟','Does it process sensitive personal data?'],2],
 ['auto',['هل يتخذ قرارات دون مراجعة بشرية؟','Does it decide without human review?'],3],
 ['gen',['هل يستخدم الذكاء الاصطناعي التوليدي مع الجمهور؟','Does it use generative AI with the public?'],1],
 ['social',['هل يصنف المواطنين اجتماعيًا أو يراقبهم جماعيًا؟','Does it socially score or mass-surveil citizens?'],99]
];
const riskOf = pts => pts>=99?3:pts>=5?2:pts>=2?1:0;

App.pages.procurement = () => {
  const gate=needRole(['gov']);
  const intro=head(T('طلبات شراء وتبني أنظمة الذكاء الاصطناعي','AI procurement and adoption requests'),T('مراجعة مستقلة من الجهات المختصة، وقرار نهائي من المركز بفئة الخطورة والشروط.','Independent agency review, then ECRAI’s final decision with risk class and conditions.'));
  const side=`<aside class="panel"><h3>${T('مسار الطلب','Request path')}</h3>${journey(PRC_STEPS,gate?0:1)}</aside>`;
  if(gate) return intro+`<section class="band"><div class="wrap side">${side}<div>${gate}</div></div></section>`;
  const yn=[['نعم','Yes'],['لا','No']];
  const sec=[
   `<div class="grid2">${field('type',T('نوع الطلب','Request type'),'select',[['شراء','Procurement'],['تطوير داخلي','In-house development'],['تشغيل','Operation']])}${field('entity',T('الجهة','Entity'))}${field('project',T('اسم المشروع','Project name'))}${field('pm',T('مدير المشروع','Project manager'))}${field('exec',T('المالك التنفيذي','Executive owner'))}${field('owner',T('مالك البيانات','Data owner'))}</div>`,
   `<div class="grid2">${field('stage',T('مرحلة المشروع','Project stage'),'select',[['فكرة','Idea'],['كراسة شروط','Tender document'],['تجربة أولية','Pilot']])}${field('soltype',T('نوع الحل','Solution type'),'select',[['تنبؤي','Predictive'],['رؤية حاسوبية','Computer vision'],['توليدي','Generative'],['أتمتة قرارات','Decision automation']])}${field('source',T('مصدر الحل','Solution source'),'select',[['أداة وطنية','National tool'],['مورد محلي','Local vendor'],['مورد أجنبي','Foreign vendor'],['مفتوح المصدر','Open source']])}</div>${field('goal',T('الأهداف','Objectives'),'area')}${field('users',T('المستخدمون والفئات المتأثرة','Users and affected groups'))}${field('tco',T('التكلفة الكلية للملكية على ثلاث سنوات (جنيه)','Three-year total cost of ownership (EGP)'),'number')}`,
   `<div class="grid2">${field('host',T('مكان الاستضافة','Hosting'),'select',[['مركز بيانات حكومي','Government data centre'],['سحابة محلية','Local cloud'],['سحابة خارج مصر','Cloud outside Egypt']])}${field('geo',T('النطاق الجغرافي للاستضافة','Hosting geography'),'select',[['داخل مصر','Inside Egypt'],['خارج مصر','Outside Egypt']])}${field('arch',T('البنية','Architecture'),'select',[['داخلية','On-premises'],['سحابية','Cloud'],['هجينة','Hybrid']])}${field('gpu',T('عدد وحدات GPU المطلوبة','GPUs required'),'number')}</div>`,
   `<div class="grid2">${field('ds',T('اسم مجموعة البيانات','Dataset name'))}${field('dso',T('المالك','Owner'))}${field('size',T('الحجم','Size'))}${field('cls',T('التصنيف','Classification'),'select',[['عامة','Public'],['داخلية','Internal'],['سرية','Confidential'],['سرية للغاية','Highly confidential']])}${field('use',T('الاستخدام المقصود','Intended use'))}${field('cross',T('نقل خارج الحدود؟','Cross-border transfer?'),'select',yn)}</div>`,
   `${RISK_Q.map(([k,q])=>`<label class="check"><input type="checkbox" name="r_${k}"><span>${L(q)}</span></label>`).join('')}${field('oversight',T('كيف يتم الإشراف البشري؟','How is human oversight done?'),'area')}<label class="f">${T('فئة الخطورة التي تقترحها الجهة','Risk class proposed by the entity')}<select name="proposed" required><option value="">${T('اختر','Select')}</option>${DATA.risk.map((r,i)=>`<option value="${i}">${L(r.k)}</option>`).join('')}</select></label><div class="note" id="riskLive"></div>`,
   `${[['أقر بدقة البيانات المقدمة.','I declare the data is accurate.'],['أقر بأن الاستخدام للغرض المذكور فقط.','The system will be used for the stated purpose only.'],['ألتزم بسرية البيانات.','I undertake to keep the data confidential.']].map((d,i)=>`<label class="check"><input type="checkbox" required name="d${i}"><span>${L(d)}</span></label>`).join('')}<label class="f">${T('المرفقات','Attachments')}<input type="file" multiple></label>${field('sign',T('توقيع مدير المشروع (الاسم)','Project manager signature (name)'))}`
  ];
  return {
   html: intro+`<section class="band"><div class="wrap side">${side}<form class="panel" id="pf" novalidate><div class="note" style="margin-bottom:16px">${T('المتطلب السابق: خطاب رسمي ورقي إلى المركز، وبعده يُفعّل حساب إلكتروني مستقل للجهة. في هذا العرض الحساب مفعّل.','Prerequisite: an official paper request to ECRAI, which then activates a separate account. In this demo the account is active.')}</div><ol class="steps">${PRC_SECTIONS.map(s=>`<li>${L(s)}</li>`).join('')}</ol>
   ${sec.map((s,i)=>`<fieldset data-sec="${i}" style="border:0;padding:0;margin:0"><legend><h2>${L(PRC_SECTIONS[i])}</h2></legend>${s}</fieldset>`).join('')}
   <div class="row between" style="margin-top:14px"><button type="button" class="btn ghost" id="prev">${T('السابق','Back')}</button><div class="row"><button type="button" class="btn ghost sm" id="fill">${T('تعبئة بمثال','Fill with example')}</button><button type="button" class="btn" id="next"></button></div></div></form></div></section>`,
   init(root){
    const f=$('#pf',root), secs=$$('[data-sec]',f); let i=0;
    const pts=()=>RISK_Q.reduce((a,[k,,p])=>a+(f['r_'+k].checked?p:0),0);
    const risk=()=>{const r=riskOf(pts()); $('#riskLive',root).innerHTML=`${T('مؤشر استرشادي من إجاباتك:','Indicative class from your answers:')} <b>${L(DATA.risk[r].k)}</b>. ${L(DATA.risk[r].do)}`};
    const show=()=>{secs.forEach((s,n)=>s.hidden=n!==i); $$('.steps li',f).forEach((l,n)=>l.className=n<i?'done':n===i?'now':''); $('#prev',f).disabled=!i; $('#next',f).textContent=i===5?T('تقديم الطلب','Submit request'):T('التالي','Next')};
    const valid=()=>{const bad=$$('[required]',secs[i]).find(e=>!e.checkValidity()); if(bad){bad.reportValidity(); return false} return true};
    $('#prev',f).onclick=()=>{i--; show()};
    $('#fill',f).onclick=()=>{
      $$('input,select,textarea',secs[i]).forEach(e=>{
        if(e.type==='file') return;
        if(e.type==='checkbox'){ e.checked = i===5 || ['r_rights','r_sensitive'].includes(e.name) }
        else if(e.tagName==='SELECT') e.selectedIndex=1;
        else e.value = e.type==='number'?'12':({project:T('فرز صور الأشعة بالذكاء الاصطناعي','AI radiology triage')}[e.name]||T('بيان تجريبي','Sample entry'));
      }); risk();
    };
    f.addEventListener('change',risk);
    f.onsubmit=e=>e.preventDefault();
    $('#next',f).onclick=()=>{
      if(!valid()) return;
      if(i<5){i++; show(); return}
      const title=f.project.value;
      const id=addRequest('PRC','procurement',title,{risk:+f.proposed.value,entity:ENTITY,reviews:{},data:Object.fromEntries([...new FormData(f)].filter(([,v])=>typeof v==='string'))});
      location.hash='#/requests/'+id; toast(T('تم تقديم الطلب برقم ','Request submitted as ')+id);
    };
    risk(); show();
   }
  };
};

/* ---------- AI Playbook ---------- */
const level = r => r<.4?[['منخفض','Low'],'bad']:r<.7?[['متوسط','Medium'],'warn']:[['مرتفع','High'],'ok'];
const PB_STEPS=[['ملف الجهة','Entity profile'],['الحوكمة المؤسسية','Institutional governance'],['النظام والمرحلة','System and stage'],['التقييم الذاتي','Self-assessment'],['اعتماد النتيجة','Approval'],['خطة التحسين','Improvement plan'],['لوحة المتابعة','Dashboard']];

App.pages.playbook = () => {
  const intro=head('AI Playbook',T('دورة تقييم ذاتي نصف سنوية، وهي المقياس المعتمد الوحيد لجاهزية الجهات الحكومية.','A half-yearly self-assessment, and the only approved measure of government readiness.'));
  const gate=needRole(['gov']); if(gate) return intro+gate;
  return {html:intro+`<section class="band"><div class="wrap"><ol class="steps" id="st"></ol><div class="panel" id="pb"></div></div></section>`, init(root){
    const S=Store.get('pb',{step:0,gov:{},stage:'design',system:'',scores:{},plan:{},locked:false});
    const save=()=>Store.set('pb',S);
    const items=()=>DATA.dims.map((d,i)=>(i?d.items:d.items[S.stage]).map((t,j)=>({k:`${i}-${j}`,t,d:i})));
    const govItems=()=>DATA.govItems.map((t,i)=>({k:'g'+i,t,v:S.gov[i]}));
    const planItems=()=>[...govItems(),...items().flat().map(x=>({...x,v:S.scores[x.k]?.v}))].filter(x=>x.v<2);
    const govPct=()=>Math.round(govItems().reduce((a,x)=>a+(x.v??0),0)/14*100);
    const dimScore=l=>l.reduce((a,x)=>a+(S.scores[x.k]?.v??0),0)/(l.length*2);
    const scale=[['غير مطبق','Not implemented'],['جزئي','Partial'],['مطبق بالكامل','Fully implemented']];
    const scoreRow=(k,t,val,evidence)=>`<tr><td>${L(t)}</td><td><div class="score" data-k="${k}">${[0,1,2].map(n=>`<button type="button" data-v="${n}" aria-pressed="${val===n}" title="${L(scale[n])}">${n}</button>`).join('')}</div></td>${evidence!==undefined?`<td><label class="small"><input type="file" data-file="${k}"> <span class="muted">${esc(evidence)}</span></label></td>`:''}</tr>`;
    const legend=`<p class="small muted">0: ${L(scale[0])}. 1: ${L(scale[1])}. 2: ${L(scale[2])}.</p>`;
    const nav=(next,label,ok=true)=>`<div class="row between" style="margin-top:18px">${S.step&&!S.locked?`<button class="btn ghost" data-nav="-1">${T('السابق','Back')}</button>`:'<span></span>'}<div class="row">${next?`<button class="btn" data-nav="1" ${ok?'':'disabled'}>${label||T('التالي','Next')}</button>`:''}</div></div>`;
    const results=()=>{
      const all=items(), flat=all.flat();
      return `<p><b>${T('درجة الحوكمة المؤسسية:','Institutional governance score:')}</b> ${govPct()}%</p><div class="grid3">${all.map((l,i)=>{const r=dimScore(l),[n,t]=level(r);return `<div><h4>${L(DATA.dims[i].n)}</h4><div class="big">${Math.round(r*100)}%</div><div class="bar-meter"><i style="width:${r*100}%"></i></div><p>${tag(L(n),t)}</p></div>`}).join('')}</div>
      <p><b>${T('النتيجة الإجمالية:','Overall:')}</b> ${Math.round(dimScore(flat)*100)}% ${tag(L(level(dimScore(flat))[0]),level(dimScore(flat))[1])}</p>`;
    };
    const views=[
      ()=>`<h2>${T('ملف الجهة','Entity profile')}</h2><div class="grid2">${[['name',T('اسم الجهة','Entity name'),L(ENTITY)],['min',T('الوزارة التابعة لها','Parent ministry'),T('وزارة الصحة والسكان','Ministry of Health and Population')],['legal',T('الوضع القانوني','Legal status'),T('وزارة','Ministry')],...[['الأول','H1'],['الثاني','H2']].map(([a,e],i)=>['q'+(i+1),T('مسؤول إدخال البيانات: النصف '+a,'Data entry officer: '+e),T('موظف تجريبي','Sample officer')])].map(([k,l,v])=>`<label class="f">${l}<input data-profile="${k}" value="${esc(S['p_'+k]??v)}"></label>`).join('')}</div>${nav(true)}`,
      ()=>`<h2>${T('الحوكمة المؤسسية','Institutional governance')}</h2><p class="muted">${T('سبعة أقسام. يعرض النموذج التجريبي بندًا ممثلًا لكل قسم.','Seven sections. The demo shows one representative item for each.')}</p>${legend}<div class="scroll"><table><tbody>${DATA.govItems.map((t,i)=>scoreRow('g'+i,[`${DATA.govSections[i][0]}: ${t[0]}`,`${DATA.govSections[i][1]}: ${t[1]}`],S.gov[i])).join('')}</tbody></table></div><p><b>${T('درجة الحوكمة المؤسسية:','Institutional governance score:')}</b> ${govPct()}%</p>${nav(true,null,Object.keys(S.gov).length===7)}`,
      ()=>`<h2>${T('اختر النظام ومرحلته','Choose a system and its stage')}</h2><label class="f">${T('النظام','System')}<input id="sys" value="${esc(S.system||T('منظومة التشخيص الإشعاعي الذكي','Smart radiology diagnosis system'))}"></label>
        <div class="chips">${[['design','التصميم والتطوير','Design and development'],['pre','ما قبل النشر','Pre-deployment'],['post','ما بعد النشر','Post-deployment']].map(([k,a,e])=>`<button class="chip" data-stage="${k}" aria-pressed="${S.stage===k}">${T(a,e)}</button>`).join('')}</div>${nav(true)}`,
      ()=>{const all=items(); return `<h2>${T('التقييم الذاتي','Self-assessment')}</h2><p class="muted">${T('قيّم كل بند من 0 إلى 2 وأرفق الدليل. بنود ممثلة؛ الأداة الكاملة مجموعها 380 درجة.','Score each item 0 to 2 and attach evidence. Representative items; the full tool totals 380 points.')}</p>${legend}
        ${all.map((l,i)=>`<h3>${L(DATA.dims[i].n)} <span class="small muted">(${T('الدرجة الكاملة','full maximum')} ${DATA.dims[i].max})</span></h3><div class="scroll"><table><tbody>${l.map(x=>scoreRow(x.k,x.t,S.scores[x.k]?.v,S.scores[x.k]?.file||'')).join('')}</tbody></table></div>`).join('')}
        ${nav(true,T('إرسال للاعتماد','Send for approval'),all.flat().every(x=>S.scores[x.k]?.v!==undefined))}`},
      ()=>{const weak=items().flat().filter(x=>S.scores[x.k]?.v>0&&!S.scores[x.k]?.file); return `<h2>${T('فحص الأدلة واعتماد النتيجة','Evidence check and approval')}</h2>${results()}
        ${S.returned?`<div class="note bad">${T('أعاد المركز النتيجة: ','Returned by ECRAI: ')}${esc(S.returned)}</div>`:''}
        ${S.status==='submitted'?`<div class="note warn">${T('النتيجة لدى المركز لفحص كفاية الأدلة. ادخل بدور «فريق المركز» وافتح لوحة المراجعة.','With ECRAI for the evidence check. Switch to the ECRAI team role and open the review console.')}</div>`
        :weak.length?`<div class="note warn">${T('بنود حصلت على درجة دون دليل ويجب استكمالها:','Scored items still missing evidence:')}<ul>${weak.map(x=>`<li>${L(x.t)}</li>`).join('')}</ul></div><button class="btn ghost sm" id="demoEv">${T('إرفاق أدلة تجريبية','Attach sample evidence')}</button>`
        :`<div class="note">${T('الأدلة مرفقة. أرسل النتيجة ليفحصها المركز ويعتمدها.','Evidence attached. Send the result for ECRAI to check and approve.')}</div><button class="btn" id="send" style="margin-top:12px">${T('إرسال للمركز','Send to ECRAI')}</button>`}
        ${S.status==='submitted'?'':`<div class="row" style="margin-top:12px"><button class="btn ghost sm" data-nav="-1">${T('السابق','Back')}</button></div>`}`},
      ()=>{const low=planItems(); return `<h2>${T('خطة التحسين','Improvement plan')}</h2><div class="note">${T('اعتمد المركز النتيجة وقُفلت حتى النصف القادم. حدد إجراءً وموعدًا لكل بند درجته 0 أو 1.','ECRAI approved the result; it is locked until the next half-year. Set an action and deadline for every item scored 0 or 1.')}</div>
        ${low.length?`<div class="scroll"><table><thead><tr><th>${T('البند','Item')}</th><th>${T('الإجراء التصحيحي','Corrective action')}</th><th>${T('الموعد','Deadline')}</th></tr></thead><tbody>${low.map(x=>`<tr><td>${L(x.t)}</td><td><input data-plan="${x.k}" value="${esc(S.plan[x.k]?.a||'')}"></td><td><input type="date" data-due="${x.k}" value="${esc(S.plan[x.k]?.d||'')}"></td></tr>`).join('')}</tbody></table></div>`:`<p>${T('كل البنود مطبقة بالكامل.','All items are fully implemented.')}</p>`}
        <div class="row" style="margin-top:18px"><button class="btn ghost sm" id="demoPlan">${T('تعبئة بمثال','Fill with example')}</button><button class="btn" id="savePlan">${T('حفظ الخطة وعرض اللوحة','Save plan and open dashboard')}</button></div>`},
      ()=>{const now=Math.round(dimScore(items().flat())*100); return `<h2>${T('لوحة المتابعة','Monitoring dashboard')}</h2><p class="muted">${T('الفترات السابقة أمثلة. النصف الثاني 2026 هو تقييمك الحالي. النتائج لا يراها إلا المركز والجهة.','Earlier periods are samples; H2 2026 is your result. Only ECRAI and the entity see results.')}</p>
        <div class="pill-q">${[['H1 2025',31],['H2 2025',44],['H1 2026',52],['H2 2026',now]].map(([q,v])=>`<div><b>${v}%</b><i style="height:${v}px"></i>${q}</div>`).join('')}</div>${results()}
        <button class="btn ghost" id="redo">${T('إعادة التجربة (دورة جديدة)','Restart demo cycle')}</button>`}
    ];
    const box=$('#pb',root);
    const draw=()=>{ $('#st',root).innerHTML=PB_STEPS.map((s,i)=>`<li class="${i<S.step?'done':i===S.step?'now':''}">${L(s)}</li>`).join(''); box.innerHTML=views[S.step](); };
    box.onclick=e=>{
      const v=e.target.closest('[data-v]'), n=e.target.closest('[data-nav]'), s=e.target.closest('[data-stage]');
      if(v){const k=v.parentElement.dataset.k, val=+v.dataset.v; if(k[0]==='g')S.gov[k.slice(1)]=val; else S.scores[k]={...S.scores[k],v:val}; const y=scrollY; save(); draw(); scrollTo(0,y)}
      else if(s){ if(S.stage!==s.dataset.stage){S.stage=s.dataset.stage; S.scores={}; S.plan={}} S.system=$('#sys',box).value; save(); draw()}
      else if(n){ if(S.step===2) S.system=$('#sys',box).value; S.step+=+n.dataset.nav; save(); draw() }
      else if(e.target.id==='redo'){Store.set('pb',{...S,step:1,gov:{},scores:{},plan:{},locked:false,status:null,returned:null}); App.render()}
      else if(e.target.id==='demoEv'){items().flat().forEach(x=>{const s=S.scores[x.k]; if(s.v>0&&!s.file)s.file='evidence-sample.pdf'}); save(); draw()}
      else if(e.target.id==='send'){S.status='submitted'; S.returned=null; save(); logAct('playbook submitted'); draw()}
      else if(e.target.id==='demoPlan'){planItems().forEach(x=>S.plan[x.k]={a:T('إجراء تصحيحي تجريبي','Sample corrective action'),d:'2027-03-31'}); save(); draw()}
      else if(e.target.id==='savePlan'){ if(planItems().some(x=>!S.plan[x.k]?.a||!S.plan[x.k]?.d)) return toast(T('أكمل الإجراء والموعد لكل بند','Complete an action and deadline for every item')); S.step=6; save(); draw(); toast(T('حُفظت خطة التحسين','Improvement plan saved')) }
    };
    box.onchange=e=>{const t=e.target;
      if(t.dataset.file&&t.files[0]){S.scores[t.dataset.file]={...S.scores[t.dataset.file],file:t.files[0].name}; save(); const y=scrollY; draw(); scrollTo(0,y)}
      if(t.dataset.profile){S['p_'+t.dataset.profile]=t.value; save()}
      if(t.dataset.plan){S.plan[t.dataset.plan]={...S.plan[t.dataset.plan],a:t.value}; save()}
      if(t.dataset.due){S.plan[t.dataset.due]={...S.plan[t.dataset.due],d:t.value}; save()}
    };
    draw();
  }};
};
