function appendInvoiceExample(body, language) {
  const arabic = language === 'ar';
  const section = document.createElement('section');
  section.className = 'detail sample';
  const add = (tag, text, parent = section) => {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
    return element;
  };
  add('h3', arabic ? 'جرّب البحث عن فاتورة' : 'Try an invoice lookup');
  add('p', arabic ? 'توضح هذه الفاتورة الخيالية الحقول المستخدمة في البحث. القيم معدّة مسبقاً لهذا المثال.' : 'This fictional invoice illustrates how the archive works. Its four fields are prefilled for this example.');
  const fields = [
    [arabic ? 'المورّد' : 'Supplier', 'Sample Medical Supply'],
    [arabic ? 'رقم الفاتورة' : 'Invoice number', 'INV-1042'],
    [arabic ? 'تاريخ الإصدار' : 'Issue date', '2026-03-12'],
    [arabic ? 'الصيدلية' : 'Pharmacy', 'Demo Pharmacy']
  ];
  const list = add('dl', '');
  for (const [label, value] of fields) {
    add('dt', label, list);
    add('dd', value, list).dir = 'ltr';
  }
  const label = add('label', arabic ? 'ابحث في الأرشيف التجريبي' : 'Search the sample archive');
  label.htmlFor = 'invoice-query';
  const input = add('input', '');
  input.id = label.htmlFor;
  input.type = 'search';
  input.placeholder = arabic ? 'مثال: INV-1042' : 'Try INV-1042';
  const status = add('p', '');
  status.setAttribute('role','status');
  const link = add('a', arabic ? 'افتح الفاتورة الأصلية (PDF)' : 'Open original invoice (PDF)');
  link.href = 'sample-invoice.pdf';
  link.target = '_blank';
  link.rel = 'noopener';
  function search() {
    const query = input.value.trim().toLowerCase();
    const match = fields.some(([,value]) => value.toLowerCase().includes(query));
    status.textContent = match ? (arabic ? 'فاتورة واحدة · INV-1042' : '1 invoice · INV-1042') : (arabic ? 'لا توجد فاتورة مطابقة.' : 'No matching invoice.');
    link.hidden = !match;
  }
  input.addEventListener('input', search);
  search();
  body.append(section);
}
