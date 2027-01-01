import type { Topic } from './types'

/* CG GK notes, chapters 11–20 (soils, climate, rivers, waterfalls, dams, farming, forests and wildlife,
   minerals, industries, industrial areas). Written in our own words from Karan's study notes. */

export const SOIL: Topic[] = [
  { t: 'मिट्टियाँ — पाँच मुख्य प्रकार', te: 'Soils — the five main types', pts: [
    ['चट्टानों के आधार पर राज्य में 5 मुख्य मिट्टियाँ: लाल-पीली, लाल रेतीली (बलुई), लाल दोमट, लेटराइट और काली।', 'By parent rock the state has 5 main soils: red-yellow, red sandy, red loam, laterite and black.'],
    ['मिश्रित मिट्टी: लाल-पीली और काली का मेल "डोरसा" कहलाता है।', 'A mix of red-yellow and black soil is called “Dorsa”.'],
  ] },
  { t: 'लाल-पीली मिट्टी (मटासी)', te: 'Red-yellow soil (Matasi)', pts: [
    ['राज्य के सबसे बड़े भाग (लगभग 50–55%) में — मध्य और उत्तरी छत्तीसगढ़ में।', 'Covers the largest part of the state (about 50–55%) — central and northern Chhattisgarh.'],
    ['ग्रेनाइट, शिस्ट और आर्कियन चट्टानों के टूटने से बनी; स्थानीय नाम मटासी (चूना अधिक)।', 'Formed from broken-down granite, schist and Archaean rocks; local name Matasi (rich in lime).'],
    ['लाल रंग फेरिक ऑक्साइड से, पीला रंग हाइड्रेटेड ऑक्साइड से; हल्की अम्लीय (pH लगभग 6.8)।', 'Red colour from ferric oxide, yellow from hydrated oxide; slightly acidic (pH about 6.8).'],
    ['उपजाऊपन में दूसरे नंबर पर; धान, अलसी, तिल, ज्वार, मक्का के लिए अच्छी।', 'Second most fertile; good for paddy, linseed, sesame, jowar and maize.'],
  ] },
  { t: 'लाल रेतीली और लाल दोमट मिट्टी', te: 'Red sandy and red loam soil', pts: [
    ['लाल रेतीली (टिकरा): लगभग 25–30% भाग; आर्कियन-धारवाड़ चट्टानों से; अम्लीय, कम उपजाऊ — कोदो-कुटकी जैसे मोटे अनाज; दंतेवाड़ा, बस्तर, कांकेर, राजनांदगांव, दक्षिण बालोद।', 'Red sandy (Tikra): about 25–30%; from Archaean-Dharwar rocks; acidic and less fertile — coarse grains like kodo-kutki; Dantewada, Bastar, Kanker, Rajnandgaon, south Balod.'],
    ['लाल दोमट: नीस चट्टानों से; अम्लीय; जल धारण क्षमता सबसे कम; सूखने पर पत्थर जैसी कठोर — मुख्यतः दंतेवाड़ा और सुकमा।', 'Red loam: from gneiss; acidic; lowest water-holding capacity; turns stone-hard when dry — mainly Dantewada and Sukma.'],
  ] },
  { t: 'लेटराइट और काली मिट्टी', te: 'Laterite and black soil', pts: [
    ['लेटराइट (भाठा/मुरुमी): निक्षालन (leaching) से बनी, कंकड़युक्त, कत्थई-लाल; सबसे अधिक अम्लीय (pH लगभग 5.2); एल्युमिनियम-लोहा अधिक — आलू, टमाटर, चाय, लीची जैसी बागानी फसलें। जशपुर-सामरी पाट, मैनपाट।', 'Laterite (Bhatha/Murmi): formed by leaching, pebbly, brownish-red; the most acidic (pH about 5.2); rich in aluminium and iron — plantation crops like potato, tomato, tea, litchi. Jashpur-Samri Pat, Mainpat.'],
    ['काली मिट्टी (कन्हार/भर्री/रेगुर): बेसाल्ट लावा चट्टानों से; रंग टाइटेनियम युक्त यौगिकों से; क्षारीय (pH लगभग 7.6)।', 'Black soil (Kanhar/Bharri/Regur): from basalt lava rocks; colour from titanium compounds; alkaline (pH about 7.6).'],
    ['काली मिट्टी सबसे उपजाऊ और सबसे अधिक जल धारण करने वाली; चिकनी मिट्टी (clay) 50–55% तक; सूखने पर दरारें — गेहूँ, चना, कपास (रबी)।', 'Black soil is the most fertile and holds the most water; clay up to 50–55%; cracks when dry — wheat, gram, cotton (rabi).'],
    ['काली मिट्टी कहाँ: महानदी घाटी के निचले भाग (मुंगेली, बेमेतरा, राजनांदगांव, बालोद, धमतरी, महासमुंद), कवर्धा की चिल्फी घाटी, बघेलखंड की नदी घाटियाँ।', 'Where black soil is found: lower Mahanadi valley (Mungeli, Bemetara, Rajnandgaon, Balod, Dhamtari, Mahasamund), Chilphi valley of Kawardha, river valleys of Baghelkhand.'],
  ], trick: 'सबसे उपजाऊ काली, दूसरी लाल-पीली; सबसे अम्लीय लेटराइट, सबसे कम जल धारण लाल दोमट।' },
  { t: 'स्थानीय नाम और भूमि के प्रकार', te: 'Local names and land types', pts: [
    ['डोरसा (लाल-पीली + काली): क्षारीय, धान के लिए; महानदी घाटी, बघेलखंड, दण्डकारण्य और जशपुर की घाटियों में।', 'Dorsa (red-yellow + black): alkaline, suited to paddy; in the Mahanadi valley, Baghelkhand, Dandakaranya and Jashpur valleys.'],
    ['कछार मिट्टी: नदियों और बड़े तालाबों के किनारे की उपजाऊ गाद — सब्ज़ी-बागवानी के लिए।', 'Kachhar soil: fertile silt along rivers and big ponds — good for vegetables and gardens.'],
    ['बस्तर पठार की मिट्टियाँ (ऊँचे से नीचे): मरहान, टिकरा, माल, गभार। ढालों वाली मिट्टी को टिकरा कहते हैं।', 'Soils of the Bastar plateau (high to low): Marhan, Tikra, Mal, Gabhar. Soil on the slopes is called Tikra.'],
    ['परिया — ऐसी भूमि जिस पर खेती नहीं होती; बाहरा — उपजाऊ भूमि; भठंगरी — ऊँची, कम नमी वाली भूमि।', 'Pariya — land left unfarmed; Bahra — fertile land; Bhathangri — high land with little moisture.'],
  ] },
]

export const CLIMATE: Topic[] = [
  { t: 'जलवायु का स्वरूप', te: 'Nature of the climate', pts: [
    ['कर्क रेखा राज्य के उत्तर से गुज़रती है, इसलिए राज्य उष्ण कटिबंध में है; जलवायु उष्ण कटिबंधीय मानसूनी — शुष्क उप-आर्द्र।', 'The Tropic of Cancer crosses the north, so the state is in the tropics; the climate is tropical monsoon — dry sub-humid.'],
    ['भू-आवेष्ठित और समुद्र से दूर होने से महाद्वीपीय जलवायु के लक्षण भी — गर्मी में बहुत गर्म, सर्दी में ठंडा।', 'Being landlocked and far from the sea, it also shows continental traits — very hot summers, cold winters.'],
    ['वर्षा दक्षिण-पश्चिम मानसून से: लगभग 90% बंगाल की खाड़ी शाखा से, 10% अरब सागर शाखा से।', 'Rain comes from the south-west monsoon: about 90% from the Bay of Bengal branch and 10% from the Arabian Sea branch.'],
    ['मानसून का आगमन आमतौर पर 10 से 15 जून के बीच।', 'The monsoon usually arrives between 10 and 15 June.'],
  ] },
  { t: 'तीन ऋतुएँ', te: 'Three seasons', pts: [
    ['ग्रीष्म: 16 फरवरी – 15 जून; निम्न वायुदाब; सबसे गर्म महीना मई (40–45°C); सबसे गर्म स्थान चांपा; मई अंत–जून शुरुआत में "लू"।', 'Summer: 16 Feb – 15 June; low pressure; hottest month May (40–45°C); hottest place Champa; the hot “loo” wind blows in late May–early June.'],
    ['मार्च में दिन-रात के तापमान का अंतर सबसे ज़्यादा, खासकर मैदानी भागों में।', 'March has the biggest day-night temperature gap, especially in the plains.'],
    ['वर्षा: 16 जून – 15 अक्टूबर। शीत: 16 अक्टूबर – 15 फरवरी; उच्च वायुदाब; सबसे ठंडा महीना दिसम्बर।', 'Rainy: 16 June – 15 Oct. Winter: 16 Oct – 15 Feb; high pressure; coldest month December.'],
    ['सबसे ठंडा स्थान मैनपाट; कम औसत तापमान अम्बिकापुर में। सर्दियों की हल्की वर्षा पश्चिमी विक्षोभ से।', 'Coldest place Mainpat; low average temperature at Ambikapur. Light winter rain comes from western disturbances.'],
  ] },
  { t: 'वर्षा का वितरण', te: 'How rain is spread', pts: [
    ['औसत वार्षिक वर्षा लगभग 1,300 मिमी; पूर्व से पश्चिम की ओर वर्षा घटती जाती है।', 'Average yearly rain is about 1,300 mm; rain decreases from east to west.'],
    ['सबसे ज़्यादा वर्षा: अबूझमाड़ की पहाड़ियाँ ("छत्तीसगढ़ का चेरापूंजी"), पूर्वी जशपुर और रायगढ़ बेसिन। सबसे ज़्यादा औसत वर्षा वाला जिला बीजापुर।', 'Heaviest rain: Abujhmad hills (“Cherrapunji of Chhattisgarh”), east Jashpur and the Raigarh basin. District with the highest average rain: Bijapur.'],
    ['सबसे कम वर्षा वाला जिला कबीरधाम (कवर्धा) — मैकल श्रेणी के पूर्व में वृष्टिछाया क्षेत्र।', 'Least rain: Kabirdham (Kawardha) district — a rain-shadow east of the Maikal range.'],
    ['3 कृषि-जलवायु क्षेत्र: उत्तरी पहाड़ी, छत्तीसगढ़ का मैदान, बस्तर का पठार — इनमें मैदान में वर्षा सबसे कम।', '3 agro-climatic zones: northern hills, Chhattisgarh plain, Bastar plateau — the plain gets the least rain of the three.'],
  ] },
]

export const RIVERS: Topic[] = [
  { t: 'चार अपवाह तंत्र', te: 'The four drainage systems', pts: [
    ['महानदी: सबसे बड़ा — राज्य के अपवाह का लगभग 56.45% (करीब 77 हजार वर्ग किमी); ढाल पूर्व की ओर।', 'Mahanadi: the largest — about 56.45% of the state’s drainage (around 77 thousand sq km); slope to the east.'],
    ['गोदावरी: दूसरा — लगभग 28.64% (करीब 36.5 हजार वर्ग किमी), दक्षिण छत्तीसगढ़ में।', 'Godavari: second — about 28.64% (around 36.5 thousand sq km), in the south.'],
    ['सोन-गंगा: तीसरा — लगभग 13.63% (करीब 18.8 हजार वर्ग किमी), उत्तर छत्तीसगढ़ में; यहाँ नदियाँ उत्तर की ओर बहती हैं।', 'Son-Ganga: third — about 13.63% (around 18.8 thousand sq km), in the north; rivers here flow northwards.'],
    ['नर्मदा: सबसे छोटा — केवल 0.55%; सहायक नदियाँ बंजर, टांडा (कवर्धा)। ब्राह्मणी तंत्र का छोटा हिस्सा भी — शंख नदी (जशपुर)।', 'Narmada: the smallest — only 0.55%; tributaries Banjar and Tanda (Kawardha). A small part belongs to the Brahmani system — the Sankh river (Jashpur).'],
  ], trick: 'म-गो-सो-न: 56 > 28 > 13 > 0.5 प्रतिशत' },
  { t: 'महानदी', te: 'Mahanadi', pts: [
    ['उद्गम सिहावा पर्वत (धमतरी); राज्य की जीवन रेखा; ओडिशा होकर बंगाल की खाड़ी में गिरती है।', 'Rises at Sihawa hill (Dhamtari); the lifeline of the state; flows through Odisha into the Bay of Bengal.'],
    ['प्राचीन नाम: कनकनंदिनी; सतयुग में नीलोत्पला; चित्रोत्पला (स्कंद, मत्स्य पुराण); महानंदा; विष्णु पुराण में ऋषितुल्या; अन्य नाम महाश्वेता।', 'Old names: Kanaknandini; Nilotpala in the Satyuga; Chitrotpala (Skanda and Matsya Puranas); Mahananda; Rishitulya in the Vishnu Purana; also Mahashweta.'],
    ['परियोजनाएँ: रुद्री बैराज (1915), गंगरेल/रविशंकर सागर (धमतरी), दुधावा जलाशय (कांकेर); समोदा बैराज (रायपुर), कलमा-साराडीह-मिरौनी बैराज (सक्ती)।', 'Projects: Rudri barrage (1915), Gangrel/Ravishankar Sagar (Dhamtari), Dudhawa reservoir (Kanker); Samoda barrage (Raipur), Kalma, Saradih and Mironi barrages (Sakti).'],
    ['राजिम के त्रिवेणी संगम पर "लक्ष्मण झूला" पुल; टीला एनीकट से नवा रायपुर को पीने का पानी।', 'The “Laxman Jhula” bridge stands at the Rajim confluence; the Tila anicut supplies drinking water to Nava Raipur.'],
    ['महानदी जल विवाद: छत्तीसगढ़ और ओडिशा के बीच — छत्तीसगढ़ के बांधों से हीराकुंड में पानी घटने की शिकायत।', 'Mahanadi water dispute: between Chhattisgarh and Odisha — over claims that dams in Chhattisgarh reduce water at Hirakud.'],
  ] },
  { t: 'महानदी की दक्षिणी सहायक नदियाँ', te: 'Southern tributaries of the Mahanadi', pts: [
    ['शिवनाथ: महानदी की सबसे बड़ी सहायक; उद्गम पानाबरस पठार (गढ़चिरौली, महाराष्ट्र के पास); लगभग 290 किमी; शिवरीनारायण के पास महानदी में; मोंगरा बैराज इस पर।', 'Shivnath: the Mahanadi’s biggest tributary; rises on the Panabaras plateau (near Gadchiroli, Maharashtra); about 290 km; joins the Mahanadi near Shivrinarayan; the Mongra barrage is on it.'],
    ['खारून: पेटेचुआ पहाड़ी (बालोद) से; सोमनाथ (सिमगा) के पास शिवनाथ में; रायपुर की जीवन रेखा; तट पर महादेवघाट और तरीघाट।', 'Kharun: from Petechua hill (Balod); joins the Shivnath near Somnath (Simga); lifeline of Raipur; Mahadevghat and Tarighat lie on it.'],
    ['तांदुला: भानुप्रतापपुर (कांकेर) से; तांदुला जलाशय (बालोद, 1913) — राज्य की पहली सिंचाई परियोजना।', 'Tandula: from Bhanupratappur (Kanker); Tandula reservoir (Balod, 1913) — the state’s first irrigation project.'],
    ['अरपा: खोड़री-खोंगसरा (पेंड्रा पठार) से; बिलासपुर की जीवन रेखा; प्राचीन नाम कृपा; सहायक खारंग पर खूंटाघाट (संजय गांधी) जलाशय।', 'Arpa: from Khodri-Khongsara (Pendra plateau); lifeline of Bilaspur; old name Kripa; the Khuntaghat (Sanjay Gandhi) reservoir is on its tributary Kharang.'],
    ['मनियारी: पेंड्रा-लोरमी पठार से; तट पर ताला (देवरानी-जेठानी) और मदकू द्वीप (शिवनाथ संगम)।', 'Maniyari: from the Pendra-Lormi plateau; Tala (Devrani-Jethani) and Madku Dweep (where it meets the Shivnath) lie on it.'],
    ['पैरी और सोंढूर: सोंढूर ओडिशा के नवरंगपुर से आकर पैरी में मिलती है; सोंढूर परियोजना (धमतरी) विश्व बैंक की मदद से। दूध नदी मलाजकुंडम (कांकेर) से।', 'Pairi and Sondhur: the Sondhur comes from Nabarangpur, Odisha and joins the Pairi; the Sondhur project (Dhamtari) was built with World Bank help. The Doodh river rises at Malajkundam (Kanker).'],
    ['सिलयारी पर मुरुमसिल्ली जलाशय (धमतरी, 1923) — एशिया का पहला साइफन स्पिलवे वाला बांध।', 'The Murumsilli reservoir (Dhamtari, 1923) on the Silyari — Asia’s first dam with a siphon spillway.'],
  ] },
  { t: 'महानदी की उत्तरी सहायक नदियाँ', te: 'Northern tributaries of the Mahanadi', pts: [
    ['हसदेव: सोनहत पठार/देवगढ़ पहाड़ी (कोरिया) से; लगभग 176 किमी; सबसे लंबी सहायक गेज; सिलादेही (जांजगीर-चांपा) के पास महानदी में; हसदेव-बांगो (मिनीमाता) परियोजना; अमृतधारा जलप्रपात।', 'Hasdeo: from the Sonhat plateau / Devgarh hill (Koriya); about 176 km; longest tributary Gej; meets the Mahanadi near Siladehi (Janjgir-Champa); Hasdeo-Bango (Minimata) project; Amritdhara falls.'],
    ['मांड: मैनपाट से; चंद्रपुर (सक्ती) में महानदी-मांड-लात का संगम — चंद्रहासिनी देवी मंदिर; घाटी में कोयला।', 'Mand: from Mainpat; the Mahanadi, Mand and Lat meet at Chandrapur (Sakti) — Chandrahasini temple; coal in its valley.'],
    ['ईब: खुरजा पहाड़ी/रानी झूला (जशपुर) से; संबलपुर (ओडिशा) के पास महानदी में; रेत में सोने के कण।', 'Ib: from Khurja hill / Rani Jhula (Jashpur); joins the Mahanadi near Sambalpur (Odisha); gold particles in its sand.'],
    ['केलो — रायगढ़ की जीवन रेखा; जोंक ओडिशा के सोनबेरा पठार से आकर शिवरीनारायण के पास महानदी में।', 'Kelo — lifeline of Raigarh; the Jonk comes from the Sonabera plateau in Odisha and joins the Mahanadi near Shivrinarayan.'],
  ] },
  { t: 'गोदावरी तंत्र की नदियाँ', te: 'Rivers of the Godavari system', pts: [
    ['इंद्रावती: ओडिशा के कालाहांडी (मुंगेर पर्वत) से; बस्तर से प्रवेश; पश्चिम की ओर बहकर भद्रकाली (बीजापुर) के पास गोदावरी में; "बस्तर की जीवन रेखा"; चित्रकोट जलप्रपात; प्राचीन नाम मंदाकिनी।', 'Indravati: from Kalahandi, Odisha (Munger hill); enters through Bastar; flows west into the Godavari near Bhadrakali (Bijapur); “lifeline of Bastar”; Chitrakot falls; old name Mandakini.'],
    ['इंद्रावती के तट पर: जगदलपुर, बारसूर, भोपालपट्टनम। सबसे बड़ी सहायक कोटरी (प्राचीन नाम परलकोट), राजहरा पहाड़ी से।', 'On the Indravati: Jagdalpur, Barsur, Bhopalpatnam. Its biggest tributary is the Kotri (old name Paralkot), rising in the Rajhara hills.'],
    ['शबरी: ओडिशा के कोरापुट से; सुकमा में; कोंटा में शबरी-सिलेरू संगम; प्राचीन नाम कोलाब; राज्य की एकमात्र नदी जिसमें जल परिवहन (कोंटा से कुनावरम, आंध्र)।', 'Shabari: from Koraput, Odisha; flows through Sukma; meets the Sileru at Konta; old name Kolab; the only river in the state used for water transport (Konta to Kunavaram, AP).'],
    ['शबरी की सहायक कांगेर/मुनगाबहार पर तीरथगढ़ जलप्रपात; कांगेर के भैंसादरहा में मगरमच्छों का प्राकृतिक आवास। शंखिनी-डंकिनी संगम पर दंतेवाड़ा।', 'Tirathgarh falls lie on the Kanger/Mungabahar, tributaries of the Shabari; Bhainsadarha on the Kanger is a natural home of crocodiles. Dantewada sits where the Shankhini and Dankini meet.'],
    ['तेलीन घाटी गोदावरी और महानदी तंत्र को अलग करती है; गोदावरी पर पोलावरम बांध को लेकर छत्तीसगढ़-तेलंगाना-आंध्र में विवाद।', 'The Telin valley separates the Godavari and Mahanadi systems; the Polavaram dam on the Godavari is disputed between Chhattisgarh, Telangana and Andhra.'],
  ] },
  { t: 'सोन-गंगा तंत्र की नदियाँ', te: 'Rivers of the Son-Ganga system', pts: [
    ['रिहंद: मतिरिंगा पहाड़ी (अम्बिकापुर) से; सरगुजा की जीवन रेखा; प्राचीन नाम रेणुका/रेण्ड/रेहर; उत्तरप्रदेश के मिर्जापुर में इस पर गोविंद बल्लभ पंत सागर।', 'Rihand: from Matiringa hill (Ambikapur); lifeline of Surguja; old names Renuka/Rend/Rehar; the Govind Ballabh Pant Sagar is on it in Mirzapur, UP.'],
    ['बनास: मांझाटोली पहाड़ी (भरतपुर तहसील) से, सोन में मिलती है। गोपद, कन्हार भी इसी तंत्र की नदियाँ।', 'Banas: from Manjhatoli hill (Bharatpur tehsil), joins the Son. The Gopad and Kanhar also belong to this system.'],
    ['संगम: कन्हार-गलफुला-सूर्या — डीपाडीह (बलरामपुर); बनास-गोपद-नेउर — भंवरसेन (कोरिया)।', 'Confluences: Kanhar-Galphula-Surya — Dipadih (Balrampur); Banas-Gopad-Neur — Bhanwarsen (Koriya).'],
  ] },
  { t: 'संगम और तट पर बसे स्थान', te: 'Confluences and riverside places', pts: [
    ['त्रिवेणी संगम: महानदी-पैरी-सोंढूर — राजिम; महानदी-शिवनाथ-जोंक — शिवरीनारायण; महानदी-मांड-लात — चंद्रपुर; आमनेर-मुस्का-पिपरिया — खैरागढ़; कोटरी-निबरा-गुडरा — परलकोट (कांकेर)।', 'Three-river confluences: Mahanadi-Pairi-Sondhur — Rajim; Mahanadi-Shivnath-Jonk — Shivrinarayan; Mahanadi-Mand-Lat — Chandrapur; Amner-Muska-Pipariya — Khairagarh; Kotri-Nibra-Gudra — Paralkot (Kanker).'],
    ['दो नदियों के संगम: अरपा-शिवनाथ — मानिकचौरी; महानदी-हसदेव — सिलादेही/केरा; शिवनाथ-खारून — सोमनाथ।', 'Two-river confluences: Arpa-Shivnath — Manikchauri; Mahanadi-Hasdeo — Siladehi/Kera; Shivnath-Kharun — Somnath.'],
    ['तट पर मंदिर: गंधेश्वर (सिरपुर), कुलेश्वर (राजिम), चंद्रहासिनी (चंद्रपुर) — महानदी; हटकेश्वर महादेव (महादेवघाट) — खारून; सर्वमंगला (कोरबा) — हसदेव; देवरानी-जेठानी (ताला) — मनियारी।', 'Riverside temples: Gandheshwar (Sirpur), Kuleshwar (Rajim), Chandrahasini (Chandrapur) — Mahanadi; Hatkeshwar Mahadev (Mahadevghat) — Kharun; Sarvamangla (Korba) — Hasdeo; Devrani-Jethani (Tala) — Maniyari.'],
    ['जल विभाजक: केशकाल घाटी (महानदी-इंद्रावती), तेलीन घाटी (गोदावरी-महानदी), मैकल श्रेणी (शिवनाथ-वैनगंगा और महानदी-नर्मदा), देवगढ़ पहाड़ी, कैमूर श्रेणी (सोन-महानदी)।', 'Watersheds: Keshkal valley (Mahanadi-Indravati), Telin valley (Godavari-Mahanadi), Maikal range (Shivnath-Wainganga and Mahanadi-Narmada), Devgarh hill, Kaimur range (Son-Mahanadi).'],
  ] },
]

export const FALLS: Topic[] = [
  { t: 'प्रमुख जलप्रपात', te: 'Major waterfalls', pts: [
    ['चित्रकोट (बस्तर): इंद्रावती नदी पर; भारत का सबसे चौड़ा और राज्य का सबसे बड़ा जलप्रपात — "भारत का नियाग्रा"; बारिश में लालिमा लिए, गर्मी की चाँदनी में सफेद।', 'Chitrakot (Bastar): on the Indravati; the widest in India and the largest in the state — “Niagara of India”; reddish in the rains, white on summer moonlit nights.'],
    ['तीरथगढ़ (बस्तर): कांगेर घाटी में मुनगाबहार नदी पर; राज्य का सबसे ऊँचा जलप्रपात (लगभग 300 फीट)।', 'Tirathgarh (Bastar): on the Mungabahar in the Kanger valley; the highest waterfall in the state (about 300 ft).'],
    ['तामड़ाघूमर (बस्तर) — "मिनी नियाग्रा"; मेंदरी घूमर और कांगेरधारा भी बस्तर में। सातधारा (बीजापुर) इंद्रावती पर।', 'Tamdaghoomar (Bastar) — “mini Niagara”; Mendri Ghoomar and Kangerdhara are also in Bastar. Satdhara (Bijapur) is on the Indravati.'],
    ['सुकमा: रानीदरहा और गुप्तेश्वर — दोनों शबरी पर। कांकेर: मलाजकुंडम (दूध नदी), चर्रे-मर्रे (अंतागढ़)। कोंडागांव: मुत्तेखड़का (केशकाल घाट)। नारायणपुर: खुरसेल।', 'Sukma: Ranidarha and Gupteshwar — both on the Shabari. Kanker: Malajkundam (Doodh river), Charre-Marre (Antagarh). Kondagaon: Muttekhadka (Keshkal ghat). Narayanpur: Khursel.'],
  ] },
  { t: 'उत्तर और मध्य छत्तीसगढ़ के जलप्रपात', te: 'Waterfalls of north and central Chhattisgarh', pts: [
    ['कोरिया क्षेत्र: अमृतधारा और गवरघाट — हसदेव पर; रामदहा — बनास पर; अकुरीनाला — "कोरिया का एयरकंडीशनर"।', 'Koriya area: Amritdhara and Gavarghat — on the Hasdeo; Ramdaha — on the Banas; Akurinala — the “air-conditioner of Koriya”.'],
    ['सरगुजा: सरभंजा (मांड नदी, मैनपाट), टाइगर प्वाइंट (मैनपाट), फिश प्वाइंट। जशपुर: रानीदाह, गुल्लू और बेने (ईब नदी), राजपुरी।', 'Surguja: Sarbhanja (Mand river, Mainpat), Tiger Point (Mainpat), Fish Point. Jashpur: Ranidah, Gullu and Bene (Ib river), Rajpuri.'],
    ['बलरामपुर: पवई, कोठली (कन्हार नदी)। सूरजपुर: रक्सगंडा (रिहंद नदी), कुंदरूघाघ।', 'Balrampur: Pavai, Kothli (Kanhar river). Surajpur: Raksganda (Rihand river), Kundrughagh.'],
    ['कोरबा: देवपहरी (चोरनई नदी), केंदई; महासमुंद: सातदेवधारा (बलमदेही नदी); गरियाबंद: गोदना; कबीरधाम: रानीदहरा (भोरमदेव क्षेत्र); बालोद: सियादेवी।', 'Korba: Devpahri (Chornai river), Kendai; Mahasamund: Satdevdhara (Balamdehi river); Gariaband: Godna; Kabirdham: Ranidahra (Bhoramdeo area); Balod: Siyadevi.'],
  ] },
  { t: 'मिलते-जुलते नाम — भ्रम से बचें', te: 'Similar names — avoid mix-ups', pts: [
    ['रानीदरहा — सुकमा; रानीदाह — जशपुर; रानीदहरा — कबीरधाम।', 'Ranidarha — Sukma; Ranidah — Jashpur; Ranidahra — Kabirdham.'],
    ['सातधारा — बीजापुर; सातदेवधारा — महासमुंद। पवईरानी — धमतरी; पवई — बलरामपुर।', 'Satdhara — Bijapur; Satdevdhara — Mahasamund. Pavairani — Dhamtari; Pavai — Balrampur.'],
    ['औराझरिया — बलरामपुर; औरापानी — बिलासपुर; आमाझरिया — बलौदाबाजार; आमाखोल — गरियाबंद।', 'Aurajhariya — Balrampur; Aurapani — Bilaspur; Amajhariya — Balodabazar; Amakhol — Gariaband.'],
  ] },
]

export const DAMS: Topic[] = [
  { t: 'पहली और पुरानी परियोजनाएँ', te: 'The first and oldest projects', pts: [
    ['रुद्री पिक-अप वियर (धमतरी, 1912–15): महानदी पर राज्य का पहला बांध; नया नाम डॉ. खूबचंद बघेल बैराज।', 'Rudri pick-up weir (Dhamtari, 1912–15): the state’s first dam, on the Mahanadi; now named Dr. Khubchand Baghel barrage.'],
    ['तांदुला (बालोद, 1913): तांदुला नदी पर पहली सिंचाई परियोजना; शिवनाथ-खारून दोआब सींचती है।', 'Tandula (Balod, 1913): the first irrigation project, on the Tandula river; irrigates the Shivnath-Kharun doab.'],
    ['मुरुमसिल्ली (धमतरी, 1923): सिलयारी नदी पर, एशिया का पहला साइफन बांध; मिट्टी भरा तटबंध; 2009 से नाम बाबू छोटेलाल श्रीवास्तव जलाशय।', 'Murumsilli (Dhamtari, 1923): on the Silyari, Asia’s first siphon dam; an earth-fill embankment; named Babu Chhotelal Shrivastava reservoir since 2009.'],
    ['दुधावा (कांकेर, 1965): आज़ादी के बाद राज्य का पहला जलाशय; बस्तर क्षेत्र का सबसे ऊँचा बांध।', 'Dudhawa (Kanker, 1965): the state’s first reservoir built after independence; the tallest dam in the Bastar region.'],
    ['खूंटाघाट/संजय गांधी जलाशय (बिलासपुर) — खारंग नदी पर; खुड़िया/राजीव गांधी जलाशय (मुंगेली) — मनियारी पर; भैंसाझार बैराज (कोटा के पास) — अरपा पर।', 'Khuntaghat/Sanjay Gandhi reservoir (Bilaspur) — on the Kharang; Khudia/Rajiv Gandhi reservoir (Mungeli) — on the Maniyari; Bhainsajhar barrage (near Kota) — on the Arpa.'],
  ] },
  { t: 'हसदेव बांगो (मिनीमाता) परियोजना', te: 'Hasdeo Bango (Minimata) project', pts: [
    ['कोरबा में हसदेव नदी पर; राज्य की पहली बहुउद्देशीय परियोजना; 1990 से मिनीमाता के नाम पर।', 'On the Hasdeo in Korba; the state’s first multipurpose project; named after Minimata since 1990.'],
    ['काम 1967 में शुरू, 2011 तक पूरा; ऊँचाई 87 मीटर — राज्य का सबसे ऊँचा बांध।', 'Work began in 1967 and finished by 2011; 87 m high — the tallest dam in the state.'],
    ['1994 से 120 मेगावाट (40 × 3) बिजली — राज्य की पहली और सबसे बड़ी जलविद्युत परियोजना।', '120 MW (40 × 3) of power since 1994 — the state’s first and largest hydro-power project.'],
    ['कोरबा, जांजगीर-चांपा, सक्ती और रायगढ़ के लगभग 900+ गाँवों को सिंचाई।', 'Irrigates roughly 900+ villages in Korba, Janjgir-Champa, Sakti and Raigarh.'],
  ] },
  { t: 'अन्य परियोजनाएँ और बैराज', te: 'Other projects and barrages', pts: [
    ['महानदी परियोजना (धमतरी) — राज्य की सबसे बड़ी सिंचाई परियोजना; गंगरेल (रविशंकर सागर) इसका मुख्य बांध।', 'Mahanadi project (Dhamtari) — the state’s largest irrigation project; Gangrel (Ravishankar Sagar) is its main dam.'],
    ['सिकासार (गरियाबंद) — पैरी पर; जोंक व्यपवर्तन (महासमुंद); कोडार/शहीद वीर नारायण सिंह (महासमुंद); केलो (रायगढ़); मोंगरा बैराज (शिवनाथ)।', 'Sikasar (Gariaband) — on the Pairi; Jonk diversion (Mahasamund); Kodar/Shaheed Veer Narayan Singh (Mahasamund); Kelo (Raigarh); Mongra barrage (Shivnath).'],
    ['महानदी पर बैराज: समोदा (रायपुर), शिवरीनारायण और बसंतपुर (जांजगीर-चांपा), साराडीह, मिरौनी और कलमा (सक्ती)।', 'Barrages on the Mahanadi: Samoda (Raipur), Shivrinarayan and Basantpur (Janjgir-Champa), Saradih, Mironi and Kalma (Sakti).'],
    ['दलपत सागर (जगदलपुर) — राज्य की सबसे बड़ी झील। परलकोट जलाशय — पखांजूर (कांकेर)।', 'Dalpat Sagar (Jagdalpur) — the largest lake in the state. Paralkot reservoir — Pakhanjur (Kanker).'],
    ['सिंचाई का सबसे बड़ा साधन नहरें/जलाशय (लगभग आधा), फिर नलकूप, फिर तालाब।', 'Canals/reservoirs are the biggest source of irrigation (about half), then tube-wells, then ponds.'],
  ] },
]

export const FARM: Topic[] = [
  { t: 'कृषि — एक नज़र', te: 'Farming at a glance', pts: [
    ['राज्य की लगभग 70% आबादी खेती पर निर्भर; किसान परिवारों में लगभग 80% लघु और सीमांत।', 'About 70% of the people depend on farming; roughly 80% of farm families are small or marginal.'],
    ['धान मुख्य फसल — इसीलिए "धान का कटोरा"। मुख्य दलहन चना; मुख्य तिलहन मूंगफली (क्षेत्रफल में राई-सरसों आगे)।', 'Paddy is the main crop — hence the “rice bowl”. The main pulse is gram; the main oilseed is groundnut (rapeseed-mustard leads in area).'],
    ['बोए गए क्षेत्रफल में सबसे आगे महासमुंद, सबसे पीछे नारायणपुर; दो फसली क्षेत्र में राजनांदगांव सबसे आगे, बीजापुर सबसे पीछे।', 'Sown area is highest in Mahasamund and lowest in Narayanpur; double-cropped area is highest in Rajnandgaon and lowest in Bijapur.'],
    ['जोत में सबसे ज़्यादा किसान सीमांत (1 हेक्टेयर से कम) श्रेणी में — लगभग 60%।', 'Most landholders are marginal (under 1 hectare) — about 60%.'],
  ] },
  { t: 'तीन कृषि-जलवायु क्षेत्र', te: 'Three agro-climatic zones', pts: [
    ['उत्तरी पहाड़ी क्षेत्र (सरगुजा संभाग, जशपुर): कोदो-कुटकी, गेहूँ, मूंगफली, सरसों और बागवानी।', 'Northern hills (Surguja division, Jashpur): kodo-kutki, wheat, groundnut, mustard and horticulture.'],
    ['छत्तीसगढ़ का मैदान (रायपुर, दुर्ग, बिलासपुर संभाग + कांकेर का भानुप्रतापपुर-चारामा): राज्य का लगभग आधा क्षेत्र; मिट्टियाँ कन्हार, डोरसा, मटासी, भाठा; धान, सोयाबीन, गेहूँ, अरहर, चना।', 'Chhattisgarh plain (Raipur, Durg, Bilaspur divisions + Bhanupratappur-Charama of Kanker): about half the state; soils kanhar, dorsa, matasi, bhatha; paddy, soybean, wheat, arhar, gram.'],
    ['बस्तर का पठार (बस्तर संभाग के जिले): धान, मक्का, ज्वार, कोदो-कुटकी।', 'Bastar plateau (districts of Bastar division): paddy, maize, jowar, kodo-kutki.'],
  ] },
  { t: 'फसल मौसम और उन्नत किस्में', te: 'Crop seasons and improved varieties', pts: [
    ['खरीफ (जून–अक्टूबर): धान, मक्का, कोदो-कुटकी, अरहर, उड़द, मूंगफली, सोयाबीन। रबी (अक्टूबर–फरवरी/मार्च): गेहूँ, चना, तिवड़ा, अलसी, सरसों — रबी में सबसे ज़्यादा क्षेत्र चने का।', 'Kharif (June–Oct): paddy, maize, kodo-kutki, arhar, urad, groundnut, soybean. Rabi (Oct–Feb/Mar): wheat, gram, lathyrus, linseed, mustard — gram covers the most rabi area.'],
    ['राज्य में विकसित किस्में: गेहूँ — बिलासा, अरपा, रतन, कनिष्क, सुजाता; अरहर — राजीव लोचन; अलसी — दीपिका; तिवड़ा — महातिवड़ा; चना — वैभव; सरसों — छत्तीसगढ़ सरसों; सोयाबीन — इंदिरा सोया-9; आम — इंदिरा, नंदीराज।', 'Varieties developed in the state: wheat — Bilasa, Arpa, Ratan, Kanishk, Sujata; arhar — Rajiv Lochan; linseed — Deepika; lathyrus — Mahatiwda; gram — Vaibhav; mustard — Chhattisgarh Sarson; soybean — Indira Soya-9; mango — Indira, Nandiraj.'],
    ['सुगंधित धान की किस्में जैसे दुबराज, जीराफूल, बादशाहभोग राज्य की पहचान।', 'Aromatic rice varieties such as Dubraj, Jeeraphool and Badshahbhog are the state’s signature.'],
  ] },
  { t: 'बागवानी, पशुपालन और मछली', te: 'Horticulture, livestock and fish', pts: [
    ['बागवानी में क्षेत्र और उत्पादन दोनों का क्रम: सब्ज़ी > फल > मसाला > फूल > औषधीय-सुगंधित फसलें।', 'In horticulture, both area and output rank: vegetables > fruit > spices > flowers > medicinal-aromatic crops.'],
    ['सबसे पुराना पशु बाज़ार रतनपुर (बिलासपुर); सबसे बड़ा पशु बाज़ार भैंसाथान (रायपुर)।', 'The oldest cattle market is Ratanpur (Bilaspur); the biggest is Bhainsathan (Raipur).'],
    ['पूर्ण जैविक जिले: सुकमा, बीजापुर, दंतेवाड़ा, नारायणपुर, गरियाबंद। राज्य का जैविक खेती मिशन 2004 से।', 'Fully organic districts: Sukma, Bijapur, Dantewada, Narayanpur, Gariaband. The state organic farming mission runs since 2004.'],
    ['आदर्श मंडियाँ (5): धमतरी, कवर्धा, कुरूद, मुंगेली, राजनांदगांव। ई-नाम (राष्ट्रीय कृषि बाज़ार) 14 अप्रैल 2016 से; प्रधानमंत्री फसल बीमा 2016 से।', 'Model mandis (5): Dhamtari, Kawardha, Kurud, Mungeli, Rajnandgaon. e-NAM (national farm market) since 14 April 2016; PM crop insurance since 2016.'],
  ] },
]

export const FOREST: Topic[] = [
  { t: 'वनों की स्थिति', te: 'State of forests', pts: [
    ['वन क्षेत्र लगभग 59,800 वर्ग किमी — राज्य के भौगोलिक क्षेत्र का करीब 44%।', 'Forest area is about 59,800 sq km — roughly 44% of the state.'],
    ['वन आवरण में देश में तीसरा स्थान (मध्यप्रदेश और अरुणाचल के बाद) — ISFR 2023 रिपोर्ट के अनुसार।', 'Third in India in forest cover (after Madhya Pradesh and Arunachal) — per the ISFR 2023 report.'],
    ['प्रकार के आधार पर: मिश्रित वन लगभग आधे (सबसे ज़्यादा), साल वन लगभग 40% (दक्षिण-मध्य और सरगुजा), बाकी सागौन वन।', 'By type: mixed forests make up about half (the most), sal about 40% (south-central and Surguja), the rest teak.'],
    ['सबसे बड़ा वन वृत्त बिलासपुर, सबसे छोटा दुर्ग। राज्य वन विकास निगम का मुख्यालय रायपुर। 4 जुलाई 2001 को राज्य "हर्बल स्टेट" घोषित।', 'Largest forest circle: Bilaspur; smallest: Durg. The state forest development corporation is based in Raipur. Declared a “Herbal State” on 4 July 2001.'],
  ] },
  { t: 'लघु वनोपज', te: 'Minor forest produce', pts: [
    ['तेंदूपत्ता — "हरा सोना"; बीड़ी बनाने में; सबसे ज़्यादा बस्तर और सरगुजा में; एक मानक बोरा = 1000 गड्डियाँ (50 पत्ते प्रति गड्डी)।', 'Tendu leaf — “green gold”; used for bidis; most from Bastar and Surguja; one standard bag = 1000 bundles (50 leaves each).'],
    ['लाख: पलाश, बेर, कुसुम पेड़ों से; उत्पादन में छत्तीसगढ़ देश में दूसरे स्थान पर (पहला झारखंड)।', 'Lac: from palash, ber and kusum trees; Chhattisgarh is second in India (Jharkhand first).'],
    ['खैर से कत्था — खैरवार जनजाति इकट्ठा करती है। रतनजोत (जेट्रोफा) से बायोडीज़ल। साल बीज, महुआ, चिरौंजी, हर्रा भी प्रमुख वनोपज।', 'Katha comes from khair — collected by the Khairwar tribe. Ratanjot (jatropha) gives biodiesel. Sal seed, mahua, chironji and harra are also key produce.'],
  ] },
  { t: 'राष्ट्रीय उद्यान (3)', te: 'National parks (3)', pts: [
    ['इंद्रावती (बीजापुर, 1978): राज्य का पहला राष्ट्रीय उद्यान; आकार में दूसरा; वन भैंसा के लिए प्रसिद्ध।', 'Indravati (Bijapur, 1978): the state’s first national park; second largest; known for wild buffalo.'],
    ['गुरु घासीदास (कोरिया-एमसीबी, 1981): सबसे बड़ा; पुराना नाम संजय गांधी राष्ट्रीय उद्यान; बनास, गोपद, नेउर नदियाँ बीच से।', 'Guru Ghasidas (Koriya-MCB, 1981): the largest; old name Sanjay Gandhi National Park; the Banas, Gopad and Neur flow through it.'],
    ['कांगेर घाटी (बस्तर, 1982): सबसे छोटा; कुटुमसर गुफा, तीरथगढ़ जलप्रपात; पहाड़ी मैना।', 'Kanger Valley (Bastar, 1982): the smallest; Kutumsar caves, Tirathgarh falls; hill myna.'],
  ] },
  { t: 'अभयारण्य', te: 'Wildlife sanctuaries', pts: [
    ['सीतानदी (धमतरी, 1974) — सबसे पुराना। तमोर पिंगला (सूरजपुर, 1978) — सबसे बड़ा। बादलखोल (जशपुर, 1975) — सबसे छोटा।', 'Sitanadi (Dhamtari, 1974) — the oldest. Tamor Pingla (Surajpur, 1978) — the largest. Badalkhol (Jashpur, 1975) — the smallest.'],
    ['अचानकमार (मुंगेली, 1975); गोमर्डा (सारंगढ़, 1975) — सोन कुत्ता (जंगली कुत्ता); बारनवापारा (बलौदाबाजार, 1976) — बीच से बलमदेही नदी; सेमरसोत (बलरामपुर, 1978)।', 'Achanakmar (Mungeli, 1975); Gomarda (Sarangarh, 1975) — wild dog; Barnawapara (Balodabazar, 1976) — the Balamdehi flows through; Semarsot (Balrampur, 1978).'],
    ['उदंती (गरियाबंद, 1983) — वन भैंसा और मोर, उदंती नदी पर गोदना जलप्रपात; भैरमगढ़ और पामेड़ (बीजापुर, 1983); भोरमदेव (कबीरधाम, 2001)।', 'Udanti (Gariaband, 1983) — wild buffalo and peacock, Godna falls on the Udanti; Bhairamgarh and Pamed (Bijapur, 1983); Bhoramdeo (Kabirdham, 2001).'],
  ] },
  { t: 'टाइगर रिज़र्व, बायोस्फीयर और विशेष परियोजनाएँ', te: 'Tiger reserves, biosphere and special projects', pts: [
    ['टाइगर रिज़र्व (4): इंद्रावती, उदंती-सीतानदी, अचानकमार (तीनों 2009 में) और गुरु घासीदास–तमोर पिंगला (नवंबर 2024 — राज्य का चौथा, देश का 56वाँ)।', 'Tiger reserves (4): Indravati, Udanti-Sitanadi, Achanakmar (all 2009) and Guru Ghasidas–Tamor Pingla (November 2024 — the state’s fourth, India’s 56th).'],
    ['अचानकमार-अमरकंटक बायोस्फीयर रिज़र्व — 30 मार्च 2005 को अधिसूचित; छत्तीसगढ़ और मध्यप्रदेश में फैला।', 'Achanakmar-Amarkantak Biosphere Reserve — notified on 30 March 2005; spread over Chhattisgarh and Madhya Pradesh.'],
    ['मगरमच्छ संरक्षण: कोटमी सोनार (जांजगीर-चांपा)। जामवंत परियोजना — भालू संरक्षण (मरवाही क्षेत्र)।', 'Crocodile conservation: Kotmi Sonar (Janjgir-Champa). Jamwant project — bear conservation (Marwahi area).'],
    ['गिधवा-परसदा (बेमेतरा) — पक्षी विहार जहाँ राज्य का पहला पक्षी महोत्सव हुआ।', 'Girdhwa-Parsada (Bemetara) — the bird sanctuary where the state’s first bird festival was held.'],
  ], trick: 'सबसे पुराना सीता, सबसे बड़ा तमोर, सबसे छोटा बादल।' },
]

export const MINERALS: Topic[] = [
  { t: 'खनिज — राष्ट्रीय स्थान', te: 'Minerals — national rank', pts: [
    ['कोयला: भंडार में देश में तीसरा (झारखंड, ओडिशा के बाद), उत्पादन में दूसरा (ओडिशा के बाद); खनन SECL (मुख्यालय बिलासपुर, 1985)।', 'Coal: third in reserves (after Jharkhand and Odisha), second in output (after Odisha); mined by SECL (HQ Bilaspur, 1985).'],
    ['लौह अयस्क: भंडार में तीसरा, उत्पादन में दूसरा (ओडिशा के बाद); खनिज राजस्व में सबसे बड़ा हिस्सा; खनन मुख्यतः NMDC।', 'Iron ore: third in reserves, second in output (after Odisha); the biggest share of mineral revenue; mined mainly by NMDC.'],
    ['चूना पत्थर: उत्पादन में तीसरा; सबसे ज़्यादा बलौदाबाजार से — इसलिए वहाँ सीमेंट कारखाने अधिक।', 'Limestone: third in output; most comes from Balodabazar — hence many cement plants there.'],
    ['बॉक्साइट: भंडार में चौथा, उत्पादन में तीसरा; मैनपाट, कवर्धा, बलरामपुर क्षेत्र; BALCO कोरबा में।', 'Bauxite: fourth in reserves, third in output; Mainpat, Kawardha, Balrampur areas; BALCO is at Korba.'],
    ['टिन: देश का एकमात्र टिन उत्पादक राज्य (पहला स्थान); कैसिटेराइट अयस्क, धारवाड़ चट्टानों में — दंतेवाड़ा-सुकमा क्षेत्र।', 'Tin: the only tin-producing state in India (first); cassiterite ore in Dharwar rocks — Dantewada-Sukma area.'],
  ], trick: 'कोयला-लोहा: भंडार 3, उत्पादन 2; टिन में अकेला नंबर 1।' },
  { t: 'खनिज कहाँ मिलते हैं', te: 'Where the minerals are', pts: [
    ['कोयला: कोरबा (गेवरा, कुसमुंडा, दीपका), रायगढ़ (मांड-रायगढ़, गारे-पेलमा), सरगुजा-सूरजपुर (विश्रामपुर, रामकोला), एमसीबी (चिरमिरी, झगराखंड)।', 'Coal: Korba (Gevra, Kusmunda, Dipka), Raigarh (Mand-Raigarh, Gare-Pelma), Surguja-Surajpur (Bishrampur, Ramkola), MCB (Chirmiri, Jhagrakhand).'],
    ['लौह अयस्क: बैलाडीला (दंतेवाड़ा — किरंदुल, बचेली), दल्लीराजहरा (बालोद), रावघाट (नारायणपुर-कांकेर), आरीडोंगरी (कांकेर)।', 'Iron ore: Bailadila (Dantewada — Kirandul, Bacheli), Dalli-Rajhara (Balod), Rowghat (Narayanpur-Kanker), Aridongri (Kanker).'],
    ['हीरा: किम्बरलाइट चट्टान में — गरियाबंद के मैनपुर क्षेत्र (पायलीखंड, बेहराडीह)। सोना: सोनाखान (बलौदाबाजार) और ईब नदी की रेत।', 'Diamond: in kimberlite — Mainpur area of Gariaband (Payalikhand, Behradih). Gold: Sonakhan (Balodabazar) and the sand of the Ib river.'],
    ['फ्लोराइट: चांदीडोंगरी (राजनांदगांव); यूरेनियम: बलरामपुर-सरगुजा क्षेत्र; ग्रेनाइट: बस्तर-कांकेर।', 'Fluorite: Chandidongri (Rajnandgaon); uranium: Balrampur-Surguja area; granite: Bastar-Kanker.'],
    ['रावघाट–जगदलपुर रेल लाइन (लगभग 140 किमी) के लिए बस्तर रेलवे प्रा. लि. (NMDC, SAIL, IRCON, CMDC का संयुक्त उपक्रम)।', 'Bastar Railway Pvt Ltd (a joint venture of NMDC, SAIL, IRCON, CMDC) builds the Rowghat–Jagdalpur line (about 140 km).'],
  ] },
]

export const INDUSTRY: Topic[] = [
  { t: 'पुराने उद्योग', te: 'Early industries', pts: [
    ['बंगाल-नागपुर कॉटन मिल (BNC), राजनांदगांव, 1892 — राज्य का पहला बड़ा उद्योग; पुराना नाम सी.पी. मिल्स।', 'Bengal-Nagpur Cotton Mill (BNC), Rajnandgaon, 1892 — the state’s first big industry; earlier called C.P. Mills.'],
    ['मोहन जूट मिल, रायगढ़ (1935) — राज्य की जूट मिल।', 'Mohan Jute Mill, Raigarh (1935) — the state’s jute mill.'],
  ] },
  { t: 'लोहा-इस्पात और कोयला आधारित उद्योग', te: 'Iron-steel and coal-based industries', pts: [
    ['भिलाई इस्पात संयंत्र (दुर्ग): सोवियत रूस के सहयोग से; समझौता 2 फरवरी 1955; दूसरी पंचवर्षीय योजना में; उत्पादन 1959 से; रेल पटरियों के लिए प्रसिद्ध।', 'Bhilai Steel Plant (Durg): built with Soviet help; agreement 2 Feb 1955; under the Second Five-Year Plan; output since 1959; famous for rails.'],
    ['जिंदल स्टील एंड पावर, रायगढ़ — बड़ी स्पंज आयरन कंपनी; मोनेट इस्पात, भूपदेवपुर (रायगढ़)।', 'Jindal Steel & Power, Raigarh — a major sponge-iron company; Monnet Ispat, Bhupdevpur (Raigarh).'],
    ['बिजली: कोरबा को "ऊर्जा राजधानी" कहते हैं (NTPC कोरबा, CSEB संयंत्र); NTPC सीपत (बिलासपुर) — लगभग 2,980 मेगावाट।', 'Power: Korba is called the “power capital” (NTPC Korba, CSEB plants); NTPC Sipat (Bilaspur) — about 2,980 MW.'],
    ['BALCO (कोरबा) — एल्युमिनियम संयंत्र, बॉक्साइट पर आधारित।', 'BALCO (Korba) — an aluminium plant based on bauxite.'],
  ] },
  { t: 'सीमेंट, कृषि और वन आधारित उद्योग', te: 'Cement, farm and forest-based industries', pts: [
    ['सीमेंट: राज्य के मध्य भाग में चूना पत्थर के कारण — सबसे ज़्यादा कारखाने बलौदाबाजार जिले में; ACC जामुल (दुर्ग) पुराना संयंत्र।', 'Cement: in the central part because of limestone — most plants are in Balodabazar district; ACC Jamul (Durg) is an old plant.'],
    ['शक्कर: भोरमदेव सहकारी शक्कर कारखाना (कवर्धा), मां महामाया (केरता, सूरजपुर)।', 'Sugar: Bhoramdeo cooperative sugar mill (Kawardha), Maa Mahamaya (Kerta, Surajpur).'],
    ['रेशम: बस्तर में टसर, महानदी बेसिन में रैली, सरगुजा में मलबरी और एरी; कोसा वस्त्र के लिए चांपा प्रसिद्ध।', 'Silk: tussar in Bastar, raily in the Mahanadi basin, mulberry and eri in Surguja; Champa is famous for kosa cloth.'],
    ['कत्था उद्योग — अम्बिकापुर (सरगुजा); हथकरघा के लिए जांजगीर-चांपा, रायगढ़ प्रसिद्ध।', 'Katha industry — Ambikapur (Surguja); Janjgir-Champa and Raigarh are known for handlooms.'],
  ] },
  { t: 'औद्योगिक क्षेत्र और SEZ', te: 'Industrial areas and SEZs', pts: [
    ['बड़े औद्योगिक क्षेत्र: सिलतरा और उरला (रायपुर), बोरई (दुर्ग), सिरगिट्टी और तिफरा (बिलासपुर)।', 'Large industrial areas: Siltara and Urla (Raipur), Borai (Durg), Sirgitti and Tifra (Bilaspur).'],
    ['विशेष आर्थिक क्षेत्र: राजनांदगांव — सोलर SEZ; रायपुर — जेम्स एंड ज्वेलरी SEZ।', 'Special economic zones: Rajnandgaon — solar SEZ; Raipur — gems and jewellery SEZ.'],
    ['राज्य निवेश प्रोत्साहन बोर्ड के अध्यक्ष मुख्यमंत्री; राज्य महिला उद्यमिता नीति 2023–28।', 'The state investment promotion board is chaired by the Chief Minister; state women entrepreneurship policy 2023–28.'],
    ['CIPET (प्लास्टिक संस्थान): भनपुरी (रायपुर) और कोरबा; MSME टेक्नोलॉजी सेंटर — बोरई (दुर्ग)।', 'CIPET (plastics institute): Bhanpuri (Raipur) and Korba; MSME Technology Centre — Borai (Durg).'],
  ] },
]

export const BOOK2_TOPICS: Record<string, Topic[]> = {
  'cg.climate': [...SOIL, ...CLIMATE],
  'cg.water': [...RIVERS, ...FALLS, ...DAMS],
  'cg.agri': [...FARM, ...MINERALS],
  'cg.wild': FOREST,
  'cg.industry': INDUSTRY,
}
