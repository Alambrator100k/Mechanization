/* ==========================================================================
   منصة الميكنة الزراعية — درس «مراجعة الفاينل»
   بنك أسئلة الفاينل الرسمي (BATU — أ.د. هاني مهنا ود. أحمد السرجاني)
   قسم الميكنة والتريلات فقط: اختيار 1–30 · صح/خطأ 1–14 · مسائل السعة · الرسم · المقالي 4–14
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Section 1A: اختيار من متعدد 1–30 ---------- */
  var MCQ = [
    { n: 1, t: 'المفاهيم والأهمية', l: 1,
      en: 'Agricultural mechanization is defined as the design, manufacture, and application of tools and _____ to agriculture.',
      ar: 'الميكنة الزراعية بتتعرف بأنها تصميم وصنع وتطبيق الأدوات و_____ في الزراعة.',
      o: [['a', 'chemical fertilizers', 'الأسمدة الكيماوية'],
          ['b', 'mechanical power sources', 'مصادر الطاقة الميكانيكية'],
          ['c', 'manual hand hoes only', 'الكرافي اليدوي بس'],
          ['d', 'irrigation canals', 'ترع الري']],
      a: 'b',
      why: 'ده نص تعريف المحاضرة بالحرف: تصميم وصنع وتطبيق الأدوات <b>ومصادر الطاقة الميكانيكية</b> في الزراعة، عشان تستبدل الطاقة البشرية والحيوانية المحدودة. يعني الميكنة = أداة + مصدر قدرة ميكانيكي، مش أداة لوحدها.',
      w: { a: 'الأسمدة الكيماوية مدخل إنتاج كيماوي، مالهاش علاقة بتعريف الميكنة (اللي بيتكلم عن أدوات وقدرة).',
           c: 'الكرافي اليدوي هو صورة بدائية للعمل اليدوي، والتعريف بيركّز على استبدال الطاقة البشرية، مش استخدامها.',
           d: 'ترع الري منشآت مياه وري، مش أدوات ميكنة ولا مصدر قدرة.' },
      k: 'Mechanization = design, manufacture & application of tools + mechanical power sources' },

    { n: 2, t: 'المفاهيم والأهمية', l: 1,
      en: 'Which of the following is a primary objective of farm mechanization?',
      ar: 'إيه الهدف الأساسي من الميكنة الزراعية؟',
      o: [['a', 'Increasing drudgery of farm work', 'زيادة الشقاء في العمل الزراعي'],
          ['b', 'Reducing worker productivity', 'تقليل إنتاجية العامل'],
          ['c', 'Increasing timeliness and quality of farm work', 'زيادة توقيت إتمام العمليات وجودة العمل الزراعي'],
          ['d', 'Eliminating all soil tillage', 'إلغاء كل حرث التربة']],
      a: 'c',
      why: 'من أهداف الميكنة المنصوص عليها: <b>زيادة التوقيت (Timeliness) والجودة</b>، وإتمام العمليات (إعداد الأرض، الزراعة، الحصاد، الدراس) في وقتها المناسب، مع رفع الإنتاجية لكل عامل ولكل وحدة مساحة وتقليل الشقاء.',
      w: { a: 'زيادة الشقاء (Drudgery) عكس الهدف تمامًا؛ الميكنة بتشيل الشقاء مش بتزوده.',
           b: 'تقليل إنتاجية العامل عكس الهدف؛ الهدف رفع الإنتاجية لكل عامل.',
           d: 'إلغاء الحرث كله غير واقعي وغير مطلوب؛ الحرث عملية أساسية لإعداد مهد البذرة.' },
      k: 'Objectives: productivity · timeliness & quality · less drudgery · supplement labor' },

    { n: 3, t: 'المفاهيم والأهمية', l: 1,
      en: 'Which factor makes mechanization critical in the modern agricultural sector?',
      ar: 'إيه العامل اللي بيخلي الميكنة ضرورة في القطاع الزراعي الحديث؟',
      o: [['a', 'Surplus of young rural labor', 'زيادة في العمالة الريفية الشابة'],
          ['b', 'Rural-urban migration and labor shortages', 'الهجرة من الريف للمدن ونقص العمالة'],
          ['c', 'Decreasing global population', 'انخفاض سكان العالم'],
          ['d', 'Low production labor cost', 'انخفاض تكلفة العمالة']],
      a: 'b',
      why: 'أهم سبب: <b>الهجرة من الريف للمدن</b> اللي عملت <b>نقص عمالة</b>، ومعاها شيخوخة اللي فاضل في الزراعة، وزيادة الأفواه اللي لازم تتغذى مقابل قلة المنتجين، وارتفاع تكلفة العمالة، وإن الإنسان كوحدة طاقة غير كفء.',
      w: { a: 'مفيش فائض عمالة شابة؛ العكس هو الحاصل (نقص وهجرة).',
           c: 'سكان العالم بيزيدوا مش بيقلوا، وده بيزود الضغط على الإنتاج.',
           d: 'تكلفة العمالة مرتفعة، وده في حد ذاته سبب للميكنة.' },
      k: 'Rural-urban migration · labor shortage · aging farmers' },

    { n: 4, t: 'المفاهيم والأهمية', l: 1,
      en: 'Which of the following is listed as a disadvantage of improperly managed farm machinery?',
      ar: 'إيه اللي بيتحسب من عيوب استخدام الآلات الزراعية بسوء إدارة؟',
      o: [['a', 'Better timeliness of planting', 'تحسين توقيت الزراعة'],
          ['b', 'Reduced worker fatigue', 'تقليل إجهاد العامل'],
          ['c', 'Soil compaction and hard pan formation', 'انضغاط التربة وتكوين الطبقة الصلبة (Hard pan)'],
          ['d', 'Higher productivity per land unit', 'إنتاجية أعلى لوحدة المساحة']],
      a: 'c',
      why: 'عيوب الآلات في المحاضرة: <b>انضغاط التربة</b>، <b>تكوين Hard pan</b>، فقدان بنية التربة الطبيعية، واحتمال انخفاض الإنتاجية والجودة لو المعدات اتساء استخدامها.',
      w: { a: 'تحسين التوقيت ميزة من مزايا الميكنة، مش عيب.',
           b: 'تقليل إجهاد العامل هدف وميزة (تقليل الشقاء).',
           d: 'زيادة الإنتاجية لكل وحدة مساحة هدف، والعيب هو العكس لو الإدارة سيئة.' },
      k: 'Disadvantages: soil compaction · hard pan · loss of structure' },

    { n: 5, t: 'تاريخ الجرارات', l: 2,
      en: 'Who built the first traction steam engine in 1859?',
      ar: 'مين اللي بنى أول محرك جر بخاري (Traction engine) سنة 1859؟',
      o: [['a', 'Henry Ford', 'هنري فورد'],
          ['b', 'Thomas Aveling', 'توماس أيفلين'],
          ['c', 'John Froelich', 'جون فروليش'],
          ['d', 'Dan Albone', 'دام ألبون']],
      a: 'b',
      why: 'في عصر البخار: تريڤيثيك عمل محرك حبوب محمول سنة 1812 بيدير ماكينات الدراس بالسيور، وبعدها سنة <b>1859</b> بنى <b>توماس أيفلين</b> أول محرك جر بخاري.',
      w: { a: 'هنري فورد صاحب جرار فوردسون سنة 1917 (عصر الانتشار التجاري)، مش محرك البخار.',
           c: 'جون فروليش بنى أول جرار بنزين في أمريكا سنة 1892، أي بعد البخار بـ 33 سنة.',
           d: 'دام ألبون صمم محرك إيفل الزراعي في بريطانيا سنة 1901.' },
      k: 'Steam Era: Trevithick 1812 → Aveling 1859 (first traction engine)' },

    { n: 6, t: 'تاريخ الجرارات', l: 2,
      en: 'Who built the first US gasoline-powered tractor in 1892?',
      ar: 'مين اللي بنى أول جرار يعمل بالبنزين في أمريكا سنة 1892؟',
      o: [['a', 'Thomas Aveling', 'توماس أيفلين'],
          ['b', 'Richard Trevithick', 'ريتشارد تريڤيثيك'],
          ['c', 'John Froelich', 'جون فروليش'],
          ['d', 'Dan Albone', 'دام ألبون']],
      a: 'c',
      why: '<b>جون فروليش</b> بنى أول جرار بنزين في الولايات المتحدة سنة <b>1892</b> — دي بداية طفرة محركات البنزين.',
      w: { a: 'أيفلين بتاع محرك الجر البخاري 1859.',
           b: 'تريڤيثيك بتاع محرك الحبوب المحمول 1812.',
           d: 'ألبون بتاع محرك إيفل الزراعي في بريطانيا 1901 (بعد فروليش).' },
      k: 'Gasoline Breakthrough: Froelich 1892 (USA)' },

    { n: 7, t: 'تاريخ الجرارات', l: 2,
      en: 'Who introduced the Fordson tractor in 1917, capturing 77% of the US market by 1923?',
      ar: 'مين اللي قدّم جرار فوردسون سنة 1917، واللي وصل لحصة 77% من السوق الأمريكي بحلول 1923؟',
      o: [['a', 'Henry Ford', 'هنري فورد'],
          ['b', 'Dan Albone', 'دام ألبون'],
          ['c', 'John Froelich', 'جون فروليش'],
          ['d', 'Thomas Aveling', 'توماس أيفلين']],
      a: 'a',
      why: '<b>هنري فورد</b> عمل ثورة في عصر الانتشار التجاري (Mass Market) بجرار <b>فوردسون 1917</b>، واللي استحوذ لوحده على <b>77%</b> من سوق الجرارات الأمريكي بحلول <b>1923</b>.',
      w: { b: 'ألبون عمل محرك إيفل 1901 في بريطانيا، مش فوردسون.',
           c: 'فروليش عمل أول جرار بنزين 1892، قبل فوردسون بـ 25 سنة.',
           d: 'أيفلين بتاع محرك البخار 1859.' },
      k: 'Mass Market: Fordson 1917 → 77% of US market by 1923' },

    { n: 8, t: 'تاريخ الجرارات', l: 2,
      en: 'What successful British tractor was designed by Dan Albone in 1901?',
      ar: 'إيه الجرار البريطاني الناجح اللي صممه دام ألبون سنة 1901؟',
      o: [['a', 'Fordson Model F', 'فوردسون موديل F'],
          ['b', 'Ivel Agricultural Motor', 'محرك إيفل الزراعي'],
          ['c', 'Trevithick Barn Engine', 'محرك تريڤيثيك'],
          ['d', 'Aveling Traction Engine', 'محرك الجر بتاع أيفلين']],
      a: 'b',
      why: '<b>دام ألبون</b> صمم <b>Ivel Agricultural Motor</b> سنة <b>1901</b> في بريطانيا، وكان من أنجح الجرارات في بداية عصر البنزين.',
      w: { a: 'فوردسون موديل F جرار هنري فورد الأمريكي 1917.',
           c: 'محرك تريڤيثيك محرك حبوب محمول 1812، مش جرار جر.',
           d: 'محرك أيفلين البخاري 1859، مش تصميم ألبون.' },
      k: 'Dan Albone → Ivel Agricultural Motor (Britain, 1901)' },

    { n: 9, t: 'تصنيف الجرارات', l: 3,
      en: 'A garden or single-wheel tractor typically has an engine power rating of:',
      ar: 'الجرار الحديقة (Garden) أو أحادي العجلة قدرة محركه عادةً:',
      o: [['a', '1–20 HP', '1–20 حصان'],
          ['b', '45–140 HP', '45–140 حصان'],
          ['c', '75+ HP', 'أكتر من 75 حصان'],
          ['d', '200–400 HP', '200–400 حصان']],
      a: 'a',
      why: 'الجرار الحديقة جرار صغير خفيف للجز والحرث الخفيف والنقل، فقدرته <b>1–20 حصان</b> بس.',
      w: { b: '45–140 حصان ده نطاق الجرارات القياسية/الزراعية المتوسطة، مش الحديقة.',
           c: '75+ حصان جرار كبير، مش جرار حديقة.',
           d: '200–400 حصان جرارات ثقيلة جدًا للحرث العميق، مالهاش علاقة بالحديقة.' },
      k: 'Garden tractor: 1–20 hp' },

    { n: 10, t: 'تصنيف الجرارات', l: 3,
      en: 'A four-wheel tractor with a power rating below 32 hp is classified as a:',
      ar: 'جرار رباعي العجلات قدرته أقل من 32 حصان يتصنف:',
      o: [['a', 'Compact tractor', 'جرار مدمج (Compact)'],
          ['b', 'Standard light tractor', 'جرار قياسي خفيف'],
          ['c', 'Standard medium tractor', 'جرار قياسي متوسط'],
          ['d', 'Standard heavy tractor', 'جرار قياسي ثقيل']],
      a: 'a',
      why: 'في تصنيف المحاضرة الرابعة: <b>Compact أقل من 32 حصان</b>، وبعده القياسي الخفيف من 32 لـ 49 حصان.',
      w: { b: 'القياسي الخفيف (Standard light) يبدأ من 32 حصان، مش أقل منها.',
           c: 'القياسي المتوسط أعلى بكتير (حوالي 70–89 حصان).',
           d: 'القياسي الثقيل 90 حصان وأكتر.' },
      k: 'Compact < 32 hp' },

    { n: 11, t: 'تصنيف الجرارات', l: 3,
      en: 'Which four-wheel tractor category has an engine power rating of 90 hp and above?',
      ar: 'أنهي فئة من الجرارات الرباعية العجلات قدرتها 90 حصان وأكتر؟',
      o: [['a', 'Standard light', 'قياسي خفيف'],
          ['b', 'Standard light-medium', 'قياسي خفيف-متوسط'],
          ['c', 'Standard medium', 'قياسي متوسط'],
          ['d', 'Standard heavy', 'قياسي ثقيل']],
      a: 'd',
      why: 'الفئة الأعلى في تصنيف المحاضرة 4 هي <b>Standard heavy: 90 حصان وأكتر</b> — للحرث العميق والمعدات الثقيلة.',
      w: { a: 'الخفيف 32–49 حصان.',
           b: 'الخفيف-المتوسط 50–69 حصان.',
           c: 'المتوسط 70–89 حصان.' },
      k: 'Standard heavy ≥ 90 hp' },

    { n: 12, t: 'تصنيف الجرارات', l: 3,
      en: 'According to ASABE D497, a "Medium" tractor has a rated engine power of:',
      ar: 'حسب معيار ASABE D497، الجرار «المتوسط» قدرته المقدرة:',
      o: [['a', '< 60 kW (< 80 hp)', 'أقل من 60 كيلوواط (أقل من 80 حصان)'],
          ['b', '60–112 kW (80–150 hp)', '60–112 كيلوواط (80–150 حصان)'],
          ['c', '> 112 kW (> 150 hp)', 'أكتر من 112 كيلوواط (أكتر من 150 حصان)'],
          ['d', '< 32 hp', 'أقل من 32 حصان']],
      a: 'b',
      why: 'تصنيف ASABE D497 ثلاث فئات: Small أقل من 60 kW، <b>Medium من 60 لـ 112 kW (80–150 hp)</b>، Large أكبر من 112 kW (أكتر من 150 hp).',
      w: { a: 'أقل من 60 kW ده تصنيف Small.',
           c: 'أكبر من 112 kW ده تصنيف Large.',
           d: 'أقل من 32 حصان ده تصنيف Compact في تقسيم المحاضرة، ومش تابع لـ ASABE.' },
      k: 'ASABE D497: Small <60 kW · Medium 60–112 kW · Large >112 kW' },

    { n: 13, t: 'تصنيف الجرارات', l: 3,
      en: 'A two-wheel (walking) tractor is a single-axle machine typically powered by an engine ranging from:',
      ar: 'الجرار ثنائي العجلة (المشي) آلة بمحور واحد، وقدرة محركه عادةً:',
      o: [['a', '3 hp to 15 hp', '3 لـ 15 حصان'],
          ['b', '32 hp to 49 hp', '32 لـ 49 حصان'],
          ['c', '50 hp to 69 hp', '50 لـ 69 حصان'],
          ['d', '90 hp and above', '90 حصان وأكتر']],
      a: 'a',
      why: 'الجرار المشي (Power tiller) محور واحد، المحرك عادة <b>3–15 حصان</b>، والسواق بيمشي وراه، وبيستخدم في المساحات الصغيرة وحقول الأرز.',
      w: { b: '32–49 حصان ده نطاق الجرار القياسي الخفيف رباعي العجلات.',
           c: '50–69 حصان نطاق القياسي الخفيف-المتوسط.',
           d: '90+ حصان جرار ثقيل، مستحيل على جرار المشي.' },
      k: 'Walking tractor / power tiller: 3–15 hp, single axle' },

    { n: 14, t: 'تصنيف الجرارات', l: 3,
      en: 'Which tractor drive configuration has the highest weight per kW (60–68 kg/kW) and is best for soft ground and high traction?',
      ar: 'أنهي نظام دفع أعلى وزن لكل كيلوواط (60–68 kg/kW) والأفضل للأرض اللينة والجر العالي؟',
      o: [['a', '2WD wheeled tractor', 'جرار 2WD بعجل'],
          ['b', 'MFWD tractor', 'جرار MFWD (دفع أمامي مساعد)'],
          ['c', 'Tracked (crawler / rubber track) tractor', 'جرار مجنزر (Crawler / جنزير مطاطي)'],
          ['d', 'Walking type power tiller', 'جرار المشي (Power tiller)']],
      a: 'c',
      why: 'المجنزر بيمتلك <b>أعلى وزن لكل كيلوواط (60–68 kg/kW)</b>، وده اللي بيديه أعلى جر ويمنع الغرز في الأرض اللينة — أفضل اختيار للأراضي اللينة والطينية والجر العالي.',
      w: { a: 'الـ 2WD أخف وزن لكل كيلوواط، وجره أقل، وممكن يغرز في الأرض اللينة.',
           b: 'MFWD وسط: بيحسّن الجر (50–55% من القدرة عند قضيب الجر) لكن أقل من المجنزر.',
           d: 'جرار المشي للمساحات الصغيرة، مش للجر العالي.' },
      k: 'Crawler: 60–68 kg/kW — highest traction' },

    { n: 15, t: 'تصنيف الجرارات', l: 3,
      en: 'In a standard 2WD tractor, approximately what percentage of the tractor weight rests on the rear axle?',
      ar: 'في جرار 2WD قياسي، تقريبًا كام في المية من وزن الجرار بيقع على المحور الخلفي؟',
      o: [['a', '20%', '20%'], ['b', '50%', '50%'], ['c', '65%', '65%'], ['d', '80%', '80%']],
      a: 'd',
      why: 'الجرار 2WD أبسط أنواع الجرارات وأرخصها، والدفع فيه على العجل الخلفي بس. عشان كده الثقل الأكبر لازم يكون فوق العجل المُدير: <b>حوالي 80% من وزن الجرار على المحور الخلفي</b> والباقي 20% على الأمامي (اللي شغلته التوجيه). النسبة الكبيرة دي هي اللي بتدي الالتصاق الكافي وتقلل الانزلاق (Wheel slip) وتمنع الغرز. الرقم ده مكتوب بالحرف في سلايد التصنيف: «2WD: 5–200 hp, simplest, 80 % of weight on rear».',
      w: { a: '20% دي نسبة الوزن على المحور الأمامي في الـ 2WD (عجل التوجيه)، مش الخلفي.',
           b: 'التوزيع 50/50 مش صح لجرار الدفع الخلفي؛ الوزن لازم يتركّز على العجل المُدير عشان يجذب.',
           c: '65% رقم قريب بس أقل من اللي في المحاضرة؛ السلايد بيقول 80% على المحور الخلفي.' },
      k: '2WD: 5–200 hp · ≈80% of weight on the rear axle' },

    { n: 16, t: 'تصنيف الجرارات', l: 3,
      en: 'Which tractor purpose type features high ground clearance and adjustable wheel track for inter-row cultivation and spraying?',
      ar: 'أنهي نوع جرار بيتميز بخلوص أرضي عالي ومسار عجلات قابل للتعديل للعزيق بين الصفوف والرش؟',
      o: [['a', 'Garden tractor', 'جرار الحديقة'],
          ['b', 'Row-crop tractor', 'جرار محاصيل الصفوف'],
          ['c', 'Industrial tractor', 'الجرار الصناعي'],
          ['d', 'Compact / orchard tractor', 'الجرار المدمج/البستان']],
      a: 'b',
      why: '<b>جرار محاصيل الصفوف (Row-crop)</b>: خلوص عالي عشان يعدي فوق المحصول، ومسار عجلات قابل للتعديل عشان يمشي بين الصفوف من غير ما يدوس النبات — للعزيق والرش.',
      w: { a: 'جرار الحديقة صغير وخفيف للجز والحرث الخفيف، من غير خلوص عالي.',
           c: 'الصناعي مجهز بلوادر ورافعات للبناء والمناولة.',
           d: 'جرار البستان قاعدة عجلات قصيرة ومسار ضيق للبساتين، مش للعزيق بين الصفوف الواسعة.' },
      k: 'Row-crop: high clearance + adjustable track' },

    { n: 17, t: 'مطابقة القدرة', l: 6,
      en: 'What are the three core power output mechanisms on a four-wheel agricultural tractor?',
      ar: 'إيه التلات مخارج الأساسية للقدرة في الجرار الزراعي رباعي العجلات؟',
      o: [['a', 'Drawbar, PTO shaft, and hydraulic system', 'قضيب الجر، عمود PTO، والنظام الهيدروليكي'],
          ['b', 'Radiator, alternator, and muffler', 'الرادياتير، الدينامو، والشكمان'],
          ['c', 'Carburetor, spark plug, and battery', 'الكربراتير، البوجيه، والبطارية'],
          ['d', 'Clutch, steering wheel, and brake', 'الدبرياج، الطارة، والفرامل']],
      a: 'a',
      why: 'القدرة بتخرج من الجرار في تلات صور: <b>قضيب الجر</b> (Drawbar) لسحب المعدات المقطورة، <b>عمود الإقلاع</b> (PTO) لتشغيل المعدات النشطة، و<b>النظام الهيدروليكي</b> (مع الوصلة الثلاثية) للرفع والتشغيل الهيدروليكي.',
      w: { b: 'دي أجزاء تبريد وشحن وعادم، مالهاش علاقة بمخارج القدرة.',
           c: 'دي منظومة إشعال/تغذية محرك، مش مخارج قدرة.',
           d: 'دي أجزاء تحكم ونقل حركة، مش مخارج قدرة للمعدة.' },
      k: 'Power outputs: Drawbar · PTO · Hydraulic' },

    { n: 18, t: 'المعدات والآلات', l: 4,
      en: 'What are the two standard rotational speeds of a tractor Power Take-Off (PTO) shaft?',
      ar: 'إيه السرعتين القياسيتين لدوران عمود الإقلاع PTO؟',
      o: [['a', '100 and 200 rpm', '100 و200 لفة/دقيقة'],
          ['b', '540 and 1000 rpm', '540 و1000 لفة/دقيقة'],
          ['c', '1500 and 3000 rpm', '1500 و3000 لفة/دقيقة'],
          ['d', '360 and 720 rpm', '360 و720 لفة/دقيقة']],
      a: 'b',
      why: 'السرعات القياسية للـ PTO هي <b>540</b> و<b>1000</b> لفة/دقيقة، وبعض الأعمدة ثنائية السرعة بتوصل لـ 630 أو 1170 لفة/دقيقة.',
      w: { a: '100 و200 بطيئة جدًا ومش قياسية لأي معدة.',
           c: '1500 و3000 سرعات عالية جدًا، مش قياسية في PTO.',
           d: '360 و720 أرقام مش موجودة في المعايير.' },
      k: 'PTO standard speeds: 540 & 1000 rpm' },

    { n: 19, t: 'تصنيف الجرارات', l: 3,
      en: 'Which transmission type allows seamless gear ratio changes while the tractor is moving without clutching?',
      ar: 'أنهي نوع ناقل حركة بيسمح بتغيير نسبة التروس بسلاسة والجرار ماشي، من غير دبرياج؟',
      o: [['a', 'Manual transmission', 'ناقل حركة يدوي'],
          ['b', 'CVT (Continuously Variable Transmission)', 'ناقل حركة متغير باستمرار (CVT)'],
          ['c', 'Single-speed belt drive', 'سير بسرعة واحدة'],
          ['d', 'Rigid chain drive', 'سلسلة صلبة']],
      a: 'b',
      why: '<b>CVT</b> بيغير نسبة النقل <b>باستمرار وبسلاسة</b> والجرار ماشي، من غير ما تفصل الدبرياج أو توقف — وده اللي بيدي أقصى استغلال للقدرة وأقل استهلاك وقود في الأحمال المتغيرة.',
      w: { a: 'المانيوال تقليدي: لازم توقف الجرار أو تفصل الدبرياج عشان تغير الترس بأمان.',
           c: 'السير بسرعة واحدة ناقل بسيط جدًا، مفيش فيه تغيير نسب أصلًا.',
           d: 'السلسلة الصلبة نقل ثابت، مش متغير.' },
      k: 'Transmissions: Manual (stop to shift) · CVT (seamless) · Hydrostatic (precision)' },

    { n: 20, t: 'مطابقة القدرة', l: 6,
      en: 'Optimal fuel efficiency and engine safety are achieved when attaching an implement that utilizes roughly _____ of the tractor maximum power capacity.',
      ar: 'أفضل استهلاك وقود وأمان للمحرك بيحصل لما المعدة تستخدم حوالي _____ من أقصى قدرة للجرار.',
      o: [['a', '25%', '25%'], ['b', '50%', '50%'], ['c', '75%', '75%'], ['d', '100%', '100%']],
      a: 'c',
      why: 'قاعدة <b>الحمل الأمثل 75%</b>: تشغيل الجرار عند حوالي 75% من أقصى قدرته بيدي أفضل استهلاك وقود وأقل إجهاد للمحرك. أقل من كده = هدر وقود وتحميل ناقص، وأكتر من كده = استهلاك عالي وتآكل.',
      w: { a: '25% تحميل ناقص جدًا: وقود مهدر وقدرة مهدورة.',
           b: '50% ممكن لكن مش الأمثل.',
           d: '100% تحميل كامل مستمر بيزود الاستهلاك والتآكل وبيقصّر عمر المحرك.' },
      k: 'Optimal load ≈ 75% of maximum power' },

    { n: 21, t: 'مطابقة القدرة', l: 6,
      en: 'Approximately what percentage of net engine (flywheel) power is typically available at the PTO shaft?',
      ar: 'تقريبًا كام في المية من قدرة المحرك الصافية (عند الحدافة) بتوصل لعمود PTO؟',
      o: [['a', '40–50%', '40–50%'], ['b', '60–65%', '60–65%'], ['c', '85–90%', '85–90%'], ['d', '100%', '100%']],
      a: 'c',
      why: 'القدرة بتفقد جزء في ناقل الحركة، فبيوصل لعمود <b>PTO حوالي 85–90%</b> من قدرة المحرك عند الحدافة.',
      w: { a: '40–50% فاقد كبير جدًا وغير واقعي لعمود PTO.',
           b: '60–65% أقل من الواقع؛ الفاقد في ناقل الحركة مش بالحجم ده.',
           d: '100% مستحيل — دايمًا فيه فاقد ميكانيكي في النقل.' },
      k: 'PTO ≈ 0.85–0.90 × engine power' },

    { n: 22, t: 'مطابقة القدرة', l: 6,
      en: 'On firm soil, drawbar power is typically about what percentage of PTO power?',
      ar: 'على تربة صلبة/متماسكة، قدرة قضيب الجر عادةً حوالي كام في المية من قدرة PTO؟',
      o: [['a', '25%', '25%'], ['b', '50%', '50%'], ['c', '75%', '75%'], ['d', '98%', '98%']],
      a: 'c',
      why: 'سلسلة القدرة: المحرك ← PTO (85–90%) ← <b>قضيب الجر ≈ 75% من قدرة PTO</b> على التربة الصلبة، بعد خصم فاقد الانزلاق ودحرجة العجلات.',
      w: { a: '25% أقل بكتير من الواقع على تربة صلبة.',
           b: '50% تكون في ظروف أسوأ (تربة لينة/انزلاق عالي).',
           d: '98% مستحيل — الفاقد في الانزلاق والدحرجة كبير.' },
      k: 'Drawbar ≈ 0.75 × PTO (firm soil)' },

    { n: 23, t: 'المعدات والآلات', l: 4,
      en: 'Which primary tillage implement uses deep tines to break compacted soil layers and has the highest draft per tool?',
      ar: 'أنهي معدة حرث أولي بتستخدم أسنان عميقة لتكسير الطبقات المندمجة، وليها أعلى جر لكل أداة؟',
      o: [['a', 'Disc harrow', 'مشط أقراص'],
          ['b', 'Subsoiler', 'محراث تحت التربة'],
          ['c', 'Field cultivator', 'مزارع الحقل'],
          ['d', 'Seed drill', 'آلة بذر الحبوب']],
      a: 'b',
      why: '<b>Subsoiler (محراث تحت التربة)</b> بينزل لأعماق كبيرة بأسنان طويلة ويكسر <b>الطبقة الصلبة (Hard pan)</b> بدون قلب التربة، وليه <b>أعلى جر لكل أداة</b> لأنه شغال في عمق كبير.',
      w: { a: 'مشط الأقراص حرث ثانوي لتكسير الكتل وخلط المخلفات، مش لتكسير الطبقات العميقة.',
           c: 'مزارع الحقل حرث ثانوي بيسوّي ويفكك مهد البذرة بسطحية.',
           d: 'آلة البذر للزراعة، مش للحرث.' },
      k: 'Subsoiler: deep tines, breaks hard pan, highest draft' },

    { n: 24, t: 'المعدات والآلات', l: 4,
      en: 'Which primary tillage implement cuts, lifts, and inverts the furrow slice completely?',
      ar: 'أنهي معدة حرث أولي بتقطع وترفع وتقلب شريحة التربة بالكامل؟',
      o: [['a', 'Mouldboard plough', 'المحراث القلابي'],
          ['b', 'Chisel plough', 'المحراث الحفار (تشيزل)'],
          ['c', 'Rotary tiller', 'المحراث الدوار'],
          ['d', 'Land leveller', 'مسوي الأرض']],
      a: 'a',
      why: '<b>المحراث القلابي (Mouldboard)</b> بيقطع شريحة التربة ويرفعها ويقلبها بالكامل، فبيغطي المخلفات ويحسّن تهوية التربة — وده تعريفه بالحرف.',
      w: { b: 'التشيزل بيفكك التربة بأسنان من غير قلب، ويسيب المخلفات على السطح.',
           c: 'الدوار شفرات PTO بتخلط وتفتت، مش بتقلب شريحة كاملة.',
           d: 'المسوي بيسوّي السطح بس.' },
      k: 'Mouldboard: cut + lift + invert the furrow slice' },

    { n: 25, t: 'المعدات والآلات', l: 4,
      en: 'Which secondary tillage implement is PTO-driven and prepares a fine seedbed in a single pass?',
      ar: 'أنهي معدة حرث ثانوي بتدار بالـ PTO وبتجهز مهد بذرة ناعم في تمريرة واحدة؟',
      o: [['a', 'Disc plough', 'المحراث القرصي'],
          ['b', 'Subsoiler', 'محراث تحت التربة'],
          ['c', 'Rotary tiller (rotavator)', 'المحراث الدوار (روتافيتور)'],
          ['d', 'Grain cart', 'عربة الحبوب']],
      a: 'c',
      why: '<b>الروتافيتور</b> شفرات بتدار بـ <b>PTO</b>، بتفتت التربة ناعم وتخلط وتجهز مهد البذرة في <b>تمريرة واحدة</b>.',
      w: { a: 'المحراث القرصي حرث أولي مسحوب، مش PTO.',
           b: 'الـ Subsoiler حرث أولي عميق للطبقات الصلبة.',
           d: 'عربة الحبوب للتنقل والتخزين بعد الحصاد.' },
      k: 'Rotary tiller: PTO-driven, fine seedbed in one pass' },

    { n: 26, t: 'المعدات والآلات', l: 4,
      en: 'Which machine drops grain seeds in close rows using a metering unit with a typical ASABE field efficiency of 70%?',
      ar: 'أنهي آلة بتضع بذور الحبوب في صفوف قريبة بوحدة قياس (Metering)، وكفاءتها الحقلية النموذجية حسب ASABE 70%؟',
      o: [['a', 'Grain / seed drill', 'آلة بذر الحبوب'],
          ['b', 'Potato harvester', 'حاصدة البطاطس'],
          ['c', 'Round baler', 'آلة تجميع البالات'],
          ['d', 'Boom sprayer', 'الرشاش']],
      a: 'a',
      why: '<b>آلة بذر الحبوب (Grain/seed drill)</b> بتضع البذور في صفوف قريبة بوحدة قياس، وكفاءتها الحقلية النموذجية <b>70% عند حوالي 8 كم/ساعة</b>.',
      w: { b: 'حاصدة البطاطس مقطورة بتعمل بـ PTO للحصاد، مش للبذر.',
           c: 'البالة لتجميع القش والعلف بعد الحصاد.',
           d: 'الرشاش لرش المبيدات والأسمدة السائلة.' },
      k: 'Seed drill: ASABE FE 70% @ ~8 km/h' },

    { n: 27, t: 'المعدات والآلات', l: 4,
      en: 'Which machinery category includes boom sprayers, fertilizer spreaders, center pivots, and pump units?',
      ar: 'أنهي فئة معدات بتشمل الرشاشات، موزعات السماد، الرشاشات المحورية (Center pivot)، ووحدات المضخات؟',
      o: [['a', 'Soil Cultivation & Tillage', 'حرث وإعداد التربة'],
          ['b', 'Seeding & Planting', 'البذر والزراعة'],
          ['c', 'Crop Management & Care', 'رعاية وإدارة المحصول'],
          ['d', 'Post-Harvest & Handling', 'بعد الحصاد والمناولة']],
      a: 'c',
      why: 'كل دول أدوات <b>رعاية المحصول (Crop Management & Care)</b>: رش، تسميد، ري، ومضخات — أي شغل بيتم على المحصول وهو نامي.',
      w: { a: 'الحرث للمعدات اللي بتشتغل على التربة قبل الزراعة.',
           b: 'البذر للمعدات اللي بتحط البذور.',
           d: 'بعد الحصاد للنقل والتخزين والتنظيف.' },
      k: '6 categories: Prime movers · Tillage · Seeding · Crop care · Harvest · Post-harvest' },

    { n: 28, t: 'المعدات والآلات', l: 4,
      en: 'Which machine is classified under Post-Harvest & Handling equipment?',
      ar: 'أنهي آلة بتتصنف تحت معدات بعد الحصاد والمناولة؟',
      o: [['a', 'Chisel plough', 'المحراث الحفار'],
          ['b', 'Rice transplanter', 'آلة شتل الأرز'],
          ['c', 'Hay baler', 'آلة تجميع البالات'],
          ['d', 'Mouldboard plough', 'المحراث القلابي']],
      a: 'c',
      why: '<b>آلة البالات (Hay baler)</b> بتشتغل بعد الحش والحصاد: بتجمع القش والعلف وتكبسه في بالات للنقل والتخزين — فهي من معدات <b>بعد الحصاد والمناولة</b>.',
      w: { a: 'التشيزل حرث أولي (Soil Cultivation).',
           b: 'شتل الأرز من البذر والزراعة (Seeding & Planting).',
           d: 'المحراث القلابي حرث أولي.' },
      k: 'Post-harvest: balers · threshers · cleaners · trailers' },

    { n: 29, t: 'السعة والقوانين', l: 5,
      en: 'Effective Field Capacity (EFC) is always lower than Theoretical Field Capacity (TFC) because of:',
      ar: 'السعة الفعلية (EFC) دايمًا أقل من النظرية (TFC) بسبب:',
      o: [['a', 'Higher travel speed in the field', 'سرعة سير أعلى في الحقل'],
          ['b', 'Turning at headlands, overlap, refilling, and adjustments', 'الالتفاف عند أطراف الحقل، التراكب، إعادة التعبئة، والتعديلات'],
          ['c', 'Zero wasted time during work', 'صفر وقت ضايع أثناء العمل'],
          ['d', 'Wider implement width than rated', 'عرض معدة أكبر من المقدر']],
      a: 'b',
      why: 'الـ TFC بتحسب إن الآلة شغالة 100% من الوقت بعرضها الكامل. الواقع فيه <b>وقت ضايع</b>: الالتفاف عند الأطراف (Headlands)، تراكب المسارات (Overlap)، تعبئة وتفريغ، وتعديلات — فبتقل السعة الفعلية، والنسبة بينهم هي كفاءة الحقل Ef.',
      w: { a: 'السرعة الأعلى تزوّد السعة مش تقللها.',
           c: 'صفر وقت ضايع ده هو فرض الـ TFC نفسه، فمش بيقلل الـ EFC.',
           d: 'العرض الأكبر بيزوّد السعة النظرية، مش بيقلل الفعلية.' },
      k: 'EFC = TFC × Ef ; Ef loses headland turns, overlap, refilling' },

    { n: 30, t: 'السعة والقوانين', l: 5,
      en: 'Which formula calculates Material Capacity (MC) in tonnes per hour (t/h) for harvesters and spreaders?',
      ar: 'أنهي قانون بيحسب سعة المادة (MC) بالطن/ساعة للحصادات والموزعات؟',
      o: [['a', 'MC = W × S / 10', 'MC = W × S ÷ 10'],
          ['b', 'MC = 1 / EFC', 'MC = 1 ÷ EFC'],
          ['c', 'MC = EFC × Y', 'MC = EFC × Y'],
          ['d', 'MC = D × S / 3.6', 'MC = D × S ÷ 3.6']],
      a: 'c',
      why: '<b>سعة المادة = السعة الفعلية × المحصول/معدل التطبيق</b>: MC = EFC × Y، و Y هنا المحصول بالطن/هكتار (أو معدل التطبيق كجم/هكتار)، فالنتيجة طن/ساعة أو كجم/ساعة.',
      w: { a: 'ده قانون السعة النظرية (TFC = W×S/10) مش سعة المادة.',
           b: 'مقلوب السعة الفعلية ملوش معنى فيزيائي هنا.',
           d: 'ده تحويل سرعة/أبعاد، مش قانون سعة مادة.' },
      k: 'MC = EFC × Y (yield or application rate)' }
  ];

  /* ---------- Part 2: صح / خطأ — قسم الميكنة (1–14) ---------- */
  var TF = [
    { n: 1, t: 'تاريخ الجرارات', l: 2,
      en: 'John Froelich built the first steam traction engine in 1859.',
      ar: 'جون فروليش هو اللي بنى أول محرك جر بخاري سنة 1859.',
      a: false,
      why: 'غلط. أول محرك جر بخاري (Traction engine) بناه <b>توماس أيفلين سنة 1859</b>. جون فروليش بنى <b>أول جرار بنزين في أمريكا سنة 1892</b> — يعني فروليش = بنزين، أيفلين = بخار.',
      k: 'Aveling 1859 (steam) ≠ Froelich 1892 (gasoline)' },

    { n: 2, t: 'تصنيف الجرارات', l: 3,
      en: 'Four-wheel agricultural tractors typically exceed 70 kph during normal field operations.',
      ar: 'الجرارات الزراعية الرباعية بتتعدى 70 كم/ساعة في العمل الحقلي العادي.',
      a: false,
      why: 'غلط. الجرار آلة بطيئة عزمها عالي (Low-speed, high-torque): سرعات العمل الحقلي عادةً <b>5–15 كم/ساعة</b> (والحرث أبطأ)، وأقصى سرعة للجرارات بوجه عام لحد حوالي <b>30 كم/ساعة</b>. 70 كم/ساعة رقم مستحيل في الحقل.',
      k: 'Field speed 5–15 km/h · tractor top speed ~30 km/h' },

    { n: 3, t: 'تصنيف الجرارات', l: 3,
      en: 'On a two-wheel (walking) tractor, the operator walks behind the machine to control and steer implements.',
      ar: 'في الجرار ثنائي العجلة (المشي)، المشغل بيمشي ورا الآلة عشان يتحكم ويوجّه المعدة.',
      a: true,
      why: 'صح. جرار المشي (Power tiller) محور واحد بعجلتين، والسواق ماشي وراه وماسك المقابض، وده اللي بيميزه — بيستخدم في المساحات الصغيرة وحقول الأرز.',
      k: 'Walking tractor: single axle, operator walks behind' },

    { n: 4, t: 'المعدات والآلات', l: 4,
      en: 'A general-purpose tractor is fitted with a drawbar for traction work and a PTO shaft for rotary work.',
      ar: 'الجرار عام الأغراض مجهز بقضيب جر لأعمال السحب وعمود PTO للأعمال الدورانية.',
      a: true,
      why: 'صح. الجرار عام الأغراض/متعدد الاستخدامات فيه <b>قضيب جر</b> لسحب المعدات المقطورة، و<b>PTO</b> لتشغيل المعدات النشطة (الدورانية)، ووصلة ثلاثية للمعدات المركبة — عشان يخدم كل العمليات.',
      k: 'General-purpose: drawbar + PTO + 3-point linkage' },

    { n: 5, t: 'تصنيف الجرارات', l: 3,
      en: 'Traditional manual tractor transmissions require bringing the tractor to a stop to change gears safely.',
      ar: 'ناقل الحركة اليدوي التقليدي في الجرار بيتطلب توقيف الجرار عشان تغيّر الترس بأمان.',
      a: true,
      why: 'صح. المانيوال التقليدي محتاج فصل الدبرياج و/أو توقيف الجرار لتغيير الترس بأمان، وده اللي بيميزه عن الـ CVT (بيغير والجرار ماشي بسلاسة) والهيدروستاتيك.',
      k: 'Manual: stop/clutch to shift · CVT: seamless' },

    { n: 6, t: 'تصنيف الجرارات', l: 3,
      en: 'Hydrostatic transmissions are poorly suited for low-power precision tasks requiring quick directional shifts.',
      ar: 'نواقل الحركة الهيدروستاتيك غير مناسبة للمهام الدقيقة منخفضة القدرة اللي محتاجة تغيير اتجاه سريع.',
      a: false,
      why: 'غلط. الهيدروستاتيك <b>ممتاز</b> للحاجات دي بالظبط: قدرة منخفضة، تحكم دقيق في السرعة، وتغيير اتجاه لحظي من غير دبرياج — بيستخدم في الجرارات الصغيرة والمعدات الدقيقة.',
      k: 'Hydrostatic: ideal for low-power precision + instant reverse' },

    { n: 7, t: 'مطابقة القدرة', l: 6,
      en: 'Operating a tractor continuously near 100% of its maximum power capacity gives optimal fuel economy and prevents wear.',
      ar: 'تشغيل الجرار باستمرار عند 100% من أقصى قدرته بيدي أفضل استهلاك وقود ويمنع التآكل.',
      a: false,
      why: 'غلط. الحمل الأمثل <b>حوالي 75%</b> من أقصى القدرة. التشغيل المستمر عند 100% بيزوّد استهلاك الوقود والتآكل وبيقصّر عمر المحرك.',
      k: 'Optimal load 75% — not 100%' },

    { n: 8, t: 'المعدات والآلات', l: 4,
      en: 'ISO 730:2009 defines three-point linkage categories (1N, 1, 2N, 2, 3N, 3, 4N, 4) by size.',
      ar: 'معيار ISO 730:2009 بيحدد فئات الوصلة الثلاثية (1N، 1، 2N، 2، 3N، 3، 4N، 4) حسب الحجم.',
      a: true,
      why: 'صح. معيار <b>ISO 730:2009</b> هو اللي بيصنف الوصلة الثلاثية لثماني فئات: 1N، 1، 2N، 2، 3N، 3، 4N، 4 — كل فئة بأبعادها وقدرتها على الرفع.',
      k: 'ISO 730:2009 — 8 three-point linkage categories' },

    { n: 9, t: 'المعدات والآلات', l: 4,
      en: 'A chisel plough loosens the soil with tines without inverting it and leaves crop residue on the surface.',
      ar: 'المحراث الحفار (تشيزل) بيفكك التربة بأسنان من غير ما يقلبها ويسيب مخلفات المحصول على السطح.',
      a: true,
      why: 'صح. ده تعريف التشيزل: أسنان بتفكك وتفتّت التربة <b>بدون قلب</b>، وبتسيب المخلفات على السطح (وده مفيد ضد التعرية وحفظ الرطوبة). كفاءته النموذجية 85% عند حوالي 8 كم/ساعة.',
      k: 'Chisel: loosen without inverting, keeps residue' },

    { n: 10, t: 'المعدات والآلات', l: 4,
      en: 'A disc plough is unsuited for hard, dry, or abrasive soils with heavy surface trash.',
      ar: 'المحراث القرصي غير مناسب للتربة الصلبة الجافة أو الكاشطة اللي فيها مخلفات سطحية كتيرة.',
      a: false,
      why: 'غلط. العكس: المحراث القرصي <b>مناسب جدًا</b> للتربة الصلبة الجافة والكاشطة والمخلفات الثقيلة — أقراصه المقعرة بتقطع المخلفات وتخترق التربة الجافة، وده اللي بيميزه عن القلابي اللي بيتعلق في المخلفات.',
      k: 'Disc plough: for hard, dry, abrasive soil + heavy trash' },

    { n: 11, t: 'السعة والقوانين', l: 5,
      en: 'Travel time to the field and daily machine servicing are included when calculating Field Efficiency (FE).',
      ar: 'وقت الانتقال للحقل والصيانة اليومية للآلة بيتحسبوا جوه حساب كفاءة الحقل (FE).',
      a: false,
      why: 'غلط. كفاءة الحقل بتقيس <b>الوقت داخل الحقل بس</b>: الوقت المنتج مقابل إجمالي الوقت في الحقل (الالتفافات، التعبئة، التوقفات الصغيرة). وقت الانتقال للحقل والصيانة اليومية <b>بره</b> الحساب.',
      k: 'FE = productive field time ÷ total field time (excludes travel & servicing)' },

    { n: 12, t: 'المعدات والآلات', l: 4,
      en: 'For a row-crop planter, the typical ASABE field efficiency is about 65% at around 9 km/h.',
      ar: 'بالنسبة لآلة زراعة الصفوف (Row-crop planter)، كفاءة الحقل النموذجية حسب ASABE حوالي 65% عند سرعة 9 كم/ساعة تقريبًا.',
      a: true,
      why: 'صح. جدول ASABE بيدي للـ Row-crop planter كفاءة حقلية نموذجية <b>65% عند حوالي 9 كم/ساعة</b> (أقل من آلة بذر الحبوب 70% لأن ضبط المسافات والتعبئة بياخد وقت أكتر).',
      k: 'Row-crop planter: FE 65% @ ~9 km/h' },

    { n: 13, t: 'تصنيف الجرارات', l: 3,
      en: 'Articulated 4WD tractors use equal-size wheels and offer the greatest power-to-weight ratio for heavy tillage.',
      ar: 'الجرارات المفصلية رباعية الدفع بتستخدم عجلات متساوية الحجم وبتدي أعلى نسبة قدرة إلى وزن للحرث الثقيل.',
      a: true,
      why: 'صح. الـ Articulated 4WD: عجلات متساوية الحجم، المدى 35–600 حصان، <b>أعلى نسبة قدرة/وزن</b>، والأفضل للحرث الثقيل في المساحات الكبيرة.',
      k: 'Articulated 4WD: equal wheels, highest power-to-weight' },

    { n: 14, t: 'تصنيف الجرارات', l: 3,
      en: 'A power tiller (two-wheel tractor) typically uses a belt, pulley, gearbox, sprocket, and chain to drive its axle.',
      ar: 'جرار المشي (Power tiller) عادةً بيستخدم سير وطارة (بكرة) وعلبة تروس وترس وسلسلة لتدوير محوره.',
      a: true,
      why: 'صح. منظومة نقل الحركة في جرار المشي: <b>سير + بكرة ← علبة تروس ← ترس + سلسلة ← المحور</b> ← عجلتي الدفع. بسيطة ورخيصة وسهلة الصيانة، وده اللي بيميزها عن جرار الأربع عجلات.',
      k: 'Power tiller drive: belt/pulley → gearbox → sprocket/chain → axle' }
  ];

  /* ---------- Part 3: مسائل السعة الحقلية — صفوف رقمية في جدول التدريب ---------- */
  var NUM = [
    { n: 1, t: 'مسائل السعة الحقلية', l: 5, unit: 'فدان/ساعة', tol: 1,
      title: 'مسألة 1 (أ) — محراث أقراص ترادفي',
      givens: 'العرض W = 3.5 م · السرعة S = 8 كم/ساعة · كفاءة الحقل FE = 80%',
      ask: 'احسب السعة النظرية TFC <span class="nb">بالفدان/ساعة</span>.',
      ans: 6.667,
      sol: 'TFC = (W × S) ÷ 4.2 = (3.5 × 8) ÷ 4.2 = 28 ÷ 4.2 = <b>6.67 فدان/ساعة</b>' },
    { n: 2, t: 'مسائل السعة الحقلية', l: 5, unit: 'فدان/ساعة', tol: 1,
      title: 'مسألة 1 (ب) — نفس المعدة',
      givens: 'نفس معطيات (أ): العرض W = 3.5 م · السرعة S = 8 كم/ساعة · الكفاءة FE = 80%',
      ask: 'احسب السعة الفعلية EFC <span class="nb">بالفدان/ساعة</span>.',
      ans: 5.333,
      sol: 'EFC = TFC × Ef = 6.667 × 0.80 = <b>5.33 فدان/ساعة</b>' },
    { n: 3, t: 'مسائل السعة الحقلية', l: 5, unit: 'هكتار/ساعة', tol: 1,
      title: 'مسألة 2 (أ) — محراث حفار (Chisel plow)',
      givens: 'العرض W = 2.8 م · السرعة S = 6 كم/ساعة',
      ask: 'احسب السعة النظرية TFC <span class="nb">بالهكتار/ساعة</span>.',
      ans: 1.68,
      sol: 'TFC = (W × S) ÷ 10 = (2.8 × 6) ÷ 10 = 16.8 ÷ 10 = <b>1.68 هكتار/ساعة</b>' },
    { n: 4, t: 'مسائل السعة الحقلية', l: 5, unit: '%', tol: 1,
      title: 'مسألة 2 (ج) — كفاءة الحقل',
      givens: 'حرث فعلي 16 فدان في 5 ساعات · العرض W = 2.8 م · السرعة S = 6 كم/ساعة',
      ask: 'احسب كفاءة الحقل Ef <span class="nb">بالنسبة المئوية</span>.',
      ans: 80,
      sol: 'AFC = 16 ÷ 5 = 3.2 فدان/ساعة · TFC = 4.0 فدان/ساعة · Ef = (3.2 ÷ 4.0) × 100 = <b>80%</b>' }
  ];

  /* ---------- Part 5B: الأسئلة المقالية 4–14 ---------- */
  var ESSAY = [
    { n: 4, t: 'المفاهيم والأهمية', l: 1,
      en: 'Define agricultural mechanization. Explain why mechanization is critical in modern agriculture (at least five reasons).',
      ar: 'عرّف الميكنة الزراعية، واشرح ليه الميكنة ضرورية في الزراعة الحديثة (خمس أسباب على الأقل).',
      pts: [
        '<b>التعريف:</b> تصميم وصنع وتطبيق الأدوات ومصادر الطاقة الميكانيكية في الزراعة، بهدف استبدال الطاقة البشرية والحيوانية المحدودة.',
        '<b>1) الهجرة من الريف إلى المدن</b> (Rural-urban migration) → نقص حاد في الأيدي العاملة الزراعية.',
        '<b>2) شيخوخة العاملين في الزراعة</b> → اللي فاضل كبار السن، وقلة عدد المنتجين.',
        '<b>3) زيادة الأفواه اللي لازم تتغذى</b> مقابل نقص المنتجين → لازم رفع الإنتاجية لكل عامل.',
        '<b>4) الإنسان وحدة طاقة غير كفء</b> (Ineffective & inefficient) مقارنة بالآلة، وتكلفة العمالة البشرية مرتفعة جدًا.',
        '<b>5) التوقيت والجودة</b>: إتمام العمليات (إعداد الأرض، الزراعة، الحصاد، الدراس) في ميعادها، وتحسين جودة المنتج بالتصنيع والتداول.',
        '<b>6) تقليل الشقاء</b> (Drudgery) وجعل العمل الزراعي أقل مشقة وأكتر جذبًا للعمالة.'
      ] },

    { n: 5, t: 'المفاهيم والأهمية', l: 1,
      en: 'List the main objectives of farm mechanization AND five potential disadvantages of farm machinery (soil effects and crop impact).',
      ar: 'اذكر أهداف الميكنة الزراعية وخمسة عيوب محتملة للآلات الزراعية (تأثير على التربة والمحصول).',
      pts: [
        '<b>الأهداف:</b> زيادة الإنتاجية للعامل الواحد ولوحدة المساحة · زيادة التوقيت والجودة (Timeliness & Quality) · تقليل الشقاء والإجهاد البدني · تعويض نقص العمالة · إتمام العمليات في مواعيدها · تحسين جودة المنتج بالتصنيع والتداول.',
        '<b>العيوب — تأثير على التربة:</b> 1) انضغاط التربة (Soil compaction). 2) تكوين الطبقة الصلبة تحت السطحية (Hard pan). 3) فقدان بنية التربة الطبيعية (Loss of soil structure).',
        '<b>العيوب — تأثير على المحصول:</b> 4) انخفاض الإنتاجية (Reduction in yield) لو المعدات اتساء استخدامها. 5) انخفاض الجودة (Reduction in quality) نتيجة الجمع والتداول السيئ.',
        '<b>ملاحظة للامتحان:</b> ممكن تضيف إن الإسراف في الميكنة بيرفع تكلفة الإنتاج ورأس المال المطلوب، وإن الآلات الثقيلة بتضغط التربة فتحتاج حرث أعمق (Subsoiling) بعدها.'
      ] },

    { n: 6, t: 'تاريخ الجرارات', l: 2,
      en: 'Summarize the historical milestones in tractor evolution across the Steam Era, Gasoline Breakthrough, and Mass Market Adoption (Trevithick, Aveling, Froelich, Albone, Henry Ford).',
      ar: 'لخّص المحطات التاريخية في تطور الجرارات عبر عصر البخار، طفرة البنزين، والانتشار التجاري (تريڤيثيك، أيفلين، فروليش، ألبون، هنري فورد).',
      pts: [
        '<b>1) عصر البخار (Steam Era — أوائل/منتصف القرن 19):</b> محركات بخار محمولة بتدير ماكينات الدراس الثابتة بالسيور.',
        '<b>ريتشارد تريڤيثيك 1812:</b> محرك حبوب محمول (Portable grain engine).',
        '<b>توماس أيفلين 1859:</b> أول محرك جر بخاري (First steam traction engine) — أول مرة البخار يتحرك ويجر في الحقل.',
        '<b>2) طفرة البنزين (Gasoline Breakthrough):</b> استبدال البخار بمحرك احتراق داخلي أخف وأنسب للحقل.',
        '<b>جون فروليش 1892:</b> أول جرار بنزين في الولايات المتحدة.',
        '<b>دام ألبون 1901:</b> محرك إيفل الزراعي (Ivel Agricultural Motor) في بريطانيا — تصميم ناجح تجاريًا.',
        '<b>3) الانتشار التجاري (Mass Market):</b> هنري فورد قدّم <b>فوردسون 1917</b> بإنتاج كبير وسعر منخفض، ووصل لـ <b>77% من السوق الأمريكي بحلول 1923</b> → الجرار بقى في متناول المزارع العادي.'
      ] },

    { n: 7, t: 'تصنيف الجرارات', l: 3,
      en: 'Explain the Classification of Tractors by Engine Power: compare the Lecture 4 categories (Compact, Standard Light, Light-Medium, Medium, Heavy in hp) with the ASABE D497 classes (Small, Medium, Large in kW and hp).',
      ar: 'اشرح تصنيف الجرارات حسب قدرة المحرك: قارن فئات المحاضرة 4 (Compact، قياسي خفيف، خفيف-متوسط، متوسط، ثقيل بالحصان) مع فئات ASABE D497 (صغير، متوسط، كبير بالكيلوواط والحصان).',
      pts: [
        '<b>ليه بنصنف بالقدرة؟</b> القدرة المقدرة هي المقياس الأساسي للحجم؛ هي اللي بتحدد عرض المعدة وسرعة التشغيل اللي الجرار يقدر يسحبها، والوزن وقدرة الرفع بيكبروا مع القدرة.',
        '<b>فئات المحاضرة 4 (حصان):</b> Compact <b>أقل من 32</b> · قياسي خفيف <b>32–49</b> · خفيف-متوسط <b>50–69</b> · متوسط <b>70–89</b> · ثقيل <b>90 وأكتر</b>.',
        '<b>تصنيف ASABE D497 (كيلوواط):</b> Small <b>أقل من 60 kW (أقل من 80 hp)</b> · Medium <b>60–112 kW (80–150 hp)</b> · Large <b>أكبر من 112 kW (أكبر من 150 hp)</b>.',
        '<b>مقارنة سريعة:</b> فئات المحاضرة أدق في المدى الصغير (بتفصل Compact عن الخفيف عن الخفيف-المتوسط)، أما ASABE فتصنيف هندسي أوسع بيعتمد على kW لربط القدرة بالأحمال والمعدات في الحسابات.',
        '<b>التحويل:</b> 1 kW ≈ 1.34 hp، فـ 60 kW ≈ 80 hp و112 kW ≈ 150 hp — وده اللي بيخلي الحدود متطابقة.'
      ] },

    { n: 8, t: 'تصنيف الجرارات', l: 3,
      en: 'Explain the Classification of Tractors by Structure and Drive (2WD, MFWD, Articulated 4WD, Tracked/Crawler, and Walking/Two-Wheel tractors).',
      ar: 'اشرح تصنيف الجرارات حسب الهيكل ونظام الدفع (2WD، MFWD، مفصلي 4WD، مجنزر، وجرار المشي ثنائي العجلة).',
      pts: [
        '<b>2WD (ثنائي الدفع):</b> 5–200 حصان، أبسط وأرخص، الدفع على العجل الخلفي، وحوالي 80% من الوزن على المحور الخلفي لزيادة الالتصاق وتقليل الانزلاق. مناسب للعمل العادي في أرض مستوية.',
        '<b>MFWD (دفع أمامي مساعد):</b> محور أمامي مُدير بيساعد الخلفي → يوفر <b>50–55%</b> من القدرة المقدرة عند قضيب الجر، وأقل انزلاق من الـ 2WD.',
        '<b>4WD كامل (Equal wheels):</b> أربع عجلات مُديرة بنفس الحجم → يوفر <b>55–60%</b> من القدرة المقدرة عند قضيب الجر، جذب أعلى وثبات أكبر.',
        '<b>Articulated 4WD (مفصلي):</b> عجلات متساوية، 35–600 حصان، <b>أعلى نسبة قدرة/وزن</b>، بيتحكم في التوجيه بمفصل في نص الهيكل → للحرث الثقيل والمساحات الكبيرة.',
        '<b>Crawler / Tracked (مجنزر):</b> <b>أعلى وزن لكل كيلوواط (60–68 kg/kW)</b>، مساحة تلامس كبيرة → أعلى جر وأقل ضغط على التربة؛ الأفضل للأرض اللينة والطينية والمنحدرات.',
        '<b>Walking / Two-wheel (جرار المشي):</b> محور واحد، 3–15 حصان، السواق ماشي وراه، بسيط ورخيص → المساحات الصغيرة، الصوب، وحقول الأرز.'
      ] },

    { n: 9, t: 'تصنيف الجرارات', l: 3,
      en: 'Classify agricultural tractors according to Purpose (General purpose/utility, Row-crop, Compact/orchard, Garden, Industrial, and Special purpose).',
      ar: 'صنّف الجرارات الزراعية حسب الغرض (عام الأغراض، محاصيل الصفوف، مدمج/بستان، حديقة، صناعي، وأغراض خاصة) مع الميزات والاستخدامات.',
      pts: [
        '<b>1) عام الأغراض / Utility:</b> خلوص أرضي منخفض، إطارات عريضة، التصاق جيد → الحرث، البذر، النقل، الحصاد. هو الجرار «اللي بيعمل كل حاجة».',
        '<b>2) محاصيل الصفوف (Row-crop):</b> خلوص عالي ومسار عجلات قابل للتعديل → العزيق بين الصفوف والرش من غير ما يدوس المحصول.',
        '<b>3) مدمج / بستان (Compact / Orchard):</b> قاعدة عجلات قصيرة ومسار ضيق → البساتين وكروم العنب والممرات الضيقة.',
        '<b>4) حديقة (Garden):</b> صغير خفيف، 1–20 حصان → جز العشب، الحرث الخفيف، النقل.',
        '<b>5) صناعي (Industrial):</b> مجهز بلوادر ورافعات → البناء والمناولة والطرق.',
        '<b>6) أغراض خاصة (Special purpose):</b> تصاميم مخصصة — رافعات عالية للقطن، جرارات المستنقعات، جرارات سفوح التلال.'
      ] },

    { n: 10, t: 'تصنيف الجرارات', l: 3,
      en: 'Explain the Classification of Tractors according to Function (Traction type vs. General purpose), and describe the main features of a two-wheel (walking) tractor.',
      ar: 'اشرح التصنيف حسب الوظيفة (نوع الجر مقابل عام الأغراض)، واذكر أهم ميزات جرار المشي ثنائي العجلة.',
      pts: [
        '<b>حسب الوظيفة — نوع الجر (Traction type):</b> جرار مصمم أساسًا للسحب والجر (Drawbar work) — حرث، جر مقطورات ومعدات ثقيلة؛ أولويته قوة الجر والالتصاق مش المرونة.',
        '<b>عام الأغراض (General purpose):</b> متعدد الأغراض، مجهز بقضيب جر للسحب وPTO للأعمال الدورانية ووصلة ثلاثية للمعدات المركبة → يخدم الحرث والبذر والرش والنقل.',
        '<b>جرار المشي — الميزات:</b> محور واحد بعجلتين، محرك <b>3–15 حصان</b>، السواق بيمشي وراه ماسك المقابض ويوجّه المعدة.',
        '<b>نقل الحركة:</b> سير وبكرة ← علبة تروس ← ترس وسلسلة ← المحور ← عجلتي الدفع (بسيط ورخيص وسهل الصيانة).',
        '<b>الاستخدام:</b> المساحات الصغيرة، الصوب الزراعية، البساتين، وحقول الأرز (بيدخل في أرض موحلة بسهولة)، وبيتحمل معدات صغيرة زي محراث دوار ومضخة رش.'
      ] },

    { n: 11, t: 'المعدات والآلات', l: 4,
      en: 'Describe the six main categories of Agricultural Machinery & Equipment (Tractors & Prime Movers, Soil Cultivation & Tillage, Seeding & Planting, Crop Management & Care, Harvesting & Threshing, Post-Harvest & Handling) with two key examples of each.',
      ar: 'اذكر الست فئات الرئيسية للآلات والمعدات الزراعية مع مثالين لكل فئة.',
      pts: [
        '<b>1) الجرارات ومصادر القدرة (Tractors & Prime Movers):</b> الجرار الزراعي · محركات الديزل/المضخات كمصدر قدرة.',
        '<b>2) حرث وإعداد التربة (Soil Cultivation & Tillage):</b> المحراث القلابي · المشط القرصي (وكمان التشيزل والـ Subsoiler).',
        '<b>3) البذر والزراعة (Seeding & Planting):</b> آلة بذر الحبوب (Seed drill) · آلة زراعة الصفوف (Row planter) — وأيضًا شتالة الأرز.',
        '<b>4) رعاية وإدارة المحصول (Crop Management & Care):</b> الرشاش (Boom sprayer) · موزع السماد (Fertilizer spreader) — وأيضًا مضخات الري والرشاش المحوري.',
        '<b>5) الحصاد والدراس (Harvesting & Threshing):</b> آلة الحصاد المركبة (Combine) · آلة الدراس (Thresher) — وأيضًا المحشة والحاصدة الآلية.',
        '<b>6) بعد الحصاد والمناولة (Post-Harvest & Handling):</b> آلة البالات (Baler) · مقطورات النقل (Trailers) — وأيضًا أجهزة التنظيف والتدريج والتخزين.'
      ] },

    { n: 12, t: 'المعدات والآلات', l: 4,
      en: 'How are tractor implements classified by (a) hitching method (mounted, semi-mounted, trailed) and (b) power source (drawn/draft, PTO-driven, both)? Give one example for each.',
      ar: 'إزاي بتتصنف المعدات حسب (أ) طريقة التوصيل (مركبة، نصف مقطورة، مقطورة) و(ب) مصدر القدرة (مسحوبة، PTO، الاثنين)؟ مع مثال لكل نوع.',
      pts: [
        '<b>(أ) حسب التوصيل — مركبة (Mounted):</b> بتتحمل على الوصلة الثلاثية وتترفع بالهيدروليك بالكامل؛ مثال: محراث قلابي مركب أو محراث دوار.',
        '<b>نصف مقطورة (Semi-mounted):</b> جزء منها محمول على الوصلة وجزء بيتحرك على عجلاتها؛ مثال: بعض المحاريث الثقيلة ومشط الأقراص الكبير.',
        '<b>مقطورة (Trailed):</b> بتتسحب بقضيب الجر وعندها عجلاتها؛ مثال: المقطورة، البالة، حاصدة البطاطس.',
        '<b>(ب) حسب مصدر القدرة — مسحوبة (Drawn/Draft):</b> بتشتغل بالجر بس؛ مثال: المسوي (Land leveller) والمشط القرصي.',
        '<b>تعمل بـ PTO:</b> محتاجة قدرة دورانية من عمود الإقلاع؛ مثال: المحراث الدوار (Rotavator) والرشاش.',
        '<b>الاثنين معًا (Both):</b> بتتسحب وبتشتغل بالـ PTO في نفس الوقت؛ مثال: البالة (Round baler) وحاصدة البطاطس وآلة بذر الحبوب.'
      ] },

    { n: 13, t: 'مطابقة القدرة', l: 6,
      en: 'Compare the three core tractor power output mechanisms (Drawbar, PTO shaft, and Hydraulic System / 3-point linkage), and state the ~75% Optimal Load Efficiency Rule.',
      ar: 'قارن بين التلات مخارج الأساسية لقدرة الجرار (قضيب الجر، عمود PTO، النظام الهيدروليكي/الوصلة الثلاثية)، واذكر قاعدة الحمل الأمثل 75%.',
      pts: [
        '<b>1) قضيب الجر (Drawbar):</b> بيحوّل القدرة لسحب أفقي؛ ليه سحب المعدات المقطورة. القدرة المتاحة = قدرة قضيب الجر، وبتتحسب بعد فاقد ناقل الحركة والانزلاق ودحرجة العجلات (حوالي <b>75% من قدرة PTO</b> على تربة صلبة).',
        '<b>2) عمود الإقلاع (PTO):</b> بيحوّل القدرة لدوران لتشغيل المعدات النشطة (الروتافيتور، الرشاش، المحشة، البالة). السرعات القياسية <b>540</b> و<b>1000</b> لفة/دقيقة، وبيوصل له حوالي <b>85–90%</b> من قدرة المحرك.',
        '<b>3) النظام الهيدروليكي / الوصلة الثلاثية:</b> بيرفع وينزل ويضبط المعدات المركبة، وبيدير أسطوانات هيدروليكية (قلب المحراث، الريجات). الوصلة الثلاثية فئاتها محددة بمعيار <b>ISO 730:2009</b> (1N…4).',
        '<b>سلسلة القدرة:</b> المحرك (الحدافة) 100% ← PTO 85–90% ← قضيب الجر ≈75% من PTO.',
        '<b>قاعدة الحمل الأمثل 75%:</b> اختيار معدة بتستهلك حوالي <b>75% من أقصى قدرة للجرار</b> بيحقق أفضل استهلاك للوقود وأقل تآكل؛ أقل = هدر للقدرة والوقود، وأكتر = إجهاد وتآكل وسحب بزيادة.'
      ] },

    { n: 14, t: 'تصنيف الجرارات', l: 3,
      en: 'Compare the three tractor transmission types (Manual, CVT, and Hydrostatic) in terms of gear shifting behavior, efficiency, and best operational use.',
      ar: 'قارن بين أنواع ناقل الحركة التلاتة (يدوي، CVT، هيدروستاتيك) من حيث سلوك تغيير التروس، الكفاءة، وأفضل استخدام.',
      pts: [
        '<b>اليدوي (Manual):</b> مجموعة تروس ثابتة (خطوات)؛ التغيير محتاج فصل الدبرياج و/أو توقيف الجرار؛ <b>كفاءة عالية</b> (أعلى من غيره) لأنه نقل ميكانيكي مباشر؛ أفضل استخدام: الحرث والجر الثقيل والأحمال الثابتة.',
        '<b>CVT (متغير باستمرار):</b> نسبة نقل متغيرة بسلاسة من غير خطوات ومن غير دبرياج، والجرار ماشي؛ بيحافظ على أفضل نقطة تشغيل للمحرك؛ الكفاءة أقل شوية من اليدوي بسبب الفواقد الهيدروليكية/الميكانيكية؛ أفضل استخدام: الأحمال المتغيرة والعمل اللي محتاج تحكم ناعم في السرعة.',
        '<b>الهيدروستاتيك (Hydrostatic):</b> نقل هيدروليكي كامل؛ تحكم دقيق جدًا في السرعة وتغيير اتجاه لحظي من غير دبرياج؛ كفاءته أقل من اليدوي؛ أفضل استخدام: القدرات الصغيرة والمهام الدقيقة (جرارات الحدائق، لوادر صغيرة، معدات محتاجة رجوع/تقدّم متكرر).',
        '<b>الخلاصة للمقارنة:</b> اليدوي = أعلى كفاءة وأرخص · CVT = أفضل توازن بين السلاسة والكفاءة في الأحمال المتغيرة · الهيدروستاتيك = أعلى دقة تحكم وأقل كفاءة، للقدرات الصغيرة.'
      ] }
  ];

  /* ================= أدوات مساعدة ================= */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  var ARL = { a: 'أ', b: 'ب', c: 'ج', d: 'د' };
  var TOTAL = MCQ.length + TF.length + NUM.length;

  /* ---------- كارت سؤال اختيار ---------- */
  function mcqCard(q) {
    var opts = q.o.map(function (o) {
      var ok = o[0] === q.a;
      return '<li class="fr-opt' + (ok ? ' fr-opt-ok' : '') + '">' +
        '<span class="fr-lt">' + ARL[o[0]] + '</span>' +
        '<span class="fr-oen">' + esc(o[1]) + '</span>' +
        '<span class="fr-oar">' + esc(o[2]) + '</span>' +
        (ok ? '<span class="fr-tick">✓</span>' : '') +
        '</li>';
    }).join('');
    var wrong = q.o.filter(function (o) { return o[0] !== q.a; }).map(function (o) {
      return '<li><b>(' + ARL[o[0]] + ') ' + esc(o[1]) + ':</b> ' + (q.w && q.w[o[0]] ? q.w[o[0]] : '') + '</li>';
    }).join('');
    return '<article class="fr-q" id="frq' + q.n + '">' +
      '<div class="fr-qhead"><span class="fr-num">' + q.n + '</span>' +
      '<div><p class="fr-qen">' + esc(q.en) + '</p><p class="fr-qar">' + q.ar + '</p></div></div>' +
      '<ol class="fr-opts">' + opts + '</ol>' +
      '<div class="fr-why"><b>ليه (' + ARL[q.a] + ') هي الصح؟</b> ' + q.why + '</div>' +
      '<div class="fr-wrong"><b>وليه الباقي غلط؟</b><ul>' + wrong + '</ul></div>' +
      (q.note ? '<div class="fr-note"><b>خد بالك:</b> ' + q.note + '</div>' : '') +
      '<div class="fr-meta"><span class="fr-tag">المصطلح/القانون: ' + q.k + '</span>' +
      '<a class="fr-link" href="#/lesson/' + q.l + '">راجع الدرس ' + q.l + '</a></div>' +
      '</article>';
  }

  /* ---------- كارت صح/خطأ ---------- */
  function tfCard(q) {
    return '<article class="fr-q" id="frt' + q.n + '">' +
      '<div class="fr-qhead"><span class="fr-num fr-num-tf">T/F ' + q.n + '</span>' +
      '<div><p class="fr-qen">' + esc(q.en) + '</p><p class="fr-qar">' + q.ar + '</p></div></div>' +
      '<p class="fr-verdict ' + (q.a ? 'fr-true' : 'fr-false') + '">الإجابة: ' + (q.a ? 'صح (True)' : 'خطأ (False)') + '</p>' +
      '<div class="fr-why">' + q.why + '</div>' +
      '<div class="fr-meta"><span class="fr-tag">المصطلح/القانون: ' + q.k + '</span>' +
      '<a class="fr-link" href="#/lesson/' + q.l + '">راجع الدرس ' + q.l + '</a></div>' +
      '</article>';
  }

  /* ---------- المسائل ---------- */
  function step(n, head, body) {
    return '<li><span class="fr-sn">' + n + '</span><div><b>' + head + '</b>' + body + '</div></li>';
  }

  var PROBLEMS = '' +
    '<div class="fr-prob">' +
    '<h4>المسألة 1 — محراث أقراص ترادفي (Tandem disc harrow)</h4>' +
    '<p class="fr-givens"><b>المعطيات:</b> عرض التشغيل W = <b>3.5 م</b> · السرعة S = <b>8 كم/ساعة</b> · كفاءة الحقل FE = <b>80%</b>.</p>' +
    '<p class="fr-ask"><b>المطلوب:</b> (أ) السعة النظرية TFC بالهكتار/ساعة والفدان/ساعة · (ب) السعة الفعلية EFC بالهكتار/ساعة والفدان/ساعة · (ج) الوقت لكل هكتار · (د) إجمالي الساعات لـ 42 هكتار.</p>' +
    '<ol class="fr-steps">' +
    step(1, 'السعة النظرية بالهكتار/ساعة',
      '<div class="fr-eq">TFC = (W × S) ÷ 10 = (3.5 × 8) ÷ 10 = 28 ÷ 10 = <b>2.8 هكتار/ساعة</b></div>' +
      '<p>الـ 10 ثابتة لأن (متر × كم/ساعة × 1000) ÷ 10000 = ÷10.</p>') +
    step(2, 'السعة النظرية بالفدان/ساعة',
      '<div class="fr-eq">TFC = (W × S) ÷ 4.2 = (3.5 × 8) ÷ 4.2 = 28 ÷ 4.2 = <b>6.667 فدان/ساعة</b></div>' +
      '<p>الـ 4.2 هي مساحة الفدان بالمتر المربع: 1000 ÷ 4200 = 1 ÷ 4.2.</p>') +
    step(3, 'السعة الفعلية EFC (نضرب في الكفاءة كنسبة عشرية)',
      '<div class="fr-eq">EFC (هكتار/ساعة) = 2.8 × 0.80 = <b>2.24 هكتار/ساعة</b><br>' +
      'EFC (فدان/ساعة) = 6.667 × 0.80 = <b>5.333 فدان/ساعة</b></div>') +
    step(4, 'الوقت لكل هكتار',
      '<div class="fr-eq">t = 1 ÷ EFC = 1 ÷ 2.24 = <b>0.446 ساعة/هكتار</b> ≈ 26.8 دقيقة/هكتار</div>') +
    step(5, 'إجمالي الساعات لـ 42 هكتار',
      '<div class="fr-eq">T = المساحة ÷ EFC = 42 ÷ 2.24 = <b>18.75 ساعة</b></div>' +
      '<p>أو: 42 هكتار × 0.446 ساعة/هكتار = 18.75 ساعة — نفس الناتج.</p>') +
    '</ol>' +
    '<p class="fr-check"><b>تشييك سريع:</b> 2.8 هكتار/ساعة × 2.381 فدان/هكتار = 6.667 فدان/ساعة ✓ (الهكتار = 10000 م² والفدان = 4200 م²، يعني الهكتار = 2.381 فدان).</p>' +
    '</div>' +

    '<div class="fr-prob">' +
    '<h4>المسألة 2 — محراث حفار (Chisel plow)</h4>' +
    '<p class="fr-givens"><b>المعطيات:</b> W = <b>2.8 م</b> · S = <b>6 كم/ساعة</b> · حرث فعلي A = <b>16 فدان</b> في T = <b>5 ساعات</b> (بما فيها الالتفافات والتأخيرات).</p>' +
    '<p class="fr-ask"><b>المطلوب:</b> (أ) TFC بالهكتار/ساعة والفدان/ساعة · (ب) السعة الفعلية AFC بالفدان/ساعة · (ج) كفاءة الحقل Ef%.</p>' +
    '<ol class="fr-steps">' +
    step(1, 'السعة النظرية بالهكتار/ساعة',
      '<div class="fr-eq">TFC = (2.8 × 6) ÷ 10 = 16.8 ÷ 10 = <b>1.68 هكتار/ساعة</b></div>') +
    step(2, 'السعة النظرية بالفدان/ساعة',
      '<div class="fr-eq">TFC = (2.8 × 6) ÷ 4.2 = 16.8 ÷ 4.2 = <b>4.0 فدان/ساعة</b></div>') +
    step(3, 'السعة الفعلية من بيانات الاختبار',
      '<div class="fr-eq">AFC = المساحة ÷ الزمن = 16 ÷ 5 = <b>3.2 فدان/ساعة</b> (≈ 1.344 هكتار/ساعة)</div>') +
    step(4, 'كفاءة الحقل',
      '<div class="fr-eq">Ef = (AFC ÷ TFC) × 100 = (3.2 ÷ 4.0) × 100 = <b>80%</b></div>' +
      '<p>يعني 20% من وقت الحقل ضاع في الالتفافات والتأخيرات — وده طبيعي لمحراث حفار.</p>') +
    '</ol>' +
    '</div>' +

    '<div class="fr-prob fr-drill">' +
    '<h4>تدريب بأرقام مختلفة — حلّها بنفسك وبعدين افتح الحل</h4>' +
    '<details><summary>تدريب 1: محراث أقراص بعرض 4.0 م بسرعة 9 كم/ساعة وكفاءة حقل 75% — احسب TFC وEFC (هكتار وفدان) والوقت لكل هكتار، وزمن إنجاز 30 هكتار.</summary>' +
    '<div class="fr-eq">TFC = (4.0 × 9) ÷ 10 = <b>3.6 هكتار/ساعة</b> = (4.0 × 9) ÷ 4.2 = <b>8.571 فدان/ساعة</b><br>' +
    'EFC = 3.6 × 0.75 = <b>2.7 هكتار/ساعة</b> = 8.571 × 0.75 = <b>6.429 فدان/ساعة</b><br>' +
    't = 1 ÷ 2.7 = <b>0.370 ساعة/هكتار</b> ≈ 22.2 دقيقة<br>' +
    'الزمن لـ 30 هكتار = 30 ÷ 2.7 = <b>11.11 ساعة</b></div></details>' +
    '<details><summary>تدريب 2: معدة بعرض 3.0 م بسرعة 7 كم/ساعة حرثت 24 فدان في 6 ساعات — احسب TFC وAFC وEf%.</summary>' +
    '<div class="fr-eq">TFC = (3.0 × 7) ÷ 4.2 = 21 ÷ 4.2 = <b>5.0 فدان/ساعة</b> (= 2.1 هكتار/ساعة)<br>' +
    'AFC = 24 ÷ 6 = <b>4.0 فدان/ساعة</b><br>' +
    'Ef = (4.0 ÷ 5.0) × 100 = <b>80%</b></div></details>' +
    '<details><summary>تدريب 3 (بالعكس): عايز تنجز 40 هكتار في 16 ساعة بكفاءة حقل 80% وسرعة 8 كم/ساعة — إيه أقل عرض معدة لازم؟</summary>' +
    '<div class="fr-eq">EFC المطلوبة = 40 ÷ 16 = <b>2.5 هكتار/ساعة</b><br>' +
    'TFC = EFC ÷ Ef = 2.5 ÷ 0.80 = <b>3.125 هكتار/ساعة</b><br>' +
    'TFC = (W × S) ÷ 10 → W = (TFC × 10) ÷ S = (3.125 × 10) ÷ 8 = <b>3.9 متر</b></div>' +
    '<p>يعني محراث بعرض 4 متر أو أكتر يكفي (والعرض المتاح تجاريًا 4 م).</p></details>' +
    '</div>' +

    '<div class="fr-tip"><b>ثوابت لازم تحفظها:</b> 1 هكتار = <b>10000 م²</b> · 1 فدان = <b>4200 م²</b> · 1 هكتار = <b>2.381 فدان</b> · 1 فدان = 0.42 هكتار · 1 كم/ساعة = 1000 م/ساعة · لتحويل مم إلى متر اقسم على 1000.</div>';

  /* ================= المخططات (SVG مرسومة هنا) ================= */
  function box(x, y, w, h, t1, t2, num) {
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" class="fr-bx"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + (t2 ? h / 2 - 3 : h / 2 + 4)) + '" class="fr-t1">' + t1 + '</text>' +
      (t2 ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 13) + '" class="fr-t2">' + t2 + '</text>' : '') +
      (num ? '<circle cx="' + (x + 12) + '" cy="' + (y - 9) + '" r="9.5" class="fr-badge"/><text x="' + (x + 12) + '" y="' + (y - 5) + '" class="fr-bn">' + num + '</text>' : '') +
      '</g>';
  }
  function arr(x1, x2, y) {
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" class="fr-arrow"/>' +
      '<path d="M' + x2 + ' ' + y + ' l-7 -4.5 v9 z" class="fr-ah"/>';
  }

  var SVG_4WD = '<svg viewBox="0 0 768 300" role="img" aria-label="مخطط نظام نقل الحركة في جرار 4WD" class="fr-svg">' +
    '<text x="16" y="24" class="fr-svg-h">4WD Tractor — Transmission / Power Flow</text>' +
    '<line x1="280" y1="202" x2="280" y2="150" class="fr-line"/>' +
    '<line x1="280" y1="150" x2="636" y2="150" class="fr-line"/>' +
    '<line x1="404" y1="150" x2="404" y2="112" class="fr-line"/>' +
    '<line x1="520" y1="150" x2="520" y2="112" class="fr-line"/>' +
    '<line x1="636" y1="150" x2="636" y2="112" class="fr-line"/>' +
    '<circle cx="280" cy="150" r="3.5" class="fr-dot"/>' +
    box(352, 64, 104, 48, 'Belt pulley', 'طارة سير', 8) +
    box(468, 64, 104, 48, 'Hydraulic pump', 'مضخة هيدروليك', 9) +
    box(584, 64, 104, 48, 'PTO shaft', 'عمود إقلاع', 10) +
    box(16, 202, 96, 56, 'Engine', 'المحرك', 1) +
    box(136, 210, 60, 40, 'Clutch', 'دبرياج', 2) +
    box(220, 202, 120, 56, 'Gearbox', 'علبة تروس', 3) +
    box(364, 202, 100, 56, 'Transfer / Bevel', 'ترس مخروطي', 4) +
    box(488, 202, 100, 56, 'Differential', 'تفاضلي', 5) +
    box(612, 210, 80, 40, 'Final drive', 'نقل نهائي', 6) +
    '<circle cx="726" cy="230" r="24" class="fr-wheel"/>' +
    '<text x="726" y="235" class="fr-t2">Wheel</text>' +
    '<circle cx="726" cy="197" r="9.5" class="fr-badge"/><text x="726" y="201" class="fr-bn">7</text>' +
    arr(112, 136, 230) + arr(196, 220, 230) + arr(340, 364, 230) + arr(464, 488, 230) + arr(588, 612, 230) + arr(692, 702, 230) +
    '</svg>';

  var SVG_2WD = '<svg viewBox="0 0 768 300" role="img" aria-label="مخطط نظام نقل الحركة في جرار المشي ثنائي العجلة" class="fr-svg">' +
    '<text x="16" y="24" class="fr-svg-h">Two-Wheel (Walking) Tractor — Transmission</text>' +
    box(16, 130, 96, 56, 'Engine', 'المحرك', 1) +
    box(136, 138, 92, 40, 'Belt & pulley', 'سير وبكرة', 2) +
    box(252, 130, 100, 56, 'Gearbox', 'علبة تروس', 3) +
    box(376, 138, 104, 40, 'Sprocket & chain', 'ترس وسلسلة', 4) +
    box(504, 130, 92, 56, 'Axle', 'المحور', 5) +
    '<circle cx="642" cy="158" r="26" class="fr-wheel"/>' +
    '<text x="642" y="163" class="fr-t2">Drive</text>' +
    '<circle cx="642" cy="123" r="9.5" class="fr-badge"/><text x="642" y="127" class="fr-bn">6</text>' +
    arr(112, 136, 158) + arr(228, 252, 158) + arr(352, 376, 158) + arr(480, 504, 158) + arr(596, 612, 158) +
    '<path d="M302 130 L342 86 L406 64" class="fr-line"/>' +
    '<rect x="406" y="58" width="26" height="10" rx="5" class="fr-grip"/>' +
    '<circle cx="324" cy="98" r="9.5" class="fr-badge"/><text x="324" y="102" class="fr-bn">7</text>' +
    '<text x="512" y="60" class="fr-t2">Handlebars (توجيه)</text>' +
    '<path d="M112 186 L112 236" class="fr-line"/>' +
    '<rect x="64" y="232" width="96" height="26" rx="6" class="fr-bx2"/>' +
    '<text x="112" y="278" class="fr-t2">Rotary tiller / محراث دوار</text>' +
    '<circle cx="64" cy="223" r="9.5" class="fr-badge"/><text x="64" y="227" class="fr-bn">8</text>' +
    '</svg>';

  function cfg(x, label, sub, kind) {
    var g = '<g transform="translate(' + x + ',0)">' +
      '<text x="86" y="20" class="fr-cfg-h">' + label + '</text>' +
      '<text x="86" y="38" class="fr-cfg-s">' + sub + '</text>' +
      '<rect x="70" y="54" width="32" height="98" rx="9" class="fr-body"/>';
    if (kind === 'crawler') {
      g += '<rect x="42" y="50" width="24" height="106" rx="11" class="fr-track"/>' +
        '<rect x="106" y="50" width="24" height="106" rx="11" class="fr-track"/>';
    } else {
      var fh = (kind === 'm') ? 18 : 26;
      var fy = (kind === 'm') ? 60 : 56;
      var fcls = (kind === 'm' || kind === '4') ? 'fr-driven' : 'fr-idle';
      g += '<rect x="46" y="' + fy + '" width="18" height="' + fh + '" rx="6" class="' + fcls + '"/>' +
        '<rect x="108" y="' + fy + '" width="18" height="' + fh + '" rx="6" class="' + fcls + '"/>' +
        '<rect x="46" y="120" width="18" height="26" rx="6" class="fr-driven"/>' +
        '<rect x="108" y="120" width="18" height="26" rx="6" class="fr-driven"/>';
    }
    return g + '</g>';
  }

  var SVG_CFG = '<svg viewBox="0 0 700 215" role="img" aria-label="مخطط علوي لأنظمة دفع الجرار 2WD وMFWD و4WD والمجنزر" class="fr-svg">' +
    cfg(0, '2WD', 'دفع خلفي فقط', '2') +
    cfg(176, 'MFWD', 'دفع أمامي مساعد', 'm') +
    cfg(352, '4WD', 'عجلات متساوية', '4') +
    cfg(528, 'Crawler', 'جنزير / مجنزر', 'crawler') +
    '<text x="16" y="204" class="fr-cfg-l">البرتقالي = عجلات/جنازير مُديرة (Driven) · الرمادي = عجلات حرة (Idle)</text>' +
    '</svg>';

  var DIAGRAM_HTML = '' +
    '<div class="fr-fig">' +
    '<h4>المخطط 1 — نظام نقل الحركة في جرار 4WD (سؤال الرسم Q1)</h4>' +
    SVG_4WD +
    '<p class="fr-cap">المسار الرئيسي من المحرك لليمين لحد العجلة، والخطوط اللي فوق فروع القدرة الإضافية.</p>' +
    '<ol class="fr-parts">' +
    '<li><b>1) المحرك (Engine):</b> مصدر القدرة؛ بيدي القدرة عند الحدافة (Flywheel) — 100%.</li>' +
    '<li><b>2) الدبرياج (Clutch):</b> بيوصل ويفصل القدرة بين المحرك وعلبة التروس، عشان تبديل التروس وبدء الحركة بسلاسة.</li>' +
    '<li><b>3) علبة التروس (Gearbox):</b> بتحوّل السرعة والعزم بمجموعة نسب (تروس) تناسب الحرث أو النقل.</li>' +
    '<li><b>4) الترس المخروطي / النقل (Transfer / Bevel):</b> بيغيّر اتجاه الحركة 90° وينقلها لعمدان أمامي وخلفي في الـ 4WD.</li>' +
    '<li><b>5) الترس التفاضلي (Differential):</b> بيوزّع القدرة على عجلتي المحور وبيسيب كل عجلة تلف بسرعة مختلفة في الالتفاف.</li>' +
    '<li><b>6) النقل النهائي (Final Drive):</b> تخفيض أخير بيزوّد العزم عند العجلة ويقلل السرعة.</li>' +
    '<li><b>7) العجلة (Wheel):</b> بتحوّل العزم لقوة جر عند التلامس مع التربة.</li>' +
    '<li><b>8) طارة السير (Belt pulley):</b> مخرج قدرة لآلات ثابتة (دراس/مضخة) عن طريق سير.</li>' +
    '<li><b>9) المضخة الهيدروليكية (Hydraulic pump):</b> بتغذي النظام الهيدروليكي (الرفع بالوصلة الثلاثية والتوجيه).</li>' +
    '<li><b>10) عمود الإقلاع (PTO):</b> مخرج قدرة دورانية للمعدات النشطة بسرعة 540 أو 1000 لفة/دقيقة.</li>' +
    '</ol>' +
    '<div class="fr-ans"><b>إجابة Q1 (أ) — مسار القدرة من المحرك للعجلة اليمنى:</b> المحرك ← الدبرياج ← علبة التروس ← الترس المخروطي/النقل ← الترس التفاضلي ← النقل النهائي ← العجلة اليمنى.<br>' +
    '<b>(ب) فروع القدرة الإضافية:</b> من علبة التروس بتتفرع: طارة السير (قدرة لآلات ثابتة)، المضخة الهيدروليكية (الرفع والتوجيه)، وعمود الـ PTO (المعدات الدوارة). <b>وظيفة كل جزء:</b> الدبرياج = وصل/فصل القدرة · علبة التروس = تغيير السرعة والعزم · التفاضلي = توزيع القدرة وفرق سرعة العجلتين في الالتفاف · النقل النهائي = تخفيض أخير وزيادة العزم.</div>' +
    '</div>' +

    '<div class="fr-fig">' +
    '<h4>المخطط 2 — نظام نقل الحركة في جرار المشي 2WD (سؤال الرسم Q2)</h4>' +
    SVG_2WD +
    '<p class="fr-cap">جرار محور واحد: المحرك بيحرّك المحور بسير وبكرة، وبعدين ترس وسلسلة — والسواق ماشي وراه.</p>' +
    '<ol class="fr-parts">' +
    '<li><b>1) المحرك:</b> ديزل صغير 3–15 حصان.</li>' +
    '<li><b>2) السير والبكرة (Belt &amp; pulley):</b> نقل بسيط بيمتص الصدمات وبيسمح بفصل سريع.</li>' +
    '<li><b>3) علبة التروس:</b> نسب الحرث/النقل + ترس رجوع (Reverse).</li>' +
    '<li><b>4) الترس والسلسلة (Sprocket &amp; chain):</b> بينقل الحركة للمحور بتخفيض إضافي، ومقاوم للطين.</li>' +
    '<li><b>5) المحور (Axle):</b> بيوصل الحركة للعجلتين.</li>' +
    '<li><b>6) عجلات الدفع:</b> عجلتان كبيرتان (كاوتش بأسنان/قفص حديدي) لزيادة الالتصاق في الطين.</li>' +
    '<li><b>7) المقابض (Handlebars):</b> توجيه وتحكم، وفيها ذراع الدبرياج والغاز.</li>' +
    '<li><b>8) المعدة الخلفية:</b> محراث دوار أو عزاقة بتتصل بالمحور مباشرة.</li>' +
    '</ol>' +
    '<div class="fr-ans"><b>إجابة Q2 (أ):</b> المحرك ← السير والبكرة ← علبة التروس ← الترس والسلسلة ← المحور ← عجلتا الدفع (والمعدة الخلفية بتاخد حركتها من نفس المحور).<br>' +
    '<b>(ب) المقارنة:</b> جرار المشي نقل بسيط ورخيص وخفيف (سير + سلسلة)، سهل الصيانة ومقاوم للطين، لكن عمره أقصر وكفاءته أقل وسرعته محدودة ومفيش تفاضلي كامل ولا PTO مستقل ولا وصلة ثلاثية هيدروليكية. جرار الـ 4WD نقل مغلق كامل (دبرياج ← تروس ← مخروطي ← تفاضلي ← نقل نهائي) بنسب كتيرة، عزم أعلى، تحكم أفضل، وفروع قدرة (PTO/هيدروليك/بكرة) — لكنه أثقل وأغلى وأعقد في الصيانة.</div>' +
    '</div>' +

    '<div class="fr-fig">' +
    '<h4>المخطط 3 — أنظمة الدفع والهيكل (منظر علوي) — سؤال الرسم Q3</h4>' +
    SVG_CFG +
    '<div class="table-wrap"><table class="fr-tbl">' +
    '<thead><tr><th>نظام الدفع</th><th>الميزة الأساسية</th><th>القدرة / الوزن</th><th>أفضل استخدام حقلي</th></tr></thead><tbody>' +
    '<tr><td><b>2WD</b></td><td>أبسط وأرخص، دفع خلفي، 80% من الوزن على المحور الخلفي</td><td>أخف وزن لكل kW؛ قدرة قضيب جر أقل</td><td>الأراضي المستوية والحقول الصغيرة والمتوسطة</td></tr>' +
    '<tr><td><b>MFWD</b> (Front assist)</td><td>محور أمامي مُدير مساعد → أقل انزلاق وأعلى جر</td><td>50–55% من القدرة المقدرة عند قضيب الجر</td><td>الحرث المتوسط والأرض الرطبة/اللينة</td></tr>' +
    '<tr><td><b>4WD</b> (Equal wheels)</td><td>أربع عجلات مُديرة متساوية → ثبات وجر أعلى</td><td>55–60% من القدرة المقدرة عند قضيب الجر</td><td>الحرث الثقيل والمعدات العريضة في المساحات الكبيرة</td></tr>' +
    '<tr><td><b>Crawler / Tracked</b></td><td>أعلى جر وأقل ضغط على التربة (مساحة تلامس كبيرة)</td><td>أعلى وزن لكل kW: 60–68 kg/kW</td><td>الأرض اللينة/الطينية والمنحدرات وحيث نحافظ على بنية التربة</td></tr>' +
    '</tbody></table></div>' +
    '<div class="fr-ans"><b>ملاحظة للامتحان:</b> في الرسم، العجلات/الجنازير البرتقالي هي المُديرة (Driven): في 2WD الخلفيتين بس، في MFWD الخلفيتين + الأماميتين الأصغر، في 4WD الأربعة متساوية، وفي المجنزر الجنزيرين.</div>' +
    '</div>';

  /* ================= المقالي ================= */
  function essayCard(e) {
    var pts = e.pts.map(function (p) { return '<li>' + p.replace(/^<b>\d+\)\s*/, '<b>') + '</li>'; }).join('');
    return '<article class="fr-q fr-essay" id="fre' + e.n + '">' +
      '<div class="fr-qhead"><span class="fr-num fr-num-es">' + e.n + '</span>' +
      '<div><p class="fr-qen">' + esc(e.en) + '</p><p class="fr-qar">' + e.ar + '</p></div></div>' +
      '<div class="fr-why"><b>الإجابة النموذجية (اكتبها نقط مرقمة):</b><ol class="fr-pts">' + pts + '</ol></div>' +
      '<div class="fr-meta"><a class="fr-link" href="#/lesson/' + e.l + '">راجع الدرس ' + e.l + '</a></div>' +
      '</article>';
  }

  /* ================= جدول التدريب ================= */
  function chipsHTML(list) {
    return '<div class="fr-chips" role="group">' + list.map(function (o) {
      return '<button type="button" class="fr-chip" data-pick="' + o[0] + '">' +
        (o[2] ? '<span class="fr-cl">' + o[2] + '</span>' : '') +
        '<span class="fr-ct">' + o[1] + '</span></button>';
    }).join('') + '</div>';
  }

  function blockHTML(letter, title, n, key, body) {
    return '<section class="fr-block" id="fr-blk-' + key + '">' +
      '<div class="fr-bhead">' +
      '<span class="fr-btitle"><span class="fr-badge">' + letter + '</span>' + title + '</span>' +
      '<span class="fr-bcount">' + n + ' سؤال</span>' +
      '<span class="fr-live" data-fr-live>جاوبت 0 من ' + n + '</span>' +
      '</div>' + body + '</section>';
  }

  function mcqRows() {
    var h = '';
    MCQ.forEach(function (q) {
      h += '<tr class="fr-row" data-fr-row data-type="mcq" data-ans="' + q.a + '" data-topic="' + esc(q.t) + '" data-lesson="' + q.l + '">' +
        '<td class="fr-i">' + q.n + '</td>' +
        '<td class="fr-qc"><span class="fr-qe">' + esc(q.en) + '</span><span class="fr-qa">' + q.ar + '</span>' +
        chipsHTML(q.o.map(function (o) { return [o[0], esc(o[1]), ARL[o[0]]]; })) + '</td>' +
        '<td class="fr-c" data-fr-cell></td></tr>';
    });
    return h;
  }

  function tfRows() {
    var h = '';
    TF.forEach(function (q) {
      h += '<tr class="fr-row" data-fr-row data-type="tf" data-ans="' + (q.a ? 'true' : 'false') + '" data-topic="' + esc(q.t) + '" data-lesson="' + q.l + '">' +
        '<td class="fr-i">T' + q.n + '</td>' +
        '<td class="fr-qc"><span class="fr-qe">' + esc(q.en) + '</span><span class="fr-qa">' + q.ar + '</span>' +
        chipsHTML([['true', 'صح', ''], ['false', 'خطأ', '']]) + '</td>' +
        '<td class="fr-c" data-fr-cell></td></tr>';
    });
    return h;
  }

  function numRows() {
    var h = '';
    NUM.forEach(function (q) {
      h += '<div class="fr-row fr-row-num" data-fr-row data-type="num" data-ans="' + q.ans + '" data-tol="' + q.tol + '" data-topic="' + esc(q.t) + '" data-lesson="' + q.l + '">' +
          '<div class="fr-numcard">' +
            '<div class="fr-numhead"><span class="fr-numbadge">P' + q.n + '</span><span class="fr-numtitle">' + q.title + '</span></div>' +
            '<p class="fr-numgivens"><b>المعطيات:</b> ' + q.givens + '</p>' +
            '<p class="fr-numask"><b>المطلوب:</b> ' + q.ask + '</p>' +
            '<div class="fr-numin"><input type="text" inputmode="decimal" data-fr-input placeholder="اكتب الرقم" aria-label="إجابة المسألة ' + q.n + '"><span class="fr-unit">' + q.unit + '</span><button type="button" class="fr-vbtn" data-fr-verify>تحقق</button></div>' +
            '<div class="fr-c fr-c-num" data-fr-cell></div>' +
          '</div></div>';
    });
    return h;
  }

  function num(v) {
    var s = String(v).replace(/[٫,]/g, '.').replace(/\s/g, '').replace(/[^\d.\-]/g, '');
    var f = parseFloat(s);
    return isNaN(f) ? null : f;
  }
  function isRight(row, val) {
    if (val === '' || val === null || typeof val === 'undefined') return null;
    var t = row.getAttribute('data-type'), ans = row.getAttribute('data-ans');
    if (t === 'num') {
      var a = num(val), b = num(ans);
      if (a === null) return false;
      var tol = parseFloat(row.getAttribute('data-tol') || '1') / 100;
      return Math.abs(a - b) <= Math.abs(b) * tol + 1e-9;
    }
    return String(val) === ans;
  }
  function labelFor(row, val) {
    var t = row.getAttribute('data-type');
    if (t === 'num') return val;
    if (t === 'tf') return val === 'true' ? 'صح' : 'خطأ';
    return ARL[val] || val;
  }
  function picked(row) {
    var inp = row.querySelector('input[data-fr-input]');
    if (inp) return row.getAttribute('data-checked') === '1' ? inp.value : '';
    return row.getAttribute('data-picked') || '';
  }

  function initGrid(root) {
    var KEY = 'mz_final_grid_v2';
    var rows = function () { return Array.prototype.slice.call(root.querySelectorAll('[data-fr-row]')); };
    function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
    function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

    function paint(row, val) {
      var c = row.querySelector('[data-fr-cell]');
      var chips = Array.prototype.slice.call(row.querySelectorAll('.fr-chip'));
      chips.forEach(function (b) { b.classList.remove('on', 'ok', 'bad'); });
      row.classList.remove('fr-ok', 'fr-bad');
      var on = null;
      chips.forEach(function (b) {
        if (b.getAttribute('data-pick') === String(val)) { b.classList.add('on'); on = b; }
      });
      if (!c) return null;
      var ok = isRight(row, val);
      var nin = row.querySelector('input[data-fr-input]');
      var vbtn = row.querySelector('[data-fr-verify]');
      if (nin && vbtn) {
        if (ok === null) {
          nin.readOnly = false;
          row.removeAttribute('data-checked');
          vbtn.textContent = 'تحقق';
        } else {
          nin.readOnly = true;
          row.setAttribute('data-checked', '1');
          vbtn.textContent = 'جرّب تاني';
        }
      }
      if (ok === null) { c.textContent = ''; return null; }
      var ans = row.getAttribute('data-ans');
      if (ok) {
        row.classList.add('fr-ok');
        if (on) { on.classList.remove('on'); on.classList.add('ok'); }
        c.textContent = '✓ صح';
      } else {
        row.classList.add('fr-bad');
        if (on) { on.classList.remove('on'); on.classList.add('bad'); }
        chips.forEach(function (b) {
          if (b.getAttribute('data-pick') === ans) b.classList.add('ok');
        });
        c.innerHTML = '✗ الصح: <b>' + labelFor(row, ans) + '</b>';
      }
      return ok;
    }
    function tally() {
      var done = 0, right = 0, topics = {};
      rows().forEach(function (r) {
        var v = picked(r);
        var topic = r.getAttribute('data-topic') || 'عام';
        if (!topics[topic]) topics[topic] = { right: 0, total: 0, lesson: r.getAttribute('data-lesson') };
        var ok = isRight(r, v);
        if (ok === null) return;
        done++; topics[topic].total++;
        if (ok) { right++; topics[topic].right++; }
      });
      return { done: done, right: right, total: rows().length, topics: topics };
    }
    function live() {
      var els = Array.prototype.slice.call(root.querySelectorAll('[data-fr-live]'));
      els.forEach(function (el) {
        var blk = el.closest('.fr-block');
        var rs = blk ? Array.prototype.slice.call(blk.querySelectorAll('[data-fr-row]')) : rows();
        var done = rs.filter(function (r) { return isRight(r, picked(r)) !== null; }).length;
        el.textContent = (blk ? 'جاوبت ' : 'الإجمالي: جاوبت ') + done + ' من ' + rs.length;
      });
    }
    function result() {
      var box = root.querySelector('[data-fr-result]');
      if (!box) return;
      var t = tally();
      var pct = t.done ? Math.round(t.right / t.done * 100) : 0;
      var weak = Object.keys(t.topics).filter(function (k) {
        var x = t.topics[k];
        return x.total > 0 && x.right / x.total < 0.7;
      });
      var msg = pct >= 85 ? 'ممتاز — جاهز للفاينل' : pct >= 70 ? 'كويس، بس فيه نقط محتاجة مراجعة' : 'محتاج ترجع للدروس اللي تحت تاني';
      var html = '<h4>نتيجتك</h4>';
      if (!t.done) {
        html += '<div class="fr-score">لسه ما جاوبتش</div><p>اضغط على إجابة تحت أي سؤال، والتصحيح بيظهر جنبه على طول.</p>';
      } else if (t.done < t.total) {
        html += '<div class="fr-score">صح ' + t.right + ' من ' + t.done + ' جاوبتهم · ' + pct + '%</div>' +
          '<p>' + msg + ' · لسه فيه <b>' + (t.total - t.done) + '</b> سؤال من ' + t.total + ' مش متجاوب (النسبة محسوبة على اللي جاوبته بس).</p>';
      } else {
        html += '<div class="fr-score">' + t.right + ' من ' + t.total + ' · ' + pct + '%</div><p>' + msg + '</p>';
      }
      if (weak.length) {
        html += '<div class="fr-weak"><b>نقط الضعف (أقل من 70%):</b><ul>';
        weak.forEach(function (k) {
          var x = t.topics[k];
          html += '<li>' + k + ' — ' + x.right + ' من ' + x.total +
            (x.lesson ? ' · <a href="#/lesson/' + x.lesson + '">راجع الدرس ' + x.lesson + '</a>' : '') + '</li>';
        });
        html += '</ul></div>';
      } else if (t.done) {
        html += '<p><b>مفيش نقط ضعف تحت 70% في اللي جاوبته.</b></p>';
      }
      box.innerHTML = html;
      box.hidden = false;
    }
    function restore() {
      var saved = load(), rs = rows();
      rs.forEach(function (r, i) {
        var v = saved[i];
        if (!v) return;
        var inp = r.querySelector('input[data-fr-input]');
        if (inp) {
          var val = (typeof v === 'object') ? v.v : v;
          var checked = (typeof v === 'object') ? !!v.c : false;
          inp.value = val;
          if (checked) paint(r, val);
        } else {
          r.setAttribute('data-picked', v);
          paint(r, v);
        }
      });
      live();
    }
    function remember(row, val) {
      var saved = load(), i = rows().indexOf(row);
      if (row.getAttribute('data-type') === 'num') {
        if (val) saved[i] = { v: val, c: 1 }; else delete saved[i];
      } else {
        if (val) saved[i] = val; else delete saved[i];
      }
      save(saved);
      live();
    }

    root.addEventListener('click', function (e) {
      var vbtn = e.target.closest('[data-fr-verify]');
      if (vbtn) {
        var nr = vbtn.closest('[data-fr-row]');
        if (!nr) return;
        var ninp = nr.querySelector('input[data-fr-input]');
        if (nr.getAttribute('data-checked') === '1') {
          if (ninp) { ninp.value = ''; ninp.readOnly = false; }
          paint(nr, '');
          remember(nr, '');
          if (ninp) ninp.focus();
        } else {
          if (!ninp || !ninp.value.trim()) { if (ninp) ninp.focus(); return; }
          paint(nr, ninp.value);
          remember(nr, ninp.value);
        }
        return;
      }
      var chip = e.target.closest('[data-pick]');
      if (chip) {
        var row = chip.closest('[data-fr-row]');
        if (!row) return;
        var v = chip.getAttribute('data-pick');
        if (row.getAttribute('data-picked') === v) { row.removeAttribute('data-picked'); paint(row, ''); remember(row, ''); }
        else { row.setAttribute('data-picked', v); paint(row, v); remember(row, v); }
        return;
      }
      if (e.target.closest('[data-fr-check]')) {
        rows().forEach(function (r) { paint(r, picked(r)); });
        result();
        var box = root.querySelector('[data-fr-result]');
        if (box && box.scrollIntoView) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      if (e.target.closest('[data-fr-reset]')) {
        rows().forEach(function (r) {
          var inp = r.querySelector('input[data-fr-input]');
          if (inp) { inp.value = ''; inp.readOnly = false; }
          r.removeAttribute('data-picked');
          r.removeAttribute('data-checked');
          var vb = r.querySelector('[data-fr-verify]');
          if (vb) vb.textContent = 'تحقق';
          var c = r.querySelector('[data-fr-cell]');
          if (c) c.textContent = '';
          r.classList.remove('fr-ok', 'fr-bad');
          Array.prototype.slice.call(r.querySelectorAll('.fr-chip')).forEach(function (b) {
            b.classList.remove('on', 'ok', 'bad');
          });
        });
        save({});
        var box = root.querySelector('[data-fr-result]');
        if (box) { box.hidden = true; box.innerHTML = ''; }
        live();
      }
    });
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var el = e.target;
      if (!el || !el.closest) return;
      var inp = el.closest('input[data-fr-input]');
      if (!inp) return;
      var row = inp.closest('[data-fr-row]');
      if (!row) return;
      if (row.getAttribute('data-checked') === '1') return;
      e.preventDefault();
      var vb = row.querySelector('[data-fr-verify]');
      if (vb) vb.click();
    });
    root.addEventListener('input', function (e) {
      var inp = e.target.closest('input[data-fr-input]');
      if (!inp) return;
      var row = inp.closest('[data-fr-row]');
      if (!row) return;
      if (row.getAttribute('data-type') === 'num') return;
      paint(row, inp.value);
      remember(row, inp.value);
    });
    restore();
  }

  /* ================= البناء ================= */
  function build() {
    var host = document.getElementById('finalReview');
    if (!host) return;

    var html = '' +
      '<div class="fr-hero">' +
      '<p class="fr-lead">ده ملف الفاينل الرسمي (BATU — أ.د. هاني مهنا ود. أحمد السرجاني)، <b>قسم الميكنة والتريلات بس</b>: 30 اختيار من متعدد، 14 صح/خطأ، مسائل السعة الحقلية، أسئلة الرسم، و11 سؤال مقالي. كل سؤال مشروح: ليه الإجابة صح، وليه كل خيار تاني غلط، والمصطلح أو القانون اللي بيقيسه، والدرس اللي تراجعه.</p>' +
      '<div class="fr-stats">' +
      '<span class="fr-stat"><b>' + TOTAL + '</b> سؤال في جدول التدريب</span>' +
      '<span class="fr-stat"><b>30</b> اختيار مشروح</span>' +
      '<span class="fr-stat"><b>14</b> صح/خطأ</span>' +
      '<span class="fr-stat"><b>11</b> مقالي بإجابة نموذجية</span>' +
      '</div>' +
      '<p class="fr-how"><b>امشي بالترتيب:</b> اقرأ شرح الأسئلة، بعدين المسائل خطوة خطوة، بعدين المخططات، وبعدها اقفل الكتاب وجاوب جدول التدريب كله — النتيجة هتقولك نقط ضعفك ولينك الدرس اللي تراجعه. المقالي آخر حاجة، احفظ نقاطه.</p>' +
      '</div>' +

      '<h3 id="fr-a">أ) شرح أسئلة الاختيار من متعدد (1–30)</h3>' +
      '<p class="fr-note-p">السؤال بنصه الإنجليزي زي ما هيجي في الامتحان، وتحته بالعربي، وبعدين ليه الإجابة صح وليه الباقي غلط.</p>' +
      '<div class="fr-list">' + MCQ.map(mcqCard).join('') + '</div>' +

      '<h3 id="fr-b">ب) شرح أسئلة صح / خطأ (14 سؤال ميكنة)</h3>' +
      '<div class="fr-list">' + TF.map(tfCard).join('') + '</div>' +

      '<h3 id="fr-c">ج) مسائل السعة الحقلية — خطوة خطوة بالوحدات</h3>' +
      '<div class="fr-law">' +
      '<div><span class="fr-lname">TFC (هكتار/ساعة)</span><b>W × S ÷ 10</b></div>' +
      '<div><span class="fr-lname">TFC (فدان/ساعة)</span><b>W × S ÷ 4.2</b></div>' +
      '<div><span class="fr-lname">EFC</span><b>TFC × Ef</b></div>' +
      '<div><span class="fr-lname">Ef %</span><b>(AFC ÷ TFC) × 100</b></div>' +
      '<div><span class="fr-lname">AFC</span><b>المساحة ÷ الزمن</b></div>' +
      '<div><span class="fr-lname">الزمن لكل هكتار</span><b>t = 1 ÷ EFC</b></div>' +
      '</div>' +
      PROBLEMS +

      '<h3 id="fr-d">د) أسئلة الرسم والأنظمة (4WD / 2WD / أنظمة الدفع)</h3>' +
      '<p class="fr-note-p">المخططات مرسومة هنا من الأول (مش صور من الكتاب)، وكل جزء مرقّم ومشروح تحته.</p>' +
      DIAGRAM_HTML +

      '<h3 id="fr-e">هـ) جدول التدريب — كل أسئلة الميكنة</h3>' +
      '<p class="fr-note-p">الاختيارات ظاهرة تحت كل سؤال — اضغط على اللي تختاره، والتصحيح بيظهر جنبه على طول. خانات المسائل بتتكتب بالأرقام. إجاباتك محفوظة على جهازك.</p>' +
      '<div class="fr-gridbar"><span class="fr-live" data-fr-live>الإجمالي: جاوبت 0 من ' + TOTAL + '</span>' +
      '<span class="fr-gbtns"><button class="btn primary" data-fr-check>صحّح الجدول وطلع النتيجة</button>' +
      '<button class="btn ghost" data-fr-reset>مسح الإجابات</button></span></div>' +
      blockHTML('أ', 'اختيار من متعدد', MCQ.length, 'mcq',
        '<div class="table-wrap fr-wrap"><table class="fr-grid">' +
        '<thead><tr><th>#</th><th>السؤال والاختيارات</th><th>التصحيح</th></tr></thead>' +
        '<tbody data-fr-rows="mcq">' + mcqRows() + '</tbody></table></div>') +
      blockHTML('ب', 'صح / خطأ', TF.length, 'tf',
        '<div class="table-wrap fr-wrap"><table class="fr-grid">' +
        '<thead><tr><th>#</th><th>السؤال والاختيارات</th><th>التصحيح</th></tr></thead>' +
        '<tbody data-fr-rows="tf">' + tfRows() + '</tbody></table></div>') +
      blockHTML('ج', 'مسائل السعة الحقلية', NUM.length, 'num',
        '<div class="fr-numlist" data-fr-rows="num">' + numRows() + '</div>') +
      '<div class="fr-result" data-fr-result hidden></div>' +

      '<h3 id="fr-f">و) الأسئلة المقالية (4–14) — إجابات نموذجية</h3>' +
      '<p class="fr-note-p">كل إجابة متقسمة نقط مرقمة — اكتبها كده في الامتحان: عنوان قصير + نقط + المصطلح الإنجليزي جنب كل فكرة.</p>' +
      '<div class="fr-list">' + ESSAY.map(essayCard).join('') + '</div>';

    host.innerHTML = html;

    initGrid(host);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
