function appendInvoiceExample(body, language) {
  const arabic = language === 'ar';
  const records = [
    { id: '00073', supplier: 'Demo Medical Supply', date: '2026-04-08', pharmacy: 'Example Pharmacy', file: 'invoice-00073.pdf' },
    { id: 'INV-1042', supplier: 'Sample Medical Supply', date: '2026-03-12', pharmacy: 'Demo Pharmacy', file: 'sample-invoice.pdf' }
  ];
  const section = document.createElement('div');
  section.className = 'sample';
  const add = (tag, text, parent = section) => {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
    return element;
  };
  add('h3', arabic ? 'جرّب البحث عن فاتورة' : 'Try an invoice lookup');
  add('p', arabic ? 'ابحث في فاتورتين افتراضيتين ببيانات مُعدّة مسبقاً. جرّب 00073 أو INV-1042 ثم طابق الرقم مع ملف الفاتورة.' : 'Search two fictional records with prefilled fields. Try 00073 or INV-1042 and compare the number with the PDF.');
  const label = add('label', arabic ? 'البحث في الأرشيف التجريبي' : 'Search the sample archive');
  label.htmlFor = 'invoice-query';
  const input = add('input', '');
  input.id = label.htmlFor;
  input.type = 'search';
  input.dir = 'auto';
  input.placeholder = '00073 / INV-1042';
  const status = add('p', '');
  status.setAttribute('role','status');
  const results = records.map(record => {
    const item = add('div', '');
    const list = add('dl', '', item);
    const fields = [
      [arabic ? 'رقم الفاتورة' : 'Invoice number', record.id],
      [arabic ? 'المورّد' : 'Supplier', record.supplier],
      [arabic ? 'تاريخ الإصدار' : 'Issue date', record.date],
      [arabic ? 'الصيدلية' : 'Pharmacy', record.pharmacy]
    ];
    for (const [name, value] of fields) {
      add('dt', name, list);
      add('dd', value, list).dir = 'ltr';
    }
    const link = add('a', (arabic ? 'فتح الفاتورة ' : 'Open invoice ') + record.id + ' (PDF)', item);
    link.href = record.file;
    link.target = '_blank';
    link.rel = 'noopener';
    return { item, values: fields.map(([,value]) => value.toLowerCase()) };
  });
  function search() {
    const query = input.value.trim().toLowerCase().replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 1632));
    let count = 0;
    for (const { item, values } of results) {
      item.hidden = !values.some(value => value.includes(query));
      if (!item.hidden) count++;
    }
    const messages = arabic ? ['لا توجد فاتورة مطابقة.', 'فاتورة واحدة', 'فاتورتان'] : ['No matching invoice.', '1 invoice', '2 invoices'];
    status.textContent = messages[count];
  }
  input.addEventListener('input', search);
  search();
  body.append(section);
}
