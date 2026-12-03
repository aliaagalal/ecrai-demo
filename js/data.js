/* Content. Every bilingual value is [Arabic, English].
   Official text: ai.gov.eg and the two ECRAI documents. Records marked sample are invented for the demo. */
const DATA = {};

DATA.services = [
 {id:'strategy',code:'ECRAI-STR-01',g:'gov',aud:'gov',href:'#/strategy',who:['ضباط اتصال الوزارات','Ministry liaison officers'],
  name:['متابعة تنفيذ الاستراتيجيات الوطنية','National strategy follow-up'],
  desc:['تحديث مؤشرات مبادرات استراتيجية الذكاء الاصطناعي والحوسبة الكمية ورفع مستندات التحقق الدورية.','Update indicators for the AI and quantum computing strategy initiatives and upload periodic evidence.']},
 {id:'procurement',code:'EGAI-PRC-02',g:'gov',aud:'gov',href:'#/procurement',who:['الجهات الحكومية','Government entities'],
  name:['طلبات شراء وتبني أنظمة الذكاء الاصطناعي','AI procurement and adoption requests'],
  desc:['نموذج من ستة أقسام لتقييم المخاطر والمواصفات الفنية وإصدار شهادة اعتماد الشراء الحكومي.','A six-part form assessing risk and technical specifications, leading to a government procurement certificate.']},
 {id:'audit',code:'E3A-LAB-03',g:'gov',aud:'gov company',href:'#/service/audit',who:['الجهات والشركات','Entities and companies'],
  name:['التدقيق الخوارزمي والاعتماد (E³A Lab)','Algorithmic audit (E³A Lab)'],
  desc:['فحص التحيز والشفافية والمتانة والأمان وتقييم الأثر الأخلاقي.','Testing for bias, transparency, robustness and security, with an ethical impact assessment.']},
 {id:'sandbox-gov',code:'SBX-GOV-04',g:'gov',aud:'gov',href:'#/sandbox/gov',who:['الجهات الإدارية للدولة','State administrative bodies'],
  name:['البيئة التجريبية التنظيمية الحكومية','Government regulatory sandbox'],
  desc:['اختبار الحلول الذكية الحكومية في بيئة معزولة بإشراف تنظيمي مباشر.','Test government AI solutions in an isolated environment under direct regulatory supervision.']},
 {id:'sandbox-ind',code:'SBX-IND-05',g:'gov',aud:'company',href:'#/sandbox/ind',who:['الشركات بكل أحجامها','Companies of all sizes'],
  name:['البيئة التجريبية للابتكار والأعمال','Industry sandbox'],
  desc:['تمكين الشركات من اختبار منتجاتها الذكية وفق المعايير الوطنية قبل الإطلاق التجاري.','Companies test AI products against national standards before commercial launch.']},
 {id:'playbook',code:'PLAY-RSK-06',g:'gov',aud:'gov',href:'#/playbook',who:['الوزارات والهيئات','Ministries and authorities'],
  name:['التقييم الذاتي وجاهزية الجهات (AI Playbook)','Readiness self-assessment (AI Playbook)'],
  desc:['دورة نصف سنوية لقياس نضج الحوكمة المؤسسية وتصنيف المخاطر وإصدار خطط التحسين.','A half-yearly cycle measuring governance maturity, classifying risk and producing improvement plans.']},
 {id:'consult',code:'ECRAI-ADV',g:'gov',aud:'gov company',href:'#/service/consult',who:['الجهات المعنية','Concerned entities'],
  name:['الاستشارات المتخصصة ومراجعة السياسات','Specialist advice and policy review'],
  desc:['استشارات متخصصة ومراجعة سياسات الذكاء الاصطناعي لدى الجهات المعنية.','Specialist consultation and review of AI policies for concerned entities.']},
 {id:'report',code:'TRN-RPT-07',g:'gov',aud:'public gov company',href:'#/service/report',who:['المواطنون والجهات','Citizens and organisations'],
  name:['منصة الشفافية وبلاغات مخاطر الذكاء الاصطناعي','Transparency and AI risk reporting'],
  desc:['قناة رسمية للإبلاغ عن التحيز الخوارزمي أو انتهاك الخصوصية أو التضليل، مع تتبع التذكرة.','An official channel to report algorithmic bias, privacy violations or deception, with ticket tracking.']},
 {id:'compute',code:'RND-GPU-08',g:'rnd',aud:'research company',href:'#/service/compute',who:['الباحثون والشركات الناشئة','Researchers and startups'],
  name:['حجز موارد الحوسبة الفائقة والسحابية','GPU and cloud compute booking'],
  desc:['حجز حصص حوسبة لتدريب النماذج الوطنية والأبحاث المعتمدة.','Book compute quotas to train national models and run approved research.']},
 {id:'data',code:'DAT-EXC-09',g:'rnd',aud:'research gov',href:'#/service/data',who:['الجهات البحثية والحكومية','Research and government bodies'],
  name:['تبادل البيانات القطاعية','Sector data exchange'],
  desc:['آلية محوكمة لتبادل البيانات وفق القانون 151 لسنة 2020 وتقنيات إخفاء الهوية.','Governed data exchange under Law 151 of 2020 with anonymisation.']},
 {id:'accredit',code:'PRO-ACC-10',g:'rnd',aud:'public research',href:'#/service/accredit',who:['الطلاب والمحترفون','Students and professionals'],
  name:['الاعتماد المهني للذكاء الاصطناعي','Professional AI accreditation'],
  desc:['شهادة اعتماد وفق الإطار الوطني للمهارات: الوعي، ممارس، متخصص، محترف.','Certification under the national skills framework: Awareness, Practitioner, Specialist or Professional.']}
];

DATA.risk = [
 {k:['منخفض','Low'],tone:'ok',do:['يمكن المضي مع توثيق النظام ومراجعة دورية.','Proceed with system documentation and periodic review.']},
 {k:['متوسط','Medium'],tone:'warn',do:['شروط شفافية: إعلام المستخدم وإشراف بشري محدد.','Transparency conditions: users are told, and human oversight is defined.']},
 {k:['مرتفع','High'],tone:'bad',do:['مراجعة كاملة قبل الإطلاق، وتقييم أثر، وشروط ملزمة في الشهادة.','Full review before launch, impact assessment and binding certificate conditions.']},
 {k:['غير مقبول (محظور)','Unacceptable (prohibited)'],tone:'bad',do:['لا يُعتمد أي نظام في هذه الفئة.','No system in this class is approved.']}
];
DATA.pillars = [['الحوكمة','Governance'],['التكنولوجيا','Technology'],['البيانات','Data'],['البنية التحتية','Infrastructure'],['النظم البيئية','Ecosystem'],['المهارات وبناء القدرات','Skills and capacity building']];

DATA.certs = [
 {id:'EGAI-PRC-2026-0418',type:'prc',name:['منظومة التشخيص الإشعاعي الذكي','Smart radiology diagnosis system'],holder:['وزارة الصحة والسكان','Ministry of Health and Population'],from:'2026-09-14',to:'2028-09-13',risk:2},
 {id:'EGAI-PRC-2026-0309',type:'prc',name:['منصة التوأم المائي','Water digital twin platform'],holder:['هيئة المجتمعات العمرانية الجديدة','New Urban Communities Authority'],from:'2026-06-02',to:'2028-06-01',risk:1},
 {id:'EGAI-LAB-2026-0112',type:'lab',name:['محلل النتائج المعملية','Lab results analyser'],holder:['شركة النيل للتحليلات الطبية','Nile Medical Analytics'],from:'2026-05-11',to:'2028-05-10',risk:2},
 {id:'EGAI-SBX-2026-0094',type:'sbx',name:['منظومة تحكم روبوتية','Robotic control system'],holder:['شركة دلتا أوتوميشن للروبوتات','Delta Automation Robotics'],from:'2026-04-20',to:'2028-04-19',risk:1},
 {id:'EGAI-PRO-2025-0057',type:'pro',name:['ممارس معتمد','Certified Practitioner'],holder:['متقدم تجريبي','Sample applicant'],from:'2025-02-01',to:'2026-01-31',risk:null}
];
DATA.certType = {prc:['اعتماد مشتريات حكومية','Government procurement'],lab:['تدقيق مختبر E³A','E³A Lab audit'],sbx:['اجتياز البيئة التجريبية','Sandbox pass'],pro:['اعتماد مهني للأفراد','Professional accreditation']};

/* AI Playbook: representative items. The full tool scores 380 points. */
DATA.govSections = [['القيادة والأدوار','Leadership and roles'],['السياسات','Policies'],['جرد الأنظمة وتصنيف المخاطر','AI inventory and risk classification'],['حوكمة البيانات','Data governance'],['الإشراف البشري','Human oversight'],['المراقبة والتدقيق','Monitoring and audit'],['الحوادث والتصعيد','Incidents and escalation']];
DATA.govItems = [
 ['يوجد مسؤول معين عن الذكاء الاصطناعي المسؤول بصلاحيات واضحة','A named responsible AI owner has clear authority'],
 ['سياسة استخدام معتمدة ومعممة على العاملين','An approved usage policy has been circulated to staff'],
 ['سجل محدث بكل أنظمة الذكاء الاصطناعي وفئة خطورتها','An up-to-date register lists every AI system and its risk class'],
 ['تصنيف البيانات وملكيتها موثق لكل نظام','Data classification and ownership are documented per system'],
 ['يمكن لموظف مختص إيقاف أو تجاوز قرار النظام','A qualified person can stop or override the system'],
 ['مراجعة دورية للأداء والتحيز بتقارير محفوظة','Performance and bias are reviewed periodically with records'],
 ['إجراء واضح للإبلاغ عن الحوادث وتصعيدها','A clear procedure exists to report and escalate incidents']
];
DATA.dims = [
 {n:['حوكمة دورة حياة النظام','AI lifecycle governance'],max:274,items:{
   design:[['توثيق الغرض والمستخدمين والفئات المتأثرة','Purpose, users and affected groups are documented'],['تقييم تمثيل بيانات التدريب وتحيزها','Training data representation and bias are assessed'],['تحديد مقاييس القبول قبل التطوير','Acceptance metrics are set before development']],
   pre:[['اختبار الأداء على بيانات مصرية ممثلة','Performance is tested on representative Egyptian data'],['اختبار أمني ومحاولات إساءة الاستخدام','Security and misuse testing is complete'],['خطة تراجع وإيقاف معتمدة','A rollback and shutdown plan is approved']],
   post:[['مراقبة الانحراف في الأداء','Performance drift is monitored'],['قناة تظلم للمتأثرين بالقرارات','Affected people have an appeal channel'],['سجل تدقيق لقرارات النظام','System decisions are kept in an audit log']]}},
 {n:['إشراك الأطراف المعنية','Stakeholder engagement'],max:40,items:[['استشارة المستخدمين والمتأثرين','Users and affected people are consulted'],['نشر معلومات واضحة عن استخدام النظام','Clear information about the system is published']]},
 {n:['الأثر المجتمعي والبيئي','Societal and environmental impact'],max:66,items:[['تقييم الأثر على الفئات الأكثر عرضة','Impact on vulnerable groups is assessed'],['قياس استهلاك الطاقة للحوسبة','Compute energy use is measured']]}
];

/* resources: names only. type, date, title */
DATA.types = {form:['نماذج','Forms'],guide:['مبادئ توجيهية','Guidelines'],policy:['سياسات','Policies'],study:['دراسات','Studies'],charter:['ميثاق','Charter'],strategy:['الاستراتيجية','Strategy'],standard:['المعايير','Standards']};
DATA.resources = [
 ['form','2026-11-23','نموذج طلب الموافقة على نظام ذكاء اصطناعي'],
 ['guide','2026-11-18','الدليل الإرشادي المصري لمشتريات أنظمة الذكاء الاصطناعي'],
 ['policy','2026-11-18','سياسة الاستخدام المسؤول للذكاء الاصطناعي في الجهات الحكومية المصرية'],
 ['guide','2026-03-15','دليل إطار الحوكمة الوطني للذكاء الاصطناعي المصري'],
 ['guide','2026-03-15','المبادئ التوجيهية الوطنية للذكاء الاصطناعي التوليدي'],
 ['guide','2026-03-15','المبادئ التوجيهية الوطنية لذكاء اصطناعي موثوق ومسؤول'],
 ['study','2025-12-24','أطر حوكمة الذكاء الاصطناعي العالمية: دراسة مقارنة'],
 ['charter','2025-09-15','الميثاق المصري للذكاء الاصطناعي المسؤول'],
 ['policy','2025-09-03','سياسة البيانات المفتوحة (إصدار 2025)'],
 ['strategy','2025-01-15','الاستراتيجية الوطنية للذكاء الاصطناعي: الإصدار الثاني (2025 - 2030)'],
 ['strategy','2021-04-25','استراتيجية الذكاء الاصطناعي'],
 ...[
 ['2025','اعتبارات تنظيمية بشأن الذكاء الاصطناعي في مجال الصحة (FG-AI4H)'],['2025','التقرير الفني للفريق المتخصص التابع للاتحاد الدولي للاتصالات (ITU)'],
 ['2025','ISO/IEC 27018: أمن المعلومات وحماية الخصوصية'],['2025','ITU-T F.743.27: متطلبات وإطار عمل منصة المراقبة بالفيديو الذكية'],
 ['2025','الزراعة الرقمية: لمحة عامة عن المعايير'],['2025','تشكيل المعايير الأخلاقية والتنظيمية والتوحيد القياسي في مجال الذكاء الاصطناعي'],
 ['2024','IEEE P3511: إدارة المخاطر لأنظمة الذكاء الاصطناعي التوليدي'],['2024','IEEE 7009-2024: التصميم الآمن من الفشل للأنظمة المستقلة وشبه المستقلة'],
 ['2024','IEEE P7009.1: إدارة السلامة للأنظمة المستقلة'],['2024','سلسلة ISO/IEC 5259: جودة البيانات للتحليلات والتعلم الآلي'],
 ['2024','ISO/IEC TS 8200: الذكاء الاصطناعي، قابلية التحكم في الأنظمة'],['2024','ISO/IEC 29100: تقنيات الأمان، إطار الخصوصية'],
 ['2023','ITU-T Y.3533: الحوسبة السحابية، المتطلبات الوظيفية'],['2023','IEEE P3396: تحديد وتقييم مخاطر الذكاء الاصطناعي وسلامته وموثوقيته'],
 ['2023','ITU-T F.748.22: البنية الوظيفية للأنظمة الذكية الموزعة'],['2023','ISO/IEC 8183: إطار دورة حياة البيانات في الذكاء الاصطناعي'],
 ['2023','ISO/IEC 42001: نظام إدارة الذكاء الاصطناعي'],['2022','IEEE 7001-2022: شفافية الأنظمة المستقلة'],
 ['2022','ITU-T F.742.1: متطلبات أنظمة الفصول الدراسية الذكية'],['2022','ITU-T F.746.15: متطلبات بوابة الشبكة الذكية ذات النطاق العريض'],
 ['2022','ITU-T F.748.21: المتطلبات والإطار العام للأنظمة الذكية الموزعة'],['2022','IEEE 7002-2022: منهجية حماية البيانات'],
 ['2022','ISO/IEC 27001:2022: أنظمة إدارة أمن المعلومات'],['2021','IEEE 7000-2021: معالجة المخاوف الأخلاقية أثناء تصميم الأنظمة'],
 ['2021','ISO/IEC TR 24027:2021: التحيز في أنظمة الذكاء الاصطناعي']
 ].map(([d,t])=>['standard',d,t])
];
