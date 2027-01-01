import type { Topic } from './types'

/* CG GK notes, chapters 1–10 (state at a glance, naming, statehood timeline, symbols, districts,
   location, borders, physical divisions, rocks). Facts checked against Karan's study notes;
   every line is written in our own words. Added after each chapter's existing topics. */

const intro: Topic[] = [
  { t: 'एक नज़र में छत्तीसगढ़', te: 'Chhattisgarh in one look', pts: [
    ['सबसे पुराना नाम: दक्षिण कोसल — समुद्रगुप्त की प्रयाग प्रशस्ति में इसका उल्लेख मिलता है। प्राचीन भाषा: कोसली।', 'Oldest name: Dakshin Kosal — mentioned in Samudragupta’s Prayag Prashasti. Ancient language: Kosali.'],
    ['राज्य बना: 1 नवम्बर 2000 — भारत का 26वाँ राज्य, 9वीं पंचवर्षीय योजना (1997–2002) के दौरान।', 'Formed on 1 November 2000 — India’s 26th state, during the 9th Five-Year Plan (1997–2002).'],
    ['किस कानून से: मध्यप्रदेश राज्य पुनर्गठन अधिनियम 2000; मातृ राज्य — मध्यप्रदेश।', 'Law: Madhya Pradesh Reorganisation Act 2000; parent state — Madhya Pradesh.'],
    ['राजधानी: नवा रायपुर अटल नगर (यह नाम जून 2019 से)। उच्च न्यायालय: बिलासपुर — देश का 19वाँ।', 'Capital: Nava Raipur Atal Nagar (this name since June 2019). High Court: Bilaspur — India’s 19th.'],
  ] },
  { t: 'क्षेत्रफल और जनसंख्या', te: 'Area and population', pts: [
    ['कुल क्षेत्रफल 1,35,192 वर्ग किमी — भारत का 4.11% और अविभाजित मध्यप्रदेश का 30.47%।', 'Total area 1,35,192 sq km — 4.11% of India and 30.47% of undivided Madhya Pradesh.'],
    ['क्षेत्रफल में भारत में 9वाँ स्थान। बड़े से छोटे: राजस्थान, मध्यप्रदेश, महाराष्ट्र, उत्तरप्रदेश, गुजरात, कर्नाटक, आंध्रप्रदेश, ओडिशा, छत्तीसगढ़, तमिलनाडु।', '9th in India by area. Largest first: Rajasthan, MP, Maharashtra, UP, Gujarat, Karnataka, Andhra Pradesh, Odisha, Chhattisgarh, Tamil Nadu.'],
    ['जनसंख्या (2011): 2,55,45,198 — भारत का 2.11%, देश में 16वाँ स्थान।', 'Population (2011): 2,55,45,198 — 2.11% of India, 16th in the country.'],
  ], trick: 'याद रखें: 1-11-2000, 26वाँ राज्य, 9वाँ क्षेत्रफल, 16वाँ जनसंख्या।' },
  { t: 'सीटें: विधानसभा और संसद', te: 'Seats: Assembly and Parliament', pts: [
    ['विधानसभा: 90 सीटें — अनुसूचित जनजाति 29, अनुसूचित जाति 10, सामान्य 51।', 'Assembly: 90 seats — ST 29, SC 10, general 51.'],
    ['लोकसभा: 11 सीटें — ST 4, SC 1, सामान्य 6। राज्यसभा: 5 सीटें।', 'Lok Sabha: 11 seats — ST 4, SC 1, general 6. Rajya Sabha: 5 seats.'],
    ['कुल सांसद 16 (लोकसभा 11 + राज्यसभा 5)।', 'Total MPs: 16 (11 Lok Sabha + 5 Rajya Sabha).'],
  ] },
  { t: 'प्रशासनिक ढाँचा — तब और अब', te: 'Administrative set-up — then and now', pts: [
    ['राज्य बनते समय (2000): 3 संभाग, 16 जिले, 96 तहसीलें, 146 विकासखंड, 10 नगर निगम।', 'At formation (2000): 3 divisions, 16 districts, 96 tehsils, 146 blocks, 10 municipal corporations.'],
    ['अप्रैल 2025 की स्थिति: 5 संभाग, 33 जिले, 251 तहसीलें, 146 विकासखंड, 14 नगर निगम।', 'As of April 2025: 5 divisions, 33 districts, 251 tehsils, 146 blocks, 14 municipal corporations.'],
    ['पंचायत: जिला पंचायत 33, जनपद पंचायत 146, ग्राम पंचायत 10,971।', 'Panchayats: 33 district panchayats, 146 janpad panchayats, 10,971 gram panchayats.'],
    ['नगरीय निकाय कुल 192: नगर निगम 14, नगर पालिका परिषद 54, नगर पंचायत 124।', 'Urban bodies, 192 in all: 14 municipal corporations, 54 municipal councils, 124 nagar panchayats.'],
    ['सबसे बड़ा जिला (क्षेत्रफल) बीजापुर; सबसे छोटा सक्ती। सबसे बड़ी तहसील पोंडी-उपरोड़ा (कोरबा); सबसे बड़ा विकासखंड बिल्हा (बिलासपुर)।', 'Largest district by area: Bijapur; smallest: Sakti. Largest tehsil: Pondi-Uproda (Korba); largest block: Bilha (Bilaspur).'],
  ] },
  { t: 'पाँच संभाग', te: 'The five divisions', pts: [
    ['रायपुर — 1862, सबसे पुराना संभाग, 5 जिले।', 'Raipur — 1862, the oldest division, 5 districts.'],
    ['बिलासपुर — 1956, 8 जिले, जनसंख्या में सबसे बड़ा।', 'Bilaspur — 1956, 8 districts, largest by population.'],
    ['बस्तर (मुख्यालय जगदलपुर) — 1981, 7 जिले, क्षेत्रफल में सबसे बड़ा पर जनसंख्या में सबसे छोटा।', 'Bastar (HQ Jagdalpur) — 1981, 7 districts, largest by area but smallest by population.'],
    ['सरगुजा (मुख्यालय अम्बिकापुर) — 1 अप्रैल 2008, 6 जिले।', 'Surguja (HQ Ambikapur) — 1 April 2008, 6 districts.'],
    ['दुर्ग — 13 सितम्बर 2013, 7 जिले; सबसे नया और क्षेत्रफल में सबसे छोटा संभाग।', 'Durg — 13 September 2013, 7 districts; the newest and smallest division by area.'],
  ] },
  { t: 'प्रसिद्ध उपनाम और "पहले"', te: 'Famous nicknames and “firsts”', pts: [
    ['धान का कटोरा — छत्तीसगढ़। ऊर्जा नगरी — कोरबा। ज्ञान की राजधानी — भिलाई। तालाबों का शहर — रतनपुर। चौराहों का शहर — जगदलपुर।', 'Rice bowl — Chhattisgarh. Power city — Korba. Capital of knowledge — Bhilai. City of ponds — Ratanpur. City of crossroads — Jagdalpur.'],
    ['छत्तीसगढ़ का कश्मीर — चैतुरगढ़ (कोरबा); शिमला — मैनपाट; खजुराहो — भोरमदेव; प्रयाग — राजिम (महानदी, पैरी, सोंढूर का संगम); चित्तौड़ — लाफागढ़।', 'Kashmir of CG — Chaiturgarh (Korba); Shimla — Mainpat; Khajuraho — Bhoramdeo; Prayag — Rajim (Mahanadi, Pairi, Sondhur meet); Chittor — Lafagarh.'],
    ['नागलोक — तपकरा (जशपुर); चेरापूंजी — अबूझमाड़ की पहाड़ियाँ; साल वनों का द्वीप — बस्तर; मंदिरों की नगरी — आरंग; मंदिर और तालाबों की नगरी — बारसूर।', 'Naglok — Tapkara (Jashpur); Cherrapunji — Abujhmad hills; island of Sal forests — Bastar; city of temples — Arang; city of temples and ponds — Barsur.'],
    ['सबसे पुराना मंदिर — देवरानी-जेठानी, ताला (5वीं–6वीं सदी)।', 'Oldest temple — Devrani-Jethani at Tala (5th–6th century).'],
    ['पहला महाविद्यालय — छत्तीसगढ़ महाविद्यालय, रायपुर (1938); पहला विश्वविद्यालय — इंदिरा कला संगीत विश्वविद्यालय, खैरागढ़ (1956); पहला सामान्य विश्वविद्यालय — पं. रविशंकर शुक्ल वि.वि., रायपुर (1964)।', 'First college — Chhattisgarh College, Raipur (1938); first university — Indira Kala Sangeet Vishwavidyalaya, Khairagarh (1956); first general university — Pt. Ravishankar Shukla University, Raipur (1964).'],
    ['पहला समाचार पत्र — छत्तीसगढ़ मित्र (1900, पेंड्रा); पत्रकारिता के जनक — माधवराव सप्रे; पहली छत्तीसगढ़ी फिल्म — कहि देबे संदेस (मनु नायक); पहला आकाशवाणी केंद्र — रायपुर (1963)।', 'First newspaper — Chhattisgarh Mitra (1900, Pendra); father of journalism — Madhavrao Sapre; first Chhattisgarhi film — Kahi Debe Sandes (Manu Nayak); first radio station — Raipur (1963).'],
    ['पहला उद्योग — बंगाल-नागपुर कॉटन मिल, राजनांदगांव (1892); पहली जूट मिल — मोहन जूट मिल, रायगढ़ (1935); पहला सीमेंट कारखाना — जामुल (1965); भिलाई इस्पात संयंत्र — 1955, दूसरी पंचवर्षीय योजना।', 'First industry — Bengal-Nagpur Cotton Mill, Rajnandgaon (1892); first jute mill — Mohan Jute Mill, Raigarh (1935); first cement plant — Jamul (1965); Bhilai Steel Plant — 1955, 2nd Five-Year Plan.'],
  ] },
  { t: 'वन्यजीव — मुख्य तथ्य', te: 'Wildlife — key facts', pts: [
    ['राष्ट्रीय उद्यान 3: सबसे बड़ा गुरु घासीदास (कोरिया-सूरजपुर), सबसे छोटा कांगेर घाटी (बस्तर), सबसे पुराना इंद्रावती (बीजापुर, 1978)।', '3 national parks: largest Guru Ghasidas (Koriya-Surajpur), smallest Kanger Valley (Bastar), oldest Indravati (Bijapur, 1978).'],
    ['अभयारण्य: सबसे बड़ा तमोर पिंगला (सूरजपुर), सबसे छोटा बादलखोल (जशपुर), सबसे पुराना सीतानदी (धमतरी), सबसे नया भोरमदेव (कवर्धा)।', 'Sanctuaries: largest Tamor Pingla (Surajpur), smallest Badalkhol (Jashpur), oldest Sitanadi (Dhamtari), newest Bhoramdeo (Kawardha).'],
    ['वर्तमान बायोस्फीयर रिज़र्व — अचानकमार-अमरकंटक (2005)। गुरु घासीदास उद्यान — देश का 56वाँ और राज्य का चौथा टाइगर रिज़र्व।', 'Current biosphere reserve — Achanakmar-Amarkantak (2005). Guru Ghasidas park — India’s 56th and the state’s 4th tiger reserve.'],
  ] },
  { t: 'भाषा और बोलियाँ', te: 'Language and dialects', pts: [
    ['सबसे ज़्यादा बोली जाने वाली बोली — छत्तीसगढ़ी। बस्तर की संपर्क बोली — हल्बी।', 'Most spoken dialect — Chhattisgarhi. Link dialect of Bastar — Halbi.'],
    ['उरांव जनजाति — कुड़ुख; कोंध — कुई; जशपुर क्षेत्र — सादरी; बस्तर में गोंडी, हल्बी, भतरी, दोरली।', 'Oraon tribe — Kurukh; Kondh — Kui; Jashpur area — Sadri; Bastar — Gondi, Halbi, Bhatri, Dorli.'],
    ['लोकगीतों का राजा — ददरिया (प्रेम गीत)। सबसे बड़ी जनजाति — गोंड।', 'King of folk songs — Dadaria (love song). Largest tribe — Gond.'],
  ] },
]

const naming: Topic[] = [
  { t: 'नाम के पीछे विद्वानों के मत', te: 'What scholars say about the name', pts: [
    ['टॉलेमी: "अधिष्ठान" पर्वतमाला के उत्तर के "अधिष्ट्री" जनपद के आधार पर इस क्षेत्र को "अधिष्ठी" कहा।', 'Ptolemy: called the region “Adhishthi”, after the Adhishtri janapada north of the Adhishthan hills.'],
    ['रायबहादुर हीरालाल: चेदि वंश के लंबे शासन से यह "चेदिसगढ़" कहलाया, जो बिगड़कर छत्तीसगढ़ बना।', 'Rai Bahadur Hiralal: long Chedi rule made it “Chedisgarh”, which changed over time into Chhattisgarh.'],
    ['लाल प्रद्युम्न सिंह: यहाँ 36 राज्य थे, हर राजधानी में एक गढ़ — इसलिए 36 गढ़।', 'Lal Pradyumna Singh: there were 36 kingdoms, each capital with a fort — hence 36 garhs.'],
    ['बेगलर: जनश्रुति — जरासंध के समय बिहार से 36 चर्मकार परिवार दक्षिण आकर बसे; "छत्तीस घर" से छत्तीसगढ़।', 'Beglar: a legend that 36 leather-worker families came south from Bihar in Jarasandha’s time; “Chhattis ghar” became Chhattisgarh.'],
    ['लोचन प्रसाद पाण्डेय ने भी गढ़ों को ही नाम का आधार माना।', 'Lochan Prasad Pandey also took the forts (garhs) as the basis of the name.'],
  ] },
  { t: '"छत्तीसगढ़" शब्द का पहला प्रयोग', te: 'First use of the word “Chhattisgarh”', pts: [
    ['साहित्य में सबसे पहले: खैरागढ़ के राजा लक्ष्मीनिधि राय के दरबारी कवि दलपत राव ने (1487 ई.)।', 'First in literature: Dalpat Rao, court poet of King Laxminidhi Rai of Khairagarh (1487 CE).'],
    ['सबसे प्रमाणित मत — चिस्म (अंग्रेज़ बंदोबस्त अधिकारी, 1868): हैहयवंशी राजा कल्याणसाय (1544–1581) की राजस्व पुस्तिका के आधार पर क्षेत्र 36 गढ़ों में बँटा था।', 'Most accepted view — Chisholm (British settlement officer, 1868): based on King Kalyan Sai’s (1544–1581) revenue book, the area was split into 36 forts.'],
    ['इनमें 18 गढ़ शिवनाथ नदी के उत्तर (रतनपुर राज्य के अधीन) और 18 गढ़ दक्षिण (रायपुर राज्य के अधीन) थे।', '18 of these forts lay north of the Shivnath river (under Ratanpur) and 18 south of it (under Raipur).'],
  ], trick: 'शिवनाथ के उत्तर 18 (रतनपुर), दक्षिण 18 (रायपुर) = 36 गढ़।' },
  { t: 'प्राचीन नाम', te: 'Ancient names', pts: [
    ['प्राचीन काल में छत्तीसगढ़ क्षेत्र दक्षिण कोसल कहलाता था और बस्तर क्षेत्र दण्डकारण्य।', 'In ancient times the Chhattisgarh region was called Dakshin Kosal and the Bastar region Dandakaranya.'],
    ['ध्यान दें: छत्तीसगढ़ को दक्षिण कोसल कहा गया, दक्षिणापथ नहीं।', 'Note: Chhattisgarh was called Dakshin Kosal, not Dakshinapath.'],
  ] },
]

const statehood: Topic[] = [
  { t: 'मराठा और अंग्रेज़ काल', te: 'Maratha and British period', pts: [
    ['1741: नागपुर के भोंसलों ने कल्चुरी शासक रघुनाथ सिंह को हराकर छत्तीसगढ़ पर नियंत्रण लिया।', '1741: the Bhonsles of Nagpur defeated the Kalchuri ruler Raghunath Singh and took control.'],
    ['1854: डलहौजी की हड़प नीति से नागपुर राज्य (छत्तीसगढ़ सहित) अंग्रेज़ी राज में मिला।', '1854: under Dalhousie’s doctrine of lapse, Nagpur state (with Chhattisgarh) was taken into British rule.'],
    ['2 नवम्बर 1861: मध्य प्रांत (Central Provinces) बना, राजधानी नागपुर; छत्तीसगढ़ में रायपुर, बिलासपुर, संबलपुर जिले बने।', '2 November 1861: the Central Provinces were formed with Nagpur as capital; Raipur, Bilaspur and Sambalpur districts were made in Chhattisgarh.'],
    ['1862: छत्तीसगढ़ अलग संभाग बना, मुख्यालय रायपुर; पहले कमिश्नर चार्ल्स सी. इलियट।', '1862: Chhattisgarh became a separate division with HQ Raipur; first commissioner Charles C. Elliot.'],
  ] },
  { t: 'आज़ादी से पहले', te: 'Before independence', pts: [
    ['1905: बंगाल विभाजन में संबलपुर बंगाल प्रांत में गया और कोरिया, चांगभखार, सरगुजा, उदयपुर, जशपुर रियासतें छत्तीसगढ़ में आईं — आज के नक्शे का आकार यहीं से।', '1905: during the Partition of Bengal, Sambalpur went to Bengal and the princely states of Koriya, Changbhakar, Surguja, Udaipur and Jashpur joined Chhattisgarh — today’s map took shape then.'],
    ['1918: पं. सुंदरलाल शर्मा ने अपनी पांडुलिपि में छत्तीसगढ़ राज्य का रेखाचित्र बनाया — इसलिए वे पृथक राज्य के पहले स्वप्नदृष्टा कहलाते हैं।', '1918: Pt. Sundarlal Sharma drew a sketch of a Chhattisgarh state in his manuscript — so he is called the first dreamer of the separate state.'],
    ['1924: रायपुर जिला परिषद में पृथक छत्तीसगढ़ की माँग। 1939: कांग्रेस के त्रिपुरी अधिवेशन में पं. सुंदरलाल शर्मा ने माँग रखी।', '1924: demand for a separate Chhattisgarh in the Raipur district council. 1939: Pt. Sundarlal Sharma raised it at the Congress Tripuri session.'],
    ['1946: ठाकुर प्यारेलाल सिंह ने "छत्तीसगढ़ शोषण विरोधी मंच" बनाया — राज्य निर्माण के लिए पहला संगठन।', '1946: Thakur Pyarelal Singh formed the Chhattisgarh Anti-Exploitation Forum — the first organisation for statehood.'],
  ] },
  { t: 'आज़ादी के बाद से 2000 तक', te: 'From independence to 2000', pts: [
    ['1955: रायपुर के विधायक ठा. रामकृष्ण सिंह ने मध्य प्रांत की विधानसभा में माँग रखी — पहला विधायी प्रयास।', '1955: Raipur MLA Th. Ramkrishna Singh raised the demand in the Central Provinces assembly — the first attempt in a legislature.'],
    ['1 नवम्बर 1956: नया मध्यप्रदेश बना और छत्तीसगढ़ उसमें शामिल हुआ। 28 जनवरी 1956: डॉ. खूबचंद बघेल ने राजनांदगांव में "छत्तीसगढ़ महासभा" बनाई।', '1 November 1956: the new Madhya Pradesh was formed with Chhattisgarh in it. 28 January 1956: Dr. Khubchand Baghel formed the Chhattisgarh Mahasabha at Rajnandgaon.'],
    ['1967: डॉ. बघेल ने "छत्तीसगढ़ भ्रातृ संघ" बनाया। 1976: शंकर गुहा नियोगी ने "छत्तीसगढ़ मुक्ति मोर्चा"। 1983: पवन दीवान ने "पृथक छत्तीसगढ़ पार्टी"।', '1967: Dr. Baghel formed the Chhattisgarh Bhratri Sangh. 1976: Shankar Guha Niyogi formed the Chhattisgarh Mukti Morcha. 1983: Pawan Diwan formed the Separate Chhattisgarh Party.'],
    ['1992: चंदूलाल चंद्राकर की अध्यक्षता में सर्वदलीय मंच। 1998: विद्याचरण शुक्ल ने "छत्तीसगढ़ राज्य संघर्ष परिषद" बनाई।', '1992: all-party forum led by Chandulal Chandrakar. 1998: Vidyacharan Shukla formed the Chhattisgarh Rajya Sangharsh Parishad.'],
    ['18 मार्च 1994: विधायक गोपाल परमार का अशासकीय संकल्प मध्यप्रदेश विधानसभा में सर्वसम्मति से पारित। 1998: सरकारी संकल्प पारित।', '18 March 1994: MLA Gopal Parmar’s private resolution passed unanimously in the MP assembly. 1998: a government resolution was passed.'],
  ] },
  { t: 'राज्य पुनर्गठन विधेयक 2000', te: 'Reorganisation Bill 2000', pts: [
    ['लोकसभा: 25 जुलाई 2000 को पेश, 31 जुलाई को पारित।', 'Lok Sabha: introduced 25 July 2000, passed 31 July.'],
    ['राज्यसभा: 3 अगस्त को पेश, 9 अगस्त 2000 को पारित।', 'Rajya Sabha: introduced 3 August, passed 9 August 2000.'],
    ['राष्ट्रपति के.आर. नारायणन के हस्ताक्षर: 28 अगस्त 2000।', 'President K. R. Narayanan signed it on 28 August 2000.'],
    ['उस समय प्रधानमंत्री अटल बिहारी वाजपेयी और मध्यप्रदेश के मुख्यमंत्री दिग्विजय सिंह थे।', 'At the time, Atal Bihari Vajpayee was Prime Minister and Digvijay Singh was Chief Minister of MP.'],
  ], trick: 'लोकसभा 25→31 जुलाई, राज्यसभा 3→9 अगस्त, राष्ट्रपति 28 अगस्त।' },
]

const symbols: Topic[] = [
  { t: 'राज्य के प्रतीक', te: 'State symbols', pts: [
    ['राजकीय प्रतीक वाक्य: "गढ़बो नवा छत्तीसगढ़" — घोषणा 26 जनवरी 2019, अधिसूचना 5 जून 2019। पहले यह "विश्वसनीय छत्तीसगढ़" था।', 'State motto: “Garhbo Nava Chhattisgarh” — announced 26 January 2019, notified 5 June 2019. Earlier it was “Vishwasniya Chhattisgarh”.'],
    ['राजकीय चिन्ह (स्वीकृति 4 सितम्बर 2001): 36 गढ़ों से घिरा हरा गोला, बीच में लाल अशोक स्तंभ, सुनहरी धान की बालियाँ, ऊर्जा के लिए नीला रंग, नदियों की लहरें तिरंगे के रंग में। साल वृक्ष इसमें नहीं है।', 'State emblem (approved 4 September 2001): a green circle ringed by 36 forts, a red Ashoka pillar in the middle, golden paddy ears, blue for energy, river waves in tricolour. The Sal tree is not in it.'],
    ['राजकीय पशु: वन भैंसा (Bubalus bubalis) — नर "अरना", मादा "अरनी"; 1986 से IUCN में संकटग्रस्त। उदंती, पामेड़ और इंद्रावती में संरक्षण।', 'State animal: wild buffalo (Bubalus bubalis) — male “Arna”, female “Arni”; endangered on the IUCN list since 1986. Protected in Udanti, Pamed and Indravati.'],
    ['राजकीय पक्षी: पहाड़ी मैना — इंसान की आवाज़ की नकल में माहिर; कांगेर घाटी राष्ट्रीय उद्यान में संरक्षण।', 'State bird: hill myna — very good at copying human speech; protected in Kanger Valley National Park.'],
    ['राजकीय वृक्ष: साल/सरई (Shorea robusta) — सबसे अच्छे साल वन केशकाल घाटी (कोंडागांव) में; साल बोरर कीड़ा इसका बड़ा ख़तरा।', 'State tree: Sal/Sarai (Shorea robusta) — the finest Sal forests are in Keshkal valley (Kondagaon); the Sal borer pest is its main threat.'],
    ['राजकीय गीत: "अरपा पैरी के धार" — रचयिता डॉ. नरेन्द्र देव वर्मा; घोषणा 3 नवम्बर 2019।', 'State song: “Arpa Pairi Ke Dhar” — written by Dr. Narendra Dev Verma; announced 3 November 2019.'],
    ['राजभाषा: छत्तीसगढ़ी — विधेयक 28 नवम्बर 2007 को पारित, 11 जुलाई 2008 से लागू; हर साल 28 नवम्बर को छत्तीसगढ़ी राजभाषा दिवस।', 'Official language: Chhattisgarhi — bill passed 28 November 2007, in force from 11 July 2008; Chhattisgarhi Rajbhasha Diwas every 28 November.'],
    ['राज्य की आकृति समुद्री घोड़े (Sea horse / Hippocampus) जैसी है।', 'The state’s shape looks like a sea horse (Hippocampus).'],
  ] },
]

const districts: Topic[] = [
  { t: 'जिलों का गठन — क्रम से', te: 'How the districts were formed — in order', pts: [
    ['1861: रायपुर, बिलासपुर (अंग्रेज़ी प्रांत)। 1 जनवरी 1906: दुर्ग (रायपुर + बिलासपुर से)।', '1861: Raipur and Bilaspur (British province). 1 January 1906: Durg (from Raipur + Bilaspur).'],
    ['1 जनवरी 1948: रायगढ़, सरगुजा, बस्तर (रियासतों से)। 26 जनवरी 1973: राजनांदगांव (दुर्ग से)।', '1 January 1948: Raigarh, Surguja, Bastar (from princely states). 26 January 1973: Rajnandgaon (from Durg).'],
    ['25 मई 1998: कोरिया, जशपुर, कोरबा, जांजगीर-चांपा, कांकेर (उत्तर बस्तर), दंतेवाड़ा (दक्षिण बस्तर)।', '25 May 1998: Koriya, Jashpur, Korba, Janjgir-Champa, Kanker (North Bastar), Dantewada (South Bastar).'],
    ['6 जुलाई 1998: कवर्धा (बिलासपुर + राजनांदगांव से), महासमुंद, धमतरी (रायपुर से) — राज्य बनते समय कुल 16 जिले।', '6 July 1998: Kawardha (from Bilaspur + Rajnandgaon), Mahasamund, Dhamtari (from Raipur) — 16 districts in all when the state was formed.'],
    ['1 मई 2007: नारायणपुर (बस्तर से), बीजापुर (दंतेवाड़ा से)।', '1 May 2007: Narayanpur (from Bastar), Bijapur (from Dantewada).'],
    ['1 जनवरी 2012 (9 जिले): सूरजपुर, बलरामपुर, मुंगेली, बेमेतरा, बालोद, बलौदाबाजार, गरियाबंद, कोंडागांव, सुकमा।', '1 January 2012 (9 districts): Surajpur, Balrampur, Mungeli, Bemetara, Balod, Balodabazar, Gariaband, Kondagaon, Sukma.'],
    ['10 फरवरी 2020: गौरेला-पेंड्रा-मरवाही — 28वाँ जिला (बिलासपुर से)।', '10 February 2020: Gaurela-Pendra-Marwahi — the 28th district (from Bilaspur).'],
    ['सितम्बर 2022: मोहला-मानपुर-अम्बागढ़ चौकी (2 सित.), सारंगढ़-बिलाईगढ़ और खैरागढ़-छुईखदान-गंडई (3 सित.), मनेन्द्रगढ़-चिरमिरी-भरतपुर और सक्ती (9 सित.) — सक्ती 33वाँ जिला।', 'September 2022: Mohla-Manpur-Ambagarh Chowki (2 Sep), Sarangarh-Bilaigarh and Khairagarh-Chhuikhadan-Gandai (3 Sep), Manendragarh-Chirmiri-Bharatpur and Sakti (9 Sep) — Sakti is the 33rd district.'],
  ], trick: '2 (1861) + 1 (1906) + 3 (1948) + 1 (1973) + 9 (1998) = 16 → +2 (2007) +9 (2012) +1 (2020) +5 (2022) = 33' },
]

const geo: Topic[] = [
  { t: 'अक्षांश-देशांतर विस्तार', te: 'Latitude and longitude', pts: [
    ['अक्षांश: 17°46′ से 24°5′ उत्तर; देशांतर: 80°15′ से 84°25′ पूर्व। भारत की तरह छत्तीसगढ़ भी उत्तरी-पूर्वी गोलार्ध में है।', 'Latitude: 17°46′ to 24°5′ N; longitude: 80°15′ to 84°25′ E. Like India, Chhattisgarh lies in the northern and eastern hemispheres.'],
    ['उत्तर से दक्षिण लंबाई लगभग 700 किमी; पूर्व से पश्चिम लगभग 435 किमी।', 'Length north to south about 700 km; east to west about 435 km.'],
    ['छोर: सुदूर उत्तर — सुंदरीगांव (रामानुजगंज, बलरामपुर); सुदूर दक्षिण — कोंटा (सुकमा); सुदूर पूर्व — गिरला (जशपुर); सुदूर पश्चिम — भद्रकाली (बीजापुर)।', 'Extreme points: north — Sundarigaon (Ramanujganj, Balrampur); south — Konta (Sukma); east — Girla (Jashpur); west — Bhadrakali (Bijapur).'],
  ] },
  { t: 'कर्क रेखा (23½° उ.)', te: 'Tropic of Cancer (23½° N)', pts: [
    ['भारत के 8 राज्यों से गुज़रती है: गुजरात, राजस्थान, मध्यप्रदेश, छत्तीसगढ़, झारखंड, पश्चिम बंगाल, त्रिपुरा, मिज़ोरम।', 'Passes through 8 Indian states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.'],
    ['छत्तीसगढ़ के 4 जिले (पूर्व से पश्चिम): बलरामपुर, सूरजपुर, कोरिया, मनेन्द्रगढ़-चिरमिरी-भरतपुर।', '4 districts of Chhattisgarh (east to west): Balrampur, Surajpur, Koriya, Manendragarh-Chirmiri-Bharatpur.'],
    ['मुख्य तहसीलें: कुसमी, बलरामपुर, प्रतापपुर, ओड़गी, सोनहत, भरतपुर।', 'Main tehsils: Kusmi, Balrampur, Pratappur, Odgi, Sonhat, Bharatpur.'],
  ] },
  { t: 'भारतीय मानक समय रेखा (82½° पू.)', te: 'Indian Standard Time line (82½° E)', pts: [
    ['भारत के 5 राज्यों से: उत्तरप्रदेश, मध्यप्रदेश, छत्तीसगढ़, ओडिशा, आंध्रप्रदेश।', 'Passes through 5 states: UP, MP, Chhattisgarh, Odisha, Andhra Pradesh.'],
    ['छत्तीसगढ़ के 7 जिले (उत्तर से दक्षिण): सूरजपुर, कोरिया, कोरबा, जांजगीर-चांपा, बलौदाबाजार, महासमुंद, गरियाबंद।', '7 districts of Chhattisgarh (north to south): Surajpur, Koriya, Korba, Janjgir-Champa, Balodabazar, Mahasamund, Gariaband.'],
    ['सूरजपुर से यह रेखा दो बार गुज़रती है; सबसे लंबा हिस्सा कोरबा में, सबसे छोटा गरियाबंद में।', 'It crosses Surajpur twice; its longest stretch is in Korba and its shortest in Gariaband.'],
    ['कर्क रेखा और मानक समय रेखा दोनों का मिलन बिंदु — बालम पहाड़ी/बालमघाट (कोरिया, गुरु घासीदास उद्यान क्षेत्र)।', 'Where the Tropic of Cancer and the IST line meet — Balam hill / Balamghat (Koriya, Guru Ghasidas park area).'],
  ], trick: 'कर्क रेखा 4 जिले, मानक समय रेखा 7 जिले — दोनों कोरिया में मिलती हैं।' },
]

const borders: Topic[] = [
  { t: 'पड़ोसी राज्य और सीमा', te: 'Neighbouring states and border', pts: [
    ['छत्तीसगढ़ पूरी तरह भू-आवेष्ठित है — न समुद्र तट, न किसी देश की सीमा। यह प्रायद्वीपीय पठार का हिस्सा है।', 'Chhattisgarh is fully landlocked — no coastline and no international border. It is part of the peninsular plateau.'],
    ['7 राज्यों से सीमा, कुल लगभग 2,203 किमी: ओडिशा 830, मध्यप्रदेश 410, महाराष्ट्र 379, झारखंड 270, तेलंगाना 173, उत्तरप्रदेश 103, आंध्रप्रदेश 38 किमी।', 'Borders 7 states, about 2,203 km in all: Odisha 830, MP 410, Maharashtra 379, Jharkhand 270, Telangana 173, UP 103, Andhra Pradesh 38 km.'],
    ['सबसे लंबी सीमा ओडिशा से, सबसे छोटी आंध्रप्रदेश से। क्षेत्रफल में सबसे बड़ा पड़ोसी मध्यप्रदेश, सबसे छोटा झारखंड।', 'Longest border with Odisha, shortest with Andhra Pradesh. Largest neighbour by area: MP; smallest: Jharkhand.'],
    ['छत्तीसगढ़ मध्यप्रदेश के दक्षिण-पूर्व में है; आंध्रप्रदेश की उत्तरी सीमा छत्तीसगढ़ की दक्षिणी सीमा बनाती है।', 'Chhattisgarh lies south-east of MP; Andhra Pradesh’s northern edge forms Chhattisgarh’s southern edge.'],
  ] },
  { t: 'किस राज्य को कौन से जिले छूते हैं', te: 'Which districts touch which state', pts: [
    ['ओडिशा (पूर्व, 9 जिले): जशपुर, रायगढ़, सारंगढ़-बिलाईगढ़, महासमुंद, गरियाबंद, धमतरी, कोंडागांव, बस्तर, सुकमा।', 'Odisha (east, 9 districts): Jashpur, Raigarh, Sarangarh-Bilaigarh, Mahasamund, Gariaband, Dhamtari, Kondagaon, Bastar, Sukma.'],
    ['मध्यप्रदेश (पश्चिम-उत्तर, 9 जिले): बलरामपुर, सूरजपुर, मनेन्द्रगढ़-चिरमिरी-भरतपुर, कोरिया, गौरेला-पेंड्रा-मरवाही, मुंगेली, कवर्धा, खैरागढ़-छुईखदान-गंडई, राजनांदगांव।', 'MP (west-north, 9 districts): Balrampur, Surajpur, Manendragarh-Chirmiri-Bharatpur, Koriya, Gaurela-Pendra-Marwahi, Mungeli, Kawardha, Khairagarh-Chhuikhadan-Gandai, Rajnandgaon.'],
    ['महाराष्ट्र (पश्चिम, 5 जिले): राजनांदगांव, मोहला-मानपुर-अम्बागढ़ चौकी, कांकेर, नारायणपुर, बीजापुर।', 'Maharashtra (west, 5 districts): Rajnandgaon, Mohla-Manpur-Ambagarh Chowki, Kanker, Narayanpur, Bijapur.'],
    ['तेलंगाना: बीजापुर, सुकमा। झारखंड: बलरामपुर, जशपुर। उत्तरप्रदेश: बलरामपुर। आंध्रप्रदेश: सुकमा।', 'Telangana: Bijapur, Sukma. Jharkhand: Balrampur, Jashpur. UP: Balrampur. Andhra Pradesh: Sukma.'],
    ['3 राज्यों को छूने वाले जिले: बलरामपुर (मप्र, उप्र, झारखंड) और सुकमा (ओडिशा, तेलंगाना, आंध्रप्रदेश)। 2 राज्यों वाले: जशपुर, राजनांदगांव, बीजापुर।', 'Districts touching 3 states: Balrampur (MP, UP, Jharkhand) and Sukma (Odisha, Telangana, AP). Touching 2: Jashpur, Rajnandgaon, Bijapur.'],
  ] },
  { t: 'भू-आवेष्ठित जिले और अन्य तथ्य', te: 'Landlocked districts and more', pts: [
    ['33 में से 22 जिले सीमावर्ती और 11 भू-आवेष्ठित हैं: सरगुजा, कोरबा, जांजगीर-चांपा, सक्ती, बलौदाबाजार, रायपुर, बेमेतरा, दुर्ग, बालोद, दंतेवाड़ा, बिलासपुर।', '22 of 33 districts are border districts and 11 are landlocked: Surguja, Korba, Janjgir-Champa, Sakti, Balodabazar, Raipur, Bemetara, Durg, Balod, Dantewada, Bilaspur.'],
    ['सबसे बड़ा भू-आवेष्ठित जिला कोरबा, सबसे छोटा सक्ती।', 'Largest landlocked district: Korba; smallest: Sakti.'],
    ['सबसे लंबी अंतर्राज्यीय सीमा वाला जिला बलरामपुर (लगभग 239 किमी), सबसे छोटी धमतरी (लगभग 19 किमी)।', 'District with the longest inter-state border: Balrampur (about 239 km); shortest: Dhamtari (about 19 km).'],
    ['समुद्र तल से औसत ऊँचाई सबसे ज़्यादा जशपुर जिले की, सबसे कम सुकमा की; रायपुर शहर लगभग 298 मीटर ऊँचा।', 'Highest average height above sea level: Jashpur district; lowest: Sukma; Raipur city is about 298 m high.'],
    ['भारत के भू-आवेष्ठित राज्य (5): हरियाणा, झारखंड, मध्यप्रदेश, तेलंगाना, छत्तीसगढ़।', 'India’s landlocked states (5): Haryana, Jharkhand, MP, Telangana, Chhattisgarh.'],
  ] },
]

const physio: Topic[] = [
  { t: 'चार प्राकृतिक प्रदेश', te: 'The four physical regions', pts: [
    ['महानदी बेसिन (छत्तीसगढ़ का मैदान): 68,064 वर्ग किमी, 50.34% — सबसे बड़ा।', 'Mahanadi basin (Chhattisgarh plain): 68,064 sq km, 50.34% — the largest.'],
    ['दण्डकारण्य का पठार: 39,060 वर्ग किमी, 28.9% — दूसरा सबसे बड़ा।', 'Dandakaranya plateau: 39,060 sq km, 28.9% — second largest.'],
    ['पूर्वी बघेलखंड का पठार: 21,863 वर्ग किमी, 16.16%।', 'Eastern Baghelkhand plateau: 21,863 sq km, 16.16%.'],
    ['जशपुर-सामरी पाट: 6,208 वर्ग किमी, 4.59% — सबसे छोटा पर सबसे ऊँचा।', 'Jashpur-Samri Pat: 6,208 sq km, 4.59% — the smallest but the highest.'],
    ['सबसे ऊँची चोटियाँ: गौरलाटा 1,225 मी (सामरी पाट) > नंदीराज 1,210 मी (बैलाडीला) > बदरगढ़ 1,176 मी (मैकल) > देवगढ़ 1,033 मी (बघेलखंड)।', 'Highest peaks: Gaurlata 1,225 m (Samri Pat) > Nandiraj 1,210 m (Bailadila) > Badargarh 1,176 m (Maikal) > Devgarh 1,033 m (Baghelkhand).'],
  ], trick: 'क्रम याद रखें: गौ-नं-ब-दे = 1225, 1210, 1176, 1033' },
  { t: 'महानदी बेसिन', te: 'Mahanadi basin', pts: [
    ['राज्य के बीच में धनुषाकार (पंखाकार) फैला — रायपुर, दुर्ग, बिलासपुर संभाग; इसे राज्य का हृदय स्थल कहते हैं।', 'Spread like a bow (fan) across the middle — Raipur, Durg and Bilaspur divisions; called the heart of the state.'],
    ['चट्टान: कड़प्पा; खनिज: चूना पत्थर, डोलोमाइट; ढाल पूर्व और उत्तर-पूर्व की ओर; मिट्टी लाल-पीली और काली।', 'Rocks: Cuddapah; minerals: limestone, dolomite; slope east and north-east; soil red-yellow and black.'],
    ['उपविभाग: शिवनाथ-महानदी दोआब, शिवनाथ पार का मैदान, बिलासपुर का मैदान, हसदेव-मांड बेसिन, महानदी पार का सँकरा मैदान; साथ में सीमांत उच्च भूमियाँ।', 'Sub-regions: Shivnath-Mahanadi doab, trans-Shivnath plain, Bilaspur plain, Hasdeo-Mand basin, narrow trans-Mahanadi plain; plus the surrounding uplands.'],
    ['मैकल श्रेणी: सतपुड़ा का कगार, बेसिन के पश्चिम में दीवार जैसी; सबसे ऊँची चोटी बदरगढ़; इसी कारण कवर्धा वृष्टिछाया क्षेत्र में।', 'Maikal range: the edge of the Satpura, standing like a wall on the basin’s west; highest peak Badargarh; it puts Kawardha in a rain-shadow.'],
    ['चंवरढाल पहाड़ियाँ (रायगढ़) बेसिन को उत्तरी उच्च भूमि से अलग करती हैं; कोरबा बेसिन हसदेव ने और रायगढ़ बेसिन मांड-केलो ने बनाया।', 'The Chanwardhal hills (Raigarh) separate the basin from the northern uplands; the Korba basin was shaped by the Hasdeo and the Raigarh basin by the Mand and Kelo.'],
  ] },
  { t: 'दण्डकारण्य का पठार', te: 'Dandakaranya plateau', pts: [
    ['दक्षिण छत्तीसगढ़: सुकमा, नारायणपुर, कोंडागांव, बीजापुर, बस्तर, दंतेवाड़ा, कांकेर और मोहला तक; ओडिशा, तेलंगाना, आंध्र तक फैला।', 'Southern Chhattisgarh: Sukma, Narayanpur, Kondagaon, Bijapur, Bastar, Dantewada, Kanker and up to Mohla; extends into Odisha, Telangana and Andhra.'],
    ['आर्कियन और धारवाड़ चट्टानें — लोहा, टिन, कोरंडम, हीरा मिलने से "खनिजों की भूमि"। मुख्य खनिज लौह अयस्क; साल वन; ढाल दक्षिण की ओर; गोदावरी अपवाह तंत्र।', 'Archaean and Dharwar rocks — iron, tin, corundum and diamond make it a “land of minerals”. Main mineral iron ore; Sal forests; slope to the south; Godavari drainage.'],
    ['बैलाडीला (दंतेवाड़ा): नंदीराज चोटी, उत्तम हेमेटाइट लौह अयस्क; शंखिनी नदी नंदीराज से निकलती है।', 'Bailadila (Dantewada): Nandiraj peak, top-grade hematite iron ore; the Shankhini rises from Nandiraj.'],
    ['अबूझमाड़ (नारायणपुर): 600–800 मी ऊँची पहाड़ियाँ, सबसे ज़्यादा वर्षा — "छत्तीसगढ़ का चेरापूंजी"; खुरसेल घाटी सागौन के लिए; अबूझमाड़िया जनजाति।', 'Abujhmad (Narayanpur): hills 600–800 m high with the heaviest rain — “Cherrapunji of Chhattisgarh”; Khursel valley known for teak; home of the Abujhmaria tribe.'],
    ['केशकाल घाटी (कोंडागांव): "बस्तर का प्रवेश द्वार", "फूलों की घाटी"; महानदी और गोदावरी (इंद्रावती) अपवाह के बीच जल विभाजक; तेलीन माता का मंदिर।', 'Keshkal valley (Kondagaon): “gateway of Bastar”, “valley of flowers”; divides the Mahanadi and Godavari (Indravati) drainages; Telin Mata temple.'],
    ['1977 की दण्डकारण्य परियोजना में कांकेर के पखांजूर क्षेत्र में बांग्लादेश से आए विस्थापितों को बसाया गया।', 'Under the 1977 Dandakaranya project, people displaced from Bangladesh were settled in the Pakhanjur area of Kanker.'],
  ] },
  { t: 'पूर्वी बघेलखंड का पठार', te: 'Eastern Baghelkhand plateau', pts: [
    ['कोरिया, मनेन्द्रगढ़, सूरजपुर, सरगुजा (मैनपाट छोड़कर), बलरामपुर (सामरी छोड़कर), उत्तरी कोरबा।', 'Koriya, Manendragarh, Surajpur, Surguja (except Mainpat), Balrampur (except Samri), northern Korba.'],
    ['गोंडवाना चट्टानें — कोयला; सबसे ऊँची चोटी देवगढ़ (1,033 मी); ढाल उत्तर की ओर; सोन-गंगा अपवाह तंत्र।', 'Gondwana rocks — coal; highest peak Devgarh (1,033 m); slope to the north; Son-Ganga drainage.'],
    ['महानदी और गंगा अपवाह तंत्र के बीच जल विभाजक। मुख्य नदियाँ: बनास, गोपद, रिहंद, कन्हार।', 'Watershed between the Mahanadi and Ganga drainages. Main rivers: Banas, Gopad, Rihand, Kanhar.'],
    ['रामगढ़ पहाड़ी (सरगुजा): जोगीमारा गुफा (देवदत्त-सुतनुका की प्रेम कथा के शैल चित्र) और सीताबेंगरा — विश्व की प्राचीनतम नाट्यशाला; खोज कर्नल आउस्ले ने की।', 'Ramgarh hill (Surguja): Jogimara cave (rock paintings of Devdatta and Sutanuka’s love story) and Sitabengra — the world’s oldest theatre; found by Colonel Ouseley.'],
    ['सीतालेखनी (कुदरगढ़) पहाड़ी सूरजपुर में; कैमूर श्रेणी विंध्याचल का भाग।', 'Sitalekhni (Kudargarh) hill is in Surajpur; the Kaimur range is part of the Vindhyas.'],
  ] },
  { t: 'जशपुर-सामरी पाट', te: 'Jashpur-Samri Pat', pts: [
    ['राज्य के उत्तर-पूर्व में — छोटानागपुर पठार का पश्चिमी भाग; पूरा जशपुर, सामरी-कुसमी (बलरामपुर) और मैनपाट (सरगुजा)।', 'In the north-east — the western edge of the Chhota Nagpur plateau; all of Jashpur, Samri-Kusmi (Balrampur) and Mainpat (Surguja).'],
    ['दक्कन ट्रैप चट्टानें — बॉक्साइट; सीढ़ीनुमा भूमि; लेटराइट मिट्टी; ईब, मैनी, शंख नदियाँ; टमाटर, लीची, चाय की खेती।', 'Deccan Trap rocks — bauxite; step-like land; laterite soil; Ib, Maini and Sankh rivers; tomato, litchi and tea farming.'],
    ['पाट पूर्व से पश्चिम: जमीरपाट → जारंगपाट → जशपुर पाट → मैनपाट। सामरी पाट (ऊपरघाट) पर गौरलाटा — राज्य की सबसे ऊँची चोटी।', 'Pats east to west: Jamirpat → Jarangpat → Jashpur Pat → Mainpat. Gaurlata, the state’s highest peak, is on Samri Pat (upper ghat).'],
    ['जशपुर पाट (नीचघाट/ईब-मैनी घाटी): लोरो घाटी फूलों के लिए प्रसिद्ध; ईब नदी खुरजा पहाड़ी से निकलती है।', 'Jashpur Pat (lower ghat / Ib-Maini valley): Loro valley known for flowers; the Ib rises from Khurja hill.'],
    ['मैनपाट: "छत्तीसगढ़ का शिमला / तिब्बत" — 1962 में तिब्बती शरणार्थी बसे; बॉक्साइट; मांड नदी का उद्गम; टाइगर पॉइंट, मछली पॉइंट, जैसे स्थल।', 'Mainpat: “Shimla / Tibet of Chhattisgarh” — Tibetan refugees settled in 1962; bauxite; source of the Mand river; spots like Tiger Point and Machhli Point.'],
  ] },
]

const rocks: Topic[] = [
  { t: 'भू-गर्भिक संरचना — सार', te: 'Rock structure — summary', pts: [
    ['छत्तीसगढ़ प्रायद्वीपीय भारत का भाग है, जो प्राचीन गोंडवाना लैंड का हिस्सा था। यहाँ मुख्यतः 6 तरह की चट्टानें हैं।', 'Chhattisgarh is part of peninsular India, once part of ancient Gondwana Land. It has six main rock groups.'],
    ['बनने का क्रम (पुराने से नए): आर्कियन → धारवाड़ → कड़प्पा → विंध्यन → गोंडवाना → दक्कन ट्रैप।', 'Order of formation (oldest first): Archaean → Dharwar → Cuddapah → Vindhyan → Gondwana → Deccan Trap.'],
  ] },
  { t: 'आर्कियन और धारवाड़', te: 'Archaean and Dharwar', pts: [
    ['आर्कियन: पृथ्वी का सबसे पुराना शैल समूह, लावा ठंडा होकर बना, जीवाश्म नहीं; ग्रेनाइट, नीस, क्वार्ट्ज़, अभ्रक। राज्य के लगभग 50% भाग में — सबसे ज़्यादा।', 'Archaean: the oldest rock group on Earth, formed from cooled lava, no fossils; granite, gneiss, quartz, mica. Covers about 50% of the state — the most.'],
    ['दण्डकारण्य का लगभग 75% भाग आर्कियन; बैलाडीला की पहाड़ियाँ सबसे पुरानी चट्टानों से बनी हैं। डोंगरगढ़ के पास गुलाबी ग्रेनाइट।', 'About 75% of Dandakaranya is Archaean; the Bailadila hills are made of the oldest rocks. Pink granite near Dongargarh.'],
    ['धारवाड़: आर्कियन के अपरदन से बनी, नाम कर्नाटक के धारवाड़ से; खनिज — लौह अयस्क, टिन, कोरंडम। श्रेणियाँ: चिल्फी घाटी, सोनाखान, दण्डकारण्य।', 'Dharwar: formed from eroded Archaean rock, named after Dharwar in Karnataka; minerals — iron ore, tin, corundum. Series: Chilphi valley, Sonakhan, Dandakaranya.'],
  ] },
  { t: 'कड़प्पा, विंध्यन, गोंडवाना, दक्कन ट्रैप', te: 'Cuddapah, Vindhyan, Gondwana, Deccan Trap', pts: [
    ['कड़प्पा: दूसरा सबसे बड़ा समूह (25–30%), क्षैतिज अवसादी चट्टानें; चूना पत्थर, डोलोमाइट, बलुआ पत्थर। छत्तीसगढ़ का मैदान मुख्यतः इसी से बना।', 'Cuddapah: second largest group (25–30%), flat sedimentary rocks; limestone, dolomite, sandstone. The Chhattisgarh plain is mostly made of it.'],
    ['विंध्यन: कड़प्पा के अपरदन से, बहुत कम मात्रा में; राज्य का चूना पत्थर निम्न विंध्यन काल का माना जाता है।', 'Vindhyan: formed from eroded Cuddapah rock, found only in small amounts; the state’s limestone is dated to the lower Vindhyan period.'],
    ['गोंडवाना: कार्बोनिफेरस काल में पौधों के दबने से बनी परतदार चट्टानें, जीवाश्म सहित; कोयला — लगभग 17% भाग, सरगुजा बेसिन और बघेलखंड पठार में।', 'Gondwana: layered rocks formed when plants were buried in the Carboniferous period, with fossils; coal — about 17% of the area, in the Surguja basin and Baghelkhand plateau.'],
    ['दक्कन ट्रैप: क्रिटेशियस काल के ज्वालामुखी बेसाल्ट लावा से; बॉक्साइट; इसके अपरदन से काली मिट्टी बनती है। मैकल के पूर्वी भाग, कबीरधाम, सरगुजा, जशपुर में।', 'Deccan Trap: from Cretaceous volcanic basalt lava; bauxite; its erosion makes black soil. Found in eastern Maikal, Kabirdham, Surguja and Jashpur.'],
  ], trick: 'खनिज जोड़ी: कड़प्पा-चूना पत्थर, गोंडवाना-कोयला, दक्कन ट्रैप-बॉक्साइट, धारवाड़-लोहा।' },
]

export const BOOK_TOPICS: Record<string, Topic[]> = {
  'cg.intro': [...intro, ...symbols, ...districts],
  'cg.naming': naming,
  'cg.statehood': statehood,
  'cg.geo': [...geo, ...borders],
  'cg.physio': [...physio, ...rocks],
}
