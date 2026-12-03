/* H2 2026 reporting form, following AI_status_H2_2026_Flowchart_EN.docx.
   Node kinds: gate (yes shows children), num, text, area, link, file, sel, table, quad (four values), head. */
const F = {
  num:(k,ar,en)=>({t:'num',k,l:[ar,en]}), text:(k,ar,en)=>({t:'text',k,l:[ar,en]}), area:(k,ar,en)=>({t:'area',k,l:[ar,en]}),
  link:(k,ar,en)=>({t:'link',k,l:[ar,en]}), file:(k,ar,en)=>({t:'file',k,l:[ar,en]}), yn:(k,ar,en)=>({t:'sel',k,l:[ar,en],o:[['نعم','Yes'],['لا','No']]}),
  gate:(k,ar,en,kids=[])=>({t:'gate',k,l:[ar,en],kids}), head:(ar,en,ar2='',en2='')=>({t:'head',l:[ar,en],s:[ar2,en2]}),
  table:(k,ar,en,cols)=>({t:'table',k,l:[ar,en],cols}), quad:(k,ar,en)=>({t:'quad',k,l:[ar,en]})
};
const QUAD = [['مستهدف 2026','2026 target'],['المحقق في النصف الأول','H1 achieved'],['مستهدف النصف الثاني','H2 target'],['المحقق في النصف الثاني','H2 achieved']];
const YN = [['نعم','Yes'],['لا','No']];
const col = (ar,en,type='text') => ({l:[ar,en],type});
const PLANS = k => F.table(k,'خطط التدريب','Training plans',[col('البرنامج','Programme'),col('المدة','Duration'),col('المستهدف تدريبهم','Planned trainees','number')]);

const PILLARS = [
 {c:'#2f6fe0',n:['الحوكمة','Governance'],q:[F.gate('gov','هل أصدرت جهتكم لوائح أو مبادئ توجيهية للذكاء الاصطناعي؟','Has your entity issued AI regulations or guiding principles?',[
   F.link('gov_link','رابط اللوائح أو السياسات','Link to the regulations or policies'),F.file('gov_file','أو أرفق نسخة من اللوائح أو السياسات أو وثائق الحوكمة','Or attach a copy of the regulations, policies or governance documents')])]},
 {c:'#7a52e8',n:['التكنولوجيا','Technology'],q:[F.gate('tech','هل لدى جهتكم تطبيقات قائمة على الذكاء الاصطناعي؟','Does your entity have AI-based applications?',[
   F.num('apps_n','إجمالي التطبيقات المطورة أو قيد التطوير في النصف الثاني 2026','Total AI applications developed or under development in H2 2026'),
   F.table('apps','بيانات كل تطبيق','Details per application',[col('الاسم والوصف','Name and description'),col('واجهة عربية','Arabic UI','yn'),col('ISO/IEC 42001','ISO/IEC 42001','yn'),col('التقنيات المستخدمة','Technologies'),col('قاعدة البيانات','Database')])])]},
 {c:'#0591ad',n:['البيانات','Data'],q:[F.gate('data','هل تمتلك جهتكم مجموعات بيانات عالية القيمة؟','Does your entity hold high-value datasets?',[
   F.num('ds_n','إجمالي عدد مجموعات البيانات','Total number of datasets'),
   F.table('ds','بيانات كل مجموعة','Details per dataset',[col('النوع والوصف','Type and description'),col('مستخدمة في تطبيق ذكاء اصطناعي','Used in an AI app','yn'),col('عامة','Public','yn'),col('تتم مشاركتها مع','Shared with'),col('آخر تحديث','Last updated','date')]),
   F.yn('opendata','هل تتبع جهتكم سياسة البيانات المفتوحة المنشورة على ai.gov.eg؟','Does your entity follow the open data policy on ai.gov.eg?')])]},
 {c:'#d4620f',n:['البنية التحتية','Infrastructure'],q:[
   F.head('عدد التطبيقات السحابية المستخدمة حسب الاستضافة','Cloud applications used, by hosting'),
   F.num('c_int','استضافة دولية','International'),F.num('c_prem','داخل مقر الجهة','On-premises'),F.num('c_gov','القطاع الحكومي','Government sector'),F.num('c_priv','القطاع الخاص','Private sector'),
   F.head('للاستضافة داخل المقر','For on-premises hosting'),F.num('mw','قدرة الأحمال التقنية (ميجاوات)','IT load capacity (MW)'),F.num('pflops','القدرة الحاسوبية المركبة (PFLOPS)','Installed compute (PFLOPS)'),
   F.gate('gpu','هل لدى جهتكم بنية تحتية للذكاء الاصطناعي تعمل بوحدات GPU؟','Does your entity have GPU-powered AI infrastructure?',[
     F.num('a100','عدد وحدات A100','A100 GPUs'),F.num('h100','عدد وحدات H100','H100 GPUs'),F.num('mi300','عدد وحدات MI300','MI300 GPUs'),F.num('gpu_eq','وحدات مكافئة','Equivalent GPUs')])]},
 {c:'#c92f7e',n:['النظم البيئية','Ecosystem'],q:[F.gate('eco','هل تدعم جهتكم شركات صغيرة ومتوسطة تستخدم الذكاء الاصطناعي في مجالها؟','Does your entity support SMEs that use AI in its field?',[
   F.head('عدد الشركات حسب نوع الدعم','Companies by support type'),F.num('s_fin','دعم مالي','Financial'),F.num('s_con','استشارات','Consulting'),F.num('s_trn','تدريب','Training'),F.num('s_oth','أخرى','Other'),
   F.text('sectors','قطاعات هذه الشركات','Their sectors'),F.text('invest','حجم الاستثمار','Investment size'),
   F.table('eco_trn','جدول برامج التدريب','Training programmes',[col('البرنامج','Programme'),col('عدد الشركات','Companies','number'),col('المدة','Duration')]),
   F.area('consult_nature','طبيعة الاستشارات','Nature of consulting'),F.area('other_support','دعم آخر','Other support')])]},
 {c:'#a35f00',n:['المهارات وبناء القدرات','Skills and capacity building'],q:[
   F.head('مؤشر الإطار الوطني للمهارات','National Skills Framework indicator','أربعة مستويات حسب مدة البرنامج، بالإضافة إلى تدريب العاملين على الذكاء الاصطناعي المسؤول. كل مؤشر بأربع قيم.','Four levels by programme length, plus responsible AI staff training. Each indicator takes four values.'),
   F.gate('aw','الوعي (من ساعتين إلى أقل من 16 ساعة): هل توجد برامج توعية أو تعليم أو ورش للجمهور؟','Awareness (2 to under 16 hours): programmes or workshops for the public?',[F.quad('aw_q','المستهدف الوصول إليهم (بالآلاف، تراكمي)','People reached (thousands, cumulative)'),PLANS('aw_plans')]),
   F.gate('rai','الذكاء الاصطناعي المسؤول: هل تدرب العاملون على المسؤولية والسياسات والحوكمة؟','Responsible AI: staff trained on responsible AI, policies and governance?',[F.table('rai_t','جدول التدريب','Training table',[col('الموضوع','Topic'),col('الجهة المقدمة','Provider'),col('المتدربون','Trainees','number'),col('المدة','Duration')])]),
   F.gate('prac','ممارس (من 16 ساعة إلى أقل من 4 أشهر): هل توجد برامج للاستخدام الفعال لأدوات الذكاء الاصطناعي؟','Practitioner (16 hours to under 4 months): programmes on effective use of AI tools?',[F.quad('prac_q','مؤشر المتدربين','Trainee indicator'),PLANS('prac_plans'),
     F.head('الشهادات والفئات','Certifications and groups'),F.num('qureo','QUREO','QUREO'),F.num('applied','مدارس التكنولوجيا التطبيقية','Applied technology schools'),F.num('teachers','المعلمون','Teachers'),F.num('inst','طلاب المعاهد','Institute students')]),
   F.gate('spec','متخصص (من 4 إلى أقل من 9 أشهر): هل توجد برامج لتأهيل المتخصصين؟','Specialist (4 to under 9 months): programmes qualifying AI specialists?',[F.quad('spec_q','مؤشر المتخصصين','Specialist indicator'),PLANS('spec_plans'),
     F.num('grad_ai','خريجو كليات الذكاء الاصطناعي','Graduates of AI colleges'),F.num('grad_mtc','خريجو الكلية الفنية العسكرية','Military Technical College graduates'),F.num('grad_inc','خريجو الحاضنات','Incubator graduates')]),
   F.gate('prof','محترف (9 أشهر أو أكثر): هل توجد برامج لتأهيل المحترفين؟','Professional (9 months or more): programmes qualifying AI professionals?',[F.quad('prof_q','مؤشر المحترفين','Professional indicator'),PLANS('prof_plans'),
     F.num('exp3','لديهم خبرة 3 سنوات','With 3 years’ experience'),F.num('indcert','حاصلون على شهادات صناعية','Industry certificates'),F.num('msc','ماجستير أو دكتوراه','MSc or PhD'),F.num('abroad','مبعوثون بالخارج','Scholarship holders abroad')]),
   F.head('مؤشرات البحث والتطوير والتعاون','R&D and cooperation indicators'),F.quad('fund_q','التمويل السنوي للبحث والتطوير (مليون دولار)','Annual AI R&D funding (USD million)'),
   F.gate('agr','هل أبرمتم اتفاقيات دولية أو برامج مشتركة جديدة؟','New international agreements or joint programmes?',[F.table('agr_t','الاتفاقيات','Agreements',[col('اسم الاتفاقية','Agreement name'),col('عدد المنشورات المشتركة','Joint publications','number')])]),
   F.gate('labs','هل توجد شراكات بحثية أو معامل مشتركة؟','Research partnerships or joint labs?',[F.num('labs_n','العدد','Number'),F.table('labs_t','الشراكات','Partnerships',[col('وصف الشراكة','Partnership description'),col('الجهة البحثية','Research body')])]),
   F.gate('proj','هل توجد مشروعات بحثية مشتركة مع جهات خارجية؟','Joint research projects with external bodies?',[F.table('proj_t','المشروعات','Projects',[col('اسم المشروع','Project name'),col('الوصف','Description'),col('الجهة الخارجية','External body')])]),
   F.gate('evt','هل استضفتم فعاليات دولية؟','Hosting international events?',[F.num('evt_n','العدد','Number'),F.table('evt_t','الفعاليات','Events',[col('اسم الفعالية','Event name'),col('الوصف','Description')])]),
   F.gate('pat','هل تُمنح براءات اختراع لأنظمة الذكاء الاصطناعي؟','Granting AI system patents?',[F.num('pat_app','طلبات البراءات سنويًا','Patent applications per year'),F.num('pat_gr','البراءات الممنوحة سنويًا','Patents granted per year')]),
   F.gate('comp','هل تنظمون مسابقات وطنية؟','Organising national competitions?',[F.table('comp_t','المسابقات','Competitions',[col('اسم المسابقة','Competition name'),col('الوصف','Description')])]),
   F.head('مؤشرات تُملأ مباشرة','Indicators filled in directly'),
   F.quad('d_cert','المهنيون المعتمدون دوليًا (بالآلاف)','Internationally certified AI professionals (thousands)'),F.quad('d_uni','الجامعات التي تقدم برامج ذكاء اصطناعي','Universities offering AI programmes'),
   F.quad('d_enrol','المقيدون الجدد في الذكاء الاصطناعي والعلوم والهندسة','New enrolments in AI, science and engineering'),F.quad('d_integ','نسبة دمج الذكاء الاصطناعي في الكليات والمعاهد','AI integration rate in colleges and institutes'),
   F.quad('d_school','مادة الذكاء الاصطناعي في المرحلتين الإعدادية والثانوية','AI subject in preparatory and secondary schools')]}
];
const WHO = [['entity','اسم الجهة','Entity name','text'],['officer','المسؤول','Responsible officer','text'],['job','المسمى الوظيفي','Job title','text'],['mobile','رقم المحمول','Mobile','tel'],['email','البريد الإلكتروني','Email','email']];
const draftRep = () => Store.get('h2draft',{step:0,v:{}});

function nodeHTML(n,v){
  const val=esc(v[n.k]??'');
  if(n.t==='head') return `<div class="q-wide"><h3>${L(n.l)}</h3>${n.s[0]?`<p class="small muted">${L(n.s)}</p>`:''}</div>`;
  if(n.t==='gate') return `<fieldset class="gate q-wide"><legend>${L(n.l)}</legend><div class="row">${[['y','نعم','Yes'],['n','لا','No']].map(([k,a,e])=>`<label class="check"><input type="radio" name="${n.k}" value="${k}" ${v[n.k]===k?'checked':''} required><span>${T(a,e)}</span></label>`).join('')}</div>
    <div class="q-grid" data-kids="${n.k}" ${v[n.k]==='y'?'':'hidden'}>${n.kids.map(x=>nodeHTML(x,v)).join('')}</div></fieldset>`;
  if(n.t==='area') return `<label class="f q-wide">${L(n.l)}<textarea name="${n.k}">${val}</textarea></label>`;
  if(n.t==='sel') return `<label class="f">${L(n.l)}<select name="${n.k}"><option value="">${T('اختر','Select')}</option>${n.o.map((o,i)=>`<option value="${i}" ${v[n.k]===String(i)?'selected':''}>${L(o)}</option>`).join('')}</select></label>`;
  if(n.t==='file') return `<label class="f">${L(n.l)}<input type="file" data-file="${n.k}"><span class="small muted">${val}</span></label>`;
  if(n.t==='quad') return `<fieldset class="quad q-wide"><legend>${L(n.l)}</legend>${QUAD.map((q,i)=>`<label class="small">${L(q)}<input type="number" step="any" min="0" name="${n.k}.${i}" value="${esc(v[`${n.k}.${i}`]??'')}"></label>`).join('')}</fieldset>`;
  if(n.t==='table'){
    const rows=v[n.k+'#']||1;
    return `<div class="q-wide"><b class="small">${L(n.l)}</b><div class="scroll"><table><thead><tr>${n.cols.map(c=>`<th>${L(c.l)}</th>`).join('')}</tr></thead><tbody>${Array.from({length:rows},(_,r)=>`<tr>${n.cols.map((c,i)=>{const name=`${n.k}.${r}.${i}`, x=v[name]??''; return `<td>${c.type==='yn'?`<select name="${name}" aria-label="${L(c.l)}"><option value=""></option>${YN.map((o,j)=>`<option value="${j}" ${x===String(j)?'selected':''}>${L(o)}</option>`).join('')}</select>`:`<input type="${c.type}" name="${name}" value="${esc(x)}" aria-label="${L(c.l)}">`}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
    <button type="button" class="btn ghost sm" data-addrow="${n.k}">${T('إضافة صف','Add row')}</button></div>`;
  }
  return `<label class="f">${L(n.l)}<input type="${{num:'number',link:'url',text:'text'}[n.t]}" ${n.t==='num'?'min="0" step="any"':''} name="${n.k}" value="${val}"></label>`;
}

/* read-only view of what was answered, for the entity and the ECRAI reviewer */
function reportSummary(v){
  const line=(l,x)=>`<tr><th>${l}</th><td>${x}</td></tr>`;
  const walk=nodes=>nodes.map(n=>{
    if(n.t==='gate') return line(L(n.l),v[n.k]==='y'?T('نعم','Yes'):T('لا','No'))+(v[n.k]==='y'?walk(n.kids):'');
    if(n.t==='head') return '';
    if(n.t==='quad'){const a=[0,1,2,3].map(i=>v[`${n.k}.${i}`]); return a.some(Boolean)?line(L(n.l),a.map((x,i)=>`${L(QUAD[i])}: ${esc(x||'—')}`).join('<br>')):''}
    if(n.t==='table'){const rows=Array.from({length:v[n.k+'#']||1},(_,r)=>n.cols.map((c,i)=>{const x=v[`${n.k}.${r}.${i}`]; return x?`${L(c.l)}: ${c.type==='yn'?L(YN[+x]):esc(x)}`:''}).filter(Boolean).join('، ')).filter(Boolean); return rows.length?line(L(n.l),rows.join('<br>')):''}
    const x=v[n.k]; return x?line(L(n.l),n.t==='sel'?L(n.o[+x]):esc(x)):'';
  }).join('');
  return `<table><tbody>${WHO.map(([k,a,e])=>line(T(a,e),esc(v[k]||''))).join('')}</tbody></table>${PILLARS.map(p=>`<h4 style="margin-top:16px;color:${p.c}">${L(p.n)}</h4><table><tbody>${walk(p.q)}</tbody></table>`).join('')}`;
}

function h2Report(){
  const intro=head(T('إنجازات الجهات الحكومية: النصف الثاني 2026','Government achievements: H2 2026'),T('نموذج متابعة تنفيذ الاستراتيجية الوطنية للذكاء الاصطناعي، الإصدار الثاني (2025 – 2030).','Reporting form for the National AI Strategy, 2nd edition (2025 – 2030).'));
  const gate=needRole(['gov']); if(gate) return intro+gate;
  const sent=Store.get('requests',[]).find(r=>r.service==='h2report');
  if(sent&&!['clarify','rejected'].includes(sent.status)) return intro+`<section class="band"><div class="wrap"><div class="panel"><div class="row between"><h2>${T('تم إرسال نموذج جهتكم','Your entity’s form was submitted')}</h2>${statusTag(sent.status)}</div><p><span class="code">${sent.id}</span></p><a class="btn" href="#/requests/${sent.id}">${T('متابعة المراجعة','Track review')}</a></div></div></section>`;
  const names=[['بيانات الجهة','Entity details'],...PILLARS.map(p=>p.n)];
  return { html:intro+`<section class="band"><div class="wrap">${sent?.question?`<div class="note warn" style="margin-bottom:16px">${esc(sent.question)}</div>`:''}<ol class="steps pillars">${names.map((n,i)=>`<li style="--p:${i?PILLARS[i-1].c:'#04113f'}"><button type="button" data-jump="${i}">${L(n)}</button></li>`).join('')}</ol><form class="panel" id="h2" novalidate></form></div></section>`,
  init(root){
    const form=$('#h2',root), D=draftRep();
    const save=()=>Store.set('h2draft',D);
    const read=()=>{ $$('input,select,textarea',form).forEach(e=>{ if(!e.name) return; if(e.type==='radio'){if(e.checked)D.v[e.name]=e.value} else D.v[e.name]=e.value }); save() };
    const draw=()=>{
      const i=D.step, p=PILLARS[i-1];
      form.style.borderTop=`6px solid ${p?p.c:'#04113f'}`;
      form.innerHTML=`<h2>${L(names[i])}</h2><div class="q-grid">${i?p.q.map(n=>nodeHTML(n,D.v)).join(''):WHO.map(([k,a,e,type])=>`<label class="f">${T(a,e)}<input type="${type}" name="${k}" value="${esc(D.v[k]??'')}" required></label>`).join('')}</div>
      <div class="row between" style="margin-top:18px"><button type="button" class="btn ghost" data-go="-1" ${i?'':'disabled'}>${T('السابق','Back')}</button><div class="row"><span class="small muted">${T('يُحفظ تلقائيًا','Saved automatically')}</span><button type="button" class="btn ghost sm" id="demo">${T('تعبئة بمثال','Fill with example')}</button><button class="btn">${i===6?T('إرسال النموذج','Submit form'):T('التالي','Next')}</button></div></div>`;
      $$('.pillars li',root).forEach((l,n)=>l.className=n<i?'done':n===i?'now':'');
    };
    const toggle=()=>$$('[data-kids]',form).forEach(k=>{const on=form.querySelector(`[name="${k.dataset.kids}"][value="y"]`).checked; k.hidden=!on});
    form.oninput=read;
    form.onchange=e=>{ if(e.target.dataset.file&&e.target.files[0]){D.v[e.target.dataset.file]=e.target.files[0].name; e.target.nextElementSibling.textContent=D.v[e.target.dataset.file]; save()} read(); toggle() };
    form.onclick=e=>{
      const add=e.target.closest('[data-addrow]'), go=e.target.closest('[data-go]');
      if(add){read(); const k=add.dataset.addrow+'#'; D.v[k]=(D.v[k]||1)+1; save(); const y=scrollY; draw(); scrollTo(0,y)}
      if(go){read(); D.step+=+go.dataset.go; save(); draw()}
      if(e.target.id==='demo'){
        $$('input,select,textarea',form).forEach(x=>{
          if(x.type==='file') return;
          if(x.type==='radio'){ if(x.value==='y') x.checked=true }
          else if(x.tagName==='SELECT') x.selectedIndex=1;
          else x.value={number:'12',email:'liaison@example.gov.eg',tel:'01000000000',url:'https://example.gov.eg/ai-policy',date:'2026-11-30'}[x.type]||(x.name==='entity'?L(ENTITY):T('بيان تجريبي','Sample entry'));
        }); read(); toggle();
      }
    };
    form.onsubmit=e=>{
      e.preventDefault(); read();
      const bad=$$('[required]',form).find(x=>!x.closest('[hidden]')&&!x.checkValidity()); if(bad){bad.reportValidity(); return}
      if(D.step<6){D.step++; save(); draw(); scrollTo(0,0); return}
      const missing=PILLARS.findIndex(p=>p.q.some(n=>n.t==='gate'&&!D.v[n.k])), whoMissing=WHO.some(([k])=>!D.v[k]);
      if(whoMissing||missing>=0){D.step=whoMissing?0:missing+1; save(); draw(); return toast(T('أجب عن أسئلة هذا القسم أولًا','Answer this section’s questions first'))}
      let id=sent?.status==='clarify'?sent.id:null;
      if(id) setStatus(id,'review',{data:{...D.v}});
      else { id=addRequest('STR','h2report',`${D.v.entity}: H2 2026`,{data:{...D.v}}); setStatus(id,'review') }
      location.hash='#/requests/'+id; toast(T('أُرسل النموذج للمراجعة','Form sent for review'));
    };
    $$('[data-jump]',root).forEach(b=>b.onclick=()=>{read(); D.step=+b.dataset.jump; save(); draw()});
    draw();
  }};
}

/* approved submissions on the public dashboard */
function h2Published(){
  const ok=Store.get('requests',[]).filter(r=>r.service==='h2report'&&r.status==='approved');
  if(!ok.length) return `<p class="muted small">${T('لا توجد نماذج معتمدة للنصف الثاني بعد.','No H2 forms approved yet.')}</p>`;
  const sum=k=>ok.reduce((a,r)=>a+(+r.data[k]||0),0);
  return `<div class="grid3">${[[sum('apps_n'),['تطبيقات ذكاء اصطناعي','AI applications']],[sum('ds_n'),['مجموعات بيانات عالية القيمة','High-value datasets']],[sum('a100')+sum('h100')+sum('mi300')+sum('gpu_eq'),['وحدات GPU','GPUs']]].map(([n,l])=>`<div><div class="big">${n}</div>${L(l)}</div>`).join('')}</div><p class="small muted">${T('من النماذج المعتمدة','From approved forms')}: ${ok.length}</p>`;
}

function h2Console(){
  const list=Store.get('requests',[]).filter(r=>r.service==='h2report');
  return `<h2>${T('نماذج النصف الثاني 2026','H2 2026 forms')}</h2><div class="panel">${list.map(r=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="row between"><b>${esc(r.title)}</b><span class="row"><span class="code">${r.id}</span>${statusTag(r.status)}</span></div>
    <details><summary>${T('عرض الإجابات','View answers')}</summary>${reportSummary(r.data)}</details>
    ${r.status==='review'?`<form data-h2="${r.id}" class="row" style="margin-top:8px"><input name="q" style="max-width:380px" placeholder="${T('سؤال التوضيح (عند الحاجة)','Clarification question, if needed')}"><button class="btn sm" name="d" value="ok">${T('اعتماد ونشر','Approve and publish')}</button><button class="btn sm ghost" name="d" value="ask">${T('طلب توضيح','Ask to clarify')}</button></form>`:''}</div>`).join('')||`<p class="muted">${T('لم ترسل أي جهة نموذجها بعد.','No entity has submitted yet.')}</p>`}</div>`;
}
function h2ConsoleInit(root,done){
  $$('[data-h2]',root).forEach(f=>f.onsubmit=e=>{e.preventDefault();
    if(e.submitter.value==='ok') setStatus(f.dataset.h2,'approved'); else setStatus(f.dataset.h2,'clarify',{question:f.q.value||T('يرجى مراجعة البيانات واستكمالها.','Please review and complete the data.')});
    done(T('تم تحديث النموذج','Form updated'));
  });
}
