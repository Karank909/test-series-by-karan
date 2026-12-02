import type { RawUnit } from './types'
/* CG GK — written in our own words. [question_hi, question_en, options, correct_index, explanation] */
export const CGGK: RawUnit[] = [
{id:'intro',hi:'राज्य परिचय',en:'State at a glance',sc:'map',
 topics:[
  {t:'गठन और नाम',te:'Formation & name',pts:[
   ['छत्तीसगढ़ 1 नवंबर 2000 को मध्यप्रदेश से अलग होकर बना — भारत का 26वाँ राज्य।','Formed on 1 Nov 2000 from Madhya Pradesh — India’s 26th state.'],
   ['मध्यप्रदेश पुनर्गठन अधिनियम 2000 पर राष्ट्रपति की स्वीकृति 25 अगस्त 2000 को मिली।','The MP Reorganisation Act 2000 got Presidential assent on 25 Aug 2000.'],
   ['प्राचीन नाम: दक्षिण कोसल। माता कौशल्या का मायका माना जाता है।','Ancient name: Dakshin Kosal; believed to be Mata Kaushalya’s maternal home.'],
   ['"छत्तीसगढ़" शब्द का पहला प्रयोग खैरागढ़ के कवि दलराम राव ने 1487 में किया; गोपाल मिश्र की "खूब तमाशा" (1689) में भी यह शब्द है।','"Chhattisgarh" was first used by poet Dalram Rao of Khairagarh (1487); also in Gopal Mishra’s "Khub Tamasha" (1689).']],
   trick:'1-11-2000 → "एक नवंबर, दो हज़ार" — 26वाँ राज्य'},
  {t:'आँकड़े और सीमाएँ',te:'Numbers & borders',pts:[
   ['क्षेत्रफल लगभग 1,35,192 वर्ग किमी — क्षेत्रफल में देश में 9वाँ।','Area about 1,35,192 sq km — 9th largest state.'],
   ['जनसंख्या (2011): 2,55,45,198; लिंगानुपात 991; साक्षरता 70.28%।','Population (2011): 2,55,45,198; sex ratio 991; literacy 70.28%.'],
   ['7 राज्यों से सीमा: मध्यप्रदेश, उत्तरप्रदेश, झारखंड, ओडिशा, तेलंगाना, आंध्रप्रदेश, महाराष्ट्र।','Borders 7 states: MP, UP, Jharkhand, Odisha, Telangana, AP, Maharashtra.'],
   ['33 जिले, 5 संभाग — रायपुर, दुर्ग, बिलासपुर, सरगुजा, बस्तर। गठन के समय 16 जिले थे।','33 districts, 5 divisions. There were 16 districts at formation.'],
   ['राजधानी रायपुर (नवा रायपुर अटल नगर); उच्च न्यायालय बिलासपुर — देश का 19वाँ; रेलवे ज़ोन SECR, बिलासपुर।','Capital Raipur (Nava Raipur Atal Nagar); High Court Bilaspur (19th in India); railway zone SECR, Bilaspur.']],
   trick:'सीमा के 7 राज्य: "म-उ-झा-ओ-ते-आं-म"'},
  {t:'राजकीय प्रतीक',te:'State symbols',pts:[
   ['राजकीय पशु वन भैंसा, पक्षी पहाड़ी मैना, वृक्ष साल (सरई)।','State animal wild buffalo, bird hill myna, tree Sal.'],
   ['राजगीत "अरपा पैरी के धार" — रचयिता डॉ. नरेंद्र देव वर्मा; 2019 में राजगीत घोषित।','State song "Arpa Pairi Ke Dhar" by Dr Narendra Dev Verma; declared in 2019.'],
   ['छत्तीसगढ़ी को 28 नवंबर 2007 को राजभाषा का दर्जा; इसी दिन "छत्तीसगढ़ी राजभाषा दिवस"।','Chhattisgarhi became an official language on 28 Nov 2007 — Rajbhasha Diwas.']]}],
 story:{title:'नक्शे की सैर',panels:[
  {sc:'map',a:'1 नवंबर 2000',b:'26वाँ राज्य',t:'एक सुबह भारत के नक्शे पर एक नया राज्य जुड़ा — छत्तीसगढ़, 26वाँ राज्य।',te:'One morning a new state joined India’s map — the 26th.'},
  {sc:'map',a:'7 पड़ोसी',b:'म-उ-झा-ओ-ते-आं-म',t:'इसके चारों ओर 7 पड़ोसी हैं — याद रखो "म-उ-झा-ओ-ते-आं-म"।',te:'It has 7 neighbours — remember the code.'},
  {sc:'assembly',a:'रायपुर',b:'बिलासपुर',t:'घर का मुखिया रायपुर (राजधानी) में बैठता है, और न्याय का दरबार बिलासपुर (हाई कोर्ट) में।',te:'The head sits in Raipur; justice in Bilaspur.'},
  {sc:'forest',a:'वन भैंसा',b:'पहाड़ी मैना',t:'जंगल में वन भैंसा पहरा देता है, साल के पेड़ पर पहाड़ी मैना गाती है।',te:'Wild buffalo guards, hill myna sings on a Sal tree.'}]},
 q:[
  ['छत्तीसगढ़ भारत का कौन सा राज्य है (गठन क्रम में)?','Chhattisgarh is which state in order of formation?',['25वाँ','26वाँ','27वाँ','28वाँ'],1,'1 नवंबर 2000 को बना 26वाँ राज्य; उत्तराखंड 27वाँ, झारखंड 28वाँ।'],
  ['छत्तीसगढ़ की सीमा कितने राज्यों से लगती है?','How many states border Chhattisgarh?',['5','6','7','8'],2,'MP, UP, झारखंड, ओडिशा, तेलंगाना, आंध्रप्रदेश, महाराष्ट्र — 7।'],
  ['छत्तीसगढ़ का प्राचीन नाम क्या था?','Ancient name of Chhattisgarh?',['दक्षिण कोसल','अवंती','विदर्भ','कलिंग'],0,'प्राचीन काल में इसे दक्षिण कोसल कहा जाता था।'],
  ['2011 की जनगणना में छत्तीसगढ़ का लिंगानुपात?','Sex ratio of CG in Census 2011?',['940','1000','964','991'],3,'छत्तीसगढ़ का लिंगानुपात 991 है।'],
  ['राज्य गठन के समय छत्तीसगढ़ में कितने जिले थे?','Districts at the time of formation?',['16','18','27','33'],0,'गठन के समय 16 जिले थे; अभी 33 हैं।'],
  ['छत्तीसगढ़ का राजकीय वृक्ष कौन है?','State tree of Chhattisgarh?',['सागौन','साल','महुआ','बरगद'],1,'साल (सरई) राजकीय वृक्ष है।'],
  ['"अरपा पैरी के धार" के रचयिता कौन हैं?','Who wrote "Arpa Pairi Ke Dhar"?',['पं. सुंदरलाल शर्मा','मुकुटधर पांडेय','डॉ. नरेंद्र देव वर्मा','हीरालाल काव्योपाध्याय'],2,'डॉ. नरेंद्र देव वर्मा; 2019 में इसे राजगीत घोषित किया गया।'],
  ['छत्तीसगढ़ी राजभाषा दिवस कब मनाया जाता है?','When is Chhattisgarhi Rajbhasha Diwas?',['1 नवंबर','14 सितंबर','18 दिसंबर','28 नवंबर'],3,'28 नवंबर 2007 को छत्तीसगढ़ी को राजभाषा का दर्जा मिला।']]},

{id:'history',hi:'प्राचीन और मध्यकालीन इतिहास',en:'Ancient & medieval history',sc:'scroll',
 topics:[
  {t:'प्राचीन काल',te:'Ancient period',pts:[
   ['रामायण काल में यह दक्षिण कोसल था; चंदखुरी (रायपुर) में माता कौशल्या का मंदिर है।','In the Ramayana age it was Dakshin Kosal; Chandkhuri (Raipur) has a Kaushalya temple.'],
   ['सिरपुर (प्राचीन श्रीपुर) शरभपुरीय और पांडुवंशी राजाओं की राजधानी रहा।','Sirpur (ancient Shripur) was a capital of the Sharabhpuriya and Panduvanshi kings.'],
   ['सिरपुर का लक्ष्मण मंदिर ईंटों से बना है — रानी वासटा ने पति हर्षगुप्त की याद में बनवाया।','Sirpur’s brick Laxman Temple was built by Queen Vasata in memory of King Harshagupta.']]},
  {t:'कलचुरी और मराठा',te:'Kalachuris & Marathas',pts:[
   ['कलचुरी राजा रत्नदेव प्रथम ने रतनपुर बसाया और उसे राजधानी बनाया; यहीं महामाया मंदिर है।','Kalachuri king Ratnadev I founded Ratanpur as capital; the Mahamaya temple is here.'],
   ['1741 में मराठा सेनापति भास्कर पंत के आक्रमण से कलचुरी शासन का अंत हुआ।','Maratha general Bhaskar Pant’s attack in 1741 ended Kalachuri rule.'],
   ['1758 से बिंबाजी भोंसले ने सीधे शासन किया।','From 1758 Bimbaji Bhonsle ruled directly.'],
   ['1854 में छत्तीसगढ़ ब्रिटिश शासन में मिला लिया गया।','In 1854 Chhattisgarh was annexed by the British.']],
   trick:'रतनपुर ← रत्नदेव (नाम से ही याद)'}],
 story:{title:'समय की नदी',panels:[
  {sc:'scroll',a:'दक्षिण कोसल',b:'रामायण काल',t:'बहुत पहले यह धरती दक्षिण कोसल कहलाती थी — माता कौशल्या का घर।',te:'Long ago this land was Dakshin Kosal.'},
  {sc:'temple',a:'सिरपुर',b:'लक्ष्मण मंदिर',t:'सिरपुर में रानी वासटा ने पति की याद में ईंटों से सुंदर लक्ष्मण मंदिर बनवाया।',te:'Queen Vasata built the brick Laxman temple.'},
  {sc:'temple',a:'रतनपुर',b:'रत्नदेव',t:'फिर कलचुरी राजा रत्नदेव आए और अपने नाम पर रतनपुर बसाया।',te:'Ratnadev founded Ratanpur.'},
  {sc:'scroll',a:'1741 मराठा',b:'1854 अंग्रेज़',t:'1741 में मराठे आए, और 1854 में अंग्रेज़ों ने राज्य अपने कब्ज़े में ले लिया।',te:'Marathas in 1741, British in 1854.'}]},
 q:[
  ['रतनपुर को किसने बसाया?','Who founded Ratanpur?',['रत्नदेव प्रथम','कलिंगराज','बिंबाजी भोंसले','हर्षगुप्त'],0,'कलचुरी राजा रत्नदेव प्रथम ने रतनपुर बसाया।'],
  ['सिरपुर का लक्ष्मण मंदिर किससे बना है?','Sirpur’s Laxman temple is built of?',['पत्थर','ईंट','लकड़ी','संगमरमर'],1,'यह ईंटों से बना प्रसिद्ध मंदिर है।'],
  ['लक्ष्मण मंदिर किसने बनवाया?','Who built the Laxman temple?',['रानी दुर्गावती','रानी वासटा','रानी अहिल्याबाई','रानी प्रफुल्ल कुमारी'],1,'रानी वासटा ने पति हर्षगुप्त की स्मृति में बनवाया।'],
  ['माता कौशल्या का मंदिर कहाँ है?','Where is the Mata Kaushalya temple?',['राजिम','सिरपुर','चंदखुरी','रतनपुर'],2,'चंदखुरी, रायपुर जिले में।'],
  ['छत्तीसगढ़ में कलचुरी शासन का अंत किसके आक्रमण से हुआ?','Whose attack ended Kalachuri rule?',['अंग्रेज़','मुगल','भास्कर पंत','हैहय'],2,'1741 में मराठा सेनापति भास्कर पंत।'],
  ['छत्तीसगढ़ ब्रिटिश शासन में कब मिलाया गया?','When was CG annexed by the British?',['1818','1857','1861','1854'],3,'1854 में।'],
  ['सिरपुर का प्राचीन नाम?','Ancient name of Sirpur?',['श्रीपुर','तुम्माण','मणिपुर','शरभपुर'],0,'सिरपुर का प्राचीन नाम श्रीपुर था।'],
  ['छत्तीसगढ़ में मराठों का सीधा शासन (1758) किसने शुरू किया?','Who began direct Maratha rule in 1758?',['रघुजी तृतीय','बिंबाजी भोंसले','भास्कर पंत','अप्पा साहब'],1,'बिंबाजी भोंसले ने 1758 से शासन किया।']]},

{id:'freedom',hi:'स्वतंत्रता संग्राम और राज्य आंदोलन',en:'Freedom struggle & statehood',sc:'people',
 topics:[
  {t:'1857 और आदिवासी विद्रोह',te:'1857 & tribal revolts',pts:[
   ['सोनाखान के ज़मींदार वीर नारायण सिंह ने 1856 के अकाल में गरीबों के लिए व्यापारी का अनाज गोदाम खुलवाया।','Veer Narayan Singh of Sonakhan opened a trader’s grain store for the poor in the 1856 famine.'],
   ['10 दिसंबर 1857 को रायपुर में उन्हें फाँसी दी गई — छत्तीसगढ़ के प्रथम शहीद।','Hanged at Raipur on 10 Dec 1857 — CG’s first martyr.'],
   ['18 जनवरी 1858 को हनुमान सिंह ने रायपुर छावनी में सार्जेंट सिडवेल की हत्या कर विद्रोह किया।','On 18 Jan 1858 Hanuman Singh revolted at Raipur cantonment, killing Sergeant Sidwell.'],
   ['1910 का भूमकाल विद्रोह (बस्तर) — नेता गुंडाधुर।','1910 Bhumkal revolt (Bastar) — led by Gunda Dhur.']]},
  {t:'गांधी युग और पृथक राज्य',te:'Gandhi era & statehood',pts:[
   ['1920 का कंडेल नहर सत्याग्रह (धमतरी) — पं. सुंदरलाल शर्मा, नारायण राव मेघावाले, छोटेलाल श्रीवास्तव।','1920 Kandel canal satyagraha (Dhamtari) led by Pt Sunderlal Sharma and others.'],
   ['गांधीजी पहली बार 20 दिसंबर 1920 को रायपुर आए; दूसरी बार 1933 में।','Gandhiji first came to Raipur on 20 Dec 1920; again in 1933.'],
   ['पं. सुंदरलाल शर्मा को "छत्तीसगढ़ का गांधी" कहते हैं।','Pt Sunderlal Sharma is called the "Gandhi of Chhattisgarh".'],
   ['डॉ. खूबचंद बघेल — पृथक छत्तीसगढ़ के स्वप्नद्रष्टा; 1967 में छत्तीसगढ़ भ्रातृ संघ बनाया।','Dr Khubchand Baghel dreamt of a separate state; formed the Chhattisgarh Bhratri Sangh in 1967.']],
   trick:'10-12-1857 → वीर नारायण सिंह (10 तारीख, 12वाँ महीना)'}],
 story:{title:'सोनाखान का शेर',panels:[
  {sc:'people',a:'1856 अकाल',b:'भूखे लोग',t:'1856 में अकाल पड़ा। सोनाखान के लोग भूखे थे।',te:'Famine of 1856 — Sonakhan was hungry.'},
  {sc:'village',a:'अनाज गोदाम',b:'वीर नारायण सिंह',t:'वीर नारायण सिंह ने व्यापारी का गोदाम खुलवाकर गरीबों में अनाज बाँटा।',te:'He shared the trader’s grain with the poor.'},
  {sc:'scroll',a:'10 दिसंबर 1857',b:'रायपुर',t:'अंग्रेज़ों ने उन्हें 10 दिसंबर 1857 को रायपुर में फाँसी दे दी — वे प्रथम शहीद बने।',te:'Hanged on 10 Dec 1857 — the first martyr.'},
  {sc:'river',a:'कंडेल नहर',b:'1920',t:'63 साल बाद धमतरी के किसानों ने कंडेल नहर सत्याग्रह किया, और गांधीजी रायपुर आए।',te:'In 1920 the Kandel satyagraha brought Gandhiji.'}]},
 q:[
  ['छत्तीसगढ़ के प्रथम शहीद कौन हैं?','Who is CG’s first martyr?',['गुंडाधुर','हनुमान सिंह','वीर नारायण सिंह','गेंद सिंह'],2,'वीर नारायण सिंह — 10 दिसंबर 1857 को फाँसी।'],
  ['वीर नारायण सिंह कहाँ के ज़मींदार थे?','Veer Narayan Singh was zamindar of?',['सोनाखान','कांकेर','खैरागढ़','सारंगढ़'],0,'सोनाखान (वर्तमान बलौदाबाज़ार क्षेत्र)।'],
  ['भूमकाल विद्रोह (1910) के नेता?','Leader of the Bhumkal revolt (1910)?',['वीर नारायण सिंह','गुंडाधुर','हनुमान सिंह','पं. सुंदरलाल शर्मा'],1,'बस्तर का भूमकाल विद्रोह गुंडाधुर के नेतृत्व में हुआ।'],
  ['कंडेल नहर सत्याग्रह किस वर्ष हुआ?','Kandel canal satyagraha year?',['1917','1930','1942','1920'],3,'1920 में धमतरी में।'],
  ['"छत्तीसगढ़ का गांधी" किसे कहा जाता है?','Who is called the "Gandhi of Chhattisgarh"?',['ठाकुर प्यारेलाल','पं. सुंदरलाल शर्मा','डॉ. खूबचंद बघेल','माधवराव सप्रे'],1,'पं. सुंदरलाल शर्मा।'],
  ['गांधीजी पहली बार छत्तीसगढ़ कब आए?','Gandhiji’s first visit to CG?',['20 दिसंबर 1920','1933','1942','1915'],0,'20 दिसंबर 1920, कंडेल सत्याग्रह के समय।'],
  ['छत्तीसगढ़ भ्रातृ संघ (1967) की स्थापना किसने की?','Who founded the Chhattisgarh Bhratri Sangh (1967)?',['डॉ. खूबचंद बघेल','पं. सुंदरलाल शर्मा','चंदूलाल चंद्राकर','मिनी माता'],0,'पृथक राज्य के स्वप्नद्रष्टा डॉ. खूबचंद बघेल।'],
  ['रायपुर छावनी विद्रोह (18 जनवरी 1858) का नेता?','Leader of the Raipur cantonment revolt (1858)?',['गुंडाधुर','गेंद सिंह','हनुमान सिंह','वीर नारायण सिंह'],2,'हनुमान सिंह ने सार्जेंट सिडवेल को मारा।']]},

{id:'geo',hi:'भौगोलिक संरचना और जलवायु',en:'Physical geography & climate',sc:'hills',
 topics:[
  {t:'भौतिक विभाग',te:'Physical divisions',pts:[
   ['चार मुख्य भाग: उत्तर का पहाड़ी क्षेत्र (पाट प्रदेश), बीच का छत्तीसगढ़ मैदान (महानदी बेसिन), पश्चिम में मैकल श्रेणी, दक्षिण में बस्तर पठार।','Four parts: northern hills (Pat region), central plain (Mahanadi basin), Maikal range in the west, Bastar plateau in the south.'],
   ['सबसे ऊँची चोटी गौरलाटा (1225 मी) — सामरी पाट, बलरामपुर।','Highest peak Gaurlata (1225 m) — Samri Pat, Balrampur.'],
   ['मैनपाट (सरगुजा) को "छत्तीसगढ़ का शिमला" कहते हैं; यहाँ तिब्बती शरणार्थी बसे हैं।','Mainpat (Surguja) is the "Shimla of Chhattisgarh"; Tibetan refugees live here.'],
   ['अबूझमाड़ — बस्तर का घना, दुर्गम पहाड़ी वन क्षेत्र।','Abujhmad — a dense, hard-to-reach forested hill area of Bastar.']]},
  {t:'जलवायु और मिट्टी',te:'Climate & soil',pts:[
   ['जलवायु उष्णकटिबंधीय मानसूनी है; अधिकांश वर्षा दक्षिण-पश्चिम मानसून से।','Tropical monsoon climate; most rain from the south-west monsoon.'],
   ['सबसे ज़्यादा लाल-पीली मिट्टी पाई जाती है।','Red-yellow soil is the most common.'],
   ['स्थानीय नाम: कन्हार (काली), मटासी (पीली-भूरी), डोरसा (कन्हार-मटासी का मिश्रण), भाटा (कंकरीली)।','Local names: Kanhar (black), Matasi, Dorsa (mixed), Bhata (gravelly).']],
   trick:'मिट्टी: "क-म-डो-भा" — कन्हार, मटासी, डोरसा, भाटा'}],
 story:{title:'ऊपर से नीचे की यात्रा',panels:[
  {sc:'hills',a:'गौरलाटा',b:'1225 मी',t:'उत्तर में सबसे ऊँची चोटी गौरलाटा पर खड़े होकर नीचे देखो...',te:'Stand on Gaurlata, the highest peak...'},
  {sc:'hills',a:'मैनपाट',b:'छ.ग. का शिमला',t:'ठंडी हवा वाला मैनपाट दिखता है — "छत्तीसगढ़ का शिमला"।',te:'Cool Mainpat — the Shimla of CG.'},
  {sc:'village',a:'मैदान',b:'धान के खेत',t:'बीच में चौड़ा मैदान, जहाँ कन्हार और मटासी मिट्टी में धान लहराता है।',te:'The central plain with paddy fields.'},
  {sc:'forest',a:'बस्तर पठार',b:'अबूझमाड़',t:'दक्षिण में बस्तर का पठार और घना अबूझमाड़ का जंगल।',te:'Bastar plateau and the Abujhmad forest in the south.'}]},
 q:[
  ['छत्तीसगढ़ की सबसे ऊँची चोटी?','Highest peak of Chhattisgarh?',['मैनपाट','गौरलाटा','बादरगढ़','नंदीराज'],1,'गौरलाटा, 1225 मीटर, बलरामपुर।'],
  ['"छत्तीसगढ़ का शिमला" किसे कहते हैं?','Which place is the "Shimla of CG"?',['चिरमिरी','केशकाल','मैनपाट','चैतुरगढ़'],2,'मैनपाट, सरगुजा।'],
  ['मैनपाट में कौन से शरणार्थी बसे हैं?','Which refugees settled at Mainpat?',['बांग्लादेशी','श्रीलंकाई','तिब्बती','म्यांमारी'],2,'तिब्बती शरणार्थी।'],
  ['छत्तीसगढ़ में सबसे अधिक पाई जाने वाली मिट्टी?','Most common soil in CG?',['लाल-पीली','काली','जलोढ़','लैटेराइट'],0,'लाल-पीली मिट्टी।'],
  ['"कन्हार" मिट्टी का रंग?','Colour of "Kanhar" soil?',['पीला','काला','लाल','सफ़ेद'],1,'कन्हार काली मिट्टी है।'],
  ['अबूझमाड़ किस संभाग में है?','Abujhmad is in which division?',['सरगुजा','दुर्ग','बिलासपुर','बस्तर'],3,'बस्तर संभाग (नारायणपुर क्षेत्र)।'],
  ['गौरलाटा चोटी किस जिले में है?','Gaurlata peak is in which district?',['बलरामपुर','कोरिया','जशपुर','कबीरधाम'],0,'बलरामपुर, सामरी पाट।'],
  ['छत्तीसगढ़ की जलवायु कैसी है?','Climate of Chhattisgarh?',['मरुस्थलीय','उष्णकटिबंधीय मानसूनी','भूमध्यसागरीय','शीत'],1,'उष्णकटिबंधीय मानसूनी जलवायु।']]},

{id:'rivers',hi:'नदियाँ, बाँध और जलप्रपात',en:'Rivers, dams & waterfalls',sc:'river',
 topics:[
  {t:'प्रमुख नदियाँ',te:'Major rivers',pts:[
   ['महानदी — राज्य की सबसे बड़ी नदी, "छत्तीसगढ़ की गंगा"; उद्गम सिहावा पर्वत (धमतरी); बंगाल की खाड़ी में गिरती है।','Mahanadi — biggest river, "Ganga of CG"; rises at Sihawa (Dhamtari); flows into the Bay of Bengal.'],
   ['शिवनाथ — महानदी की सबसे लंबी सहायक नदी; उद्गम पानाबरस (अंबागढ़ चौकी क्षेत्र)।','Shivnath — Mahanadi’s longest tributary; rises at Panabaras.'],
   ['इंद्रावती — उद्गम ओडिशा (कालाहांडी), बस्तर से बहकर गोदावरी में मिलती है।','Indravati — rises in Kalahandi (Odisha), crosses Bastar, joins the Godavari.'],
   ['शहर और नदी: रायपुर—खारुन, बिलासपुर—अरपा, कोरबा—हसदेव, जगदलपुर—इंद्रावती।','City & river: Raipur–Kharun, Bilaspur–Arpa, Korba–Hasdeo, Jagdalpur–Indravati.']]},
  {t:'संगम और बाँध',te:'Confluences & dams',pts:[
   ['राजिम — महानदी, पैरी, सोंढूर का त्रिवेणी संगम।','Rajim — triveni of Mahanadi, Pairi, Sondur.'],
   ['शिवरीनारायण — महानदी, शिवनाथ, जोंक का संगम।','Shivrinarayan — meeting of Mahanadi, Shivnath, Jonk.'],
   ['गंगरेल बाँध (रविशंकर सागर) — महानदी पर, धमतरी।','Gangrel Dam (Ravishankar Sagar) — on Mahanadi, Dhamtari.'],
   ['मिनीमाता बांगो बाँध — हसदेव नदी पर, कोरबा; राज्य का सबसे ऊँचा बाँध।','Minimata Bango Dam — on Hasdeo, Korba; highest dam in the state.']]},
  {t:'जलप्रपात',te:'Waterfalls',pts:[
   ['चित्रकोट — इंद्रावती नदी पर, बस्तर; घोड़े की नाल जैसा; "भारत का नियाग्रा"।','Chitrakote — on the Indravati, Bastar; horseshoe-shaped; "Niagara of India".'],
   ['तीरथगढ़ — मुनगाबहार नदी पर, कांगेर घाटी।','Tirathgarh — on the Mungabahar, Kanger Valley.'],
   ['अमृतधारा — हसदेव नदी पर, कोरिया।','Amritdhara — on the Hasdeo, Koriya.']],
   trick:'चित्रकोट = इंद्रावती = "इंद्र का नियाग्रा"'}],
 story:{title:'बूँद की यात्रा',panels:[
  {sc:'hills',a:'सिहावा पर्वत',b:'धमतरी',t:'सिहावा पर्वत पर एक छोटी बूँद ने यात्रा शुरू की — यही बनी महानदी।',te:'A drop starts at Sihawa — the Mahanadi is born.'},
  {sc:'river',a:'राजिम',b:'पैरी + सोंढूर',t:'राजिम में उसकी दो सहेलियाँ पैरी और सोंढूर मिलीं — त्रिवेणी संगम!',te:'At Rajim, Pairi and Sondur join — a triveni.'},
  {sc:'river',a:'शिवरीनारायण',b:'शिवनाथ + जोंक',t:'आगे शिवरीनारायण में लंबी बहन शिवनाथ और जोंक भी साथ आ गईं।',te:'At Shivrinarayan, Shivnath and Jonk join.'},
  {sc:'falls',a:'चित्रकोट',b:'इंद्रावती',t:'उधर बस्तर में इंद्रावती चित्रकोट से गरजकर गिरती है — भारत का नियाग्रा।',te:'Meanwhile the Indravati roars over Chitrakote.'},
  {sc:'river',a:'बंगाल की खाड़ी',b:'समुद्र',t:'और महानदी आखिर में बंगाल की खाड़ी में जाकर समुद्र से मिल जाती है।',te:'The Mahanadi finally meets the Bay of Bengal.'}]},
 q:[
  ['महानदी का उद्गम?','Source of the Mahanadi?',['अमरकंटक','सिहावा पर्वत','मैनपाट','पानाबरस'],1,'धमतरी जिले का सिहावा पर्वत।'],
  ['चित्रकोट जलप्रपात किस नदी पर है?','Chitrakote Falls is on?',['महानदी','शबरी','इंद्रावती','हसदेव'],2,'इंद्रावती, बस्तर।'],
  ['राजिम में किन नदियों का संगम है?','Which rivers meet at Rajim?',['महानदी, पैरी, सोंढूर','महानदी, शिवनाथ, जोंक','अरपा, खारुन, शिवनाथ','हसदेव, मांड, केलो'],0,'महानदी, पैरी और सोंढूर — त्रिवेणी संगम।'],
  ['महानदी की सबसे लंबी सहायक नदी?','Longest tributary of the Mahanadi?',['हसदेव','अरपा','खारुन','शिवनाथ'],3,'शिवनाथ।'],
  ['मिनीमाता बांगो बाँध किस नदी पर है?','Minimata Bango Dam is on?',['महानदी','हसदेव','शिवनाथ','इंद्रावती'],1,'हसदेव, कोरबा।'],
  ['गंगरेल बाँध किस जिले में है?','Gangrel Dam is in which district?',['धमतरी','कोरबा','बस्तर','रायगढ़'],0,'धमतरी, महानदी पर — रविशंकर सागर।'],
  ['इंद्रावती नदी किस नदी में मिलती है?','The Indravati joins which river?',['महानदी','नर्मदा','गोदावरी','कृष्णा'],2,'गोदावरी में।'],
  ['बिलासपुर किस नदी के किनारे बसा है?','Bilaspur is on the bank of?',['खारुन','अरपा','शिवनाथ','हसदेव'],1,'अरपा नदी। रायपुर—खारुन।'],
  ['तीरथगढ़ जलप्रपात किस नदी पर है?','Tirathgarh Falls is on?',['मुनगाबहार','इंद्रावती','हसदेव','शबरी'],0,'मुनगाबहार नदी, कांगेर घाटी।'],
  ['शिवरीनारायण में किन नदियों का संगम है?','Which rivers meet at Shivrinarayan?',['महानदी, पैरी, सोंढूर','अरपा, खारुन, हसदेव','महानदी, शिवनाथ, जोंक','इंद्रावती, शबरी, गोदावरी'],2,'महानदी, शिवनाथ, जोंक।']]},

{id:'forest',hi:'वन और वन्यजीव',en:'Forests & wildlife',sc:'forest',
 topics:[
  {t:'वन',te:'Forests',pts:[
   ['राज्य के लगभग 41% भाग पर वन हैं — देश के अधिक वन वाले राज्यों में।','About 41% of the state is forest — among India’s most forested states.'],
   ['मुख्य वृक्ष: साल, सागौन, बांस, महुआ, तेंदू; तेंदूपत्ता बड़ा वनोपज है।','Main trees: Sal, teak, bamboo, mahua, tendu; tendu leaf is a big forest product.']]},
  {t:'राष्ट्रीय उद्यान और टाइगर रिज़र्व',te:'National parks & tiger reserves',pts:[
   ['3 राष्ट्रीय उद्यान: इंद्रावती (बीजापुर), कांगेर घाटी (बस्तर), गुरु घासीदास (कोरिया)।','3 national parks: Indravati (Bijapur), Kanger Valley (Bastar), Guru Ghasidas (Koriya).'],
   ['4 टाइगर रिज़र्व: इंद्रावती, अचानकमार (मुंगेली), उदंती-सीतानदी (गरियाबंद), और गुरु घासीदास–तमोर पिंगला (2024 में अधिसूचित — देश का तीसरा सबसे बड़ा)।','4 tiger reserves: Indravati, Achanakmar, Udanti-Sitanadi, and Guru Ghasidas–Tamor Pingla (notified 2024 — India’s 3rd largest).'],
   ['अचानकमार-अमरकंटक बायोस्फीयर रिज़र्व — 2005 में बना।','Achanakmar-Amarkantak Biosphere Reserve — set up in 2005.'],
   ['कोटमसर गुफा (कांगेर घाटी) — अंधी मछलियों के लिए प्रसिद्ध।','Kotumsar Cave (Kanger Valley) — famous for blind fish.'],
   ['बारनवापारा — प्रसिद्ध वन्यजीव अभयारण्य।','Barnawapara — a well-known wildlife sanctuary.']],
   trick:'राष्ट्रीय उद्यान "इं-कां-गु" = इंद्रावती, कांगेर, गुरु घासीदास'}],
 story:{title:'जंगल की हाज़िरी',panels:[
  {sc:'forest',a:'3 राष्ट्रीय उद्यान',b:'इं-कां-गु',t:'जंगल की क्लास में हाज़िरी: इंद्रावती! कांगेर! गुरु घासीदास! — तीन राष्ट्रीय उद्यान।',te:'Roll call: three national parks.'},
  {sc:'forest',a:'4 टाइगर रिज़र्व',b:'नया: तमोर पिंगला',t:'बाघों की टोली में चार रिज़र्व हैं — सबसे नया गुरु घासीदास–तमोर पिंगला (2024)।',te:'Four tiger reserves — the newest from 2024.'},
  {sc:'hills',a:'कोटमसर गुफा',b:'अंधी मछली',t:'कांगेर घाटी की कोटमसर गुफा में अंधेरे में रहने वाली अंधी मछलियाँ तैरती हैं।',te:'Blind fish swim in Kotumsar cave.'},
  {sc:'forest',a:'वन भैंसा',b:'उदंती',t:'उदंती-सीतानदी में राजकीय पशु वन भैंसा को बचाया जा रहा है।',te:'The state animal is protected at Udanti.'}]},
 q:[
  ['छत्तीसगढ़ में कितने राष्ट्रीय उद्यान हैं?','How many national parks in CG?',['2','3','4','5'],1,'इंद्रावती, कांगेर घाटी, गुरु घासीदास।'],
  ['कोटमसर गुफा किस राष्ट्रीय उद्यान में है?','Kotumsar cave is in which national park?',['कांगेर घाटी','इंद्रावती','गुरु घासीदास','अचानकमार'],0,'कांगेर घाटी, बस्तर।'],
  ['अचानकमार टाइगर रिज़र्व किस जिले में है?','Achanakmar Tiger Reserve district?',['बीजापुर','गरियाबंद','मुंगेली','कोरबा'],2,'मुंगेली।'],
  ['इंद्रावती राष्ट्रीय उद्यान किस जिले में है?','Indravati National Park district?',['बस्तर','दंतेवाड़ा','सुकमा','बीजापुर'],3,'बीजापुर।'],
  ['छत्तीसगढ़ का चौथा टाइगर रिज़र्व कौन सा है?','CG’s fourth tiger reserve?',['बारनवापारा','गुरु घासीदास–तमोर पिंगला','भोरमदेव','सीतानदी'],1,'2024 में अधिसूचित, देश का तीसरा सबसे बड़ा।'],
  ['अचानकमार-अमरकंटक बायोस्फीयर रिज़र्व कब बना?','When was Achanakmar-Amarkantak Biosphere Reserve set up?',['2000','2005','2010','2012'],1,'2005 में।'],
  ['कोटमसर गुफा किसके लिए प्रसिद्ध है?','Kotumsar cave is famous for?',['सफ़ेद बाघ','अंधी मछली','शैल चित्र','गर्म पानी'],1,'अंधी मछलियाँ।'],
  ['उदंती-सीतानदी टाइगर रिज़र्व किस जिले में है?','Udanti-Sitanadi is in which district?',['गरियाबंद','कोरिया','जशपुर','कांकेर'],0,'गरियाबंद (धमतरी तक फैला)।']]},

{id:'tribes',hi:'जनजातियाँ',en:'Tribes',sc:'village',
 topics:[
  {t:'प्रमुख जनजातियाँ',te:'Main tribes',pts:[
   ['2011 में अनुसूचित जनजाति जनसंख्या लगभग 30.6%।','Scheduled Tribes are about 30.6% of the population (2011).'],
   ['सबसे बड़ी जनजाति: गोंड।','Largest tribe: Gond.'],
   ['मुरिया जनजाति का युवा गृह "घोटुल" प्रसिद्ध है।','The Muria tribe’s youth dormitory "Ghotul" is famous.'],
   ['माड़िया जनजाति का "गौर नृत्य" (बाइसन हॉर्न) प्रसिद्ध है।','The Maria tribe’s Gaur (bison horn) dance is famous.']]},
  {t:'विशेष पिछड़ी जनजातियाँ (PVTG)',te:'PVTGs',pts:[
   ['5 विशेष पिछड़ी जनजातियाँ: अबूझमाड़िया, बैगा, बिरहोर, कमार, पहाड़ी कोरवा।','5 PVTGs: Abujhmadiya, Baiga, Birhor, Kamar, Pahadi Korwa.'],
   ['बैगा — कबीरधाम/मुंगेली क्षेत्र; पहाड़ी कोरवा — जशपुर/सरगुजा; कमार — गरियाबंद/धमतरी।','Baiga — Kabirdham/Mungeli; Pahadi Korwa — Jashpur/Surguja; Kamar — Gariaband/Dhamtari.'],
   ['गोदना (टैटू) जनजातीय संस्कृति का हिस्सा है।','Godna (tattoo) is part of tribal culture.']],
   trick:'PVTG: "अ-बै-बि-क-प" — अबूझमाड़िया, बैगा, बिरहोर, कमार, पहाड़ी कोरवा'}],
 story:{title:'घोटुल की शाम',panels:[
  {sc:'village',a:'गोंड',b:'सबसे बड़ी',t:'बस्तर के एक गाँव में गोंड परिवार रहता है — राज्य की सबसे बड़ी जनजाति।',te:'A Gond family — the largest tribe.'},
  {sc:'people',a:'घोटुल',b:'मुरिया',t:'शाम को मुरिया युवा घोटुल में इकट्ठा होते हैं — गीत, कहानी और काम सीखते हैं।',te:'Muria youth gather in the Ghotul.'},
  {sc:'people',a:'गौर नृत्य',b:'माड़िया',t:'त्योहार पर माड़िया युवक बाइसन के सींग वाला मुकुट पहनकर गौर नृत्य करते हैं।',te:'Maria youth dance the Gaur dance.'},
  {sc:'village',a:'5 PVTG',b:'अ-बै-बि-क-प',t:'और पाँच विशेष जनजातियाँ — अबूझमाड़िया, बैगा, बिरहोर, कमार, पहाड़ी कोरवा।',te:'Five special tribes to remember.'}]},
 q:[
  ['छत्तीसगढ़ की सबसे बड़ी जनजाति?','Largest tribe of CG?',['बैगा','उरांव','गोंड','हल्बा'],2,'गोंड।'],
  ['"घोटुल" किस जनजाति से संबंधित है?','"Ghotul" belongs to which tribe?',['मुरिया','बैगा','कमार','कोरवा'],0,'मुरिया जनजाति का युवा गृह।'],
  ['गौर नृत्य किस जनजाति का है?','Gaur dance belongs to?',['बैगा','माड़िया','उरांव','बिरहोर'],1,'माड़िया (बाइसन हॉर्न माड़िया)।'],
  ['छत्तीसगढ़ में कितनी विशेष पिछड़ी जनजातियाँ (PVTG) हैं?','How many PVTGs in CG?',['3','4','5','7'],2,'5 — अबूझमाड़िया, बैगा, बिरहोर, कमार, पहाड़ी कोरवा।'],
  ['इनमें से कौन PVTG नहीं है?','Which is NOT a PVTG?',['बैगा','कमार','बिरहोर','गोंड'],3,'गोंड सबसे बड़ी जनजाति है, PVTG नहीं।'],
  ['2011 में छत्तीसगढ़ की जनजातीय जनसंख्या लगभग?','Tribal population share in 2011?',['20%','30.6%','45%','12%'],1,'लगभग 30.6%।'],
  ['पहाड़ी कोरवा मुख्यतः किस क्षेत्र में रहते हैं?','Pahadi Korwa mainly live in?',['बस्तर','जशपुर-सरगुजा','दुर्ग','रायपुर'],1,'जशपुर-सरगुजा क्षेत्र।'],
  ['"गोदना" क्या है?','What is "Godna"?',['नृत्य','त्योहार','टैटू (गुदना)','वाद्य'],2,'शरीर पर बनाई जाने वाली पारंपरिक गुदना कला।']]},

{id:'culture',hi:'लोक नृत्य, कला और त्योहार',en:'Folk dance, art & festivals',sc:'people',
 topics:[
  {t:'लोक नृत्य और कला',te:'Folk dances & arts',pts:[
   ['पंथी — सतनामी समाज का, गुरु घासीदास की स्तुति में; कलाकार देवदास बंजारे प्रसिद्ध।','Panthi — Satnami dance praising Guru Ghasidas; artist Devdas Banjare.'],
   ['राउत नाचा — यादव समाज का, देवउठनी एकादशी के आसपास।','Raut Nacha — Yadav community, around Devuthani Ekadashi.'],
   ['सुआ — महिलाओं का, तोते (सुआ) की मूर्ति के चारों ओर, दीपावली के समय।','Suwa — women dance around a parrot figure, at Diwali.'],
   ['करमा — करम वृक्ष की पूजा से जुड़ा; सैला — लड़कों का डंडा नृत्य।','Karma — linked to the Karam tree; Saila — boys’ stick dance.'],
   ['पंडवानी — महाभारत की कथा गायन; तीजन बाई (कापालिक शैली) को पद्म विभूषण 2019; झाड़ूराम देवांगन — वेदमती शैली।','Pandavani — Mahabharata storytelling; Teejan Bai (Kapalik style) got the Padma Vibhushan 2019; Jhaduram Dewangan — Vedmati style.'],
   ['नाचा — लोक नाट्य; हबीब तनवीर ने "नया थिएटर" बनाया ("चरणदास चोर")।','Nacha — folk theatre; Habib Tanvir founded Naya Theatre ("Charandas Chor").']]},
  {t:'त्योहार',te:'Festivals',pts:[
   ['बस्तर दशहरा — 75 दिन चलने वाला, देवी दंतेश्वरी को समर्पित।','Bastar Dussehra — 75 days long, dedicated to Goddess Danteshwari.'],
   ['हरेली — सावन अमावस्या, राज्य का पहला त्योहार; खेती के औज़ारों की पूजा।','Hareli — Sawan Amavasya, the first festival; farm tools are worshipped.'],
   ['पोला — भादो अमावस्या, बैलों की पूजा।','Pola — Bhado Amavasya, bulls are worshipped.'],
   ['छेरछेरा — पौष पूर्णिमा, नई फसल का दान माँगना।','Cherchera — Paush Purnima, asking for gifts of the new harvest.']],
   trick:'हरेली (सावन) → पोला (भादो) → छेरछेरा (पौष)'}],
 story:{title:'साल भर का मेला',panels:[
  {sc:'village',a:'हरेली',b:'सावन अमावस्या',t:'सावन में हरेली आती है — किसान हल और औज़ार धोकर पूजते हैं।',te:'Hareli — farm tools are worshipped.'},
  {sc:'village',a:'पोला',b:'भादो',t:'भादो में पोला — बैलों को सजाया जाता है, बच्चे मिट्टी के बैल चलाते हैं।',te:'Pola — bulls are decorated.'},
  {sc:'temple',a:'बस्तर दशहरा',b:'75 दिन',t:'बस्तर में 75 दिन का दशहरा — देवी दंतेश्वरी का विशाल रथ चलता है।',te:'75-day Bastar Dussehra.'},
  {sc:'people',a:'सुआ और राउत नाचा',b:'दीपावली',t:'दीपावली पर महिलाएँ सुआ नाचती हैं और राउत भाई दोहे बोलकर नाचते हैं।',te:'Suwa and Raut Nacha at Diwali.'},
  {sc:'people',a:'छेरछेरा',b:'पौष पूर्णिमा',t:'पौष पूर्णिमा पर बच्चे "छेरछेरा, माई कोठी के धान ल हेरहेरा" कहकर धान माँगते हैं।',te:'Children ask for paddy on Cherchera.'}]},
 q:[
  ['पंथी नृत्य किस समाज से संबंधित है?','Panthi dance belongs to?',['यादव','सतनामी','गोंड','बैगा'],1,'सतनामी समाज, गुरु घासीदास की स्तुति में।'],
  ['बस्तर दशहरा कितने दिन चलता है?','How many days is Bastar Dussehra?',['10','30','75','15'],2,'75 दिन — देश का सबसे लंबा दशहरा।'],
  ['तीजन बाई किस कला से जुड़ी हैं?','Teejan Bai is linked to?',['पंथी','पंडवानी','सुआ','नाचा'],1,'पंडवानी, कापालिक शैली।'],
  ['राज्य का पहला त्योहार माना जाता है —','Which is considered the first festival?',['हरेली','पोला','तीजा','छेरछेरा'],0,'हरेली, सावन अमावस्या।'],
  ['छेरछेरा पर्व कब मनाया जाता है?','When is Cherchera celebrated?',['सावन अमावस्या','भादो अमावस्या','कार्तिक पूर्णिमा','पौष पूर्णिमा'],3,'पौष पूर्णिमा।'],
  ['सुआ नृत्य कौन करता है?','Who performs the Suwa dance?',['महिलाएँ','पुरुष','बच्चे','पुजारी'],0,'महिलाएँ, तोते की प्रतिमा के चारों ओर।'],
  ['"नया थिएटर" के संस्थापक?','Founder of "Naya Theatre"?',['हबीब तनवीर','तीजन बाई','देवदास बंजारे','झाड़ूराम देवांगन'],0,'हबीब तनवीर — "चरणदास चोर"।'],
  ['पोला त्योहार में किसकी पूजा होती है?','What is worshipped on Pola?',['गाय','बैल','हाथी','घोड़ा'],1,'बैलों की।'],
  ['राउत नाचा किस समाज का नृत्य है?','Raut Nacha belongs to?',['सतनामी','गोंड','यादव (राउत)','बैगा'],2,'यादव समाज।']]},

{id:'economy',hi:'कृषि, खनिज और उद्योग',en:'Agriculture, minerals & industry',sc:'factory',
 topics:[
  {t:'कृषि',te:'Agriculture',pts:[
   ['धान मुख्य फसल — छत्तीसगढ़ को "धान का कटोरा" कहते हैं।','Paddy is the main crop — CG is the "Bowl of Rice".'],
   ['कोदो-कुटकी जैसे लघु धान्य वन क्षेत्रों में उगते हैं।','Minor millets like kodo-kutki grow in forest areas.']]},
  {t:'खनिज',te:'Minerals',pts:[
   ['कोयला: कोरबा प्रमुख; गेवरा (कोरबा) एशिया की बड़ी खुली खदानों में।','Coal: Korba leads; Gevra (Korba) is among Asia’s largest open-cast mines.'],
   ['लौह अयस्क: बैलाडीला (दंतेवाड़ा) और दल्ली-राजहरा (बालोद) — दल्ली-राजहरा भिलाई संयंत्र को अयस्क देता है।','Iron ore: Bailadila (Dantewada) and Dalli-Rajhara (Balod), which feeds Bhilai.'],
   ['टिन अयस्क उत्पादन करने वाला देश का एकमात्र राज्य — बस्तर क्षेत्र।','The only tin-ore producing state — Bastar region.'],
   ['बॉक्साइट: मैनपाट, कबीरधाम। चूना पत्थर से सीमेंट उद्योग (रायपुर-बलौदाबाज़ार)।','Bauxite: Mainpat, Kabirdham. Limestone feeds cement (Raipur–Baloda Bazar).']]},
  {t:'उद्योग',te:'Industry',pts:[
   ['भिलाई इस्पात संयंत्र — सोवियत संघ के सहयोग से; 1955 में समझौता, 1959 में उत्पादन शुरू।','Bhilai Steel Plant — Soviet help; agreement 1955, production from 1959.'],
   ['बाल्को (भारत एल्युमिनियम कंपनी), कोरबा — 1965।','BALCO, Korba — 1965.'],
   ['NTPC कोरबा और सीपत (बिलासपुर) — बड़े बिजली घर; कोरबा "ऊर्जा नगरी"।','NTPC Korba and Sipat (Bilaspur) — big power plants; Korba is the "power city".']],
   trick:'लोहा: "बैला-दल्ली" — बैलाडीला, दल्ली-राजहरा'}],
 story:{title:'भिलाई की भट्ठी',panels:[
  {sc:'hills',a:'दल्ली-राजहरा',b:'लौह अयस्क',t:'दल्ली-राजहरा की पहाड़ियों से लाल लौह अयस्क ट्रेन में भरा जाता है...',te:'Iron ore loaded at Dalli-Rajhara...'},
  {sc:'factory',a:'भिलाई इस्पात संयंत्र',b:'सोवियत सहयोग',t:'...और भिलाई पहुँचता है, जहाँ सोवियत मदद से बनी भट्ठी में वह इस्पात बनता है।',te:'...to the Bhilai furnaces, built with Soviet help.'},
  {sc:'factory',a:'कोरबा',b:'कोयला + बिजली',t:'कोरबा का कोयला बिजली घरों में जलकर पूरे देश को रोशनी देता है।',te:'Korba coal lights the country.'},
  {sc:'village',a:'धान का कटोरा',b:'धान',t:'और खेतों में धान — इसलिए छत्तीसगढ़ "धान का कटोरा" है।',te:'And paddy — the Bowl of Rice.'}]},
 q:[
  ['"धान का कटोरा" किसे कहते हैं?','Which state is the "Bowl of Rice"?',['पंजाब','छत्तीसगढ़','ओडिशा','बिहार'],1,'छत्तीसगढ़।'],
  ['भिलाई इस्पात संयंत्र किसके सहयोग से बना?','Bhilai Steel Plant was built with help from?',['जर्मनी','ब्रिटेन','सोवियत संघ','जापान'],2,'सोवियत संघ।'],
  ['बैलाडीला किस खनिज के लिए प्रसिद्ध है?','Bailadila is famous for?',['कोयला','बॉक्साइट','लौह अयस्क','टिन'],2,'लौह अयस्क, दंतेवाड़ा।'],
  ['टिन अयस्क उत्पादन करने वाला एकमात्र राज्य?','Only tin-ore producing state?',['झारखंड','छत्तीसगढ़','ओडिशा','मध्यप्रदेश'],1,'छत्तीसगढ़ (बस्तर क्षेत्र)।'],
  ['बाल्को कहाँ स्थित है?','Where is BALCO?',['कोरबा','भिलाई','रायगढ़','बिलासपुर'],0,'कोरबा।'],
  ['गेवरा खदान किस खनिज की है?','Gevra mine produces?',['लौह अयस्क','टिन','कोयला','चूना पत्थर'],2,'कोयला, कोरबा।'],
  ['भिलाई संयंत्र को लौह अयस्क कहाँ से मिलता है?','Bhilai gets iron ore mainly from?',['दल्ली-राजहरा','मैनपाट','गेवरा','सीपत'],0,'दल्ली-राजहरा (बालोद)।'],
  ['भिलाई इस्पात संयंत्र में उत्पादन कब शुरू हुआ?','Production at Bhilai began in?',['1955','1959','1965','1971'],1,'1959 में; समझौता 1955 में।']]},

{id:'polity',hi:'शासन और प्रशासन',en:'Polity & administration',sc:'assembly',
 topics:[
  {t:'विधानमंडल और संसद',te:'Legislature & Parliament',pts:[
   ['विधानसभा में 90 सीटें (अनुसूचित जाति 10, अनुसूचित जनजाति 29)।','Assembly: 90 seats (SC 10, ST 29).'],
   ['लोकसभा में 11 और राज्यसभा में 5 सीटें।','11 Lok Sabha and 5 Rajya Sabha seats.'],
   ['प्रथम विधानसभा अध्यक्ष: राजेंद्र प्रसाद शुक्ल।','First Assembly Speaker: Rajendra Prasad Shukla.']]},
  {t:'पद और संस्थाएँ',te:'Offices & bodies',pts:[
   ['प्रथम मुख्यमंत्री: अजीत जोगी (2000–2003)। प्रथम राज्यपाल: दिनेश नंदन सहाय।','First CM: Ajit Jogi (2000–03). First Governor: Dinesh Nandan Sahay.'],
   ['वर्तमान मुख्यमंत्री: विष्णु देव साय (13 दिसंबर 2023 से)। वर्तमान राज्यपाल: रामेन डेका (31 जुलाई 2024 से)।','Current CM: Vishnu Deo Sai (since 13 Dec 2023). Governor: Ramen Deka (since 31 Jul 2024).'],
   ['उच्च न्यायालय बिलासपुर (बोदरी) में।','High Court at Bilaspur (Bodri).'],
   ['व्यापम = छत्तीसगढ़ व्यावसायिक परीक्षा मंडल, रायपुर। 2026 में छत्तीसगढ़ कर्मचारी चयन मंडल विधेयक पारित हुआ और भर्ती परीक्षाएँ अब छत्तीसगढ़ कर्मचारी चयन मंडल (CGSSB) लेता है।','Vyapam = Chhattisgarh Professional Examination Board. Since the 2026 Staff Selection Board Act, recruitment exams are run by CGSSB.']],
   trick:'90-11-5 → विधानसभा, लोकसभा, राज्यसभा'}],
 story:{title:'सीटों का गणित',panels:[
  {sc:'assembly',a:'90',b:'विधानसभा',t:'विधानसभा भवन में 90 कुर्सियाँ हैं — हर विधायक की एक।',te:'90 seats in the Assembly.'},
  {sc:'assembly',a:'11 + 5',b:'दिल्ली',t:'दिल्ली में छत्तीसगढ़ की 11 कुर्सियाँ लोकसभा में और 5 राज्यसभा में।',te:'11 Lok Sabha, 5 Rajya Sabha.'},
  {sc:'assembly',a:'मुख्यमंत्री',b:'विष्णु देव साय',t:'राज्य की सरकार मुख्यमंत्री विष्णु देव साय चलाते हैं; राज्यपाल रामेन डेका हैं।',te:'CM Vishnu Deo Sai; Governor Ramen Deka.'},
  {sc:'scroll',a:'CGSSB',b:'आपकी परीक्षा',t:'और आपकी परीक्षा अब लेता है CGSSB — छत्तीसगढ़ कर्मचारी चयन मंडल (पहले व्यापम)!',te:'And CGSSB (formerly Vyapam) conducts your exam!'}]},
 q:[
  ['छत्तीसगढ़ विधानसभा में कितनी सीटें हैं?','Seats in the CG Assembly?',['80','90','100','230'],1,'90 सीटें।'],
  ['छत्तीसगढ़ में लोकसभा की सीटें?','Lok Sabha seats from CG?',['11','5','9','15'],0,'11। राज्यसभा में 5।'],
  ['छत्तीसगढ़ में राज्यसभा की सीटें?','Rajya Sabha seats from CG?',['3','4','5','6'],2,'5 सीटें।'],
  ['छत्तीसगढ़ के प्रथम मुख्यमंत्री?','First CM of Chhattisgarh?',['रमन सिंह','अजीत जोगी','मोतीलाल वोरा','श्यामाचरण शुक्ल'],1,'अजीत जोगी (2000–2003)।'],
  ['छत्तीसगढ़ के प्रथम राज्यपाल?','First Governor of CG?',['दिनेश नंदन सहाय','के.एम. सेठ','ई.एस.एल. नरसिम्हन','शेखर दत्त'],0,'दिनेश नंदन सहाय।'],
  ['प्रथम विधानसभा अध्यक्ष?','First Assembly Speaker?',['प्रेमप्रकाश पांडेय','धरमलाल कौशिक','राजेंद्र प्रसाद शुक्ल','चरणदास महंत'],2,'राजेंद्र प्रसाद शुक्ल।'],
  ['विधानसभा में अनुसूचित जनजाति के लिए आरक्षित सीटें?','Assembly seats reserved for ST?',['10','29','35','19'],1,'29 (SC के लिए 10)।'],
  ['व्यापम का पूरा नाम?','Full form of Vyapam?',['व्यावसायिक परीक्षा मंडल','व्यापार प्रबंधन मंडल','व्यापक परीक्षा मंडल','विद्या परीक्षा मंडल'],0,'छत्तीसगढ़ व्यावसायिक परीक्षा मंडल, रायपुर।']]},

{id:'tourism',hi:'धार्मिक और पर्यटन स्थल',en:'Religious & tourist places',sc:'temple',
 topics:[
  {t:'मंदिर और धाम',te:'Temples & shrines',pts:[
   ['भोरमदेव (कबीरधाम) — 11वीं सदी, नागवंशी राजा गोपालदेव; "छत्तीसगढ़ का खजुराहो"।','Bhoramdeo (Kabirdham) — 11th century, Nagvanshi king Gopal Dev; "Khajuraho of CG".'],
   ['राजिम — राजीव लोचन मंदिर; "छत्तीसगढ़ का प्रयाग"; माघ पूर्णिमा से महाशिवरात्रि तक मेला।','Rajim — Rajiv Lochan temple; "Prayag of CG"; fair from Magh Purnima to Mahashivratri.'],
   ['शक्तिपीठ: दंतेश्वरी (दंतेवाड़ा, शंखिनी-डंकिनी संगम), महामाया (रतनपुर), बम्लेश्वरी (डोंगरगढ़), चंद्रहासिनी (चंद्रपुर)।','Shrines: Danteshwari (Dantewada), Mahamaya (Ratanpur), Bamleshwari (Dongargarh), Chandrahasini (Chandrapur).'],
   ['गिरौदपुरी — गुरु घासीदास की जन्मस्थली; यहाँ का जैतखाम कुतुब मीनार से ऊँचा है।','Giraudpuri — Guru Ghasidas’s birthplace; its Jaitkham is taller than the Qutub Minar.']]},
  {t:'पुरातात्विक स्थल',te:'Archaeological sites',pts:[
   ['ताला (बिलासपुर) — देवरानी-जेठानी मंदिर और रुद्र शिव की अनोखी प्रतिमा।','Tala (Bilaspur) — Devrani-Jethani temples and the unique Rudra Shiva statue.'],
   ['सिरपुर — लक्ष्मण मंदिर और बौद्ध विहार।','Sirpur — Laxman temple and Buddhist viharas.'],
   ['मल्हार (बिलासपुर) — प्राचीन नगर और मूर्तियाँ।','Malhar (Bilaspur) — ancient town and sculptures.']],
   trick:'खजुराहो = भोरमदेव, प्रयाग = राजिम, शिमला = मैनपाट'}],
 story:{title:'उपनाम का खेल',panels:[
  {sc:'temple',a:'भोरमदेव',b:'छ.ग. का खजुराहो',t:'कबीरधाम का भोरमदेव कहता है — "मुझे छत्तीसगढ़ का खजुराहो कहो!"',te:'Bhoramdeo — Khajuraho of CG.'},
  {sc:'river',a:'राजिम',b:'छ.ग. का प्रयाग',t:'राजिम मुस्कुराता है — "मेरे पास तीन नदियों का संगम है, मैं प्रयाग हूँ!"',te:'Rajim — Prayag of CG.'},
  {sc:'hills',a:'मैनपाट',b:'छ.ग. का शिमला',t:'मैनपाट ठंड से काँपते हुए बोला — "मैं शिमला हूँ!"',te:'Mainpat — Shimla of CG.'},
  {sc:'falls',a:'चित्रकोट',b:'भारत का नियाग्रा',t:'और चित्रकोट गरजकर बोला — "मैं तो पूरे भारत का नियाग्रा हूँ!"',te:'Chitrakote — Niagara of India.'}]},
 q:[
  ['"छत्तीसगढ़ का खजुराहो" किसे कहते हैं?','Which is the "Khajuraho of CG"?',['सिरपुर','भोरमदेव','ताला','मल्हार'],1,'भोरमदेव, कबीरधाम।'],
  ['"छत्तीसगढ़ का प्रयाग" किसे कहते हैं?','Which is the "Prayag of CG"?',['राजिम','शिवरीनारायण','रतनपुर','चंपारण'],0,'राजिम — त्रिवेणी संगम।'],
  ['बम्लेश्वरी देवी का मंदिर कहाँ है?','Bamleshwari temple is at?',['रतनपुर','डोंगरगढ़','दंतेवाड़ा','चंद्रपुर'],1,'डोंगरगढ़।'],
  ['भोरमदेव मंदिर किस राजवंश से संबंधित है?','Bhoramdeo is linked to which dynasty?',['कलचुरी','नागवंशी','पांडुवंशी','मराठा'],1,'नागवंशी राजा गोपालदेव।'],
  ['देवरानी-जेठानी मंदिर कहाँ है?','Where are the Devrani-Jethani temples?',['सिरपुर','मल्हार','ताला','राजिम'],2,'ताला, बिलासपुर।'],
  ['गुरु घासीदास की जन्मस्थली?','Birthplace of Guru Ghasidas?',['गिरौदपुरी','भंडारपुरी','सोनाखान','चंदखुरी'],0,'गिरौदपुरी।'],
  ['दंतेश्वरी मंदिर किन नदियों के संगम पर है?','Danteshwari temple is at which confluence?',['महानदी-पैरी','शंखिनी-डंकिनी','अरपा-शिवनाथ','इंद्रावती-शबरी'],1,'दंतेवाड़ा में शंखिनी-डंकिनी संगम।'],
  ['महामाया मंदिर कहाँ है?','Mahamaya temple is at?',['डोंगरगढ़','रतनपुर','राजिम','सिरपुर'],1,'रतनपुर — कलचुरियों की राजधानी।']]},

{id:'persons',hi:'व्यक्तित्व और साहित्य',en:'Personalities & literature',sc:'people',
 topics:[
  {t:'समाज सुधारक और नेता',te:'Reformers & leaders',pts:[
   ['गुरु घासीदास (जन्म 18 दिसंबर 1756, गिरौदपुरी) — सतनाम पंथ; संदेश "मनखे मनखे एक समान"।','Guru Ghasidas (b. 18 Dec 1756, Giraudpuri) — Satnam Panth; "all humans are equal".'],
   ['मिनी माता — छत्तीसगढ़ की प्रथम महिला सांसद; बांगो बाँध उनके नाम पर।','Mini Mata — first woman MP from CG; Bango Dam is named after her.'],
   ['पं. सुंदरलाल शर्मा, डॉ. खूबचंद बघेल, वीर नारायण सिंह — स्वतंत्रता और राज्य आंदोलन के नायक।','Pt Sunderlal Sharma, Dr Khubchand Baghel, Veer Narayan Singh — heroes of freedom and statehood.']]},
  {t:'साहित्य और कला',te:'Literature & art',pts:[
   ['मुकुटधर पांडेय — हिंदी में "छायावाद" शब्द के प्रवर्तक।','Mukutdhar Pandey — coined "Chhayavad" in Hindi poetry.'],
   ['पदुमलाल पुन्नालाल बख्शी (खैरागढ़) — "सरस्वती" पत्रिका के संपादक।','Padumlal Punnalal Bakshi (Khairagarh) — editor of "Saraswati".'],
   ['हीरालाल काव्योपाध्याय — छत्तीसगढ़ी का पहला व्याकरण (1885)।','Hiralal Kavyopadhyay — first Chhattisgarhi grammar (1885).'],
   ['तीजन बाई — पंडवानी; पद्मश्री, पद्मभूषण, पद्म विभूषण (2019)।','Teejan Bai — Pandavani; Padma Shri, Bhushan, Vibhushan (2019).']],
   trick:'18 दिसंबर = गुरु घासीदास जयंती'}],
 story:{title:'नायकों की दीवार',panels:[
  {sc:'people',a:'गुरु घासीदास',b:'मनखे मनखे एक समान',t:'दीवार पर पहली तस्वीर — गुरु घासीदास: "मनखे मनखे एक समान"।',te:'Guru Ghasidas — all humans are equal.'},
  {sc:'river',a:'मिनी माता',b:'बांगो बाँध',t:'दूसरी — मिनी माता, पहली महिला सांसद; उनके नाम पर बांगो बाँध।',te:'Mini Mata — Bango dam is named after her.'},
  {sc:'scroll',a:'मुकुटधर पांडेय',b:'छायावाद',t:'तीसरी — मुकुटधर पांडेय, जिन्होंने "छायावाद" शब्द दिया।',te:'Mukutdhar Pandey — coined Chhayavad.'},
  {sc:'people',a:'तीजन बाई',b:'पंडवानी',t:'और आखिरी — तीजन बाई, जिनकी पंडवानी दुनिया भर में गूँजी।',te:'Teejan Bai — Pandavani worldwide.'}]},
 q:[
  ['"मनखे मनखे एक समान" किसका संदेश है?','Whose message is "Manakhe manakhe ek saman"?',['संत कबीर','गुरु घासीदास','पं. सुंदरलाल शर्मा','गहिरा गुरु'],1,'गुरु घासीदास।'],
  ['छत्तीसगढ़ की प्रथम महिला सांसद?','First woman MP from CG?',['मिनी माता','करुणा शुक्ला','सरोज पांडेय','तीजन बाई'],0,'मिनी माता।'],
  ['"छायावाद" शब्द के प्रवर्तक?','Who coined "Chhayavad"?',['माधवराव सप्रे','मुकुटधर पांडेय','पदुमलाल पुन्नालाल बख्शी','गजानन माधव मुक्तिबोध'],1,'मुकुटधर पांडेय।'],
  ['छत्तीसगढ़ी का पहला व्याकरण किसने लिखा?','Who wrote the first Chhattisgarhi grammar?',['हीरालाल काव्योपाध्याय','नरेंद्र देव वर्मा','लोचन प्रसाद पांडेय','श्यामलाल चतुर्वेदी'],0,'हीरालाल काव्योपाध्याय, 1885।'],
  ['गुरु घासीदास जयंती कब मनाई जाती है?','When is Guru Ghasidas Jayanti?',['1 नवंबर','10 दिसंबर','18 दिसंबर','28 नवंबर'],2,'18 दिसंबर।'],
  ['पदुमलाल पुन्नालाल बख्शी किस पत्रिका के संपादक रहे?','Bakshi edited which magazine?',['सरस्वती','हंस','छत्तीसगढ़ मित्र','कर्मवीर'],0,'सरस्वती।'],
  ['तीजन बाई को पद्म विभूषण कब मिला?','When did Teejan Bai get the Padma Vibhushan?',['2003','2010','2019','2023'],2,'2019 में।'],
  ['सतनाम पंथ के प्रवर्तक?','Founder of the Satnam Panth (in CG)?',['गुरु घासीदास','गुरु बालकदास','संत धर्मदास','गहिरा गुरु'],0,'गुरु घासीदास।']]}
]
