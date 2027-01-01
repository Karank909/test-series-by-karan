import { useSyncExternalStore } from 'react'

/** Interface language. Study material (notes, stories, questions) is always Hindi. */
export type Lang = 'hi' | 'en'
const KEY = 'tsbk-lang'
let lang: Lang = (() => { try { const v = localStorage.getItem(KEY); return v === 'en' ? 'en' : 'hi' } catch { return 'hi' } })()
document.documentElement.lang = lang
const ls = new Set<() => void>()
export const getLang = () => lang
export function setLang(l: Lang) { lang = l; document.documentElement.lang = l; try { localStorage.setItem(KEY, l) } catch { /* ignore */ } ls.forEach(f => f()) }
export const useLang = () => useSyncExternalStore(cb => { ls.add(cb); return () => { ls.delete(cb) } }, () => lang)

/** Question language — separate from the interface language, so switching it inside a test only changes the questions. */
const QKEY = 'tsbk-qlang'
let qlang: Lang = (() => { try { const v = localStorage.getItem(QKEY); return v === 'en' ? 'en' : 'hi' } catch { return 'hi' } })()
const qls = new Set<() => void>()
export const getQLang = () => qlang
export function setQLang(l: Lang) { qlang = l; try { localStorage.setItem(QKEY, l) } catch { /* ignore */ } qls.forEach(f => f()) }
export const useQLang = () => useSyncExternalStore(cb => { qls.add(cb); return () => { qls.delete(cb) } }, () => qlang)

const D = {
  // redesign (Dec 2026)
  'u.menu': ['प्रोफ़ाइल और सेटिंग्स', 'Profile & settings'], 'u.close': ['बंद करें', 'Close'],
  'u.admit.org': ['छत्तीसगढ़ कर्मचारी चयन मंडल (व्यापमं)', 'Chhattisgarh Staff Selection Board (Vyapam)'],
  'u.admit.cand': ['परीक्षार्थी', 'Candidate'], 'u.admit.roll': ['रोल', 'Roll'], 'u.admit.date': ['परीक्षा तिथि', 'Exam date'],
  'u.admit.left': ['दिन बाकी', 'days left'], 'u.admit.today': ['आज परीक्षा है', 'Exam day'], 'u.admit.over': ['परीक्षा हो चुकी', 'Exam over'],
  'u.omr': ['आज के 20 प्रश्न', 'Today’s 20 questions'], 'u.omr.start': ['डेली 20 शुरू करें', 'Start Daily 20'], 'u.omr.more': ['और 20 प्रश्न करें', 'Do 20 more'],
  'u.omr.done': ['आज का लक्ष्य पूरा', 'Today’s goal done'],
  'u.cont': ['यहाँ से आगे पढ़ें', 'Continue reading'], 'u.cont.btn': ['अध्याय खोलें', 'Open chapter'],
  'u.mock': ['पूरा पेपर हल करें', 'Take a full paper'], 'u.mock.d': ['100 प्रश्न, 2 घंटे 15 मिनट, −0.25 नकारात्मक अंकन — असली परीक्षा जैसा', '100 questions, 2 h 15 min, −0.25 negative marking — like the real exam'],
  'u.mock.btn': ['मॉक टेस्ट शुरू करें', 'Start mock test'],
  'u.rev': ['{n} गलतियाँ आज दोहरानी हैं', '{n} mistakes to revise today'], 'u.rev.btn': ['अभी दोहराएँ', 'Revise now'],
  'u.guide': ['शुरुआत ऐसे करें', 'How to start'],
  'u.g1': ['एक अध्याय के नोट्स पढ़ें', 'Read one chapter’s notes'], 'u.g1.d': ['छत्तीसगढ़ GK से शुरू करें — इसके सबसे ज़्यादा अंक आते हैं।', 'Start with CG GK — it carries the most marks.'],
  'u.g2': ['उसी अध्याय का 20 प्रश्नों का सेट हल करें', 'Solve a 20-question set from it'], 'u.g2.d': ['हर उत्तर के बाद सही उत्तर और कारण दिखेगा।', 'You see the right answer and the reason after each one.'],
  'u.g3': ['हफ़्ते में एक बार पूरा मॉक टेस्ट दें', 'Take one full mock test a week'], 'u.g3.d': ['गलत उत्तर अपने आप गलतियों की कॉपी में जुड़ते हैं।', 'Wrong answers go into your mistake book automatically.'],
  'u.s.acc': ['सटीकता', 'Accuracy'], 'u.s.solved': ['प्रश्न हल किए', 'Questions solved'], 'u.s.rev': ['आज दोहराने हैं', 'To revise today'], 'u.s.streak': ['लगातार दिन', 'Day streak'],
  'u.subj.read': ['{r}/{n} अध्याय पढ़े', '{r}/{n} chapters read'], 'u.subj.acc': ['{n}% सही', '{n}% right'],
  'u.search': ['अध्याय खोजें…', 'Search chapters…'], 'u.search.none': ['"{q}" से कोई अध्याय नहीं मिला।', 'No chapter matches "{q}".'],
  'u.st.new': ['नया', 'New'], 'u.seen': ['देखे', 'seen'], 'u.st.read': ['पढ़ा', 'Read'], 'u.st.done': ['पूरा', 'Done'],
  'u.sets': ['20-20 प्रश्नों के सेट', 'Sets of 20 questions'], 'u.sets.d': ['एक बार में एक सेट — हर उत्तर के बाद सही उत्तर और कारण।', 'One set at a time — right answer and reason after each.'],
  'u.set': ['सेट {n}', 'Set {n}'], 'u.set.q': ['प्रश्न {a}–{b}', 'Q {a}–{b}'], 'u.set.score': ['{c}/{t} सही', '{c}/{t} right'],
  'u.chtest': ['अध्याय टेस्ट', 'Chapter test'], 'u.chtest.d': ['{n} प्रश्न, टाइमर और नकारात्मक अंकन के साथ — परीक्षा जैसा', '{n} questions with timer and negative marking — like the exam'],
  'u.topics': ['इस अध्याय में', 'In this chapter'], 'u.markRead': ['पढ़ लिया — अभ्यास करें', 'Done reading — practise'], 'u.readOn': ['आपने यह अध्याय {d} को पढ़ा', 'You read this chapter on {d}'],
  'u.notesSoon': ['इस अध्याय के नोट्स जल्द जोड़े जाएँगे। तब तक अभ्यास से तैयारी करें।', 'Notes for this chapter are coming soon. Practise in the meantime.'],
  'u.papers': ['पूरे पेपर', 'Full papers'], 'u.daily': ['रोज़ का अभ्यास', 'Daily practice'],
  'u.pyqTab': ['पिछले प्रश्नपत्र', 'Previous papers'], 'u.testsTab': ['टेस्ट', 'Tests'],
  // shell
  'grp.study': ['पढ़ाई', 'Study'], 'grp.tests': ['परीक्षा', 'Exams'], 'grp.track': ['ट्रैक', 'Track'], 'grp.account': ['खाता', 'Account'], 'nav.settings': ['सेटिंग्स', 'Settings'],
  'nav.home': ['होम', 'Home'], 'nav.subjects': ['विषय और नोट्स', 'Subjects & notes'], 'nav.subjects.s': ['विषय', 'Subjects'],
  'nav.tests': ['टेस्ट', 'Tests'], 'nav.mistakes': ['मेरी गलतियाँ', 'My mistakes'], 'nav.mistakes.s': ['गलतियाँ', 'Mistakes'], 'nav.progress': ['प्रगति', 'Progress'], 'nav.pyq': ['पिछले वर्ष के प्रश्नपत्र', 'Previous papers'], 'nav.pyq.s': ['PYQ', 'PYQ'], 'nav.admin': ['Admin', 'Admin'],
  'logo.sub': ['टेस्ट सीरीज़ · CGSSB / व्यापम', 'Test Series · CGSSB / Vyapam'], 'loading': ['लोड हो रहा है…', 'Loading…'],
  'sync.saving': ['सेव हो रहा है…', 'Saving…'], 'sync.offline': ['ऑफ़लाइन — बाद में सेव होगा', 'Offline — will save later'], 'sync.saved': ['ऑनलाइन सेव', 'Saved online'],
  'day': ['दिन', 'Day'], 'night': ['रात', 'Night'], 'logout': ['लॉग आउट', 'Log out'], 'lang.switch': ['English', 'हिंदी'], 'mlang.tip': ['मेनू की भाषा: हिंदी (बदलने के लिए दबाएँ)', 'Menu language: English (press to change)'], 'mlang.row': ['मेनू की भाषा: हिंदी', 'Menu language: English'], 'qlang.hi': ['प्रश्न: हिंदी', 'Questions: Hindi'], 'qlang.en': ['प्रश्न: English', 'Questions: English'], 'qlang.tip': ['प्रश्न किस भाषा में दिखें — मेनू और बटन नहीं बदलते', 'Language of the questions — menus and buttons stay the same'], 'eye': ['आँखों का आराम', 'Eye comfort'],
  'leave': ['टेस्ट छोड़ें? आपके उत्तर सेव नहीं होंगे।', 'Leave the test? Your answers will not be saved.'],
  'noq': ['यहाँ अभी प्रश्न नहीं हैं।', 'No questions here yet.'], 'adminOnly': ['यह पेज केवल Admin के लिए है।', 'Only the admin can open this page.'],
  'footer': ['Karan Typing & Computer Institute, Bhilai · Test Series · नोट्स और प्रश्न हमारे अपने शब्दों में, CGSSB (पूर्व व्यापम) परीक्षा शैली में। परीक्षा पैटर्न के लिए हमेशा cgssb.cgstate.gov.in पर आधिकारिक विज्ञापन देखें।', 'Karan Typing & Computer Institute, Bhilai · Test Series · Notes and questions in our own words, in CGSSB (formerly Vyapam) exam style. Always check the official notification on cgssb.cgstate.gov.in for the exam pattern.'],
  // login
  'login.sub': ['CGSSB (व्यापम) परीक्षा की तैयारी', 'CGSSB (Vyapam) exam preparation'], 'login.h': ['नमस्ते! लॉगिन करें', 'Welcome! Please log in'],
  'login.p': ['संस्थान की टाइपिंग वेबसाइट वाला ही यूज़रनेम और पासवर्ड यहाँ भी चलेगा।', 'Use the same username and password as the institute’s typing website.'],
  'login.f1': ['नोट्स', 'Notes'], 'login.f2': ['कहानी से समझें', 'Story lessons'], 'login.f3': ['मॉक टेस्ट', 'Mock tests'], 'login.f4': ['गलतियों की कॉपी', 'Mistake book'],
  'login.user': ['यूज़रनेम', 'Username'], 'moti.h': ['आज की प्रेरणा', 'Today’s motivation'], 'moti.open': ['बड़ा करके देखें', 'Open full size'], 'moti.prev': ['पिछला', 'Previous'], 'moti.next': ['अगला', 'Next'], 'moti.photo': ['आज की तस्वीर — बड़ा देखने के लिए फ़ोटो पर टैप करें।', 'Today’s picture — tap the photo to see it big.'], 'soon.h': ['जल्द आ रहा है', 'Coming soon'], 'soon.notify': ['मुझे बताएँ', 'Notify me'], 'soon.notifyOn': ['आपको बताएँगे', 'We’ll tell you'], 'soon.arrived': ['CGPSC के प्रश्नपत्र आ गए हैं!', 'CGPSC papers are here!'], 'soon.see': ['देखें', 'See'], 'pc.best': ['सर्वश्रेष्ठ अंक', 'Best Score'], 'pc.neg': ['नकारात्मक', 'Negative'], 'pc.attempt': ['अभी टेस्ट दें', 'Attempt Now'], 'soon.sub': ['ये प्रश्नपत्र अभी तैयार हो रहे हैं।', 'These papers are being prepared.'], 'soon.tag': ['जल्द', 'Soon'], 'soon.cgpsc': ['CGPSC — पिछले वर्ष के प्रश्नपत्र', 'CGPSC — previous year papers'], 'soon.cgpscP': ['राज्य सेवा प्रारंभिक परीक्षा के पुराने प्रश्नपत्र — PDF और ऑनलाइन टेस्ट दोनों।', 'Past State Service Preliminary papers — as PDF and as online tests.'], 'soon.p1': ['सामान्य अध्ययन (प्रश्नपत्र I)', 'General Studies (Paper I)'], 'soon.p2': ['योग्यता परीक्षा / CSAT (प्रश्नपत्र II)', 'Aptitude Test / CSAT (Paper II)'], 'login.as': ['लॉगिन का प्रकार', 'Log in as'], 'login.student': ['छात्र', 'Student'], 'login.admin': ['एडमिन', 'Admin'], 'login.btnAdmin': ['एडमिन लॉगिन', 'Admin log in'], 'login.adminHelp': ['सिर्फ़ संस्थान के स्टाफ़ के लिए।', 'For institute staff only.'], 'login.pass': ['पासवर्ड', 'Password'], 'login.btn': ['लॉगिन करें', 'Log in'], 'login.busy': ['लॉगिन हो रहा है…', 'Logging in…'],
  'login.forgot': ['टाइपिंग वेबसाइट वाला ही लॉगिन चलेगा। पासवर्ड भूल गए तो Karan से पूछें।', 'Use your typing website login. Forgot your password? Ask Karan.'], 'show': ['दिखाएँ', 'Show'], 'hide': ['छिपाएँ', 'Hide'],
  // home
  'g.morning': ['सुप्रभात', 'Good morning'], 'g.day': ['नमस्ते', 'Good afternoon'], 'g.evening': ['शुभ संध्या', 'Good evening'],
  'home.days': ['परीक्षा में {n} दिन बाकी — रोज़ 20 प्रश्न, एक अध्याय।', '{n} days to the exam — 20 questions and one chapter a day.'],
  'home.nodays': ['आज की तैयारी शुरू करें — रोज़ 20 प्रश्न, एक अध्याय।', 'Start today — 20 questions and one chapter a day.'],
  'notice': ['Karan की सूचना', 'Notice from Karan'], 'daily20': ['डेली 20', 'Daily 20'], 'fullMock': ['फुल मॉक टेस्ट', 'Full mock test'], 'reviseN': ['{n} गलतियाँ दोहराएँ', 'Revise {n} mistakes'],
  'ring': ['आज के प्रश्न / 20', 'of 20 today'], 'nextCh': ['अगला अध्याय', 'Next chapter'], 'flow.story': ['कहानी → नोट्स → अभ्यास', 'Story → notes → practice'], 'flow.notes': ['नोट्स → अभ्यास', 'Notes → practice'],
  'startReading': ['पढ़ना शुरू करें', 'Start reading'], 'k.acc': ['सटीकता', 'Accuracy'], 'k.answered': ['{n} उत्तर दिए', '{n} answers given'], 'k.seen': ['प्रश्न देखे', 'Questions seen'], 'k.bank': ['पूरे प्रश्न बैंक में से', 'of the whole question bank'],
  'k.mis': ['गलतियों की कॉपी', 'Mistake book'], 'k.today': ['आज', 'today'], 'k.toLearn': ['{n} प्रश्न अभी सीखने हैं', '{n} questions still to learn'], 'k.streak': ['लगातार दिन', 'Streak'], 'k.days': ['दिन', 'days'], 'k.last7': ['पिछले 7 दिन', 'Last 7 days'],
  'subjects': ['विषय', 'Subjects'], 'allSubjects': ['सभी विषय', 'All subjects'], 'chN': ['{n} अध्याय', '{n} chapters'], 'notStarted': ['अभी शुरू नहीं', 'not started'], 'accN': ['सटीकता {n}%', 'accuracy {n}%'],
  // subjects / chapter
  'subj.sub': ['हर अध्याय में नोट्स, याद रखने की ट्रिक और अभ्यास। छत्तीसगढ़ GK में कहानी से समझें।', 'Every chapter has notes, memory tricks and practice. CG GK also has story lessons.'],
  'qN': ['{n} प्रश्न', '{n} questions'], 'notFound': ['नहीं मिला।', 'Not found.'], 'yourAcc': ['आपकी सटीकता {n}%', 'your accuracy {n}%'], 'subjTest': ['विषय टेस्ट (25 प्रश्न)', 'Subject test (25 questions)'],
  'hasStory': ['कहानी', 'story'], 'read': ['पढ़ा ✓', 'read ✓'], 'tab.story': ['कहानी', 'Story'], 'tab.notes': ['नोट्स', 'Notes'], 'tab.practice': ['अभ्यास', 'Practice'],
  'prev': ['पिछला', 'Previous'], 'next': ['आगे', 'Next'], 'readNotes': ['नोट्स पढ़ें', 'Read notes'], 'listen': ['सुनें', 'Listen'], 'noVoice': ['इस डिवाइस पर आवाज़ उपलब्ध नहीं है।', 'Voice is not available on this device.'],
  'story.tip': ['कहानी देखें, फिर नोट्स पढ़ें। कहानी याद रहेगी तो तथ्य भी याद रहेंगे।', 'Watch the story, then read the notes — remember the story and you remember the facts.'],
  'trick': ['याद रखने की ट्रिक:', 'Memory trick:'], 'doneReading': ['पढ़ लिया — अभ्यास करें', 'Done reading — practise'],
  'p.practice': ['अभ्यास (Practice)', 'Practice'], 'p.practice.d': ['हर प्रश्न के बाद तुरंत सही उत्तर और कारण · कोई टाइमर नहीं', 'Right answer and reason after every question · no timer'],
  'p.test': ['अध्याय टेस्ट', 'Chapter test'], 'p.test.d': ['{n} प्रश्न · टाइमर · OMR जैसे गोले · अंत में परिणाम', '{n} questions · timer · OMR bubbles · result at the end'], 'p.nextCh': ['अगला अध्याय: {n}', 'Next chapter: {n}'], 'addedByKaran': ['Karan ने जोड़ा', 'Added by Karan'],
  // tests
  'tests.h': ['टेस्ट सीरीज़', 'Test series'], 'tests.sub': ['CGSSB (पूर्व व्यापम) शैली: A/B/C/D विकल्प, OMR जैसे गोले, टाइमर।', 'CGSSB (formerly Vyapam) style: options A–D, OMR bubbles, timer.'],
  'mock100': ['फुल मॉक टेस्ट — 100 प्रश्न', 'Full mock test — 100 questions'], 'mock100.d': ['2 घंटे 15 मिनट · सभी विषय, परीक्षा के अनुपात में', '2 h 15 min · all subjects, in exam proportion'],
  'mock50': ['मिनी मॉक — 50 प्रश्न', 'Mini mock — 50 questions'], 'mock50.d': ['लगभग 68 मिनट · जल्दी अभ्यास के लिए', 'About 68 minutes · for quick practice'],
  'daily.d': ['पुरानी गलतियाँ + नए प्रश्न, तुरंत जवाब', 'Old mistakes + new questions, instant answers'], 'revise': ['गलतियाँ दोहराएँ', 'Revise mistakes'], 'revise.due': ['{n} प्रश्न आज दोहराने हैं', '{n} questions due today'], 'revise.none': ['आज कोई बाकी नहीं', 'Nothing due today'],
  'subjTests': ['विषय-वार टेस्ट', 'Subject tests'], 'subjTests.d': ['हर टेस्ट में उस विषय के 25 प्रश्न (या जितने उपलब्ध हों)।', '25 questions from the subject in each test (or as many as there are).'],
  'style.h': ['परीक्षा शैली — CGSSB / व्यापम पेपर कैसे बनता है', 'Exam style — how a CGSSB / Vyapam paper is set'],
  'style.1': ['हर प्रश्न हिंदी और अंग्रेज़ी दोनों में छपता है; विकल्प A, B, C, D; उत्तर OMR शीट पर गोला भरकर।', 'Each question is printed in Hindi and English; options A–D; answers marked on an OMR sheet.'],
  'style.2': ['प्रश्नों के प्रकार: सीधा तथ्य, "निम्न में से कौन सही नहीं है", कथन (1) और (2), सुमेलन, कथन–कारण, कालक्रम, "उपर्युक्त सभी"।', 'Question types: direct fact, "which is NOT correct", statements (1) and (2), matching, assertion–reason, chronology, "all of the above".'],
  'style.3': ['छत्तीसगढ़ GK सबसे ज़्यादा अंक देता है — नदियाँ, जनजातियाँ, त्योहार, इतिहास, पर्यटन।', 'CG GK carries the most marks — rivers, tribes, festivals, history, tourism.'],
  'style.4': ['नकारात्मक अंकन, प्रश्न संख्या और समय हर विज्ञापन में अलग हो सकते हैं — आधिकारिक विज्ञापन ज़रूर पढ़ें।', 'Negative marking, number of questions and time vary by notification — read the official one.'],
  'mix.h': ['मॉक टेस्ट में विषयों का अनुपात', 'Subject share in the mock test'], 'bank': ['प्रश्न बैंक में अभी {n} प्रश्न हैं। Admin नए प्रश्न जोड़ सकते हैं।', 'The question bank has {n} questions. The admin can add more.'],
  // quiz
  'k.practice': ['अभ्यास', 'Practice'], 'k.chapter-test': ['अध्याय टेस्ट', 'Chapter test'], 'k.subject-test': ['विषय टेस्ट', 'Subject test'], 'k.mock': ['मॉक टेस्ट ({n} प्रश्न)', 'Mock test ({n} questions)'], 'k.daily': ['डेली 20', 'Daily 20'], 'k.revise': ['गलतियाँ दोहराएँ', 'Revise mistakes'],
  'q.answered': ['{a}/{n} उत्तर दिए', '{a}/{n} answered'], 'q.correct': ['{n} सही', '{n} correct'], 'q.no': ['प्रश्न {i} / {n}', 'Question {i} / {n}'],
  'q.right': ['✓ सही!', '✓ Correct!'], 'q.wrongAns': ['✗ सही उत्तर: {a}', '✗ Correct answer: {a}'], 'q.clear': ['उत्तर हटाएँ', 'Clear answer'],
  'q.submit': ['टेस्ट जमा करें', 'Submit test'], 'q.submitLeft': ['{n} प्रश्न बाकी — फिर भी जमा करें?', '{n} unanswered — submit anyway?'], 'q.nextQ': ['अगला प्रश्न', 'Next question'], 'q.result': ['परिणाम देखें', 'See result'],
  'q.hint': ['उत्तर चुनें — तुरंत पता चलेगा सही है या नहीं। (कुंजी A, B, C, D भी चलती हैं)', 'Pick an answer — you will see at once if it is right. (Keys A–D work too)'], 'q.stop': ['रोकें और परिणाम', 'Stop and see result'], 'q.palette': ['प्रश्न सूची', 'Question list'],
  // result
  'r.great': ['शानदार!', 'Excellent!'], 'r.good': ['अच्छा प्रदर्शन', 'Good work'], 'r.ok': ['ठीक है — और अभ्यास करें', 'Okay — practise more'], 'r.low': ['नोट्स दोबारा पढ़ें', 'Read the notes again'],
  'r.p': ['गलत उत्तर आपकी "गलतियों की कॉपी" में चले गए हैं — वे 1, 3 और 7 दिन बाद फिर आएँगे।', 'Wrong answers went into your mistake book — they come back after 1, 3 and 7 days.'],
  'r.right': ['सही', 'correct'], 'r.wrong': ['गलत', 'wrong'], 'r.skip': ['छोड़े', 'skipped'], 'r.min': ['मिनट', 'min'], 'r.again': ['फिर से दें', 'Try again'], 'r.bySubj': ['विषय-वार अंक', 'Marks by subject'], 'r.review': ['उत्तर जाँच', 'Answer review'],
  'rv.right': ['✓ सही', '✓ Correct'], 'rv.skip': ['— छोड़ा', '— Skipped'], 'rv.yours': ['✗ आपका उत्तर: {a}', '✗ Your answer: {a}'], 'rv.correct': ['सही उत्तर: {a}', 'Correct answer: {a}'],
  // mistakes / progress
  'mis.sub': ['हर गलत उत्तर यहाँ आता है और 1, 3, 7 दिन बाद दोबारा पूछा जाता है। तीन बार सही करने पर यह सूची से हट जाता है।', 'Every wrong answer comes here and is asked again after 1, 3 and 7 days. Get it right three times and it leaves the list.'],
  'mis.btn': ['आज की {n} दोहराएँ', "Revise today's {n}"], 'mis.empty': ['अभी कोई गलती नहीं। अभ्यास या टेस्ट दें — गलत उत्तर यहाँ अपने आप आएँगे।', 'No mistakes yet. Practise or take a test — wrong answers appear here automatically.'],
  'col.q': ['प्रश्न', 'Question'], 'col.subj': ['विषय', 'Subject'], 'col.ans': ['सही उत्तर', 'Correct answer'], 'col.next': ['अगली बार', 'Next time'], 'col.test': ['टेस्ट', 'Test'], 'col.score': ['अंक', 'Score'], 'col.date': ['तारीख', 'Date'],
  'prog.sub': ['विषय-वार सटीकता — लाल वाले विषय पर ज़्यादा समय दें।', 'Accuracy by subject — spend more time on the red ones.'], 'prog.acc': ['विषय-वार सटीकता', 'Accuracy by subject'], 'prog.weak': ['कमज़ोर अध्याय', 'Weak chapters'],
  'prog.weakEmpty': ['कुछ प्रश्न हल करने के बाद यहाँ दिखेगा।', 'Shows up after you answer a few questions.'], 'prog.tests': ['सभी टेस्ट', 'All tests'], 'prog.none': ['अभी कोई टेस्ट नहीं दिया।', 'No tests yet.'],
  // CBT exam screen
  'cbt.candidate': ['परीक्षार्थी', 'Candidate'], 'cbt.timeLeft': ['शेष समय', 'Time left'], 'cbt.instrH': ['सामान्य निर्देश — कृपया ध्यान से पढ़ें', 'General instructions — please read carefully'],
  'cbt.paper': ['प्रश्न पत्र', 'Paper'], 'cbt.questions': ['प्रश्न', 'Questions'], 'cbt.duration': ['समय', 'Duration'], 'cbt.sections': ['खंड', 'Sections'], 'cbt.section': ['खंड', 'Section'],
  'cbt.marking': ['अंकन', 'Marking'], 'cbt.markingV': ['हर सही उत्तर पर 1 अंक; इस अभ्यास टेस्ट में नकारात्मक अंकन नहीं', '1 mark per correct answer; no negative marking in this practice test'],
  'cbt.i1': ['घड़ी सर्वर के अनुसार चलेगी। समय समाप्त होते ही टेस्ट अपने आप जमा हो जाएगा।', 'The clock runs on its own. When time is up the test is submitted automatically.'],
  'cbt.i2': ['प्रश्न पर जाने के लिए दाईं ओर प्रश्न संख्या पर क्लिक करें। ऊपर खंड (विषय) के टैब से दूसरे खंड में जाएँ।', 'Click a question number on the right to jump to it. Use the section tabs at the top to change subject.'],
  'cbt.i3': ['उत्तर चुनकर "सेव करें और आगे बढ़ें" दबाएँ। "उत्तर हटाएँ" से चुना हुआ उत्तर हट जाता है।', 'Choose an option and press "Save & Next". "Clear Response" removes your choice.'],
  'cbt.i4': ['जिस प्रश्न पर बाद में लौटना हो, उसे "समीक्षा हेतु चिह्नित करें" करें।', 'Use "Mark for Review & Next" for questions you want to come back to.'],
  'cbt.i5': ['अंत में "टेस्ट जमा करें" दबाएँ — जमा करने से पहले हर खंड का सारांश दिखेगा।', 'Press "Submit test" at the end — you will see a summary of each section before submitting.'],
  'cbt.legendH': ['प्रश्न पैलेट के रंग', 'Question palette colours'], 'cbt.amNote': ['"उत्तर दिया और चिह्नित" वाले प्रश्न मूल्यांकन में गिने जाएँगे।', 'Questions "answered & marked for review" are counted for evaluation.'],
  'cbt.an': ['उत्तर दिया', 'Answered'], 'cbt.na': ['उत्तर नहीं दिया', 'Not answered'], 'cbt.nv': ['नहीं देखा', 'Not visited'], 'cbt.mr': ['समीक्षा हेतु चिह्नित', 'Marked for review'], 'cbt.am': ['उत्तर दिया व चिह्नित', 'Answered & marked'],
  'cbt.agree': ['मैंने सभी निर्देश पढ़ और समझ लिए हैं।', 'I have read and understood all the instructions.'], 'cbt.back': ['वापस', 'Back'], 'cbt.begin': ['मैं तैयार हूँ — टेस्ट शुरू करें', 'I am ready — begin the test'],
  'cbt.qno': ['प्रश्न क्रमांक {n}', 'Question No. {n}'], 'cbt.marks': ['अंक: +1 · नकारात्मक: 0', 'Marks: +1 · Negative: 0'],
  'cbt.lang': ['भाषा', 'View in'], 'cbt.unmark': ['समीक्षा चिह्न हटाएँ', 'Remove Review Mark'],
  'cbt.noEn': ['इस प्रश्न का अंग्रेज़ी अनुवाद अभी उपलब्ध नहीं है — हिंदी में पढ़ें।', 'English version of this question is not available yet — shown in Hindi.'],
  'cbt.markNext': ['समीक्षा हेतु चिह्नित करें और आगे', 'Mark for Review & Next'], 'cbt.clear': ['उत्तर हटाएँ', 'Clear Response'], 'cbt.saveNext': ['सेव करें और आगे बढ़ें', 'Save & Next'],
  'cbt.choose': ['प्रश्न चुनें', 'choose a question'], 'cbt.sumH': ['परीक्षा सारांश', 'Exam summary'], 'cbt.sumQ': ['क्या आप सचमुच टेस्ट जमा करना चाहते हैं? जमा करने के बाद उत्तर नहीं बदले जा सकेंगे।', 'Are you sure you want to submit? You cannot change answers afterwards.'],
  'cbt.yes': ['हाँ, जमा करें', 'Yes, submit'], 'cbt.no': ['नहीं, वापस जाएँ', 'No, go back'],
  // test series
  'pyq.h': ['पिछले वर्ष के प्रश्नपत्र (PYQ)', 'Previous year papers (PYQ)'], 'pyq.sub': ['असली परीक्षा के प्रश्नपत्र — PDF पढ़ें या उसी समय और अंकन के साथ टेस्ट दें।', 'Real exam papers — read the PDF or attempt it with the same time and marking.'],
  'pyq.none': ['अभी कोई प्रश्नपत्र नहीं जोड़ा गया है।', 'No papers added yet.'], 'pyq.pdf': ['प्रश्नपत्र PDF', 'Paper PDF'], 'pyq.attempt': ['टेस्ट दें', 'Attempt'], 'pyq.noq': ['ऑनलाइन टेस्ट जल्द', 'Online test coming soon'],
  'nt.search': ['नोट्स में खोजें — जैसे महानदी, 1955, बाघ', 'Search notes — e.g. Mahanadi, 1955, tiger'], 'nt.found': ['{n} जगह मिला', '{n} match(es)'], 'nt.none': ['"{q}" इस अध्याय में नहीं मिला', 'No notes match “{q}” in this chapter'], 'nt.noneAll': ['"{q}" किसी नोट्स में नहीं मिला', 'No notes match “{q}”'], 'nt.clear': ['खोज साफ़ करें', 'Clear search'], 'nt.main': ['विस्तृत नोट्स', 'Detailed notes'], 'nt.quick': ['झटपट दोहराव', 'Quick revision'], 'nt.lang': ['नोट्स की भाषा', 'Notes language'], 'nt.all': ['सभी नोट्स में खोजें', 'Search all notes'], 'nt.allSub': ['किसी भी विषय का कोई शब्द, नाम या साल लिखें', 'Type any word, name or year from any subject'], 'nt.more': ['और {n} परिणाम — शब्द और सटीक लिखें', '{n} more — make the search more specific'], 'nt.pts': ['{n} बिंदु', '{n} points'],
  'pyq.all': ['सभी', 'All'], 'pyqf.cgssb': ['CGSSB (व्यापम)', 'CGSSB (Vyapam)'], 'pyqf.cgssbS': ['पटवारी, खाद्य निरीक्षक, ग्रेड-3 आदि', 'Patwari, Food Inspector, Grade-3 and more'], 'pyqf.cgpsc': ['CGPSC', 'CGPSC'], 'pyqf.cgpscS': ['राज्य सेवा परीक्षा', 'State Service Exam'], 'pyqf.papers': ['{n} प्रश्नपत्र', '{n} paper(s)'], 'pyqf.noyear': ['वर्ष नहीं दिया', 'Year not given'], 'pyqf.tries': ['{n} बार दिया', 'taken {n}×'], 'pyq.search': ['परीक्षा या वर्ष खोजें', 'Search exam or year'],
  'pat.h': ['इसी पैटर्न पर अभ्यास मॉक', 'Practice mocks in the same pattern'], 'pat.sub': ['ऊपर दिए असली प्रश्नपत्रों जैसा क्रम और विषयवार प्रश्न संख्या — हर बार नए प्रश्न।', 'Same section order and question counts as real Vyapam papers — new questions every time.'],
  'ser.h': ['Karan की टेस्ट सीरीज़', "Karan's test series"], 'ser.sub': ['Admin द्वारा बनाए गए टेस्ट — समय, अंकन और प्रश्न Admin तय करते हैं।', 'Tests made by the admin — timing, marking and questions set by the admin.'],
  'ser.none': ['अभी कोई टेस्ट प्रकाशित नहीं है।', 'No tests published yet.'], 'ser.q': ['{n} प्रश्न', '{n} questions'], 'ser.min': ['{n} मिनट', '{n} min'],
  'ser.neg': ['नकारात्मक अंकन −{n}', 'Negative −{n}'], 'ser.noneg': ['नकारात्मक अंकन नहीं', 'No negative marking'], 'ser.start': ['टेस्ट दें', 'Start test'], 'ser.rank': ['रैंक सूची', 'Rank list'],
  'ser.upcoming': ['शुरू होगा: {d}', 'Opens: {d}'], 'ser.ended': ['समाप्त', 'Ended'], 'ser.until': ['{d} तक', 'until {d}'], 'ser.done': ['आपने {n}/{m} बार दिया', 'Attempted {n}/{m}'], 'ser.best': ['सर्वश्रेष्ठ: {n}', 'Best: {n}'], 'ser.limit': ['प्रयास पूरे हो गए', 'No attempts left'],
  'cbt.markingQ': ['सही उत्तर पर +{m} अंक; गलत उत्तर पर −{n}; छोड़े गए प्रश्न पर 0', '+{m} per correct answer; −{n} per wrong answer; 0 for skipped'],
  'cbt.marksQ': ['अंक: +{m} · नकारात्मक: {n}', 'Marks: +{m} · Negative: {n}'],
  'r.marks': ['प्राप्तांक', 'Marks'], 'r.rank': ['आपकी रैंक: {r} / {n}', 'Your rank: {r} of {n}'], 'r.hidden': ['उत्तर Admin बाद में दिखाएँगे।', 'Answers will be shown later by the admin.'],
  'rank.h': ['रैंक सूची', 'Rank list'], 'rank.name': ['नाम', 'Name'], 'rank.marks': ['अंक', 'Marks'], 'rank.time': ['समय', 'Time'], 'rank.empty': ['अभी किसी ने टेस्ट नहीं दिया।', 'Nobody has taken this test yet.'], 'close': ['बंद करें', 'Close'],
} as const
export type TKey = keyof typeof D

export function t(k: TKey, v: Record<string, string | number> = {}) {
  let s: string = D[k][lang === 'en' ? 1 : 0]
  for (const [a, b] of Object.entries(v)) s = s.split(`{${a}}`).join(String(b))
  return s
}
/** Pick the subject/chapter name in the interface language. */
export const nm = (x: { hi: string; en: string }) => lang === 'en' ? x.en : x.hi
