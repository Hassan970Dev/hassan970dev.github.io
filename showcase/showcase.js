const caseRoot = document.querySelector('#study');
const gallery = document.querySelector('#project-gallery');
const params = new URLSearchParams(location.search);
let locale = (params.get('lang') === 'ar' || (!caseRoot && document.documentElement.lang === 'ar')) ? 'ar' : 'en';
const t = pair => pair[locale === 'ar' ? 1 : 0];
const words = (en, ar) => t([en, ar]);
const localized = href => href + (locale === 'ar' ? (href.includes('?') ? '&' : '?') + 'lang=ar' : '');
const caseUrl = p => localized('case-study.html?project=' + encodeURIComponent(p.id));
const homeUrl = () => localized('index.html') + '#work';
const ids = ['overview','discovery','requirements','design','implementation','visuals','validation','results','roadmap','resources'];
const cardCopy = {
  'gym-management': { status: ['Client project · 2025','مشروع عميل · 2025'], summary: ['A 200-member gym needed to see who had paid without opening each record. I mapped the workflows and coordinated delivery in three months.','احتاج نادٍ رياضي يضم 200 عضو إلى معرفة من سدّد الاشتراك دون فتح كل ملف. رسمتُ مسارات العمل ونسّقتُ التسليم خلال ثلاثة أشهر.'], panel: 'gym' },
  wathiqa: { status: ['Client project · Tested prototype','مشروع لعميل · نموذج أولي مختبَر'], summary: ['A pharmacy needed to retrieve original invoices by supplier or invoice number. I mapped the workflow and tested three solutions against the client’s requirements.','احتاجت صيدلية إلى استرجاع الفواتير الأصلية باسم المورّد أو رقم الفاتورة. رسمتُ مخطط سير العمل واختبرتُ ثلاثة حلول وفق متطلبات العميل.'], panel: 'invoice' },
  afterimage: { status: ['Local implementation · 2026','تنفيذ محلي · 2026'], summary: ['Follow a bilingual quote request from package selection to review.','تتبّع طلب عرض سعر باللغتين من اختيار الباقة إلى مراجعة الطلب.'], panel: 'service' },
  'evaluation-studio': { status: ['Concept design · 2026','تصميم مفاهيمي · 2026'], summary: ['Compare two answers against one rubric and explain the choice.','قارن إجابتين بمعايير موحّدة ووضّح سبب الاختيار.'], panel: 'evaluation' }
};
const cardArrow = '<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>';
function cardPreview(panel) {
  if (panel === 'gym') return `<div class="project-preview project-preview--dark"><p class="preview-label">${words('Reconstructed view · fictional data','تصوّر توضيحي · بيانات خيالية')}</p><table class="preview-members"><caption>${words('Member list','قائمة الأعضاء')}</caption><tbody><tr><th scope="row">${words('Member A','العضو أ')}</th><td><span class="payment-state payment-state--paid">${words('Paid','مدفوع')}</span></td></tr><tr><th scope="row">${words('Member B','العضو ب')}</th><td><span class="payment-state payment-state--unpaid">${words('Unpaid','غير مدفوع')}</span></td></tr></tbody></table></div>`;
  if (panel === 'invoice') return `<div class="project-preview project-preview--invoice"><p class="preview-label">${words('Illustrative UI · synthetic data','واجهة توضيحية · بيانات خيالية')}</p><div class="preview-search"><p>${words('Search:','بحث:')} <bdi>00073</bdi></p><p><bdi>00073</bdi> <span>· ${words('One result','نتيجة واحدة')}</span></p></div></div>`;
  if (panel === 'service') return `<div class="project-preview service-preview">
    <p class="preview-label">${words('Quote request workflow','مسار طلب عرض السعر')}</p>
    <ol class="service-steps"><li>${words('Package','الباقة')}</li><li>${words('Brief','الملخّص')}</li><li>${words('Quote request','طلب عرض سعر')}</li></ol>
  </div>`;
  if (panel === 'evaluation') return `<div class="project-preview project-preview--dark"><p class="preview-label">${words('Concept diagram','مخطط مفاهيمي')}</p><ol class="preview-evaluation"><li>${words('Answers A / B','الإجابتان أ / ب')}</li><li>${words('Rubric','معايير التقييم')}</li><li>${words('Reasoned choice','اختيار مبرَّر')}</li></ol></div>`;
  return '';
}
function card(p, i) {
  const copy = cardCopy[p.id] ?? { status: p.status, summary: p.description };
  const featured = copy.panel === 'gym';
  const titleId = 'project-card-' + p.id;
  return `<article class="project-card${featured ? ' project-card--featured' : ''}" aria-labelledby="${titleId}"><div class="project-card__text"><p class="project-card__status"><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${t(copy.status)}</p><h3 id="${titleId}">${t(p.title)}</h3><p class="project-card__summary">${t(copy.summary)}</p></div>${cardPreview(copy.panel)}<a class="project-card__link" href="${caseUrl(p)}" aria-label="${words('View case study:','عرض دراسة الحالة:')} ${t(p.title)}">${words('View case study','عرض دراسة الحالة')}${cardArrow}</a></article>`;
}
function drawGallery() {
 locale = document.documentElement.lang;
 const url = new URL(location.href);
 if(locale==='ar')url.searchParams.set('lang','ar');
 else url.searchParams.delete('lang');
 if(url.href!==location.href)history.replaceState(null,'',url);
 gallery.innerHTML = projects.map(card).join('');
}
function workflow(p) {
 return `<div class="workflow"><div class="stations">${p.steps.map(([name],i)=>`<button type="button" aria-pressed="${i===0}" data-step="${i}"><small>${String(i+1).padStart(2,'0')}</small>${t(name)}</button>`).join('')}</div><p class="step-note" aria-live="polite">${t(p.steps[0][1])}</p></div>`;
}
function discovery(p) {
 const before = p.id === 'wathiqa' ? words('Look through filed invoices','تصفّح الفواتير المحفوظة') : words('Review each answer in isolation','مراجعة كل إجابة بمعزل عن الأخرى');
 const after = p.id === 'wathiqa' ? words('Search by field and open the original','البحث بالحقل وفتح الأصل') : words('Compare answers against shared criteria','مقارنة الإجابات وفق معايير مشتركة');
 return `<div class="comparison"><div><small>${words('Starting point','نقطة البداية')}</small><strong>${before}</strong></div><div><small>${t(p.status)}</small><strong>${after}</strong></div></div>`;
}
function galleryAssets(p) {
 if(!p.screenshots?.length)return '';
 return p.screenshots.map(asset=>`<figure><a href="${asset.src}"><img loading="lazy" src="${asset.src}" alt="${t(asset.alt)}"></a><figcaption>${t(asset.caption)}</figcaption></figure>`).join('');
}
function criteriaList(rows) {
 return '<dl class="gym-test">' + rows.map(([label,detail])=>
   `<div><dt>${label}</dt><dd>${detail}</dd></div>`).join('') + '</dl>';
}
function gymChapters(p) {
 const cards = p.steps.map(([name,note]) => `<li><strong>${t(name)}</strong><span>${t(note)}</span></li>`).join('');
 const payment = [
   [words('User story','قصة المستخدم'),words('As a staff member, I want to see payment status beside each name so I can identify unpaid memberships from the list.','بصفتي موظفاً، أريد رؤية حالة الدفع بجوار كل اسم لأتمكّن من تحديد الاشتراكات غير المدفوعة من القائمة.')],
   [words('Given','المعطيات'),words('Member A has paid the membership fee. Member B has an unpaid fee.','سدّد العضو أ رسوم الاشتراك، ولا تزال رسوم العضو ب غير مدفوعة.')],
   [words('When','الإجراء'),words('A staff member opens the member list.','يفتح الموظف قائمة الأعضاء.')],
   [words('Expected result','النتيجة المتوقعة'),words('Both rows show their respective payment status without opening either member’s record.','تظهر حالة الدفع الصحيحة في صفّ كل عضو دون الحاجة إلى فتح ملفه.')]
 ];
 const example = [
   [words('Scenario','السيناريو'),words('A staff member tries to record attendance for a member whose membership has expired.','يحاول موظف تسجيل حضور عضو انتهى اشتراكه.')],
   [words('Example rule','قاعدة العمل المقترحة'),words('Only active memberships can be used to record attendance.','لا يُسجَّل الحضور إلا إذا كانت العضوية سارية.')],
   [words('Expected result','النتيجة المتوقعة'),words('No attendance entry is created. The system explains that the membership has expired. With an active membership, the same action records one entry.','لا يُنشأ سجل حضور، ويوضّح النظام أن العضوية منتهية. عند تكرار الإجراء بعضوية سارية، يُنشأ سجل حضور واحد.')]
 ];
 return [
   ['overview',['Project scope','نطاق المشروع'],`<p>${words('The gym needed to manage memberships, attendance and payments. Staff had difficulty identifying who had paid. I documented a requirement to show payment status in the member list and mapped the related workflows for the developers.','احتاج النادي إلى إدارة العضويات والحضور والمدفوعات. واجه الموظفون صعوبة في معرفة من سدّد الرسوم. وثّقتُ متطلب إظهار حالة الدفع في قائمة الأعضاء ورسمتُ مسارات العمل لفريق التطوير.')}</p>`],
   ['visuals',['Delivery workflow','مسار التسليم'],`<ol class="gym-flow">${cards}</ol>`],
   ['validation',['Payment status in the member list','حالة الدفع في قائمة الأعضاء'],`
     <p class="gym-note">${words('Reconstructed user story and acceptance criteria using fictional members.','إعادة صياغة لقصة المستخدم ومعايير القبول بأسماء افتراضية.')}</p>
     <div class="gym-sandbox">
       ${cardPreview('gym')}
       <p>${words('Try the acceptance test. Record a payment for Member B and check which row changes.','جرّب اختبار القبول. سجّل دفعة للعضو ب وتحقّق من الصف الذي يتغيّر.')}</p>
       <button type="button" id="record-payment">${words('Record payment for B','تسجيل دفعة للعضو ب')}</button>
       <p id="payment-result" role="status"></p>
     </div>
     ${criteriaList(payment)}
     <details><summary>${words('Another example • Expired membership','مثال آخر • انتهاء العضوية')}</summary>${criteriaList(example)}</details>
     <p>${words('These examples describe expected behavior. The original client test records are private.','توضّح الأمثلة السلوك المتوقع. سجلات اختبار العميل خاصة.')}</p>`]

 ];
}
function studyChapters(p) {
 if (p.id === 'gym-management') return gymChapters(p);
 const sections = p.chapters || sectionNames.map((name,i) =>
   [ids[i], name, i === 6 ? p.evidence : p.sections[i]]);
 return sections.map(([id, name, copy]) => {
   if (p.id === 'wathiqa' && id === 'design') name = ['Solution design and selection','تصميم الحل واختياره'];
   if (p.id === 'wathiqa' && id === 'visuals') name = ['Workflow diagram and invoice lookup','مخطط سير العمل والبحث عن الفواتير'];
   let html = `<p>${t(copy)}</p>`;
   if (id === 'overview') html += `<p><b>${words('My role','دوري')}</b> · ${t(p.role)}</p>`;
   if (id === 'discovery') html += discovery(p);
   if (id === 'visuals') html += workflow(p) + galleryAssets(p);
   if (id === 'design' && p.id === 'wathiqa') {
     html += `<ol class="gym-flow">
       <li><strong>${words('Original invoice','الفاتورة الأصلية')}</strong><span>${words('Keep the source document for review.','يُحفظ الأصل للمراجعة.')}</span></li>
       <li><strong>${words('Gemini extraction','استخراج البيانات عبر Gemini')}</strong><span>${words('Read the supplier, pharmacy, date and invoice number.','تُستخرج أسماء المورّد والصيدلية والتاريخ ورقم الفاتورة.')}</span></li>
       <li><strong>${words('Searchable archive','أرشيف قابل للبحث')}</strong><span>${words('Link the identifying fields to the original PDF.','تُربط الحقول بملف PDF الأصلي.')}</span></li>
     </ol><p>${words('I documented rules for ambiguous values and recognition failures. A useful review check is to compare uncertain digits with the original before accepting a record.','وثّقتُ قواعد للقيم الملتبسة وإخفاقات التعرّف. من المفيد مطابقة الأرقام غير الواضحة مع الأصل قبل اعتماد السجل.')}</p>`;
   }
   if (id === 'resources') {
     if (p.sample) html += `<a class="study-link" href="${p.sample}">${words('Open sample invoice (PDF)','افتح الفاتورة التجريبية (PDF)')}</a>`;
     if (p.repositoryUrl) html += `<a class="study-link" href="${p.repositoryUrl}">${words('Repository','المستودع')}</a>`;
     if (p.demoUrl) html += `<a class="study-link" href="${p.demoUrl}">${words('Live demo','العرض التجريبي')}</a>`;
   }
   return [id, name, html];
 });
}
function renderStudy() {
 const p = projects.find(project=>project.id===params.get('project'));
 const main = caseRoot;
 document.documentElement.lang=locale;
 document.documentElement.dir=locale==='ar'?'rtl':'ltr';
 const back = document.querySelector('#back');
 back.href=homeUrl(); back.textContent=words('All projects','كل المشاريع');
 const toggle=document.querySelector('#case-language');
 toggle.textContent=words('العربية','English'); toggle.lang=locale==='ar'?'en':'ar';
 document.querySelector('.jump').textContent=words('Skip to case study','انتقل إلى دراسة الحالة');
 if(!p){main.innerHTML='<h1>'+words('Project unavailable','المشروع غير متاح')+'</h1>';return}
 document.title = t(p.title) + ' | ' + words('Hassan Lafta','حسن لفتة');
 document.querySelector('.study-bar span').textContent = words('Hassan Lafta','حسن لفتة');
 document.querySelector('meta[name="description"]').content = t(p.description);
 document.querySelector('meta[property="og:title"]').content = document.title;
 document.querySelector('meta[property="og:description"]').content = t(p.description);
 const retrospective = p.id === 'gym-management';
 const chapters = studyChapters(p);
 const toc = chapters.map(([id,s],i)=>`<a href="#${id}"><small>${String(i+1).padStart(2,'0')}</small> ${t(s)}</a>`).join('');
 const index=projects.indexOf(p);
 const neighbor=(offset,label)=>`<a href="${caseUrl(projects[(index+offset+projects.length)%projects.length])}"><small>${label}</small>${t(projects[(index+offset+projects.length)%projects.length].title)}</a>`;
 main.innerHTML=`<header class="study-hero"><p class="category">${t(p.category)}</p><span class="state">${t(p.status)}${retrospective?' · 2025':' · 2026'}</span><h1>${t(p.title)}</h1><p class="deck">${retrospective?t(p.role):t(p.description)}</p></header><div class="study-layout"><details class="contents" open><summary>${words('In this case study','محتويات الدراسة')}</summary><nav>${toc}</nav></details><div class="chapters">${chapters.map(([id,s,copy],i)=>`<section id="${id}"><span class="chapter-num">${String(i+1).padStart(2,'0')}</span><h2>${t(s)}</h2>${copy}</section>`).join('')}</div></div><nav class="neighbors">${neighbor(-1,words('Previous project','المشروع السابق'))}<a href="${homeUrl()}">${words('All projects','كل المشاريع')}</a>${neighbor(1,words('Next project','المشروع التالي'))}</nav>`;
 const contents=main.querySelector('.contents');
 if(matchMedia('(max-width:720px)').matches)contents.open=false;
 main.querySelectorAll('[data-step]').forEach((button,i)=>button.onclick=()=>{
   main.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   main.querySelector('.step-note').textContent=t(p.steps[i][1]);
 });
 const pay = main.querySelector('#record-payment');
 if(pay){
   const state=main.querySelector('.gym-sandbox tr:last-child .payment-state');
   const result=main.querySelector('#payment-result');
   let paid=false;
   pay.addEventListener('click',()=>{
     paid=!paid;
     state.classList.toggle('payment-state--paid',paid);
     state.classList.toggle('payment-state--unpaid',!paid);
     state.textContent=paid?words('Paid','مدفوع'):words('Unpaid','غير مدفوع');
     pay.textContent=paid?words('Reset example','إعادة المثال'):words('Record payment for B','تسجيل دفعة للعضو ب');
     result.textContent=paid?words('Only B changed to Paid. A is still Paid.','تغيّرت حالة العضو ب فقط إلى مدفوع. بقيت حالة العضو أ كما هي.'):words('Example reset. B is unpaid again.','تمت إعادة المثال. حالة العضو ب غير مدفوع مجدداً.');
   });
 }
 if(p.sample)appendInvoiceExample(main.querySelector('#visuals'),locale);
}
if(gallery){
 drawGallery();
 new MutationObserver(drawGallery).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
if(caseRoot){
 renderStudy();
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
 document.querySelector('#case-language').onclick=()=>{
   locale=locale==='en'?'ar':'en';
   const url = new URL(location.href);
   url.searchParams.set('lang',locale);
   history.replaceState(null,'',url);
   renderStudy();
 };
}
