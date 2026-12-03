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

export const ENGLISH2: RawUnit[] = [
  { id: 'noun', hi: 'Noun (संज्ञा)', en: 'Noun', topics: [
    T('Kinds of noun', 'संज्ञा के प्रकार', [
      ['Proper (Raipur, Ganga), Common (city, river), Collective (team, herd), Material (gold, milk), Abstract (honesty, childhood)।', 'Proper, common, collective, material and abstract nouns.'],
      ['Uncountable nouns — information, advice, furniture, luggage, scenery, news — का plural नहीं बनता; "a piece of" लगाते हैं।', 'Uncountable nouns (information, advice, furniture, luggage, scenery, news) take no plural.'],
      ['हमेशा plural: police, cattle, people, scissors, trousers, spectacles।', 'Always plural: police, cattle, people, scissors, trousers, spectacles.'],
      ['-ics वाले विषय (Physics, Mathematics, Economics) singular verb लेते हैं।', 'Subjects in -ics take a singular verb.']]),
    T('Plural, gender, possessive', 'वचन, लिंग, संबंध', [
      ['Irregular plural: child–children, ox–oxen, man–men, foot–feet, mouse–mice; crisis–crises, datum–data।', 'Irregular plurals: children, oxen, men, feet, mice; crises, data.'],
      ['Compound noun में मुख्य शब्द plural: mothers-in-law, passers-by, commanders-in-chief।', 'In compounds the main word is pluralised: mothers-in-law, passers-by.'],
      ['संख्या के बाद dozen, hundred, pair, score singular रहते हैं: two dozen eggs।', 'After a number, dozen/hundred/pair stay singular: two dozen eggs.'],
      ['Possessive: boy\'s (एक), boys\' (अनेक, -s पर ख़त्म), children\'s (-s नहीं)।', "Possessive: boy's, boys', children's."]]),
  ], q: [] },
  { id: 'pronoun', hi: 'Pronoun (सर्वनाम)', en: 'Pronoun', topics: [
    T('Rules', 'नियम', [
      ['Personal: subject form (I, he, she, we, they) और object form (me, him, her, us, them)। Preposition के बाद object form: between you and me।', 'After a preposition use the object form: between you and me.'],
      ['than/as के बाद subject form: He is taller than I (am).', 'After than/as use the subject form: taller than I.'],
      ['Each, every, either, neither, everyone, one — singular; उनके साथ his/her/one\'s।', 'Each, every, either, neither, everyone, one are singular.'],
      ['Each other — दो के लिए; one another — दो से अधिक के लिए।', 'Each other for two; one another for more than two.'],
      ['Relative: who (कर्ता), whom (कर्म), whose (संबंध), which (वस्तु), that (दोनों)।', 'Relatives: who, whom, whose, which, that.'],
      ['क्रम: अच्छी बात में 2-3-1 (You, he and I); गलती मानने में 1-2-3 (I, you and he)।', 'Order 2-3-1 normally; 1-2-3 when admitting a fault.']]),
  ], q: [] },
  { id: 'adjective', hi: 'Adjective (विशेषण)', en: 'Adjective', topics: [
    T('Formation & kinds', 'बनावट और प्रकार', [
      ['Suffix से adjective: -ful, -less, -ous, -ive, -al, -able/-ible, -ic, -ish, -like (careful, useless, famous)।', 'Suffixes: -ful, -less, -ous, -ive, -al, -able/-ible, -ic, -ish, -like.'],
      ['V-ing (boring film) और V3 (broken glass) भी adjective की तरह संज्ञा से पहले आते हैं।', 'V-ing and V3 forms can work as adjectives: a boring film, a broken glass.'],
      ['क्रम (OSASCOMP): Opinion – Size – Age – Shape – Colour – Origin – Material – Purpose: a beautiful old wooden table।', 'Order: opinion, size, age, shape, colour, origin, material, purpose.']]),
    T('Degrees & usage', 'तुलना और प्रयोग', [
      ['Positive – Comparative – Superlative: tall–taller–tallest; good–better–best; bad–worse–worst।', 'Degrees: tall–taller–tallest; good–better–best; bad–worse–worst.'],
      ['Double comparative/superlative गलत: more better, most best।', 'No double comparatives: not "more better".'],
      ['senior, junior, superior, inferior, prior, prefer के साथ "to" (than नहीं)।', 'Senior, junior, superior, inferior, prior, prefer take "to".'],
      ['few/a few (गिनने योग्य), little/a little (न गिनने योग्य); few = लगभग नहीं, a few = कुछ।', 'Few/a few with countables, little/a little with uncountables.'],
      ['elder/eldest — परिवार में, than के बिना; older — than के साथ।', 'Elder/eldest for family, without "than"; older than.']]),
  ], q: [] },
  { id: 'adverb', hi: 'Adverb (क्रियाविशेषण)', en: 'Adverb', topics: [
    T('Kinds & position', 'प्रकार और स्थान', [
      ['Manner (slowly), Place (here), Time (now, ago), Frequency (always, often), Degree (very, too)।', 'Manner, place, time, frequency and degree adverbs.'],
      ['Frequency adverb: "be" के बाद, main verb के पहले — He is always late; He always comes late।', 'Frequency adverbs go after "be", before a main verb.'],
      ['good (adjective) ↔ well (adverb): She sings well।', 'Good is an adjective; well is the adverb.']]),
    T('Confusing pairs', 'भ्रमित करने वाले जोड़े', [
      ['very + positive adjective; much + comparative (much better)।', 'Very with positive adjectives; much with comparatives.'],
      ['too … to = संभव नहीं; … enough to = संभव।', 'Too … to = not possible; … enough to = possible.'],
      ['hard (मेहनत से) बनाम hardly (मुश्किल से/लगभग नहीं); late (देर से) बनाम lately (हाल में)।', 'Hard vs hardly; late vs lately.'],
      ['Hardly, scarcely, no sooner, never वाक्य के शुरू में हों तो inversion: Hardly had he…; No sooner … than; Hardly … when।', 'Negative adverbs at the start cause inversion: Hardly had he…']]),
  ], q: [] },
  { id: 'verb', hi: 'Verb (क्रिया)', en: 'Verb', topics: [
    T('Kinds & forms', 'प्रकार और रूप', [
      ['Main verb और helping verb (be, do, have, modals)।', 'Main verbs and helping verbs (be, do, have, modals).'],
      ['Transitive (कर्म वाली): He bought a car; Intransitive: Birds fly।', 'Transitive verbs take an object; intransitive do not.'],
      ['V1–V2–V3: write–wrote–written; begin–began–begun; go–went–gone; lie–lay–lain (लेटना); lay–laid–laid (रखना)।', 'Principal parts: write–wrote–written, begin–began–begun, go–went–gone, lie–lay–lain, lay–laid–laid.']]),
    T('Modals & verb patterns', 'मोडल और क्रिया पैटर्न', [
      ['can (क्षमता), may (अनुमति/संभावना), must (आवश्यकता/पक्का अनुमान), should (कर्तव्य/सलाह), would (अवास्तविक शर्त)।', 'can ability, may permission, must necessity, should duty, would unreal condition.'],
      ['make/let/see/hear + object + V1 (बिना to): made me laugh।', 'make/let/see/hear + object + bare infinitive.'],
      ['avoid, enjoy, finish, mind, look forward to, be used to + V-ing; want, decide, hope + to V1।', 'Avoid/enjoy/finish/look forward to + V-ing; want/decide/hope + to-infinitive.'],
      ['used to + V1 = पुरानी आदत; be used to + V-ing = आदी होना।', 'Used to + V1 = past habit; be used to + V-ing = accustomed to.']]),
  ], q: [] },
  { id: 'tense', hi: 'Tense (काल)', en: 'Tense', topics: [
    T('Structure', 'संरचना', [
      ['Present: V1/V5 · is/am/are + V-ing · has/have + V3 · has/have been + V-ing (since/for)।', 'Present: simple, continuous, perfect, perfect continuous.'],
      ['Past: V2 · was/were + V-ing · had + V3 · had been + V-ing।', 'Past: V2, was/were + V-ing, had + V3, had been + V-ing.'],
      ['Future: will + V1 · will be + V-ing · will have + V3 · will have been + V-ing।', 'Future: will + V1, will be + V-ing, will have + V3, will have been + V-ing.']]),
    T('Key rules', 'मुख्य नियम', [
      ['yesterday, ago, last week, in 2010 (निश्चित भूतकाल) के साथ present perfect नहीं — past simple।', 'Definite past time words need the past simple, not the present perfect.'],
      ['since + समय बिंदु (since Monday); for + अवधि (for three days)।', 'Since + point of time; for + length of time.'],
      ['दो भूतकालिक कार्यों में पहले वाला past perfect: The train had left when I reached।', 'Of two past actions, the earlier one takes the past perfect.'],
      ['when/if/till/as soon as वाले उपवाक्य में भविष्य के लिए present simple: I will call you when he comes।', 'In time/if clauses use the present for future meaning.'],
      ['सार्वभौमिक सत्य हमेशा present simple में।', 'Universal truths are always in the present simple.'],
      ['did/does/do के बाद हमेशा V1।', 'After did/does/do always use V1.']]),
  ], q: [] },
  { id: 'voice', hi: 'Voice (वाच्य)', en: 'Active & passive voice', topics: [
    T('Passive in each tense', 'हर काल में passive', [
      ['Present simple: is/am/are + V3 · Present continuous: is/am/are being + V3 · Present perfect: has/have been + V3।', 'Present: is + V3; is being + V3; has been + V3.'],
      ['Past simple: was/were + V3 · Past continuous: was/were being + V3 · Past perfect: had been + V3।', 'Past: was + V3; was being + V3; had been + V3.'],
      ['Future: will be + V3 · will have been + V3; Modal: can/must/should + be + V3।', 'Future: will be + V3; will have been + V3; modals + be + V3.'],
      ['Perfect continuous tenses और intransitive verbs का passive सामान्यतः नहीं बनता।', 'Perfect continuous tenses and intransitive verbs are not normally made passive.']]),
    T('Special cases', 'विशेष स्थितियाँ', [
      ['Imperative: Let + object + be + V3 (Let the door be opened); request में You are requested to …।', 'Imperatives: Let … be + V3; requests: You are requested to …'],
      ['Who → By whom; Whom → Who … by; did + V1 → was/were + V3।', 'Who → By whom; did + V1 → was/were + V3.'],
      ['known to, surprised at, pleased with, contained in, interested in — by नहीं।', 'known to, surprised at, pleased with, contained in, interested in.'],
      ['people/someone/they जैसे अस्पष्ट कर्ता passive में छोड़ दिए जाते हैं।', 'Vague agents (people, someone) are dropped.']]),
  ], q: [] },
  { id: 'narration', hi: 'Narration (कथन)', en: 'Direct & indirect speech', topics: [
    T('Tense & word changes', 'काल और शब्द परिवर्तन', [
      ['Reporting verb past में हो तो: present → past, past/present perfect → past perfect, will → would, can → could, may → might।', 'With a past reporting verb: present → past; past → past perfect; will → would; can → could; may → might.'],
      ['सार्वभौमिक सत्य, आदत और ऐतिहासिक तथ्य का काल नहीं बदलता।', 'Universal truths and habits keep their tense.'],
      ['now → then, here → there, this → that, today → that day, yesterday → the previous day, tomorrow → the next day, ago → before।', 'now → then, here → there, this → that, yesterday → the previous day, tomorrow → the next day, ago → before.'],
      ['Pronoun: पहला पुरुष कहने वाले के अनुसार, दूसरा पुरुष सुनने वाले के अनुसार, तीसरा पुरुष नहीं बदलता (SON: 1-2-3)।', 'Pronouns: first person follows the speaker, second the listener, third unchanged.']]),
    T('Sentence types', 'वाक्य के प्रकार', [
      ['Statement: said to → told + that।', 'Statements: said to → told + that.'],
      ['Yes/No question: asked + if/whether + statement order; Wh-question: asked + wh-word + statement order (बिना do/did)।', 'Questions: asked + if/whether, or wh-word + statement order.'],
      ['Command/request: told/ordered/requested + (not) to + V1।', 'Commands/requests: told/ordered/requested + (not) to + V1.'],
      ['Exclamation: exclaimed with joy/sorrow that …; Let us → proposed/suggested that … should।', 'Exclamations: exclaimed with joy/sorrow that; Let us → proposed that … should.']]),
  ], q: [] },
  { id: 'preposition', hi: 'Preposition (संबंधबोधक)', en: 'Preposition', topics: [
    T('Time & place', 'समय और स्थान', [
      ['at — निश्चित समय/छोटी जगह (at 5 pm, at the station); on — दिन/तारीख़/सतह (on Monday, on the table); in — महीना/वर्ष/बड़ी जगह (in May, in Raipur)।', 'at exact time/small place; on day/date/surface; in month/year/large place.'],
      ['since — समय बिंदु; for — अवधि; by — तक (deadline); till/until — लगातार तक।', 'since point; for period; by = not later than; till = up to.'],
      ['in (स्थिर) बनाम into (गति); between (दो) बनाम among (अनेक); beside (पास) बनाम besides (अलावा)।', 'in vs into; between vs among; beside vs besides.'],
      ['across — सतह के आर-पार; through — अंदर से होकर।', 'across a surface; through the inside.']]),
    T('Fixed prepositions', 'निश्चित संबंधबोधक', [
      ['good at, afraid of, fond of, proud of, angry with (व्यक्ति), angry at (बात), married to, different from, accused of, insist on, die of (रोग)।', 'good at, afraid of, fond of, angry with/at, married to, different from, accused of, insist on, die of.'],
      ['by + साधन (by bus, by train); with + औज़ार (with a knife)।', 'by + means of transport; with + instrument.']]),
  ], q: [] },
  { id: 'conjunction', hi: 'Conjunction (समुच्चयबोधक)', en: 'Conjunction', topics: [
    T('Kinds', 'प्रकार', [
      ['Coordinating: and, but, or, so, yet; Subordinating: because, although, if, unless, when, since, lest।', 'Coordinating: and, but, or, so, yet; subordinating: because, although, if, unless, when, since, lest.'],
      ['Correlative जोड़े: either…or, neither…nor, not only…but also, both…and, whether…or, no sooner…than, hardly/scarcely…when, so…that, such…as।', 'Correlatives: either…or, neither…nor, not only…but also, both…and, no sooner…than, hardly…when, so…that.']]),
    T('Common errors', 'आम गलतियाँ', [
      ['unless और lest पहले से नकारात्मक हैं — इनके साथ not नहीं; lest के बाद should।', 'Unless and lest are already negative; lest takes should.'],
      ['although/though के साथ but नहीं — चाहें तो yet।', 'Although is not followed by but (yet may be used).'],
      ['than (तुलना) बनाम then (उसके बाद); whether (या) बनाम weather (मौसम)।', 'than vs then; whether vs weather.']]),
  ], q: [] },
]

export const HINDI2: RawUnit[] = [
  { id: 'varn', hi: 'वर्ण विचार', en: 'Letters & sounds', topics: [
    T('स्वर और व्यंजन', 'Vowels & consonants', [
      ['स्वर 11 (अ से औ, ऋ सहित); मूल व्यंजन 33 (25 स्पर्श + 4 अंतःस्थ य र ल व + 4 ऊष्म श ष स ह)।', '11 vowels; 33 basic consonants (25 stops + 4 semivowels + 4 sibilants).'],
      ['अयोगवाह 2 (अं, अः); संयुक्त व्यंजन 4 (क्ष, त्र, ज्ञ, श्र); उत्क्षिप्त 2 (ड़, ढ़) → कुल 52।', 'Ayogvah 2, conjunct consonants 4, flapped 2 → 52 in all.'],
      ['क्ष = क् + ष; त्र = त् + र; ज्ञ = ज् + ञ; श्र = श् + र।', 'क्ष = क्+ष, त्र = त्+र, ज्ञ = ज्+ञ, श्र = श्+र.'],
      ['अल्पप्राण: वर्ग के 1, 3, 5 वर्ण; महाप्राण: 2, 4 वर्ण। घोष: 3, 4, 5 वर्ण और सभी स्वर।', 'Alpaprana: 1st, 3rd, 5th of each group; mahaprana: 2nd, 4th.']]),
    T('उच्चारण स्थान', 'Place of articulation', [
      ['कंठ: अ, आ, क वर्ग, ह, विसर्ग · तालु: इ, ई, च वर्ग, य, श · मूर्धा: ऋ, ट वर्ग, र, ष · दंत: त वर्ग, ल, स · ओष्ठ: उ, ऊ, प वर्ग।', 'Throat, palate, roof, teeth, lips — with their letters.'],
      ['कंठ-तालु: ए, ऐ · कंठ-ओष्ठ: ओ, औ · दंत-ओष्ठ: व · नासिका: ङ, ञ, ण, न, म।', 'ए ऐ throat-palate; ओ औ throat-lips; व teeth-lips; nasals ङ ञ ण न म.']],
      'कंठ-तालु-मूर्धा-दंत-ओष्ठ = क-च-ट-त-प वर्ग, इसी क्रम में'),
  ], q: [] },
  { id: 'sangya', hi: 'संज्ञा, सर्वनाम, विशेषण', en: 'Noun, pronoun, adjective', topics: [
    T('संज्ञा', 'Noun', [
      ['भेद: व्यक्तिवाचक (राम, गंगा), जातिवाचक (नदी, शहर), भाववाचक (मित्रता, बुढ़ापा), समूहवाचक (सेना, कक्षा), द्रव्यवाचक (सोना, दूध)।', 'Proper, common, abstract, collective, material.'],
      ['भाववाचक संज्ञा जातिवाचक (मित्र → मित्रता), विशेषण (बूढ़ा → बुढ़ापा), क्रिया (लिखना → लिखावट) और सर्वनाम (अपना → अपनापन) से बनती है।', 'Abstract nouns come from nouns, adjectives, verbs and pronouns.']]),
    T('सर्वनाम', 'Pronoun', [
      ['6 भेद: पुरुषवाचक (मैं, तुम, वह), निश्चयवाचक (यह, वह), अनिश्चयवाचक (कोई, कुछ), संबंधवाचक (जो-सो), प्रश्नवाचक (कौन, क्या), निजवाचक (आप, अपने आप)।', 'Six kinds: personal, demonstrative, indefinite, relative, interrogative, reflexive.']]),
    T('विशेषण', 'Adjective', [
      ['4 भेद: गुणवाचक (लाल, अच्छा), संख्यावाचक (पाँच, दूसरा), परिमाणवाचक (दो किलो, थोड़ा), सार्वनामिक (यह किताब)।', 'Quality, number, quantity, pronominal adjectives.'],
      ['जिसकी विशेषता बताई जाए — विशेष्य; विशेषण की विशेषता बताने वाला — प्रविशेषण (बहुत सुंदर)।', 'The noun qualified is the visheshya; a word qualifying an adjective is a pravisheshan.'],
      ['तुलना: मूलावस्था (अच्छा) – उत्तरावस्था (अधिक अच्छा/श्रेष्ठतर) – उत्तमावस्था (सबसे अच्छा/श्रेष्ठतम)।', 'Degrees of comparison.']]),
  ], q: [] },
  { id: 'kriya', hi: 'क्रिया, काल और वाच्य', en: 'Verb, tense & voice', topics: [
    T('क्रिया', 'Verb', [
      ['कर्म के आधार पर: सकर्मक (कर्म हो) और अकर्मक (कर्म न हो); दो कर्म हों तो द्विकर्मक।', 'Transitive, intransitive, double-object.'],
      ['रचना के आधार पर: प्रेरणार्थक (करवाना), पूर्वकालिक (खाकर), संयुक्त (खा लिया), नामधातु (अपनाना), सहायक (है, था)।', 'Causative, absolutive, compound, denominative, auxiliary.']]),
    T('काल', 'Tense', [
      ['भूतकाल के 6 भेद: सामान्य (गया), आसन्न (गया है), पूर्ण (गया था), अपूर्ण (जा रहा था), संदिग्ध (गया होगा), हेतुहेतुमद् (जाता तो…)।', 'Six past tenses.'],
      ['वर्तमान: सामान्य (जाता है), अपूर्ण (जा रहा है), संदिग्ध (जाता होगा); भविष्य: सामान्य (जाएगा), संभाव्य (शायद जाए), हेतुहेतुमद्।', 'Present and future kinds.']]),
    T('वाच्य', 'Voice', [
      ['कर्तृवाच्य — कर्ता प्रधान (राम पत्र लिखता है)।', 'Active voice — subject is main.'],
      ['कर्मवाच्य — कर्म प्रधान, "द्वारा/से" (राम द्वारा पत्र लिखा गया); केवल सकर्मक क्रिया।', 'Passive — object is main; only transitive verbs.'],
      ['भाववाच्य — भाव प्रधान, अकर्मक क्रिया, प्रायः निषेध में (मुझसे चला नहीं जाता)।', 'Impersonal — intransitive verbs, often negative.']]),
  ], q: [] },
  { id: 'karak', hi: 'कारक', en: 'Case (karak)', topics: [
    T('8 कारक और चिह्न', 'Eight cases & markers', [
      ['कर्ता — ने; कर्म — को; करण — से, के द्वारा (साधन); संप्रदान — को, के लिए (देना)।', 'Nominative ने; accusative को; instrumental से; dative को/के लिए.'],
      ['अपादान — से (अलग होना); संबंध — का, के, की, रा, रे, री; अधिकरण — में, पर; संबोधन — हे, अरे, ओ।', 'Ablative से (separation); genitive का/के/की; locative में/पर; vocative हे/अरे.']],
      'करण और अपादान दोनों में "से" — साधन हो तो करण, अलगाव हो तो अपादान'),
  ], q: [] },
  { id: 'lingvachan', hi: 'लिंग और वचन', en: 'Gender & number', topics: [
    T('लिंग', 'Gender', [
      ['हिंदी में 2 लिंग: पुल्लिंग और स्त्रीलिंग।', 'Hindi has two genders.'],
      ['प्रत्यय से स्त्रीलिंग: -इका (लेखिका), -नी (मोरनी), -इन (धोबिन), -आइन (पंडिताइन), -आनी (सेठानी), -ई (लड़की)।', 'Feminine suffixes: -इका, -नी, -इन, -आइन, -आनी, -ई.'],
      ['कुछ शब्दों के अलग स्त्रीलिंग: कवि–कवयित्री, विद्वान–विदुषी, राजा–रानी, बैल–गाय, साधु–साध्वी।', 'Special forms: कवि–कवयित्री, विद्वान–विदुषी, राजा–रानी.']]),
    T('वचन', 'Number', [
      ['आकारांत पुल्लिंग → ए (लड़का–लड़के); इकारांत/ईकारांत स्त्रीलिंग → इयाँ (नदी–नदियाँ); अकारांत स्त्रीलिंग → एँ (बात–बातें); आकारांत स्त्रीलिंग → एँ (माला–मालाएँ)।', 'Plural rules by ending.'],
      ['आदर के लिए एकवचन में भी बहुवचन: पिताजी आए हैं। कुछ शब्द सदा बहुवचन: प्राण, दर्शन, आँसू, होश।', 'Plural for respect; some words are always plural.']]),
  ], q: [] },
  { id: 'upsarg', hi: 'उपसर्ग और प्रत्यय', en: 'Prefixes & suffixes', topics: [
    T('उपसर्ग', 'Prefixes', [
      ['शब्द के आरंभ में जुड़कर अर्थ बदलने वाले अंश: अति, अधि, अनु, अप, अभि, अव, उत्, उप, दुर्, निर्, परा, परि, प्र, प्रति, वि, सम्, सु।', 'Sanskrit prefixes.'],
      ['हिंदी उपसर्ग: अ, अन, कु, नि, भर, सु; उर्दू-फ़ारसी: बे, ला, ग़ैर, ना, बद, कम।', 'Hindi and Urdu-Persian prefixes.'],
      ['प्रति + एक = प्रत्येक; अति + अंत = अत्यंत; उत् + घाटन = उद्घाटन (संधि भी होती है)।', 'Prefix joins can involve sandhi.']]),
    T('प्रत्यय', 'Suffixes', [
      ['शब्द के अंत में जुड़ने वाले अंश। कृत् प्रत्यय क्रिया-धातु से (लिखावट, पढ़ाई), तद्धित संज्ञा/विशेषण से (धार्मिक, मानवता)।', 'Krit suffixes go on verb roots; taddhit on nouns/adjectives.'],
      ['प्रमुख: -इक (धार्मिक), -ता (सुंदरता), -त्व (बंधुत्व), -पन (बचपन), -वान/-मान (धनवान, बुद्धिमान), -ईय (भारतीय), -इत (पुष्पित)।', 'Common suffixes with examples.']]),
  ], q: [] },
  { id: 'tatsam', hi: 'तत्सम-तद्भव शब्द', en: 'Tatsam & tadbhav words', topics: [
    T('पहचान', 'How to tell', [
      ['तत्सम: संस्कृत से ज्यों के त्यों आए (अग्नि, कर्ण, दुग्ध); तद्भव: रूप बदलकर आए (आग, कान, दूध)।', 'Tatsam = unchanged from Sanskrit; tadbhav = changed form.'],
      ['तत्सम में प्रायः क्ष, ऋ, श, ष, संयुक्ताक्षर (क्ष → ख/छ: क्षेत्र → खेत; ष → स: सप्त → सात)।', 'Tatsam words often have क्ष, ऋ, श, ष and conjuncts.'],
      ['देशज (ठेठ लोक के: लोटा, पगड़ी) और विदेशज (अरबी-फ़ारसी: किताब, अंग्रेज़ी: स्कूल) भी शब्द-भेद हैं।', 'Deshaj and videshaj words are the other two origins.']],
      'तत्सम = "उसके समान" (संस्कृत जैसा); तद्भव = "उससे उत्पन्न"'),
  ], q: [] },
  { id: 'ras', hi: 'रस', en: 'Rasa', topics: [
    T('रस और स्थायी भाव', 'Rasas & their bhavas', [
      ['अंग 4: स्थायी भाव, विभाव (कारण), अनुभाव (शारीरिक चेष्टाएँ), संचारी भाव (33)। प्रवर्तक — भरत मुनि।', 'Four parts; propounded by Bharat Muni.'],
      ['शृंगार–रति, हास्य–हास, करुण–शोक, रौद्र–क्रोध, वीर–उत्साह, भयानक–भय, वीभत्स–जुगुप्सा, अद्भुत–विस्मय, शांत–निर्वेद।', 'Nine rasas with sthayi bhavas.'],
      ['वात्सल्य–वत्सलता (संतान स्नेह), भक्ति–देव-विषयक रति; शृंगार को रसराज कहते हैं।', 'Vatsalya and bhakti are later additions; shringar is "rasraj".']],
      'क्रोध = रौद्र, उत्साह = वीर — इन्हें आपस में न मिलाएँ'),
  ], q: [] },
  { id: 'chhand', hi: 'छंद', en: 'Metre (chhand)', topics: [
    T('मात्रिक छंद', 'Matrik metres', [
      ['लघु = 1 मात्रा, गुरु = 2 मात्रा। विराम = यति; चरणांत का मेल = तुक।', 'Short = 1, long = 2 matras; pause = yati.'],
      ['दोहा 13-11; सोरठा 11-13; चौपाई 16-16; रोला 24 (11-13); हरिगीतिका 28; उल्लाला 15-13।', 'Doha 13-11, soratha 11-13, chaupai 16, rola 24, harigitika 28.'],
      ['कुंडलिया = दोहा + रोला; छप्पय = रोला (4 चरण) + उल्लाला (2 चरण)।', 'Kundaliya = doha + rola; chhappay = rola + ullala.']]),
    T('वर्णिक छंद और गण', 'Varnik metres & ganas', [
      ['8 गण: य, म, त, र, ज, भ, न, स — सूत्र "यमाताराजभानसलगा"।', 'Eight ganas; mnemonic यमाताराजभानसलगा.'],
      ['प्रमुख वर्णिक छंद: सवैया (22–26 वर्ण), कवित्त/घनाक्षरी (31 वर्ण)।', 'Savaiya and kavitt are common varnik metres.']]),
  ], q: [] },
  { id: 'alankar', hi: 'अलंकार', en: 'Figures of speech', topics: [
    T('शब्दालंकार', 'Sound-based', [
      ['अनुप्रास — एक वर्ण की बार-बार आवृत्ति।', 'Anupras — repetition of a letter.'],
      ['यमक — एक शब्द बार-बार, हर बार अलग अर्थ (कनक = सोना/धतूरा)।', 'Yamak — same word repeated with different meanings.'],
      ['श्लेष — एक शब्द एक बार, पर अनेक अर्थ (पानी = चमक, इज़्ज़त, जल)।', 'Shlesh — one word, many meanings at once.']]),
    T('अर्थालंकार', 'Meaning-based', [
      ['उपमा — सा, सी, सम, सरिस से तुलना; 4 अंग: उपमेय, उपमान, साधारण धर्म, वाचक शब्द।', 'Upma — simile with सा/सी/सम/सरिस.'],
      ['रूपक — उपमेय और उपमान एक (चरण-कमल)।', 'Rupak — metaphor.'],
      ['उत्प्रेक्षा — मनु, जनु, मानो, जानो से संभावना।', 'Utpreksha — "as if".'],
      ['अतिशयोक्ति (बढ़ा-चढ़ाकर), मानवीकरण (प्रकृति में मानव भाव), भ्रांतिमान (निश्चित भ्रम), संदेह (अनिश्चय)।', 'Hyperbole, personification, illusion, doubt.']]),
  ], q: [] },
  { id: 'vakya', hi: 'वाक्य और अव्यय', en: 'Sentences & indeclinables', topics: [
    T('वाक्य', 'Sentence', [
      ['अंग: उद्देश्य (जिसके बारे में) और विधेय (जो कहा जाए)।', 'Subject and predicate.'],
      ['रचना से: सरल, संयुक्त (और, पर, या से जुड़े स्वतंत्र वाक्य), मिश्र (प्रधान + आश्रित उपवाक्य, "जो-वह", "कि")।', 'Simple, compound, complex.'],
      ['अर्थ से 8: विधानवाचक, निषेधवाचक, प्रश्नवाचक, आज्ञावाचक, इच्छावाचक, संदेहवाचक, संकेतवाचक, विस्मयादिबोधक।', 'Eight kinds by meaning.']]),
    T('अव्यय', 'Indeclinables', [
      ['जो लिंग, वचन, काल से न बदलें। 5 भेद: क्रियाविशेषण, संबंधबोधक, समुच्चयबोधक, विस्मयादिबोधक, निपात।', 'Five kinds of indeclinables.'],
      ['निपात — बल देने वाले शब्द: ही, भी, तो, तक, मात्र।', 'Nipat — emphatic particles.']]),
  ], q: [] },
]

export const COMPUTER2: RawUnit[] = [
  { id: 'history', hi: 'कंप्यूटर का इतिहास और पीढ़ियाँ', en: 'History & generations', topics: [
    T('पीढ़ियाँ', 'Generations', [
      ['पहली (1940–56) वैक्यूम ट्यूब — ENIAC, UNIVAC; दूसरी (1956–63) ट्रांजिस्टर; तीसरी (1964–71) IC; चौथी (1971 से) माइक्रोप्रोसेसर/VLSI; पाँचवीं — AI।', 'Vacuum tube → transistor → IC → microprocessor → AI.'],
      ['चार्ल्स बैबेज — कंप्यूटर के जनक (Analytical Engine); एडा लवलेस — पहली प्रोग्रामर।', 'Charles Babbage — father of the computer; Ada Lovelace — first programmer.'],
      ['पहला माइक्रोप्रोसेसर Intel 4004 (1971)। भारत का पहला सुपर कंप्यूटर परम 8000 (1991, C-DAC)।', 'Intel 4004 (1971); PARAM 8000 (1991, C-DAC).']]),
    T('प्रकार', 'Types', [
      ['कार्य के आधार पर: एनालॉग, डिजिटल, हाइब्रिड।', 'By working: analog, digital, hybrid.'],
      ['आकार के आधार पर: माइक्रो (PC), मिनी, मेनफ्रेम, सुपर कंप्यूटर (सबसे तेज़)।', 'By size: micro, mini, mainframe, super.']]),
  ], q: [] },
  { id: 'hardware', hi: 'हार्डवेयर: CPU, इनपुट-आउटपुट', en: 'Hardware: CPU & I/O', topics: [
    T('CPU', 'CPU', [
      ['CPU = ALU (गणना, तुलना) + CU (नियंत्रण) + रजिस्टर। गति GHz में।', 'CPU = ALU + control unit + registers; speed in GHz.'],
      ['मदरबोर्ड पर बस: डेटा बस, एड्रेस बस, कंट्रोल बस। SMPS बिजली को DC में बदलता है; UPS बैकअप देता है।', 'Buses carry data, address and control signals; SMPS converts power; UPS gives backup.']]),
    T('इनपुट/आउटपुट', 'Input/output', [
      ['इनपुट: कीबोर्ड, माउस, स्कैनर, माइक, वेबकैम, जॉयस्टिक, बारकोड रीडर, OMR, OCR, MICR (बैंक चेक)।', 'Input devices.'],
      ['आउटपुट: मॉनिटर, प्रिंटर, प्लॉटर, स्पीकर, प्रोजेक्टर। दोनों: टच स्क्रीन, मॉडेम।', 'Output devices; touch screen does both.'],
      ['इम्पैक्ट प्रिंटर: डॉट-मैट्रिक्स, डेज़ी व्हील; नॉन-इम्पैक्ट: लेज़र, इंकजेट, थर्मल। गुणवत्ता DPI में।', 'Impact vs non-impact printers; quality in DPI.']]),
  ], q: [] },
  { id: 'numsys', hi: 'संख्या पद्धति और डेटा इकाइयाँ', en: 'Number systems & data units', topics: [
    T('पद्धतियाँ', 'Systems', [
      ['बाइनरी (आधार 2: 0,1), ऑक्टल (आधार 8: 0–7), दशमलव (आधार 10), हेक्साडेसिमल (आधार 16: 0–9, A–F; A=10 … F=15)।', 'Binary 2, octal 8, decimal 10, hexadecimal 16.'],
      ['दशमलव → बाइनरी: 2 से बार-बार भाग दें, शेषफल नीचे से ऊपर पढ़ें।', 'Decimal → binary: divide by 2, read remainders bottom-up.'],
      ['बाइनरी → दशमलव: स्थानीय मान 1, 2, 4, 8, 16 … जोड़ें। 3-3 अंकों के समूह से ऑक्टल, 4-4 से हेक्सा।', 'Binary → decimal: add place values; group 3 bits for octal, 4 for hex.']]),
    T('इकाइयाँ', 'Units', [
      ['4 बिट = 1 निबल; 8 बिट = 1 बाइट; 1024 बाइट = 1 KB; 1024 KB = 1 MB; 1024 MB = 1 GB; 1024 GB = 1 TB; फिर PB, EB, ZB, YB।', 'Bit, nibble, byte, KB, MB, GB, TB, PB…'],
      ['ASCII 7-बिट (128 अक्षर); Unicode — दुनिया की सभी लिपियाँ (हिंदी भी)।', 'ASCII 7-bit; Unicode covers all scripts.']]),
  ], q: [] },
  { id: 'software', hi: 'सॉफ्टवेयर, भाषाएँ और डेटाबेस', en: 'Software, languages & DBMS', topics: [
    T('सॉफ्टवेयर', 'Software', [
      ['सिस्टम सॉफ्टवेयर (OS, ड्राइवर, यूटिलिटी) और एप्लिकेशन सॉफ्टवेयर (Word, Tally, Photoshop)।', 'System vs application software.'],
      ['कंपाइलर — पूरा प्रोग्राम एक साथ; इंटरप्रेटर — पंक्ति-दर-पंक्ति; असेंबलर — असेंबली से मशीन भाषा।', 'Compiler, interpreter, assembler.'],
      ['C — डेनिस रिची; Java — जेम्स गॉस्लिंग; Python — गुइडो वैन रॉसम; C++ — ब्यार्ने स्ट्राउस्ट्रप; Linux — लिनस टॉरवाल्ड्स।', 'Language creators.']]),
    T('DBMS', 'Database', [
      ['तालिका: पंक्ति = रिकॉर्ड (tuple), स्तंभ = फ़ील्ड (attribute)। प्राइमरी की — हर रिकॉर्ड की अलग पहचान; फॉरेन की — दूसरी तालिका से संबंध।', 'Rows, columns, primary and foreign keys.'],
      ['उदाहरण: MySQL, Oracle, MS Access; भाषा — SQL।', 'Examples: MySQL, Oracle, MS Access; SQL.']]),
  ], q: [] },
  { id: 'network', hi: 'नेटवर्क और इंटरनेट तकनीक', en: 'Networking', topics: [
    T('नेटवर्क', 'Networks', [
      ['PAN (ब्लूटूथ) < LAN (भवन) < MAN (शहर) < WAN (देश/दुनिया; इंटरनेट सबसे बड़ा)।', 'PAN < LAN < MAN < WAN.'],
      ['टोपोलॉजी: बस (एक केबल), स्टार (केंद्रीय हब/स्विच), रिंग, मेश (सब आपस में), ट्री।', 'Topologies: bus, star, ring, mesh, tree.'],
      ['उपकरण: मॉडेम (एनालॉग↔डिजिटल), राउटर (रास्ता चुनता है), स्विच/हब, रिपीटर (सिग्नल बढ़ाता है), गेटवे।', 'Devices: modem, router, switch, repeater, gateway.']]),
    T('प्रोटोकॉल', 'Protocols', [
      ['HTTP/HTTPS — वेब; FTP — फ़ाइल; SMTP — मेल भेजना; POP3/IMAP — मेल प्राप्त करना; DNS — नाम से IP; DHCP — IP अपने आप देना।', 'Common protocols.'],
      ['IPv4 = 32 बिट, IPv6 = 128 बिट। WWW — टिम बर्नर्स-ली (1989); इंटरनेट के जनक — विंट सर्फ।', 'IPv4 32-bit, IPv6 128-bit; WWW by Tim Berners-Lee.']]),
  ], q: [] },
  { id: 'abbr', hi: 'कंप्यूटर संक्षिप्त रूप (फ़ुल फ़ॉर्म)', en: 'Abbreviations', topics: [
    T('याद करने का तरीका', 'How to learn', [
      ['समूह में याद करें: मेमोरी (RAM, ROM, PROM, EPROM), नेटवर्क (LAN, MAN, WAN, PAN), प्रोटोकॉल (HTTP, FTP, SMTP, POP), फ़ाइल (PDF, JPEG, GIF, PNG)।', 'Learn in groups: memory, network, protocols, file formats.'],
      ['बैंकिंग: UPI, NEFT, RTGS, IMPS, KYC, ATM, PIN, OTP — परीक्षा में अक्सर।', 'Banking abbreviations are frequently asked.']]),
  ], q: [] },
]

export const CG_BHASHA: RawUnit = {
  id: 'cgbhasha', hi: 'छत्तीसगढ़ी भाषा और व्याकरण', en: 'Chhattisgarhi language', sc: 'village', topics: [
    T('भाषा का परिचय', 'About the language', [
      ['छत्तीसगढ़ी पूर्वी हिंदी वर्ग की भाषा है (अवधी, बघेली के साथ), अर्धमागधी अपभ्रंश से विकसित।', 'Eastern Hindi group, from Ardhamagadhi Apabhramsha.'],
      ['पहला व्याकरण — हीरालाल काव्योपाध्याय (1885); इसका अंग्रेज़ी अनुवाद 1890 में प्रकाशित हुआ।', 'First grammar by Hiralal Kavyopadhyay (1885).'],
      ['विधानसभा ने 28 नवंबर 2007 को राजभाषा (संशोधन) विधेयक पारित किया; इसलिए 28 नवंबर — छत्तीसगढ़ी राजभाषा दिवस।', 'Official-language bill passed 28 Nov 2007; Rajbhasha Diwas on 28 Nov.'],
      ['उपबोलियाँ: सरगुजिया (सरगुजा), हल्बी (बस्तर), खल्टाही, बैगानी, सदरी आदि।', 'Dialects: Surgujia, Halbi, Khaltahi, Baigani, Sadri…']]),
    T('व्याकरण', 'Grammar', [
      ['संज्ञा के 5 और सर्वनाम के 6 भेद (हिंदी की तरह)। सर्वनाम: मैं/मँय, हमन, तैं, तुमन, ओमन, कोन, काबर, जउन, कुछु, कोन्हों।', 'Five kinds of noun, six of pronoun.'],
      ['बहुवचन मुख्यतः "मन" जोड़कर (टुरा-मन); "सब्बो/जम्मो" (सभी), "पंचन" (लोग), "च" (ही: छेरी-च-छेरी)।', 'Plural mostly with "मन".'],
      ['लिंग 3: पुल्लिंग, स्त्रीलिंग, उभयलिंग। टुरा–टुरी (ई), धोबी–धोबनिन (निन), पंडित–पंडिताइन (आइन), जेठ–जेठानी (आनी)।', 'Three genders; feminine endings ई, निन, आइन, आनी.'],
      ['काल: जाथँव (जाता हूँ), जावत हे (जा रहा है), जावत रहेन (जा रहे थे), जाहूँ (जाऊँगा)।', 'Tense forms with examples.']]),
    T('शब्द, हाना, जनउला', 'Words, proverbs, riddles', [
      ['दिशाएँ: उत्ती = पूर्व, बुड़ती = पश्चिम, भंडार = उत्तर, रक्सहू = दक्षिण।', 'Directions.'],
      ['हाना = लोकोक्ति; जनउला = पहेली। उदाहरण: "नवा बइला के चिक्कन सींग" — नई चीज़ का आकर्षण थोड़े दिन।', 'Hana = proverb; janaula = riddle.']]),
  ], q: [],
}

/** Extra note topics for chapters that already exist (key = subject.chapter). */
export const MORE_TOPICS: Record<string, Topic[]> = {
  'eng.vocab': [T('Learning tips', 'याद करने के तरीके', [
    ['शब्द को उसके मूल (root) से जोड़ें: bene = अच्छा (benevolent), mal = बुरा (malicious), omni = सब (omniscient)।', 'Link words to roots: bene = good, mal = bad, omni = all.'],
    ['Antonym अक्सर उपसर्ग से बनते हैं: un-, in-, im-, il-, ir-, dis- (literate–illiterate, obey–disobey)।', 'Many antonyms use prefixes: un-, in-, im-, il-, ir-, dis-.']])],
  'eng.oneword': [T('Patterns', 'पैटर्न', [
    ['-cide = हत्या (suicide, homicide), -logy = अध्ययन (seismology), -phobia = डर (hydrophobia), -ist/-er = व्यक्ति (florist, astronomer)।', '-cide killing, -logy study, -phobia fear, -ist/-er person.'],
    ['in-/il-/un- + -able/-ible = जो न हो सके (incurable, illegible, unbreakable)।', 'in-/il-/un- + -able/-ible = cannot be done.']])],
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
