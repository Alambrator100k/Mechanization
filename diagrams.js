(function () {
  var css = '.diagram-fig{margin:1.25rem auto;text-align:center;max-width:100%}' +
    '.diagram-fig img{max-width:100%;height:auto;border:1px solid var(--border-color,#ced4da);border-radius:10px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.08)}' +
    '.diagram-fig figcaption{margin-top:.5rem;font-size:.9em;opacity:.85}' +
    '.diagram-fig .fig-en{direction:ltr;unicode-bidi:embed}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function fig(f, ar, en) {
    var el = document.createElement('figure'); el.className = 'diagram-fig';
    var img = document.createElement('img');
    img.src = 'diagrams/' + f + '.svg'; img.alt = ar; img.loading = 'lazy'; img.decoding = 'async';
    var cap = document.createElement('figcaption');
    cap.appendChild(document.createTextNode(ar + ' '));
    var sp = document.createElement('span'); sp.className = 'fig-en'; sp.textContent = '(' + en + ')';
    cap.appendChild(sp); el.appendChild(img); el.appendChild(cap); return el;
  }
  function h3(sec, txt) {
    var l = sec.querySelectorAll('h3');
    for (var i = 0; i < l.length; i++) if (l[i].textContent.indexOf(txt) !== -1) return l[i];
    return null;
  }
  function put(secId, mode, arg, items) {
    var sec = document.getElementById(secId); if (!sec) return;
    var ref = null, parent = sec;
    if (mode === 'before-h3') ref = h3(sec, arg);
    else if (mode === 'before-speak') ref = sec.querySelector('.speak-btn');
    else if (mode === 'after-p') { var p = sec.querySelector('h2 ~ p'); ref = p ? p.nextSibling : null; }
    items.forEach(function (it) {
      var node;
      if (it.h) { node = document.createElement('h3'); node.textContent = it.h; }
      else node = fig(it[0], it[1], it[2]);
      if (ref && ref.parentNode) ref.parentNode.insertBefore(node, ref); else sec.appendChild(node);
    });
  }
  function run() {
    put('history', 'before-speak', null, [['steam-tractor', 'جرار بخاري من عصر البخار', 'Steam traction engine']]);
    put('classification', 'before-h3', 'الهيكل ونظام الدفع', [['tractor-types', 'أمثلة على فئات الجرارات من الصغير إلى الكبير', 'Tractor classes']]);
    put('classification', 'end', null, [
      ['structure-drive', 'مخطط التصنيف حسب الهيكل ونظام الدفع', 'Structure and drive'],
      { h: 'أنظمة نقل الحركة في الجرار (Transmission Systems)' },
      ['transmission-4wd', 'نظام نقل الحركة في الجرار رباعي العجلات: المحرك ثم الدبرياج ثم صندوق التروس ثم الدفرنس ثم العجلات، مع عمود PTO والمضخة الهيدروليكية', 'Four-wheel tractor transmission'],
      ['transmission-2wd', 'نظام نقل الحركة في الجرار ثنائي العجلات: سير وبكرات ثم صندوق التروس والجنزير ثم المحور', 'Two-wheel tractor transmission']]);
    put('implements', 'before-h3', 'تصنيف المعدات', [['hitching', 'طرق توصيل المعدة بالجرار: قضيب الجر والوصلة الثلاثية وعمود PTO', 'Drawbar, three-point linkage and PTO']]);
    put('implements', 'before-h3', 'أمثلة تفصيلية', [['implements-classification', 'مخطط تصنيف المعدات الزراعية', 'Classification of implements']]);
    put('implements', 'end', null, [
      ['primary-tillage', 'معدات الحراثة الأولية', 'Primary tillage implements'],
      ['secondary-tillage', 'الحراثة الثانوية وتجهيز مهد البذرة', 'Secondary tillage'],
      ['sowing-planting', 'آلات البذر والزراعة', 'Sowing and planting machines'],
      ['crop-care-harvest', 'معدات رعاية المحاصيل والحصاد والعلف', 'Crop care, harvesting and forage machines']]);
    put('field-capacity', 'after-p', null, [['field-capacity-idea', 'فكرة السعة الحقلية: المساحة المنجزة في الساعة = عرض الآلة × السرعة', 'Field capacity: area per hour = W x S']]);
    put('field-capacity', 'end', null, [['worked-example', 'مثال محلول: سعة مشط أقراص مع منحنى السعة الفعلية مقابل السرعة', 'Worked example: disc harrow capacity']]);
    put('matching', 'after-p', null, [['power-flow', 'إلى أين تذهب قدرة الجرار: المحرك 100% ثم PTO حوالي 85-90% ثم قضيب الجر حوالي 75% من PTO', 'Where the tractor power goes']]);
    put('matching', 'end', null, [['select-power-steps', 'خطوات اختيار قدرة الجرار المناسبة للمعدة', 'Steps to select the tractor power']]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
