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
  'gym-management': { status: ['Client project · 2025','مشروع عميل · 2025'], summary: ['Staff needed to see who had paid. We put payment status in the member list.','كان من الصعب على موظفي النادي معرفة من دفع اشتراكه. عرضنا حالة الدفع في قائمة الأعضاء.'], panel: 'gym' },
  wathiqa: { status: ['Tested prototype','نموذج أولي مختبَر'], summary: ['Find an archived invoice without losing its leading zeros.','اعثر على الفاتورة المؤرشفة مع الاحتفاظ بالأصفار في بداية رقمها.'], panel: 'invoice' },
  'evaluation-studio': { status: ['Concept design','تصميم مفاهيمي'], summary: ['Compare two answers against one rubric and explain the choice.','قارن إجابتين بمعايير موحّدة ووضّح سبب الاختيار.'], panel: 'evaluation' }
};
const cardArrow = '<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-5-5 5 5-5 5"/></svg>';
function cardPreview(panel) {
  if (panel === 'gym') return `<div class="project-preview project-preview--dark"><p class="preview-label">${words('Reconstructed view · fictional data','إعادة توضيح · بيانات خيالية')}</p><table class="preview-members"><caption>${words('Member list','قائمة الأعضاء')}</caption><tbody><tr><th scope="row">${words('Member A','العضو أ')}</th><td><span class="payment-state payment-state--paid">${words('Paid','مدفوع')}</span></td></tr><tr><th scope="row">${words('Member B','العضو ب')}</th><td><span class="payment-state payment-state--unpaid">${words('Unpaid','غير مدفوع')}</span></td></tr></tbody></table></div>`;
  if (panel === 'invoice') return `<div class="project-preview project-preview--invoice"><p class="preview-label">${words('Illustrative UI · synthetic data','واجهة توضيحية · بيانات خيالية')}</p><div class="preview-search"><p>${words('Search:','بحث:')} <bdi>00073</bdi></p><p><bdi>00073</bdi> <span>· ${words('One result','نتيجة واحدة')}</span></p></div></div>`;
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
 if(!p.screenshots.length)return '';
 return p.screenshots.map(asset=>`<figure><a href="${asset.src}"><img loading="lazy" src="${asset.src}" alt="${t(asset.alt)}"></a><figcaption>${t(asset.caption)}</figcaption></figure>`).join('');
}
function gymChapters(p) {
 const cards = p.steps.map(([name,note]) => `<li><strong>${t(name)}</strong><span>${t(note)}</span></li>`).join('');
 const example = [
   [words('Scenario','السيناريو'),words('A staff member tries to record attendance for a member whose membership has expired.','يحاول موظف تسجيل حضور عضو انتهى اشتراكه.')],
   [words('Example rule','قاعدة العمل المقترحة'),words('Only active memberships can be used to record attendance.','لا يُسجَّل الحضور إلا إذا كانت العضوية سارية.')],
   [words('Expected result','النتيجة المتوقعة'),words('No attendance entry is created. The system explains that the membership has expired. With an active membership, the same action records one entry.','لا يُنشأ سجل حضور، ويوضّح النظام أن العضوية منتهية. عند تكرار الإجراء بعضوية سارية، يُنشأ سجل حضور واحد.')]
 ];
 return [
   ['overview',['Project scope','نطاق المشروع'],`<p>${words('Gym staff had difficulty seeing who had paid their membership fees and who had not. As the Business Analyst, I documented the requirement to show each member’s payment status directly in the member list. I followed implementation and functional testing with the development team through delivery.','كان من الصعب على موظفي النادي معرفة من دفع اشتراكه ومن لم يدفع بعد. بصفتي محلل أعمال، وثّقت متطلب عرض حالة الدفع مباشرةً بقائمة الأعضاء، وتابعت التنفيذ والاختبار الوظيفي مع فريق التطوير حتى التسليم.')}</p><p>${words('The client needed to manage memberships, attendance, and payments. I documented the requirements and mapped the workflows for the development team.','احتاج العميل إلى إدارة العضويات والحضور والمدفوعات. وثّقتُ المتطلبات ورسمتُ مسارات العمل لفريق التطوير.')}</p>`],
   ['visuals',['Delivery workflow','مسار التسليم'],`<ol class="gym-flow">${cards}</ol>`],
   ['validation',['Acceptance test example','مثال لاختبار القبول'],`<p class="gym-note"><strong>${words('Illustrative example, not a project record','مثال توضيحي وليس سجلاً من المشروع')}</strong></p><dl class="gym-test">${example.map(([label,detail])=>'<div><dt>'+label+'</dt><dd>'+detail+'</dd></div>').join('')}</dl><p>${words('No observed result is claimed for this example.','لا تُنسب لهذا المثال نتيجة اختبار فعلية.')}</p>`]
 ];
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
 document.title=t(p.title)+' | Hassan Lafta';
 const retrospective = p.id==='gym-management';
 const chapters = retrospective ? gymChapters(p) : sectionNames.map((name,i)=>[ids[i],name,t(i===6?p.evidence:p.sections[i])]);
 const toc = chapters.map(([id,s],i)=>`<a href="#${id}"><small>${String(i+1).padStart(2,'0')}</small> ${t(s)}</a>`).join('');
 const index=projects.indexOf(p);
 const neighbor=(offset,label)=>`<a href="${caseUrl(projects[(index+offset+projects.length)%projects.length])}"><small>${label}</small>${t(projects[(index+offset+projects.length)%projects.length].title)}</a>`;
 main.innerHTML=`<header class="study-hero"><p class="category">${t(p.category)}</p><span class="state">${t(p.status)}${retrospective?' · 2025':''}</span><h1>${t(p.title)}</h1><p class="deck">${retrospective?t(p.role):t(p.description)}</p></header><div class="study-layout"><details class="contents" open><summary>${words('In this case study','محتويات الدراسة')}</summary><nav>${toc}</nav></details><div class="chapters">${chapters.map(([id,s,copy],i)=>`<section id="${id}"><span class="chapter-num">${String(i+1).padStart(2,'0')}</span><h2>${t(s)}</h2>${retrospective?copy:'<p>'+copy+'</p>'}${i===0&&!retrospective?`<p><b>${words('My role','دوري')}</b> · ${t(p.role)}</p>`:''}${i===1&&!retrospective?discovery(p):''}${i===5?workflow(p)+galleryAssets(p):''}${i===9&&p.sample?`<a class="study-link" href="${p.sample}">${words('Open sample invoice (PDF)','افتح الفاتورة التجريبية (PDF)')}</a>`:''}${i===9?[p.repositoryUrl,p.demoUrl].map((url,j)=>url?`<a class="study-link" href="${url}">${j?words('Live demo','العرض التجريبي'):words('Repository','المستودع')}</a>`:'').join(''):''}</section>`).join('')}</div></div><nav class="neighbors">${neighbor(-1,words('Previous project','المشروع السابق'))}<a href="${homeUrl()}">${words('All projects','كل المشاريع')}</a>${neighbor(1,words('Next project','المشروع التالي'))}</nav>`;
 const contents=main.querySelector('.contents');
 if(matchMedia('(max-width:720px)').matches)contents.open=false;
 main.querySelectorAll('[data-step]').forEach((button,i)=>button.onclick=()=>{
   main.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   main.querySelector('.step-note').textContent=t(p.steps[i][1]);
 });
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
   const url=new URL(location.href);
   url.searchParams.set('lang',locale);history.replaceState(null,'',url);renderStudy();
 };
}
