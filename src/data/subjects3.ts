import type { RawUnit, Topic } from './types'
/* Chapters added from Karan's "Other Subjects" notes. Notes are written in our own words;
   most questions come from src/data/bank/*.txt (generated or hand-written). */

const T = (t: string, te: string, pts: [string, string][], trick?: string): Topic => ({ t, te, pts, trick })

export const MATHS2: RawUnit[] = [
  { id: 'area', hi: 'क्षेत्रफल और परिमाप', en: 'Area & perimeter', topics: [
    T('आयत और वर्ग', 'Rectangle & square', [
      ['आयत: क्षेत्रफल = l × b; परिमाप = 2(l + b); विकर्ण = √(l² + b²)।', 'Rectangle: area = l × b; perimeter = 2(l + b); diagonal = √(l² + b²).'],
      ['वर्ग: क्षेत्रफल = a² = (विकर्ण)² ÷ 2; परिमाप = 4a; विकर्ण = a√2।', 'Square: area = a² = d² ÷ 2; perimeter = 4a; diagonal = a√2.'],
      ['बाड़/फेंसिंग का खर्च परिमाप से, और फर्श/रंगाई का खर्च क्षेत्रफल से निकलता है।', 'Fencing cost uses perimeter; flooring or painting cost uses area.'],
      ['बाहर की ओर w चौड़े रास्ते का क्षेत्रफल = 2w(l + b + 2w); अंदर की ओर = 2w(l + b − 2w)।', 'Path of width w outside = 2w(l + b + 2w); inside = 2w(l + b − 2w).']]),
    T('अन्य आकृतियाँ', 'Other figures', [
      ['समांतर चतुर्भुज: क्षेत्रफल = आधार × ऊँचाई।', 'Parallelogram: area = base × height.'],
      ['समचतुर्भुज: क्षेत्रफल = d₁ × d₂ ÷ 2; भुजा = ½√(d₁² + d₂²) (विकर्ण एक-दूसरे को समकोण पर समद्विभाजित करते हैं)।', 'Rhombus: area = d₁ × d₂ ÷ 2; side = ½√(d₁² + d₂²) (diagonals bisect at right angles).'],
      ['समलंब: क्षेत्रफल = ½ × (समांतर भुजाओं का योग) × ऊँचाई।', 'Trapezium: area = ½ × (sum of parallel sides) × height.'],
      ['भुजा/लंबाई x% और y% बदलें तो क्षेत्रफल में परिवर्तन = x + y + xy/100 (कमी के लिए ऋण चिह्न लगाएँ)।', 'If two dimensions change by x% and y%, area changes by x + y + xy/100 (use minus for a decrease).']],
      'वर्ग की भुजा 10% बढ़े → क्षेत्रफल 10 + 10 + 1 = 21% बढ़ेगा'),
  ], q: [] },
  { id: 'circle', hi: 'वृत्त', en: 'Circle', topics: [
    T('सूत्र', 'Formulas', [
      ['परिधि = 2πr = πd; क्षेत्रफल = πr²; π = 22/7 या 3.14।', 'Circumference = 2πr = πd; area = πr²; π = 22/7 or 3.14.'],
      ['अर्धवृत्त का परिमाप = πr + 2r; क्षेत्रफल = πr²/2।', 'Semicircle perimeter = πr + 2r; area = πr²/2.'],
      ['त्रिज्यखंड (कोण θ): क्षेत्रफल = (θ/360) × πr²; चाप की लंबाई = (θ/360) × 2πr।', 'Sector (angle θ): area = (θ/360) × πr²; arc = (θ/360) × 2πr.'],
      ['पहिए का 1 चक्कर = उसकी परिधि जितनी दूरी।', 'One revolution of a wheel covers its circumference.'],
      ['त्रिज्या k गुनी → परिधि k गुनी, क्षेत्रफल k² गुना।', 'Radius ×k → circumference ×k, area ×k².']]),
    T('वृत्त के गुण', 'Properties', [
      ['केंद्र से जीवा पर डाला गया लंब उसे समद्विभाजित करता है।', 'The perpendicular from the centre bisects a chord.'],
      ['अर्धवृत्त में बना कोण 90° होता है; एक ही चाप से केंद्र पर बना कोण, परिधि पर बने कोण का दोगुना होता है।', 'The angle in a semicircle is 90°; the angle at the centre is twice the angle at the circumference on the same arc.'],
      ['स्पर्शरेखा, स्पर्श बिंदु पर त्रिज्या के लंबवत होती है; बाहरी बिंदु से खींची दो स्पर्शरेखाएँ बराबर होती हैं।', 'A tangent is perpendicular to the radius at the point of contact; two tangents from an outside point are equal.'],
      ['समकोण त्रिभुज की परित्रिज्या = कर्ण/2; अंतःत्रिज्या = (a + b − c)/2।', 'Right triangle: circumradius = hypotenuse/2; inradius = (a + b − c)/2.']]),
  ], q: [] },
  { id: 'lines', hi: 'रेखाएँ और कोण', en: 'Lines & angles', topics: [
    T('कोणों के प्रकार', 'Kinds of angles', [
      ['न्यून < 90°, समकोण = 90°, अधिक कोण 90°–180°, ऋजु कोण = 180°, प्रतिवर्ती 180°–360°।', 'Acute < 90°, right = 90°, obtuse 90°–180°, straight = 180°, reflex 180°–360°.'],
      ['पूरक कोणों का योग 90°; संपूरक कोणों का योग 180°।', 'Complementary angles add to 90°; supplementary to 180°.'],
      ['दो रेखाएँ काटें तो शीर्षाभिमुख कोण बराबर होते हैं।', 'Vertically opposite angles are equal.'],
      ['किसी बिंदु के चारों ओर सभी कोणों का योग 360°।', 'Angles round a point add to 360°.']]),
    T('समांतर रेखाएँ और तिर्यक रेखा', 'Parallel lines & a transversal', [
      ['संगत कोण बराबर; एकांतर अंतःकोण बराबर।', 'Corresponding angles are equal; alternate interior angles are equal.'],
      ['तिर्यक रेखा के एक ही ओर के अंतःकोणों का योग 180°।', 'Co-interior angles (same side) add to 180°.'],
      ['घड़ी की सुइयों के बीच कोण = |30H − 11M/2|।', 'Angle between clock hands = |30H − 11M/2|.']],
      'पूरक और संपूरक का अंतर हमेशा 90° होता है'),
  ], q: [] },
  { id: 'triangle', hi: 'त्रिभुज', en: 'Triangle', topics: [
    T('मूल नियम', 'Basic rules', [
      ['तीनों कोणों का योग 180°; बहिष्कोण = दोनों अंतःसम्मुख कोणों का योग।', 'Angles add to 180°; an exterior angle equals the sum of the two opposite interior angles.'],
      ['किन्हीं दो भुजाओं का योग तीसरी से बड़ा और अंतर तीसरी से छोटा होता है।', 'Any two sides add to more than the third; their difference is less than the third.'],
      ['पाइथागोरस: कर्ण² = आधार² + लंब²। प्रमुख त्रिक: (3,4,5), (5,12,13), (8,15,17), (7,24,25)।', 'Pythagoras: hyp² = base² + height². Triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).']]),
    T('क्षेत्रफल', 'Area', [
      ['क्षेत्रफल = ½ × आधार × ऊँचाई।', 'Area = ½ × base × height.'],
      ['हीरोन सूत्र: s = (a + b + c)/2, क्षेत्रफल = √[s(s−a)(s−b)(s−c)]।', "Heron's formula: s = (a + b + c)/2, area = √[s(s−a)(s−b)(s−c)]."],
      ['समबाहु त्रिभुज: क्षेत्रफल = (√3/4)a²; ऊँचाई = (√3/2)a।', 'Equilateral: area = (√3/4)a²; height = (√3/2)a.'],
      ['केंद्रक माध्यिका को 2 : 1 में बाँटता है; लंबकेंद्र शीर्षलंबों से, अंतःकेंद्र कोण-समद्विभाजकों से बनता है।', 'The centroid divides each median 2 : 1; orthocentre — altitudes; incentre — angle bisectors.']]),
  ], q: [] },
  { id: 'polygon', hi: 'बहुभुज और उसके कोण', en: 'Polygons & their angles', topics: [
    T('सूत्र', 'Formulas', [
      ['n भुजाओं वाले बहुभुज के अंतःकोणों का योग = (n − 2) × 180°।', 'Sum of interior angles of an n-gon = (n − 2) × 180°.'],
      ['सभी बहिष्कोणों का योग हमेशा 360°; सम बहुभुज का प्रत्येक बहिष्कोण = 360°/n।', 'Exterior angles always add to 360°; each exterior angle of a regular n-gon = 360°/n.'],
      ['प्रत्येक अंतःकोण + बहिष्कोण = 180°।', 'Each interior + exterior angle = 180°.'],
      ['विकर्णों की संख्या = n(n − 3)/2।', 'Number of diagonals = n(n − 3)/2.'],
      ['सम षट्भुज का प्रत्येक अंतःकोण 120°, सम अष्टभुज का 135°, सम पंचभुज का 108°।', 'Regular hexagon 120° each, octagon 135°, pentagon 108°.']],
      'भुजाएँ निकालनी हों तो पहले बहिष्कोण निकालें: n = 360 ÷ बहिष्कोण'),
  ], q: [] },
  { id: 'volume', hi: 'आयतन और पृष्ठीय क्षेत्रफल', en: 'Volume & surface area', topics: [
    T('घन और घनाभ', 'Cube & cuboid', [
      ['घन: आयतन a³; संपूर्ण पृष्ठ 6a²; पार्श्व पृष्ठ 4a²; विकर्ण a√3।', 'Cube: volume a³; total surface 6a²; lateral 4a²; diagonal a√3.'],
      ['घनाभ: आयतन lbh; संपूर्ण पृष्ठ 2(lb + bh + hl); विकर्ण √(l² + b² + h²)।', 'Cuboid: volume lbh; total surface 2(lb + bh + hl); diagonal √(l² + b² + h²).'],
      ['1 मी³ = 1000 लीटर; 1 लीटर = 1000 सेमी³।', '1 m³ = 1000 litres; 1 litre = 1000 cm³.']]),
    T('बेलन, शंकु, गोला', 'Cylinder, cone, sphere', [
      ['बेलन: आयतन πr²h; वक्र पृष्ठ 2πrh; संपूर्ण पृष्ठ 2πr(r + h)।', 'Cylinder: volume πr²h; curved surface 2πrh; total 2πr(r + h).'],
      ['शंकु: आयतन ⅓πr²h; तिर्यक ऊँचाई l = √(r² + h²); वक्र पृष्ठ πrl।', 'Cone: volume ⅓πr²h; slant height l = √(r² + h²); curved surface πrl.'],
      ['गोला: आयतन (4/3)πr³; पृष्ठ 4πr²। अर्धगोला: आयतन (2/3)πr³; संपूर्ण पृष्ठ 3πr²।', 'Sphere: volume (4/3)πr³; surface 4πr². Hemisphere: volume (2/3)πr³; total surface 3πr².'],
      ['पिघलाकर नई वस्तु बनाने पर आयतन वही रहता है।', 'When melted and recast, the volume stays the same.']],
      'समान आधार और ऊँचाई: शंकु का आयतन = बेलन का 1/3'),
  ], q: [] },
]

export const REASONING2: RawUnit[] = [
  { id: 'syllogism', hi: 'न्याय निगमन (सिलोजिज़्म)', en: 'Syllogism', topics: [
    T('वेन आरेख से हल', 'Solve with Venn diagrams', [
      ['हर कथन को सत्य मानें, चाहे वह अटपटा लगे; निष्कर्ष तभी मानें जब वह हर संभव आरेख में सही हो।', 'Treat every statement as true even if odd; accept a conclusion only if it holds in every possible diagram.'],
      ['"सभी A, B हैं" से "कुछ A, B हैं" और "कुछ B, A हैं" निकलता है, पर "सभी B, A हैं" नहीं।', '"All A are B" gives "Some A are B" and "Some B are A", but not "All B are A".'],
      ['"कुछ A, B हैं" ⇄ "कुछ B, A हैं" (दोनों तरफ़ से सही); "कोई A, B नहीं" ⇄ "कोई B, A नहीं"।', '"Some A are B" ⇄ "Some B are A"; "No A is B" ⇄ "No B is A".'],
      ['सभी + सभी = सभी; सभी + कोई नहीं = कोई नहीं; कुछ + सभी = कुछ; कुछ + कोई नहीं = कुछ नहीं; कुछ + कुछ = कोई निश्चित निष्कर्ष नहीं।', 'All + All = All; All + No = No; Some + All = Some; Some + No = Some not; Some + Some = no definite conclusion.'],
      ['"या तो I या II": जब दोनों निष्कर्ष अलग-अलग निश्चित न हों पर एक साथ पूरी संभावना ढकें (जैसे "कुछ A, C हैं" और "कोई A, C नहीं है")।', '"Either I or II": when neither is certain alone but together they cover every case (e.g. "Some A are C" / "No A is C").']],
      'कुछ + कुछ = कोई निष्कर्ष नहीं — परीक्षा का सबसे आम जाल'),
  ], q: [] },
  { id: 'ranking', hi: 'क्रम और रैंकिंग', en: 'Order & ranking', topics: [
    T('सूत्र', 'Formulas', [
      ['कुल व्यक्ति = ऊपर से स्थान + नीचे से स्थान − 1।', 'Total = rank from top + rank from bottom − 1.'],
      ['नीचे से स्थान = कुल − ऊपर से स्थान + 1।', 'Rank from bottom = total − rank from top + 1.'],
      ['दो व्यक्तियों के बीच (जब एक-दूसरे को पार न करें) = कुल − (दोनों स्थानों का योग)।', 'People between two (no overlap) = total − (sum of both ranks).'],
      ['तुलना वाले प्रश्नों में (लंबा/भारी) एक रेखा पर क्रम बनाएँ: A > B > C …', 'For comparisons (taller/heavier) build one line: A > B > C …']]),
  ], q: [] },
  { id: 'missing', hi: 'लुप्त संख्या', en: 'Missing number', topics: [
    T('कैसे खोजें', 'How to find the rule', [
      ['पहले पंक्ति देखें, फिर स्तंभ; एक नियम हर पंक्ति पर लागू होना चाहिए।', 'Check rows first, then columns; one rule must fit every row.'],
      ['आम नियम: योग, गुणनफल, (a + b)², a² + b², a × b + c, अंकों का योग।', 'Common rules: sum, product, (a + b)², a² + b², a × b + c, digit sum.'],
      ['आकृति वाले प्रश्नों में बीच की संख्या अक्सर चारों कोनों की संख्याओं से बनती है।', 'In figure questions the centre is usually built from the outer numbers.']]),
  ], q: [] },
  { id: 'puzzle', hi: 'पहेली (बैठक व्यवस्था)', en: 'Puzzle (seating arrangement)', topics: [
    T('पंक्ति में बैठना', 'Linear seating', [
      ['उत्तर की ओर मुँह हो तो आपका दायाँ = पूर्व (आरेख में दाईं ओर); दक्षिण की ओर मुँह हो तो उल्टा।', 'Facing north, your right is the page’s right; facing south it is reversed.'],
      ['पहले निश्चित सूचना (छोर, बीच, "ठीक दाएँ") रखें, फिर "पड़ोसी नहीं" जैसी नकारात्मक सूचना से विकल्प काटें।', 'Place fixed facts first (ends, middle, "immediately right"), then cut options with negatives like "not neighbours".'],
      ['n व्यक्तियों में बीच वाला (n + 1)/2वें स्थान पर (n विषम हो तो)।', 'With n people (odd), the middle seat is (n + 1)/2.']]),
    T('वृत्ताकार बैठक', 'Circular seating', [
      ['केंद्र की ओर मुँह हो तो दायाँ = वामावर्त (घड़ी की सुई के उल्टा) और बायाँ = दक्षिणावर्त; बाहर की ओर मुँह हो तो ठीक उल्टा।', 'Facing the centre: right = anticlockwise, left = clockwise; facing outward it is the reverse.'],
      ['वृत्त में कोई छोर नहीं होता; किसी एक व्यक्ति को स्थिर मानकर शुरू करें।', 'A circle has no ends; fix one person and start.']]),
  ], q: [] },
  { id: 'alpha', hi: 'वर्णमाला और शब्दकोश क्रम', en: 'Alphabet test & dictionary order', topics: [
    T('याद रखें', 'Remember', [
      ['EJOTY → 5, 10, 15, 20, 25 (E = 5, J = 10, O = 15, T = 20, Y = 25)।', 'EJOTY → 5, 10, 15, 20, 25.'],
      ['दाएँ से स्थान = 27 − बाएँ से स्थान; विपरीत अक्षर का योग 27 (A–Z, B–Y …)।', 'Position from right = 27 − position from left; opposite letters add to 27 (A–Z, B–Y …).'],
      ['बाएँ से k वें अक्षर के m वें दाएँ = k + m; m वें बाएँ = k − m।', 'm-th to the right of the k-th letter = k + m; to the left = k − m.'],
      ['शब्दकोश क्रम: पहला अक्षर, फिर दूसरा … जहाँ पहली बार अंतर हो वहीं से क्रम तय होता है।', 'Dictionary order: compare letter by letter; the first difference decides.']],
      'दो अक्षरों के बीच अक्षर = बड़ा स्थान − छोटा स्थान − 1'),
  ], q: [] },
  { id: 'nonverbal', hi: 'अशाब्दिक तर्क (दर्पण, घन, पासा)', en: 'Non-verbal (mirror, cube, dice)', topics: [
    T('दर्पण और जल प्रतिबिंब', 'Mirror & water images', [
      ['दर्पण प्रतिबिंब में बायाँ-दायाँ बदलता है, ऊपर-नीचे नहीं; जल प्रतिबिंब में ऊपर-नीचे बदलता है।', 'A mirror swaps left–right; a water image swaps top–bottom.'],
      ['घड़ी का दर्पण समय = 11:60 − दिया गया समय (12 से बड़ा हो तो 12 घटाएँ)।', 'Mirror time of a clock = 11:60 − given time.'],
      ['A, H, I, M, O, T, U, V, W, X, Y — ये अक्षर ऊर्ध्वाधर दर्पण में वैसे ही दिखते हैं।', 'A, H, I, M, O, T, U, V, W, X, Y look the same in a vertical mirror.']]),
    T('रंगा हुआ घन', 'Painted cube', [
      ['n × n × n में काटें: 3 फलक रंगे = 8; 2 फलक = 12(n − 2); 1 फलक = 6(n − 2)²; कोई नहीं = (n − 2)³।', 'Cut into n³: three faces 8; two faces 12(n − 2); one face 6(n − 2)²; none (n − 2)³.'],
      ['सामान्य पासे में आमने-सामने के फलकों का योग 7 (1–6, 2–5, 3–4)।', 'On a standard die opposite faces add to 7 (1–6, 2–5, 3–4).'],
      ['दो स्थितियों में जो अंक दोनों में दिखे, उसे छोड़कर बचे अंक आमने-सामने होते हैं (एक ही क्रम में घुमाकर देखें)।', 'Between two positions, read the remaining faces in the same rotation order to find opposites.']]),
  ], q: [] },
]

/** Extra note topics for chapters that already exist (key = subject.chapter). */
export const MORE_TOPICS: Record<string, Topic[]> = {
  'reason.blood': [T('संबंधों की सूची', 'Relation words', [
    ['पिता का भाई = चाचा/ताऊ; पिता की बहन = बुआ (पति = फूफा); माँ का भाई = मामा (पत्नी = मामी); माँ की बहन = मौसी (पति = मौसा)।', 'Father’s brother = chacha; father’s sister = bua; mother’s brother = mama; mother’s sister = mausi.'],
    ['पुत्र की पत्नी = बहू; पुत्री का पति = दामाद; पत्नी का भाई = साला; पत्नी की बहन = साली; बहन का पति = जीजा/बहनोई।', 'Son’s wife = bahu; daughter’s husband = damad; wife’s brother = sala; sister’s husband = jija.'],
    ['भाई का पुत्र = भतीजा; बहन का पुत्र = भांजा; पुत्र का पुत्र = पोता; पुत्री का पुत्र = नाती।', 'Brother’s son = bhatija; sister’s son = bhanja; son’s son = pota; daughter’s son = nati.'],
    ['"इकलौता पुत्र/पुत्री" अक्सर बोलने वाला स्वयं होता है — पहले यही जाँचें।', '"Only son/daughter" is often the speaker — check this first.']])],
  'reason.series': [T('श्रेणी के प्रकार', 'Kinds of series', [
    ['अंतर स्थिर (+d), अनुपात स्थिर (×r), अंतर बढ़ता हुआ, वर्ग/घन ± k, ×a + b, फिबोनाची (पिछले दो का योग), दो श्रेणियाँ एक साथ।', 'Fixed difference, fixed ratio, growing difference, squares/cubes ± k, ×a + b, Fibonacci, two series interleaved.'],
    ['अक्षर श्रेणी में अक्षरों के स्थान (A = 1 … Z = 26) लिखकर अंतर देखें।', 'For letter series write positions (A = 1 … Z = 26) and look at the gaps.']])],
  'reason.coding': [T('और प्रकार', 'More types', [
    ['अक्षर खिसकाना (+1, −2…), उल्टा लिखना, विपरीत अक्षर (A↔Z), स्थानीय मान का योग।', 'Letter shift, reversal, opposite letters (A↔Z), sum of positions.'],
    ['पहले 2–3 अक्षरों का अंतर देखें; नियम पूरे शब्द पर जाँचें।', 'Check the gap for the first 2–3 letters, then confirm across the word.']])],
  'reason.clock': [T('कैलेंडर', 'Calendar', [
    ['सामान्य वर्ष = 1 विषम दिन; लीप वर्ष = 2 विषम दिन।', 'Ordinary year = 1 odd day; leap year = 2 odd days.'],
    ['लीप वर्ष 4 से विभाज्य; शताब्दी वर्ष तभी जब 400 से विभाज्य हो (2000 लीप, 1900 नहीं)।', 'Leap year: divisible by 4; century years only if divisible by 400.'],
    ['दिनों का अंतर ÷ 7 का शेषफल = आगे बढ़े दिन।', 'Days between ÷ 7, remainder = how many weekdays to move.']])],
  'maths.pl': [T('और ट्रिक', 'More tricks', [
    ['a वस्तुओं का क्र.मू. = b वस्तुओं का वि.मू. हो तो लाभ% = (a − b)/b × 100।', 'If CP of a items = SP of b items, profit% = (a − b)/b × 100.'],
    ['बेईमान दुकानदार: लाभ% = (कम दिया भार ÷ दिया गया भार) × 100।', 'False weight: profit% = (weight cut ÷ weight given) × 100.'],
    ['समान वि.मू. पर x% लाभ और x% हानि → कुल हानि x²/100 %।', 'Same SP with x% gain and x% loss → net loss x²/100 %.'],
    ['अंकित मूल्य पर m% बढ़ाकर d% छूट → लाभ% = m − d − md/100।', 'Mark up m% then discount d% → profit% = m − d − md/100.']])],
  'maths.ratio': [T('समानुपात', 'Proportion', [
    ['a, b, c का चतुर्थानुपाती = bc/a; a, b का तृतीयानुपाती = b²/a; मध्यानुपाती = √(ab)।', 'Fourth proportional = bc/a; third proportional = b²/a; mean proportional = √(ab).'],
    ['A : B और B : C से A : B : C बनाने के लिए B को बराबर करें।', 'To combine A : B and B : C, make B equal in both.']])],
  'maths.work': [T('और नियम', 'More rules', [
    ['M₁D₁H₁/W₁ = M₂D₂H₂/W₂ (व्यक्ति × दिन × घंटे ÷ काम)।', 'M₁D₁H₁/W₁ = M₂D₂H₂/W₂ (men × days × hours ÷ work).'],
    ['नल भरता है (+) और निकास खाली करता है (−); साथ में = xy/(y − x)।', 'Fill pipe (+), outlet (−); together = xy/(y − x).'],
    ['A, B से k गुना कुशल है → A को B के समय का 1/k लगता है।', 'If A is k times as efficient as B, A takes 1/k of B’s time.']])],
}
