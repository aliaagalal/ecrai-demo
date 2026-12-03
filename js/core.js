/* Router, language, demo storage and shared pieces. Pages register themselves in App.pages. */
const App = {pages:{}, lang:'ar'};
const L = v => Array.isArray(v) ? v[App.lang==='ar'?0:1] : v;
const T = (ar,en) => App.lang==='ar'?ar:en;
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = (s,r=document) => r.querySelector(s);
const $$ = (s,r=document) => [...r.querySelectorAll(s)];
const today = () => new Date().toISOString().slice(0,10);

const Store = {
  mem:{},
  load(){ try{this.mem=JSON.parse(localStorage.getItem('ecrai-demo'))||{}}catch{this.mem={}} },
  get(k,d){ return this.mem[k] ?? d },
  set(k,v){ this.mem[k]=v; try{localStorage.setItem('ecrai-demo',JSON.stringify(this.mem))}catch{} },
  reset(){ this.mem={}; try{localStorage.removeItem('ecrai-demo')}catch{} }
};

const ROLES = {
  gov:['ضابط اتصال بجهة حكومية','Government liaison officer'],
  company:['ممثل شركة','Company representative'],
  reviewer:['جهة مراجعة','Reviewer agency'],
  admin:['فريق المركز','ECRAI team']
};
const ENTITY = ['وزارة الصحة والسكان (تجريبي)','Ministry of Health and Population (demo)'];

function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),3200) }
function tag(text,tone=''){ return `<span class="tag ${tone}">${esc(text)}</span>` }
function head(title,sub){ return `<div class="page-head"><div class="wrap"><h1>${title}</h1><p>${sub}</p></div><img class="shape" src="assets/ecrai-mark.png" alt=""></div>` }

function logAct(what){ Store.set('audit',[{what,who:Store.get('role'),at:new Date().toISOString().slice(0,16).replace('T',' ')},...Store.get('audit',[])].slice(0,60)) }
/* every submission becomes a trackable request */
function addRequest(prefix,service,title,extra={}){
  const list=Store.get('requests',[]);
  const id=`${prefix}-2026-${String(1001+list.length)}`;
  list.unshift({id,service,title,date:today(),status:'received',log:[{d:today(),s:'received'}],...extra});
  Store.set('requests',list); logAct('submitted '+id); return id;
}
const STATUS = {
  received:[['تم الاستلام','Received'],''], review:[['قيد المراجعة','Under review'],'warn'], clarify:[['مطلوب توضيح','Clarification needed'],'warn'],
  approved:[['معتمد','Approved'],'ok'], rejected:[['مرفوض','Rejected'],'bad'], draft:[['مسودة','Draft'],'']
};
const statusTag = s => tag(L(STATUS[s][0]),STATUS[s][1]);
function setStatus(id,s,extra={}){
  const list=Store.get('requests',[]); const r=list.find(x=>x.id===id); if(!r) return;
  Object.assign(r,{status:s},extra); r.log.push({d:today(),s}); Store.set('requests',list); logAct(id+' '+s);
}

/* gate: portal pages need a demo role */
function needRole(roles){
  const r=Store.get('role');
  if(r && roles.includes(r)) return null;
  return `<section class="band"><div class="wrap"><div class="panel"><h2>${T('هذه الخدمة للمستخدمين المفوضين','This service is for authorised users')}</h2>
  <p>${T('ادخل بأحد الأدوار التجريبية التالية للمتابعة. لا يلزم كلمة مرور.','Continue with one of these demo roles. No password is needed.')}</p>
  <div class="row">${roles.map(x=>`<button class="btn" data-role="${x}">${T('الدخول بصفة','Continue as')} ${L(ROLES[x])}</button>`).join('')}</div></div></div></section>`;
}

/* decorative pattern, not a scannable code */
function fakeQR(seed){
  let h=0; for(const c of seed) h=(h*31+c.charCodeAt(0))>>>0;
  let r=''; const finder=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#04113f"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#04113f"/>`;
  for(let y=0;y<21;y++)for(let x=0;x<21;x++){ h=(h*1103515245+12345)>>>0; const f=(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12); if(!f && (h>>>16)&1) r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#04113f"/>` }
  return `<svg class="qr" viewBox="0 0 21 21" role="img" aria-label="${T('رمز توضيحي','Illustrative code')}">${r}${finder(0,0)}${finder(14,0)}${finder(0,14)}</svg>`;
}
const allCerts = () => [...Store.get('certs',[]), ...DATA.certs];
function certCard(c){
  const expired=c.to<today();
  return `<div class="cert"><div><div class="row between"><h3 class="code">${esc(c.id)}</h3>${tag(expired?T('منتهية','Expired'):T('سارية ومعتمدة','Valid'),expired?'bad':'ok')}</div>
  <dl><dt>${T('النوع','Type')}</dt><dd>${L(DATA.certType[c.type])}</dd><dt>${T('المنظومة','System')}</dt><dd>${esc(L(c.name))}</dd>
  <dt>${T('الحاصل','Holder')}</dt><dd>${esc(L(c.holder))}</dd><dt>${T('جهة الإصدار','Issuer')}</dt><dd>${T('المركز المصري للذكاء الاصطناعي المسؤول','ECRAI')}</dd>
  <dt>${T('الصلاحية','Validity')}</dt><dd dir="ltr">${c.from} → ${c.to}</dd>
  ${c.risk!=null?`<dt>${T('فئة الخطورة','Risk class')}</dt><dd>${L(DATA.risk[c.risk].k)}</dd>`:''}
  ${c.cond?`<dt>${T('الشروط','Conditions')}</dt><dd>${esc(c.cond)}</dd>`:''}</dl>
  <p class="small muted">${T('بيانات تجريبية، وليست شهادة صادرة فعليًا.','Sample data. Not a real certificate.')}</p></div>${fakeQR(c.id)}</div>`;
}

const NAV = [['','الرئيسية','Home'],['about','عن المركز','About'],['services','الخدمات','Services'],['resources','المصادر','Resources'],['media','المركز الإعلامي','Media center'],['contact','تواصل معنا','Contact']];

function shell(route){
  const role=Store.get('role'), reqs=Store.get('requests',[]).length;
  document.documentElement.lang=App.lang; document.documentElement.dir=T('rtl','ltr');
  document.title=T('المركز المصري للذكاء الاصطناعي المسؤول','Egyptian Center for Responsible AI');
  $('.skip').textContent=T('تخطي إلى المحتوى','Skip to content');
  $('#top').outerHTML=`<div id="top" style="display:contents"><div class="demo-strip">${T('نسخة تجريبية: السجلات والأرقام المعروضة أمثلة توضيحية','Demo version: records and figures shown are illustrative')}</div>
  <header class="site"><div class="wrap bar"><a class="brand" href="#/"><img src="assets/ecrai-mark.png" alt=""><span>${T('المركز المصري<br>للذكاء الاصطناعي المسؤول','Egyptian Center<br>for Responsible AI')}</span></a>
  <nav class="main" id="nav">${NAV.map(([p,a,e])=>`<a href="#/${p}" ${(route==='verify'?'services':route)===p?'aria-current="page"':''}>${T(a,e)}</a>`).join('')}
  ${role?`<a href="#/requests" ${route==='requests'?'aria-current="page"':''}>${T('طلباتي','My requests')} (${reqs})</a>`:''}
  ${role==='admin'||role==='reviewer'?`<a href="#/console">${T('لوحة المراجعة','Review console')}</a>`:''}</nav>
  <div class="tools"><button class="btn ghost sm" data-lang>${T('English','العربية')}</button>
  <a class="btn sm" href="#/login">${role?L({gov:['جهة حكومية','Government'],company:['شركة','Company'],reviewer:['مراجِع','Reviewer'],admin:['المركز','ECRAI']}[role]):T('دخول','Sign in')}</a>
  <button class="btn ghost sm menu-btn" data-menu aria-label="${T('القائمة','Menu')}">☰</button></div></div></header></div>`;
  $('#foot').innerHTML=`<footer class="site"><div class="wrap cols"><div><h4>${T('المركز المصري للذكاء الاصطناعي المسؤول','Egyptian Center for Responsible AI')}</h4>
  <p class="small">${T('الذراع التنفيذي للمجلس الوطني للذكاء الاصطناعي والحوسبة الكمية والتكنولوجيات البازغة، ضمن وزارة الاتصالات وتكنولوجيا المعلومات.','The executive arm of the National Council for AI, Quantum Computing and Emerging Technologies, under MCIT.')}</p></div>
  <div><h4>${T('الخدمات','Services')}</h4><a href="#/procurement">${T('طلبات الشراء','Procurement')}</a><a href="#/sandbox/ind">${T('البيئة التجريبية','Sandbox')}</a><a href="#/playbook">AI Playbook</a><a href="#/strategy">${T('متابعة الاستراتيجية','Strategy follow-up')}</a></div>
  <div><h4>${T('الثقة والشفافية','Trust')}</h4><a href="#/verify">${T('التحقق من شهادة','Verify a certificate')}</a><a href="#/service/report">${T('الإبلاغ عن خطر','Report a risk')}</a><a href="#/resources">${T('المصادر','Resources')}</a></div>
  <div><h4>${T('روابط','Links')}</h4><a href="https://ai.gov.eg" target="_blank" rel="noopener">ai.gov.eg</a><a href="#/contact">${T('الأسئلة الشائعة','FAQ')}</a><a href="#/login">${T('إعادة ضبط العرض','Reset demo')}</a></div></div></footer>`;
}

App.render = function(){
  const [route='',param] = location.hash.replace(/^#\/?/,'').split('/');
  shell(route); document.body.dataset.route=route;
  const page = App.pages[route] || App.pages[''];
  const main=$('#main');
  const out = page(param);
  main.innerHTML = typeof out==='string' ? out : out.html;
  if(out.init) out.init(main);
};

App.start = function(){
  Store.load(); App.lang=Store.get('lang','ar');
  document.addEventListener('click',e=>{
    const t=e.target;
    if(t.closest('[data-lang]')){ App.lang=T('en','ar'); Store.set('lang',App.lang); App.render() }
    else if(t.closest('[data-menu]')) $('#nav').classList.toggle('open');
    else if(t.closest('[data-role]')){ Store.set('role',t.closest('[data-role]').dataset.role); App.render(); toast(T('تم الدخول التجريبي','Signed in to the demo')) }
    else if(t.closest('.skip')){ e.preventDefault(); $('#main').focus() }
  });
  window.addEventListener('hashchange',()=>{App.render(); scrollTo({top:0,behavior:'instant'})});
  App.render();
};
