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
function preview(p) {
 if(p.id==='gym-management')return `<div class="plate review"><span class="plate-caption">${words('Delivery retrospective','مراجعة التسليم')}</span><div class="compare"><strong>${t(p.steps[0][0])}</strong><div>${p.features.map(f=>'<span>'+t(f)+'</span>').join('')}</div><strong>${t(p.steps[4][0])}</strong></div></div>`;
 const invoice = p.id === 'wathiqa';
 return `<div class="plate ${invoice?'paper':'review'}"><span class="plate-caption">${invoice?words('Invoice archive · workflow detail','أرشيف الفواتير · تفاصيل المسار'):words('Evaluation design · concept diagram','تصميم التقييم · مخطط مفاهيمي')}</span>${invoice?
 `<div class="sheet"><small>${words('Sample invoice','فاتورة تجريبية')}</small><strong dir="ltr">INV–1042</strong><i></i><i></i><i></i></div><span class="index-tab">${words('Indexed fields','حقول مفهرسة')} <b>04</b></span>`:
 `<div class="compare"><strong>${words('Shared test case','حالة اختبار مشتركة')}</strong><div><span>${words('Response A','الإجابة أ')}</span><span>${words('Response B','الإجابة ب')}</span></div><strong>${words('One rubric','معايير موحّدة')}</strong></div>`}</div>`;
}
function card(p) {
 return `<article class="exhibit">${preview(p)}<div class="exhibit-copy"><p class="category">${t(p.category)}</p><small class="state">${t(p.status)}</small><h3><a href="${caseUrl(p)}">${t(p.title)}</a></h3><p class="deck">${t(p.description)}</p><dl><dt>${words('Problem','المشكلة')}</dt><dd>${t(p.problem)}</dd><dt>${words('My role','دوري')}</dt><dd>${t(p.role)}</dd></dl><div class="chips">${[...p.technologies,...p.features].map(x=>'<span>'+t(x)+'</span>').join('')}</div><a class="study-link" href="${caseUrl(p)}">${words('View case study','عرض دراسة الحالة')} <span aria-hidden="true">↗</span></a></div></article>`;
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
 const chapters = retrospective ? [
   ['overview',sectionNames[0],t(p.description)],
   ['discovery',sectionNames[1],t(p.problem)],
   ['visuals',['Delivery workflow','مسار التسليم'],workflow(p)]
 ] : sectionNames.map((name,i)=>[ids[i],name,t(i===6?p.evidence:p.sections[i])]);
 const toc = chapters.map(([id,s],i)=>`<a href="#${id}"><small>${String(i+1).padStart(2,'0')}</small> ${t(s)}</a>`).join('');
 const index=projects.indexOf(p);
 const neighbor=(offset,label)=>`<a href="${caseUrl(projects[(index+offset+projects.length)%projects.length])}"><small>${label}</small>${t(projects[(index+offset+projects.length)%projects.length].title)}</a>`;
 main.innerHTML=`<header class="study-hero"><p class="category">${t(p.category)}</p><span class="state">${t(p.status)}</span><h1>${t(p.title)}</h1><p class="deck">${t(p.description)}</p></header><div class="study-layout"><details class="contents" open><summary>${words('In this case study','محتويات الدراسة')}</summary><nav>${toc}</nav></details><div class="chapters">${chapters.map(([id,s,copy],i)=>`<section id="${id}"><span class="chapter-num">${String(i+1).padStart(2,'0')}</span><h2>${t(s)}</h2>${retrospective&&id==='visuals'?copy:'<p>'+copy+'</p>'}${i===0?`<p><b>${words('My role','دوري')}</b> · ${t(p.role)}</p>`:''}${i===1&&!retrospective?discovery(p):''}${i===5?workflow(p)+galleryAssets(p):''}${i===9&&p.sample?`<a class="study-link" href="${p.sample}">${words('Open sample invoice (PDF)','افتح الفاتورة التجريبية (PDF)')}</a>`:''}${i===9?[p.repositoryUrl,p.demoUrl].map((url,j)=>url?`<a class="study-link" href="${url}">${j?words('Live demo','العرض التجريبي'):words('Repository','المستودع')}</a>`:'').join(''):''}</section>`).join('')}</div></div><nav class="neighbors">${neighbor(-1,words('Previous project','المشروع السابق'))}<a href="${homeUrl()}">${words('All projects','كل المشاريع')}</a>${neighbor(1,words('Next project','المشروع التالي'))}</nav>`;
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
