// English and Arabic strings are paired to keep translations beside the evidence.
const sectionNames = [
 ['Overview','نظرة عامة'], ['Problem discovery','اكتشاف المشكلة'], ['Requirements & analysis','المتطلبات والتحليل'],
 ['Solution design','تصميم الحل'], ['Implementation','التنفيذ'], ['Visual showcase','العرض المرئي'],
 ['Testing & validation','الاختبار والتحقق'], ['Results & impact','النتائج والأثر'], ['Future roadmap','الخطوات المقبلة'], ['Project resources','موارد المشروع']
];
const projects = [
 {
  id:'gym-management', title:['Gym Management System','نظام إدارة نادٍ رياضي'],
  category:['Digital product delivery','تسليم المنتجات الرقمية'], status:['Client Project · Retrospective','مشروع عميل · مراجعة بعد التسليم'],
  description:['A delivery retrospective covering memberships, attendance and payments.','مراجعة لتسليم نظام يشمل العضويات والحضور والمدفوعات.'],
  problem:['The client needed to manage memberships, attendance and payments.','احتاج العميل إلى إدارة العضويات والحضور والمدفوعات.'],
  role:['I mapped workflows for a 200-member gym and helped select the developers. We delivered the system in three months.','رسمتُ مسارات العمل لنادٍ يضم 200 عضو وساعدتُ في اختيار المطوّرين. سلّمنا النظام خلال ثلاثة أشهر.'],
  technologies:[], features:[['Memberships','العضويات'],['Attendance','الحضور'],['Payments','المدفوعات']],
  screenshots:[], repositoryUrl:null, demoUrl:null,
  steps:[
   [['Client need','حاجة العميل'],['Manage three areas of gym operations: memberships, attendance and payments.','إدارة ثلاثة جوانب من عمل النادي: العضويات والحضور والمدفوعات.']],
   [['Requirements','المتطلبات'],['I documented the need to see payment status in the member list.','وثّقتُ الحاجة إلى إظهار حالة الدفع في قائمة الأعضاء.']],
   [['Workflow','مسار العمل'],['I mapped the workflows and helped select developers for implementation.','رسمتُ مسارات العمل وساعدتُ في اختيار المطوّرين للتنفيذ.']],
   [['Testing','الاختبار'],['I followed implementation and testing with the developers.','تابعتُ التنفيذ والاختبار مع المطوّرين.']],
   [['Delivery','التسليم'],['I stayed involved through delivery of the system.','واصلتُ متابعة المشروع حتى تسليم النظام.']]
  ]
 },
 {
  id:'wathiqa', title:['Wathiqa | وثيقة','وثيقة | Wathiqa'], category:['Document AI · Software solutions · Workflow automation','ذكاء المستندات · حلول برمجية · أتمتة سير العمل'],
  status:['Client project · Tested prototype','مشروع لعميل · نموذج أولي مختبَر'], description:['A pharmacy needed to find original invoices by supplier or invoice number. I tested three solutions and selected the one that best fit the way staff work.','احتاجت صيدلية إلى استرجاع الفواتير الأصلية باستخدام اسم المورّد أو رقم الفاتورة. اختبرتُ ثلاثة حلول واخترتُ أنسبها لطريقة عمل الموظفين.'],
  problem:['Finding a paper invoice can mean searching through an entire file.','قد يتطلب العثور على فاتورة ورقية تفحّص ملف كامل.'],
  role:['I gathered requirements from the client, designed the solution and drew a workflow diagram covering mobile capture, archiving, search and retrieval.','جمعتُ المتطلبات من العميل، وصمّمتُ الحل ورسمتُ مخططاً يوضّح مراحل تصوير الفاتورة بالهاتف وأرشفتها والبحث عنها واسترجاعها.'],
  technologies:[['Gemini','Gemini'],['PDF','PDF']], features:[['Field extraction','استخراج الحقول'],['Document retrieval','استرجاع المستندات']],
  screenshots:[], repositoryUrl:null, demoUrl:null, sample:'sample-invoice.pdf',
  evidence:['I tested 10 versions against a set of 1,000 invoices and revised extraction rules after reviewing misread names and numbers. Tests also covered archive search and PDF retrieval. The example uses fictional data.','اختبرتُ عشر نسخ على عيّنة من 1,000 فاتورة وعدّلتُ قواعد الاستخراج بعد مراجعة أخطاء قراءة الأسماء والأرقام. شملت الاختبارات البحث واسترجاع ملفات PDF. يستخدم المثال بيانات خيالية.'],
  steps:[
   [['Capture','التقاط'],['Start with the pharmacy invoice. The mobile capture flow keeps the source available for review.','تبدأ العملية بفاتورة الصيدلية. يتيح مسار الالتقاط بالهاتف مراجعة المستند الأصلي.']],
   [['AI extraction','استخراج ذكي'],['Gemini reads the supplier, invoice number, issue date and pharmacy name.','يستخرج Gemini اسم المورّد ورقم الفاتورة وتاريخ الإصدار واسم الصيدلية.']],
   [['Archive','أرشفة'],['Keep the original PDF with the fields that identify it.','يُحفظ ملف PDF الأصلي مع الحقول التي تعرّفه.']],
   [['Search','بحث'],['Look up the invoice using its indexed information.','يُبحث عن الفاتورة باستخدام بياناتها المفهرسة.']],
   [['Retrieve','استرجاع'],['Open the matching source document to check its contents.','يُفتح المستند الأصلي المطابق للتحقق من محتواه.']]
  ],
  sections:[
   ['Pharmacy staff needed to check original invoices without searching through a stack of paper. Wathiqa links each invoice to a searchable record that opens the original PDF.','احتاج موظفو الصيدلية إلى مراجعة الفواتير الأصلية دون تقليب الملفات الورقية. يربط «وثيقة» كل فاتورة بسجل يمكن البحث فيه وفتح ملف الفاتورة الأصلي من خلاله.'],
   ['The client needed staff to find an invoice even when they only knew the supplier or the invoice number. That made the search and retrieval steps as important as taking the photo.','كان على الموظفين العثور على الفاتورة حتى لو لم يعرفوا سوى اسم المورّد أو رقم الفاتورة. لذلك كان البحث عن الأصل واسترجاعه بأهمية تصوير الفاتورة نفسها.'],
   ['The archive needs a searchable identifier, a supplier, a date and a pharmacy name. The original must remain available so a reviewer can check the extracted values. The acceptance criterion is that an invoice saved as 00073 must still display 00073 when retrieved.','يحتاج الأرشيف إلى رقم يمكن البحث به واسم المورّد والتاريخ واسم الصيدلية. ويجب أن يبقى الأصل متاحاً لمراجعة القيم المستخرجة. وفق معيار القبول، عند حفظ الفاتورة بالمعرّف 00073، يجب أن يعيد البحث عن 00073 سجلاً يعرض المعرّف 00073 بأصفاره البادئة دون تحويله إلى 73.'],
   ['I tested three solutions against the client’s requirements and chose the one that best supported invoice retrieval. In the selected design, staff search the extracted fields and open the linked PDF to verify the details.','اختبرتُ ثلاثة حلول وفق متطلبات العميل واخترتُ الحل الأنسب لاسترجاع الفواتير. في التصميم المختار، يبحث الموظف في الحقول المستخرجة ويفتح ملف الفاتورة الأصلي المرتبط بالسجل لمراجعة البيانات.'],
   ['I integrated Gemini into the Arabic mobile prototype to extract the supplier, invoice number, issue date and pharmacy name. I kept the original document available so staff could check uncertain values.','دمجتُ Gemini في النموذج الأولي لتطبيق الهاتف باللغة العربية لاستخراج اسم المورّد ورقم الفاتورة وتاريخ الإصدار واسم الصيدلية. وأبقيتُ المستند الأصلي متاحاً للتحقّق من القيم غير الواضحة.'],
   ['Select a step in the workflow diagram, then search for 00073 in the example below. Check that the result preserves both leading zeros and opens the right invoice.','اختر مرحلة من مخطط سير العمل ثم ابحث عن 00073 في المثال أدناه. تحقّق من ظهور الصفرين في بداية الرقم ومن فتح الفاتورة الصحيحة.'],
   null,
   ['The prototype demonstrated a path from invoice capture to source retrieval. Time savings, field accuracy rates and production-scale performance have not been measured publicly.','أظهر النموذج مساراً من التقاط الفاتورة إلى استرجاع أصلها. لا تتوفر قياسات منشورة لتوفير الوقت أو دقة الحقول أو الأداء على نطاق الإنتاج.'],
   ['Suggested next tests include blurred photos, missing dates and duplicate invoice numbers. Record field-level corrections before estimating extraction accuracy.','تشمل الاختبارات المقترحة صوراً ضبابية وتواريخ مفقودة وأرقام فواتير مكررة. يُقترح توثيق تصحيحات كل حقل قبل تقدير دقة الاستخراج.'],
   ['The lookup above lets you open either fictional invoice. You can also download the original INV-1042 example below.','يمكن فتح كلتا الفاتورتين التوضيحيتين من خلال البحث أعلاه، أو تنزيل مثال INV-1042 أدناه.']
  ]
 },
 {
  id:'afterimage', title:['Afterimage','Afterimage'],
  category:['Digital service ordering','طلب الخدمات الرقمية'],
  status:['Local implementation','تنفيذ محلي'],
  description:['A bilingual journey from comparing creative services to requesting a quote.','مسار باللغتين العربية والإنجليزية يبدأ بمقارنة الخدمات الإبداعية وينتهي بطلب عرض سعر.'],
  role:['I designed the service journey and built a local Python receiver and private inbox for requests.','صمّمتُ مسار الطلب وطوّرتُ آلية محلية لاستقبال الطلبات بلغة Python وصندوقاً خاصاً لمراجعتها.'],
  steps:[
   [['Browse','تصفّح'],['Review creative work to decide which service fits the brief.','يستعرض العميل نماذج الأعمال لاختيار الخدمة المناسبة.']],
   [['Compare','مقارنة'],['Compare packages before selecting a service.','يقارن العميل الباقات قبل اختيار الخدمة.']],
   [['Prepare a brief','إعداد الملخص'],['Describe the work needed for a quote.','يوضّح العميل تفاصيل العمل المطلوب لتقدير التكلفة.']],
   [['Request a quote','طلب عرض سعر'],['The local receiver handles the request for review in a private inbox.','يستقبل النظام المحلي الطلب لمراجعته في صندوق خاص.']]
  ],
  chapters:[
    ['overview',['Service journey','مسار الخدمة'],['A visitor needs to communicate what they want after browsing a service portfolio. I connected package comparison, the project brief and the quote request in a single bilingual flow.','بعد تصفّح الأعمال يحتاج العميل إلى توضيح ما يريده. ربطتُ مقارنة الباقات وكتابة ملخص المشروع وطلب عرض السعر في مسار واحد باللغتين.']],
    ['visuals',['Request workflow','مسار الطلب'],['Select a step to see how a request moves from browsing to review.','اختر خطوة لمعرفة مسار الطلب من التصفّح إلى المراجعة.']],
    ['requirements',['What happens if a request fails?','ماذا يحدث إذا تعذّر إرسال الطلب؟'],['I documented validation, duplicate submissions and recovery after a storage failure. For example, if someone submits a brief twice, the review process needs a way to distinguish a retry from a new request.','وثّقتُ التحقق من البيانات والطلبات المكررة والتعافي بعد تعذّر الحفظ. مثلاً، إذا أرسل العميل الملخص مرتين، ينبغي التمييز بين إعادة المحاولة وطلب جديد.']],
    ['validation',['Verification scope','نطاق التحقق'],['I documented browser test scenarios across five viewport widths. The implementation runs locally. This walkthrough uses no customer submissions.','وثّقتُ سيناريوهات اختبار المتصفح على خمسة عروض للشاشة. يعمل التطبيق محلياً ويعرض هذا الشرح المسار دون استخدام طلبات العملاء.']]
  ]
 },
 {
  id:'evaluation-studio',title:['AI Agent Evaluation Studio','استوديو تقييم وكلاء الذكاء الاصطناعي'],category:['Generative AI · LLM evaluation · Quality assurance','الذكاء الاصطناعي التوليدي · تقييم النماذج · ضمان الجودة'],
  status:['Concept Design','تصميم مفاهيمي'],description:['A bilingual framework for comparing model responses against the same test case.','إطار ثنائي اللغة لمقارنة إجابات النماذج باستخدام حالة اختبار واحدة.'],
  problem:['Unstructured reviews make model responses difficult to compare consistently.','يصعب إجراء مقارنة متسقة بين إجابات النماذج عند غياب مراجعة منظّمة.'],
  role:['Concept development, workflow modeling and evaluation criteria design.','تطوير المفهوم ونمذجة سير العمل وتصميم معايير التقييم.'],
  technologies:[['LLMs (proposed)','نماذج لغوية (مقترحة)']],features:[['Test design','تصميم الاختبارات'],['Human review','مراجعة بشرية']],
  screenshots:[], repositoryUrl:null,demoUrl:null,
  evidence:['The next validation step is to have reviewers apply the same rubric and compare their judgments. Model runs and scoring reliability remain untested.','يتمثل الدليل المتاح في معايير محددة ومسار عمل أولي. لم تُختبر بعد عمليات تشغيل النماذج أو اتفاق المراجعين أو موثوقية الدرجات.'],
  steps:[
   [['Test case','حالة اختبار'],['Specify the task, language and expected response.','تُحدّد المهمة واللغة والإجابة المتوقعة.']],
   [['Model outputs','إجابات النماذج'],['Collect candidate responses to the same prompt for comparison.','تُجمع الإجابات عن الطلب نفسه للمقارنة.']],
   [['Score','تقييم'],['Assess each response against the same six criteria. The numeric scale remains open.','تُراجع كل إجابة وفق المعايير الستة ذاتها. لم يُحدّد مقياس رقمي بعد.']],
   [['Human review','مراجعة بشرية'],['Compare judgments and document where a reviewer disagrees.','تُقارن الأحكام وتُوثّق نقاط اختلاف المراجع.']]
  ],
  sections:[
   ['A system design for reviewers evaluating AI responses in Arabic and English. The current deliverable is the evaluation workflow and its criteria.','تصميم نظام لمراجعي إجابات الذكاء الاصطناعي بالعربية والإنجليزية. المخرج الحالي هو سير التقييم ومعاييره.'],
   ['When reviewers use different prompts or different standards, a difference in score is hard to interpret.','عندما يستخدم المراجعون طلبات أو معايير مختلفة يصعب تفسير الفروق في الدرجات.'],
   ['Each comparison needs a shared test case, expected behavior, language and criteria. Reviewers need to see the candidate outputs together.','تحتاج كل مقارنة إلى حالة اختبار مشتركة وسلوك متوقع ولغة ومعايير. ويحتاج المراجع إلى رؤية الإجابات معاً.'],
   ['The proposed architecture connects a test-case collection to model outputs, an evaluation record and a human review step. Each judgment stays associated with its test case.','يربط التصور المعماري حالات الاختبار بإجابات النماذج ثم بسجل تقييم وخطوة مراجعة بشرية. يرتبط كل حكم بحالة الاختبار الخاصة به.'],
   ['Work to date covers workflow modeling and product planning. Model integrations, data storage and the scoring interface remain proposed.','يشمل العمل الحالي نمذجة سير العمل وتخطيط المنتج. ما زالت تكاملات النماذج وتخزين البيانات وواجهة التقييم مقترحات.'],
   ['Explore the proposed sequence. Its rubric covers accuracy, instruction following, logical consistency, relevance, completeness and language clarity.','استكشف التسلسل المقترح. تشمل معاييره الدقة واتباع التعليمات والاتساق المنطقي والصلة بالمطلوب والاكتمال ووضوح اللغة.'],
   null,
   ['The design gives reviewers a common vocabulary for comparison. No model benchmark or measured quality improvement is available.','يوفر التصميم مفردات مشتركة للمقارنة بين الإجابات. لا تتوفر نتائج معيارية للنماذج أو قياسات لتحسن الجودة.'],
   ['Proposed sequence: define bilingual cases, agree on score anchors, prototype side-by-side comparison and pilot the rubric with human reviewers.','التسلسل المقترح هو إعداد حالات ثنائية اللغة ثم تحديد أوصاف الدرجات وبناء نموذج للمقارنة جنباً إلى جنب وتجربة المعايير مع مراجعين.'],
   ['This case study documents the concept and proposed architecture. The interactive sequence above illustrates the design.','توثّق هذه الدراسة المفهوم والبنية المقترحة. يوضح التسلسل التفاعلي أعلاه خطوات التصميم.']
  ]
 }
];
