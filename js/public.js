/* Public pages: home, about, services, verify, resources, media, contact, sign in. */
const serviceRows = list => `<div class="dir">${list.map(s=>`<a href="${s.href}"><span class="code">${s.code}</span><b>${L(s.name)}</b><span class="muted">${L(s.desc)}</span><span>${tag(L(s.who))}</span></a>`).join('')}</div>`;

function pyramid(){
  // four tiers, widest at the base; index 0 = low risk
  const tiers=[[ '40,400 480,400 420,305 100,305',352],['100,300 420,300 360,205 160,205',252],['160,200 360,200 305,112 215,112',158],['215,107 305,107 260,35',86]];
  return `<svg viewBox="0 0 520 410" role="group" aria-label="${T('هرم فئات الخطورة','Risk class pyramid')}">
  ${tiers.map(([p],i)=>`<polygon class="tier" data-tier="${i}" points="${p}"/>`).join('')}
  ${tiers.map(([,y],i)=>`<text data-label="${i}" x="260" y="${y+(i===3?0:6)}" text-anchor="middle">${i===3?T('محظور','Banned'):L(DATA.risk[i].k)}</text>`).join('')}
  <circle class="dot" cx="0" cy="0" r="20" style="transform:translate(468px,352px)"/></svg>`;
}

App.pages[''] = () => ({
  html:`<section class="hero"><div class="wrap hero-grid"><div>
    <h1>${T('ذكاء اصطناعي تثق به مصر','AI that Egypt can trust')}</h1>
    <p class="lead">${T('المركز المصري للذكاء الاصطناعي المسؤول يصنّف المخاطر، ويختبر الأنظمة، ويعتمدها قبل أن تصل إلى المواطن.','The Egyptian Center for Responsible AI classifies risk, tests systems and certifies them before they reach citizens.')}</p>
    <h3 style="margin:24px 0 2px">${T('فئات الخطورة الأربع','The four risk classes')}</h3>
    <p class="small" style="color:#c4cef0;margin:0">${T('يصنّف المركز كل نظام في إحداها. اختر فئة لترى ما تتطلبه.','The center places every system in one of them. Pick a class to see what it requires.')}</p>
    <div class="cases" style="margin-top:12px">${DATA.risk.map((r,i)=>`<button data-pick="${i}" aria-pressed="false">${L(r.k)}</button>`).join('')}</div>
    <div class="row"><a class="btn lime" href="#/services">${T('استعرض الخدمات','See the services')}</a><a class="btn line" href="#/verify">${T('تحقق من شهادة','Verify a certificate')}</a></div>
  </div><div class="pyr">${pyramid()}<div class="verdict" id="verdict" aria-live="polite"></div></div></div></section>

  <section class="band white"><div class="wrap"><h2>${T('رحلة النظام من الفكرة إلى الثقة','A system’s route from idea to trust')}</h2>
    <div class="timeline">${[
      ['قيّم جاهزيتك','Assess readiness','AI Playbook كل نصف سنة','Half-yearly AI Playbook','#/playbook'],
      ['اطلب الشراء','Request procurement','مراجعة مستقلة على أربعة أبعاد','Independent four-point review','#/procurement'],
      ['جرّب بأمان','Test safely','بيئة تجريبية تحت الإشراف','Supervised sandbox','#/sandbox/gov'],
      ['دقّق النظام','Audit','التحيز والشفافية والأمان','Bias, transparency, security','#/service/audit'],
      ['أثبت الاعتماد','Prove it','شهادة يتحقق منها أي شخص','A certificate anyone can check','#/verify']
    ].map(([a,e,sa,se,h])=>`<div><h3><a href="${h}">${T(a,e)}</a></h3><span class="muted small">${T(sa,se)}</span></div>`).join('')}</div></div></section>

  <section class="band white"><div class="wrap"><div class="row between"><h2>${T('مستهدفات 2030: التقدم الحالي','2030 targets: progress so far')}</h2><a href="#/strategy">${T('لوحة التنفيذ','Dashboard')}</a></div><p class="small muted">${T('متوسط الإنجاز لكل ركيزة من البيانات المعتمدة. أرقام توضيحية.','Average completion per pillar from approved data. Illustrative figures.')}</p><div class="grid3">${meterList()}</div></div></section>

  <section class="band"><div class="wrap"><div class="row between"><h2>${T('خدمات المركز','Center services')}</h2><a href="#/services">${T('كل الخدمات','All services')}</a></div>
    ${serviceRows(DATA.services.filter(s=>['strategy','procurement','sandbox-ind','playbook','report'].includes(s.id)))}</div></section>

  <section class="band navy"><div class="wrap split"><div><h2>${T('استراتيجية الذكاء الاصطناعي 2025 – 2030','AI Strategy 2025 – 2030')}</h2>
    <p class="muted">${T('الإصدار الثاني يقوم على ستة ركائز و21 مبادرة. يتابع المركز تقدمها من خلال بيانات الجهات وأدلتها.','The second edition rests on six pillars and 21 initiatives. The center follows progress through entity data and evidence.')}</p>
    <div class="chips">${DATA.pillars.map(p=>`<span class="tag lime">${L(p)}</span>`).join('')}</div><a class="btn lime" href="#/strategy">${T('متابعة التنفيذ','Follow implementation')}</a></div>
    <div><h3>${T('أحدث إصدار للمركز','Latest center publication')}</h3><p class="muted">${T('«أطر حوكمة الذكاء الاصطناعي العالمية: دراسة مقارنة» تحلل 35 إطارًا للحوكمة على المستويات الدولية والوطنية والقطاعية.','“Global AI Governance Frameworks: A Comparative Study” analyses 35 frameworks at international, national and sector level.')}</p><a class="btn line" href="#/resources">${T('مكتبة المصادر','Resource library')}</a></div></div></section>`,
  init(root){
    const dotAt=[[468,352],[412,252],[358,158],[306,66]];
    const pick=tier=>{
      $$('[data-tier]',root).forEach(p=>p.classList.toggle('on',+p.dataset.tier===tier));
      $$('[data-label]',root).forEach(p=>p.classList.toggle('on',+p.dataset.label===tier));
      $$('[data-pick]',root).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pick===tier));
      $('.dot',root).style.transform=`translate(${dotAt[tier][0]}px,${dotAt[tier][1]}px)`;
      const r=DATA.risk[tier];
      $('#verdict',root).innerHTML=`<div class="row between"><h3>${T('ما تتطلبه هذه الفئة','What this class requires')}</h3>${tag(L(r.k),r.tone)}</div><p>${L(r.do)}</p><p class="small muted">${T('التصنيف الفعلي لأي نظام يصدر بعد المراجعة.','A system’s actual class is set after review.')}</p>`;
    };
    $$('[data-pick]',root).forEach(b=>b.onclick=()=>pick(+b.dataset.pick));
    $$('[data-tier]',root).forEach(p=>p.onclick=()=>pick(+p.dataset.tier));
    pick(2);
  }
});
App.pages.about = () => head(T('عن المركز','About the center'),T('المركز الوطني للإدارة المسؤولة للذكاء الاصطناعي','The national hub for responsible AI governance')) + `
<section class="band white"><div class="wrap split"><div><h2>${T('الرؤية والرسالة','Vision and mission')}</h2>
<p>${T('يطمح المركز إلى تمكين المؤسسات والشركات من التبني المسؤول للتقنيات الذكية، بما يضمن نشرها بشكل آمن وأخلاقي ومُفضٍ إلى نمو مستدام. كما يسعى إلى تيسير إدماج الذكاء الاصطناعي على المستوى المجتمعي.','The center aims to help institutions and companies adopt intelligent technologies responsibly, so that they are deployed safely and ethically and lead to sustainable growth, and to ease the integration of AI across society.')}</p>
<ul><li>${T('تصميم سياسات تنظيمية شاملة لتوجيه تبني وتطوير واستخدام الذكاء الاصطناعي.','Design comprehensive regulatory policies guiding AI adoption, development and use.')}</li><li>${T('تنفيذ برامج بناء القدرات ومبادرات التوعية العامة.','Run capacity-building programmes and public awareness initiatives.')}</li></ul></div>
<img src="assets/ecrai-logo-ar.png" alt="${T('شعار المركز','Center logo')}"></div></section>
<section class="band"><div class="wrap"><h2>${T('الأهداف الاستراتيجية','Strategic objectives')}</h2><div class="grid2">${[
 [['رقابة تنظيمية ديناميكية','Dynamic regulatory oversight'],['آليات حوكمة مرنة واستباقية تتطور مع التقدم التكنولوجي لضمان السلامة والشفافية مع تشجيع الابتكار.','Agile, proactive governance that evolves with technology, securing safety and transparency while encouraging innovation.']],
 [['أطر ضمان أخلاقي','Ethical assurance frameworks'],['بروتوكولات صارمة لاختبار أنظمة الذكاء الاصطناعي ونشرها وتقييمها الأخلاقي.','Rigorous protocols for testing, deploying and ethically assessing AI systems.']],
 [['التنافسية العالمية','Global competitiveness'],['تضمين معايير ضمان الذكاء الاصطناعي الآمن عبر القطاعين العام والخاص للارتقاء بمكانة مصر في المؤشرات العالمية.','Embed safe AI assurance standards across public and private sectors to raise Egypt’s global ranking.']],
 [['ثقافة الثقة والسلامة','Culture of trust and safety'],['ترسيخ مبادئ الموثوقية والمساءلة والسلامة في تطبيقات الذكاء الاصطناعي بمختلف القطاعات.','Root reliability, accountability and safety in AI applications across sectors.']]
].map(([t,d])=>`<div style="padding-bottom:14px"><h3>${L(t)}</h3><p class="muted">${L(d)}</p></div>`).join('')}</div></div></section>
<section class="band white"><div class="wrap split"><div><h2>${T('المهام والأدوار الأساسية','Core roles')}</h2><ul>${[
 ['تطوير أفضل الممارسات والأطر والأدوات لدمج الذكاء الاصطناعي الأخلاقي في الصناعة المصرية','Develop practices, frameworks and tools for ethical AI in Egyptian industry'],
 ['وضع معايير لتصنيف المخاطر وتقييم قدرات الأنظمة وإدارة الأطراف المعنية','Set standards for risk classification, capability evaluation and stakeholder management'],
 ['توجيه المؤسسات للامتثال لبروتوكولات تقييم الذكاء الاصطناعي المسؤول','Guide institutions to comply with responsible AI assessment protocols'],
 ['برامج تدريبية للمسؤولين الحكوميين وقادة الصناعة والمجتمع المدني ودعم التعليم العالي','Train officials, industry leaders and civil society, and support higher education'],
 ['تحديد الكفاءات الأساسية للقوى العاملة في حوكمة الذكاء الاصطناعي','Define core workforce competencies in AI governance'],
 ['بحوث متقدمة حول اتجاهات الذكاء الاصطناعي وآثاره الأخلاقية والاجتماعية والاقتصادية والبيئية','Research AI trends and their ethical, social, economic and environmental effects'],
 ['تسهيل الحوار بين الأطراف المعنية بالشراكة مع الأكاديميا والصناعة والمجتمع المدني','Convene dialogue with academia, industry and civil society'],
 ['التعاون الدولي ورصد التطورات العالمية وتبادل المعرفة','International cooperation, horizon scanning and knowledge exchange']
].map(x=>`<li>${L(x)}</li>`).join('')}</ul></div>
<div class="panel"><h3>${T('الهيكل التنظيمي','Organisation')}</h3><p><b>${T('الإدارة العامة لتخطيط وسياسات نظم الذكاء الاصطناعي المسؤول','General Department of Responsible AI Systems Planning and Policy')}</b></p><p><b>${T('الإدارة العامة للتدريب والبحوث والتطوير للذكاء الاصطناعي المسؤول','General Department of Responsible AI Training, Research and Development')}</b></p></div></div></section>`;

/* the services page has two tabs: the catalogue (#/services) and verification (#/verify) */
const servicesHead = tab => head(T('بوابة الخدمات الإلكترونية','Digital services portal'),T('خدمات المركز، والتحقق الفوري من الشهادات.','ECRAI services and instant certificate verification.')) +
  `<nav class="tabs wrap" aria-label="${T('أقسام الخدمات','Service sections')}">${[['services','الخدمات','Services'],['verify','التحقق والسجل','Verify and registry']].map(([k,a,e])=>`<a href="#/${k}" ${tab===k?'aria-current="page"':''}>${T(a,e)}</a>`).join('')}</nav>`;

App.pages.services = () => ({
  html: servicesHead('services') +
  `<section class="band"><div class="wrap"><p class="muted">${T('البيئة التجريبية بمسارين: حكومي وصناعي.','The sandbox has two tracks, government and industry.')}</p><div class="chips">${[['all','الكل','All'],['gov','للجهات الحكومية','Government'],['company','للشركات','Companies'],['research','للباحثين','Researchers'],['public','للأفراد','Individuals']].map(([k,a,e],i)=>`<button class="chip" data-f="${k}" aria-pressed="${!i}">${T(a,e)}</button>`).join('')}</div><div id="list"></div></div></section>`,
  init(root){
    const draw=f=>{
      const m=DATA.services.filter(s=>f==='all'||s.aud.split(' ').includes(f));
      $('#list',root).innerHTML=[['gov',T('الحوكمة والمشتريات والرقابة','Governance, procurement and oversight')],['rnd',T('البحث وبناء القدرات والاعتماد المهني','Research, capability and accreditation')]]
        .map(([g,h])=>{const l=m.filter(s=>s.g===g); return l.length?`<h2 style="margin-top:20px">${h}</h2>${serviceRows(l)}`:''}).join('');
    };
    $$('[data-f]',root).forEach(b=>b.onclick=()=>{$$('[data-f]',root).forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(b.dataset.f)});
    draw('all');
  }
});

App.pages.verify = (q) => ({
  html: servicesHead('verify') +
  `<section class="band"><div class="wrap"><h2>${T('التحقق الفوري والسجل العام','Instant verification and public registry')}</h2><p class="muted">${T('متاح للجميع دون تسجيل، لمنع الادعاءات الزائفة بالامتثال.','Open to everyone without sign-in, to stop false compliance claims (AI-washing).')}</p></div><div class="wrap split"><div class="stack"><form class="panel" id="vf"><label class="f">${T('رقم الشهادة','Certificate number')}<input id="num" dir="ltr" value="${esc(q?decodeURIComponent(q):'EGAI-PRC-2026-0418')}"></label>
  <div class="row"><button class="btn">${T('تحقق الآن','Verify')}</button>${[['EGAI-LAB-2026-0112',T('مثال تدقيق','Audit example')],['EGAI-PRO-2025-0057',T('مثال شهادة منتهية','Expired example')]].map(([n,l])=>`<button type="button" class="btn ghost sm" data-ex="${n}">${l}</button>`).join('')}</div></form><div id="out" aria-live="polite"></div></div>
  <div class="panel"><h3>${T('دليل الجهات والشركات المجتازة','Passed entities and companies')}</h3><label class="f">${T('بحث بالاسم أو الرقم','Search by name or number')}<input id="s"></label><div id="reg"></div></div></div></section>`,
  init(root){
    const show=()=>{
      const n=$('#num',root).value.trim().toUpperCase(); const c=allCerts().find(c=>c.id===n);
      $('#out',root).innerHTML=c?certCard(c):`<div class="note bad">${T('لا توجد شهادة بهذا الرقم. راجع الرقم كما هو مطبوع، بالصيغة EGAI-PRC-2026-0000. لا يُعتد بأي ادعاء اعتماد غير مسجل هنا.','No certificate has this number. Check it as printed, in the form EGAI-PRC-2026-0000. Treat an unlisted accreditation claim as unverified.')}</div>`;
    };
    const reg=()=>{
      const q=$('#s',root).value.trim().toLowerCase();
      const l=allCerts().filter(c=>c.type!=='pro'&&c.to>=today()&&[c.id,...[].concat(c.name),...[].concat(c.holder)].join(' ').toLowerCase().includes(q));
      $('#reg',root).innerHTML=l.map(c=>`<div class="res"><div><b>${esc(L(c.name))}</b><div class="small muted">${esc(L(c.holder))}</div></div><button class="btn ghost sm" data-ex="${esc(c.id)}"><span dir="ltr">${esc(c.id)}</span></button></div>`).join('')||`<p class="muted">${T('لا توجد نتائج. جرّب جزءًا من اسم الجهة.','No results. Try part of the entity name.')}</p>`;
    };
    root.addEventListener('click',e=>{const b=e.target.closest('[data-ex]'); if(b){$('#num',root).value=b.dataset.ex; show()}});
    $('#vf',root).onsubmit=e=>{e.preventDefault(); show()};
    $('#s',root).oninput=reg; show(); reg();
  }
});

App.pages.resources = () => ({
  html: head(T('المصادر','Resources'),T('أسماء الإصدارات والمعايير المنشورة على البوابة الوطنية. الملفات نفسها على ai.gov.eg.','Titles of publications and standards listed on the national portal. The files themselves are on ai.gov.eg.')) +
  `<section class="band"><div class="wrap"><label class="f">${T('ابحث في العناوين','Search titles')}<input id="q" placeholder="${T('مثال: ISO أو المشتريات','e.g. ISO')}"></label>
  <div class="chips">${[['all',['الكل','All']],...Object.entries(DATA.types)].map(([k,v],i)=>`<button class="chip" data-t="${k}" aria-pressed="${!i}">${L(v)}</button>`).join('')}</div>
  <div class="panel" id="rl"></div><p class="small muted" style="margin-top:12px">${T('المصدر: صفحة المصادر في','Source: resources page on')} <a href="https://ai.gov.eg/resources" target="_blank" rel="noopener">ai.gov.eg/resources</a></p></div></section>`,
  init(root){
    let t='all';
    const draw=()=>{
      const q=$('#q',root).value.trim().toLowerCase();
      const l=DATA.resources.filter(([k,,n])=>(t==='all'||k===t)&&n.toLowerCase().includes(q));
      $('#rl',root).innerHTML=`<p class="muted small">${l.length} ${T('عنوان','titles')}</p>`+(l.map(([k,d,n])=>`<div class="res"><b dir="rtl">${n}</b><span class="row">${tag(L(DATA.types[k]))}<span class="small muted" dir="ltr">${d}</span></span></div>`).join('')||`<p>${T('لا توجد عناوين مطابقة. امسح البحث لعرض الكل.','No matching titles. Clear the search to see all.')}</p>`);
    };
    $$('[data-t]',root).forEach(b=>b.onclick=()=>{t=b.dataset.t; $$('[data-t]',root).forEach(x=>x.setAttribute('aria-pressed',x===b)); draw()});
    $('#q',root).oninput=draw; draw();
  }
});

App.pages.contact = () => ({
  html: head(T('تواصل معنا','Contact'),T('استفسارات الجهات والشركات والأفراد.','Questions from entities, companies and individuals.')) +
  `<section class="band"><div class="wrap split"><form class="panel" id="cf"><div class="grid2"><label class="f">${T('الاسم','Name')}<input required name="n"></label><label class="f">${T('البريد الإلكتروني','Email')}<input required type="email" name="e"></label></div>
  <label class="f">${T('الموضوع','Subject')}<input required name="s"></label><label class="f">${T('الرسالة','Message')}<textarea required name="m"></textarea></label><button class="btn">${T('إرسال الرسالة','Send message')}</button></form>
  <div class="panel"><h3>${T('الأسئلة الشائعة','FAQ')}</h3>${[
   [['من يمكنه التقدم للبيئة التجريبية؟','Who can apply to the sandbox?'],['الشركات بجميع أحجامها، والجهات الحكومية عبر مسار مستقل.','Companies of all sizes, and government entities through a separate track.']],
   [['كيف تحصل الجهة على حساب؟','How does an entity get an account?'],['بخطاب رسمي ورقي إلى المركز، ثم يفعّل المركز الحساب.','By an official paper request to the center, which then activates the account.']],
   [['هل يمكن تعديل طلب الشراء بعد بدء المراجعة؟','Can a procurement request be edited after review starts?'],['لا. يقتصر ما بعد ذلك على الرد على طلبات التوضيح.','No. After that you can only answer clarification requests.']],
   [['من يرى نتائج AI Playbook؟','Who sees AI Playbook results?'],['المركز والجهة صاحبة التقييم فقط.','Only the center and the assessed entity.']]
  ].map(([q,a])=>`<details><summary>${L(q)}</summary><p class="muted">${L(a)}</p></details>`).join('')}</div></div></section>`,
  init(root){ $('#cf',root).onsubmit=e=>{e.preventDefault(); const id=addRequest('MSG','contact',e.target.s.value); e.target.reset(); toast(T('وصلت رسالتك برقم ','Message received as ')+id)} }
});

App.pages.login = () => ({
  html: head(T('الدخول إلى البوابة','Sign in to the portal'),T('في النسخة الفعلية يتم تفعيل حساب لكل جهة. هنا اختر دورًا لتجربة رحلته.','In the live system each entity gets an activated account. Here, pick a role to try its journey.')) +
  `<section class="band"><div class="wrap"><div class="dir">${Object.entries(ROLES).map(([k,v])=>{
    const d={gov:['الاستراتيجية، طلبات الشراء، AI Playbook، البيئة الحكومية','Strategy, procurement, AI Playbook, government sandbox'],company:['البيئة التجريبية والتدقيق والحوسبة','Sandbox, audit and compute'],reviewer:['مراجعة الطلبات المسندة فقط','Review assigned requests only'],admin:['القرارات وإصدار الشهادات واعتماد البيانات','Decisions, certificates and data approval']}[k];
    return `<a href="#/login" data-go="${k}"><span class="code">${Store.get('role')===k?T('الدور الحالي','Current'):''}</span><b>${L(v)}</b><span class="muted">${L(d)}</span><span class="tag">${T('ادخل','Enter')}</span></a>`}).join('')}</div>
  <div class="row" style="margin-top:22px"><button class="btn ghost" id="out">${T('تسجيل الخروج','Sign out')}</button><button class="btn ghost" id="reset">${T('إعادة ضبط بيانات العرض','Reset demo data')}</button></div></div></section>`,
  init(root){
    const dest={gov:'#/strategy',company:'#/sandbox/ind',reviewer:'#/console',admin:'#/console'};
    $$('[data-go]',root).forEach(a=>a.onclick=e=>{e.preventDefault(); Store.set('role',a.dataset.go); location.hash=dest[a.dataset.go]});
    $('#out',root).onclick=()=>{Store.set('role',null); App.render(); toast(T('تم الخروج','Signed out'))};
    $('#reset',root).onclick=()=>{Store.reset(); App.lang='ar'; App.render(); toast(T('تمت إعادة الضبط','Demo reset'))};
  }
});
