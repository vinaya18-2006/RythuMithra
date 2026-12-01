import type { CropCatalogItem, CropId, LanguageCode, LocalizedText, SymptomId } from '../src/types/advisor';

export interface CropDefinition extends CropCatalogItem {
  keywords: string[];
}

export interface SymptomDefinition {
  id: SymptomId;
  labels: LocalizedText;
  keywords: string[];
}

export interface GuidanceEntry {
  summary: LocalizedText;
  possibleCauses: Record<LanguageCode, string[]>;
  safeImmediateSteps: Record<LanguageCode, string[]>;
  whatToObserve: Record<LanguageCode, string[]>;
  whenToSeekExpert: Record<LanguageCode, string[]>;
}

export const KISAN_HELPLINE = '1800-180-1551';

export const EXPERT_DISCLAIMER: LocalizedText = {
  en: 'Preliminary field guidance only — not a confirmed laboratory or veterinary/plant-pathology diagnosis. Please verify with your local Agriculture Extension Officer (AEO), Krishi Vigyan Kendra (KVK), or Kisan Call Centre (1800-180-1551) before applying any crop protection product.',
  te: 'ఇది ప్రాథమిక వ్యవసాయ సూచన మాత్రమే — ఖచ్చితమైన వ్యాధి నిర్ధారణ కాదు. ఏదైనా మందు వాడే ముందు దయచేసి మీ సమీప రైతు భరోసా కేంద్రం (RBK), వ్యవసాయ అధికారి (AEO), కృషి విజ్ఞాన కేంద్రం (KVK) లేదా కిసాన్ కాల్ సెంటర్ (1800-180-1551) వారిని సంప్రదించండి.',
  hi: 'यह केवल प्रारंभिक कृषि मार्गदर्शन है — प्रयोगशाला या विशेषज्ञ द्वारा प्रमाणित रोग निदान नहीं है। किसी भी दवा या उपचार से पहले अपने नजदीकी कृषि अधिकारी, कृषि विज्ञान केंद्र (KVK) या किसान कॉल सेंटर (1800-180-1551) से सलाह अवश्य लें।',
};

export const CHEMICAL_SAFETY_NOTE: LocalizedText = {
  en: 'Safety note: RythuMitra AI intentionally avoids recommending chemical pesticide dosages or unverified sprays. Always consult a licensed local agronomist for chemical treatments and follow label safety rules.',
  te: 'భద్రతా సూచన: RythuMitra AI రసాయన పురుగుమందుల మోతాదులను సూచించదు. రసాయన పిచికారీ అవసరమైతే స్థానిక వ్యవసాయ అధికారి సలహా మరియు భద్రతా సూచనలను మాత్రమే పాటించండి.',
  hi: 'सुरक्षा सूचना: RythuMitra AI रासायनिक कीटनाशकों की खुराक या बिना जांच किए छिड़काव की सलाह नहीं देता। किसी भी रासायनिक उपचार के लिए प्रमाणित कृषि विशेषज्ञ की सलाह ही मानें।',
};

export const CROP_CATALOG: CropDefinition[] = [
  {
    id: 'tomato',
    names: { en: 'Tomato', te: 'టమాటా', hi: 'टमाटर' },
    season: {
      en: 'Kharif, Rabi & Summer',
      te: 'ఖరీఫ్, రబీ & వేసవి',
      hi: 'खरीफ, रबी और गर्मी',
    },
    commonSymptoms: ['yellow_leaves', 'leaf_curl', 'leaf_spots', 'wilting', 'flower_fruit_drop'],
    quickTip: {
      en: 'Ensure raised-bed drainage, morning irrigation at the root zone, and regular inspection under lower leaves.',
      te: 'నీరు నిలవకుండా బోదెలు ఏర్పాటు చేయండి, ఉదయం వేళ వేర్ల వద్ద మాత్రమే నీరు పెట్టి ఆకుల కింది భాగాన్ని తరచుగా పరిశీలించండి.',
      hi: 'खेत में जल निकासी सही रखें, सुबह के समय जड़ों के पास सिंचाई करें और निचली पत्तियों के नीचे नियमित जांच करें।',
    },
    samplePrompt: {
      en: 'My tomato plant leaves are turning yellow.',
      te: 'Naa tomato chetla aakulu pasupu rangulo maarutunnayi.',
      hi: 'Mere tamatar ke paudhe ki pattiyan peeli pad rahi hain.',
    },
    keywords: [
      'tomato', 'tomatoes', 'tamata', 'tamatar', 'tamatam', 'tomoto',
      'టమాటా', 'టమాట', 'టొమాటో', 'టొమాటా',
      'टमाटर', 'टमाटरों',
    ],
  },
  {
    id: 'paddy',
    names: { en: 'Paddy (Rice)', te: 'వరి', hi: 'धान' },
    season: {
      en: 'Kharif & Rabi',
      te: 'ఖరీఫ్ & రబీ',
      hi: 'खरीफ और रबी',
    },
    commonSymptoms: ['yellow_leaves', 'leaf_spots', 'pests_worms', 'root_stem_rot'],
    quickTip: {
      en: 'Maintain shallow standing water (2–3 cm) during vegetative stages and keep bunds free of grassy weeds.',
      te: 'పంట పెరుగుదల దశలో 2–3 సెం.మీ. పలుచని నీటిని మాత్రమే ఉంచండి మరియు గట్లపై కలుపు లేకుండా చూడండి.',
      hi: 'बढ़वार की अवस्था में खेत में हल्का पानी (2–3 सेमी) रखें और मेड़ों को खरपतवार से साफ रखें।',
    },
    samplePrompt: {
      en: 'Brown spots are appearing on my paddy crop leaves.',
      te: 'నా వరి పంట ఆకులపై గోధుమ రంగు మచ్చలు వస్తున్నాయి.',
      hi: 'मेरे धान की पत्तियों पर भूरे धब्बे दिख रहे हैं।',
    },
    keywords: [
      'paddy', 'rice', 'vari', 'dhanyam', 'dhaan', 'dhan', 'chawal', 'vaddy',
      'వరి', 'ధాన్యం', 'వరిపంట',
      'धान', 'चावल', 'धान की फसल',
    ],
  },
  {
    id: 'cotton',
    names: { en: 'Cotton', te: 'పత్తి', hi: 'कपास' },
    season: {
      en: 'Kharif',
      te: 'ఖరీఫ్',
      hi: 'खरीफ',
    },
    commonSymptoms: ['leaf_curl', 'pests_worms', 'yellow_leaves', 'flower_fruit_drop'],
    quickTip: {
      en: 'Monitor undersides of tender leaves early morning for sucking insects and check square/boll shedding weekly.',
      te: 'ఉదయం వేళ లేత ఆకుల అడుగు భాగాన్ని రసం పీల్చే పురుగుల కోసం గమనించండి మరియు పూత, కాయ రాలడాన్ని వారానికి ఒకసారి పరిశీలించండి.',
      hi: 'सुबह के समय नई पत्तियों के नीचे रस चूसने वाले कीटों की जांच करें और हर सप्ताह फूल व टिंडे गिरने पर नजर रखें।',
    },
    samplePrompt: {
      en: 'Leaves on my cotton plants are curling and insects are visible.',
      te: 'నా పత్తి చెట్ల ఆకులు ముడత పడుతున్నాయి మరియు చిన్న పురుగులు కనిపిస్తున్నాయి.',
      hi: 'मेरी कपास की पत्तियां मुड़ रही हैं और छोटे कीड़े दिख रहे हैं।',
    },
    keywords: [
      'cotton', 'patti', 'patthi', 'kapas', 'kapaas', 'narma', 'rui',
      'పత్తి', 'పత్తిపంట',
      'कपास', 'नरमा', 'रुई',
    ],
  },
  {
    id: 'chilli',
    names: { en: 'Chilli', te: 'మిరప', hi: 'मिर्च' },
    season: {
      en: 'Kharif & Rabi',
      te: 'ఖరీఫ్ & రబీ',
      hi: 'खरीफ और रबी',
    },
    commonSymptoms: ['leaf_curl', 'flower_fruit_drop', 'leaf_spots', 'wilting'],
    quickTip: {
      en: 'Avoid waterlogging around stems and inspect young shoot tips for upward or downward curling.',
      te: 'మొక్క మొదలు వద్ద నీరు నిలవకుండా జాగ్రత్త పడండి మరియు లేత చిగుర్లు పైకి లేదా కిందికి ముడుచుకుంటున్నాయో చూడండి.',
      hi: 'पौधे के तने के पास पानी जमा न होने दें और नई कोपलों के ऊपर या नीचे मुड़ने पर ध्यान दें।',
    },
    samplePrompt: {
      en: 'My chilli plant leaves are curling and flowers are dropping.',
      te: 'నా మిరప మొక్కల ఆకులు ముడత పడి పూత రాలుతోంది.',
      hi: 'मेरे मिर्च के पौधे की पत्तियां मुड़ रही हैं और फूल गिर रहे हैं।',
    },
    keywords: [
      'chilli', 'chili', 'chilly', 'pepper', 'mirapa', 'mirchi', 'mirch', 'mirapakaya',
      'మిరప', 'మిర్చి', 'మిరపకాయ',
      'मिर्च', 'मिर्ची', 'हरी मिर्च', 'लाल मिर्च',
    ],
  },
  {
    id: 'groundnut',
    names: { en: 'Groundnut', te: 'వేరుశనగ', hi: 'मूंगफली' },
    season: {
      en: 'Kharif & Rabi',
      te: 'ఖరీఫ్ & రబీ',
      hi: 'खरीफ और रबी',
    },
    commonSymptoms: ['leaf_spots', 'yellow_leaves', 'root_stem_rot'],
    quickTip: {
      en: 'Keep inter-rows well aerated and inspect lower leaves after humid or rainy spells for circular spots.',
      te: 'వరుసల మధ్య గాలి ఆడేలా చూసుకోండి మరియు వర్షం లేదా తేమ ఎక్కువగా ఉన్నప్పుడు కింది ఆకులపై గుండ్రని మచ్చలు ఉన్నాయో పరిశీలించండి.',
      hi: 'कतारों के बीच हवा का बहाव बनाए रखें और बारिश या नमी के बाद निचली पत्तियों पर गोल धब्बों की जांच करें।',
    },
    samplePrompt: {
      en: 'Dark spots are showing on my groundnut leaves.',
      te: 'నా వేరుశనగ ఆకులపై నల్ల మచ్చలు వస్తున్నాయి.',
      hi: 'मेरी मूंगफली की पत्तियों पर काले धब्बे दिख रहे हैं।',
    },
    keywords: [
      'groundnut', 'peanut', 'verusenaga', 'palli', 'moongfali', 'mungfali',
      'వేరుశనగ', 'పల్లీ', 'శనగకాయ',
      'मूंगफली', 'मुंगफली',
    ],
  },
  {
    id: 'maize',
    names: { en: 'Maize (Corn)', te: 'మొక్కజొన్న', hi: 'मक्का' },
    season: {
      en: 'Kharif & Rabi',
      te: 'ఖరీఫ్ & రబీ',
      hi: 'खरीफ और रबी',
    },
    commonSymptoms: ['pests_worms', 'yellow_leaves', 'wilting'],
    quickTip: {
      en: 'Check central leaf whorls early morning for ragged feeding holes or frass and ensure timely drainage.',
      te: 'ఉదయం వేళ మొక్క మధ్య సుడిలో ఆకులు కొరికిన రంధ్రాలు ఉన్నాయో పరిశీలించి, అధిక నీటిని బయటకు పంపండి.',
      hi: 'सुबह पौधे की बीच की गोभ में पत्तियों के कटे होने या छेद की जांच करें और अतिरिक्त पानी निकाल दें।',
    },
    samplePrompt: {
      en: 'Worms are making holes inside my maize leaves.',
      te: 'నా మొక్కజొన్న ఆకులలో పురుగులు రంధ్రాలు చేస్తున్నాయి.',
      hi: 'मेरे मक्का की पत्तियों में कीड़े छेद कर रहे हैं।',
    },
    keywords: [
      'maize', 'corn', 'mokkajonna', 'jonna', 'makka', 'bhutta',
      'మొక్కజొన్న', 'జొన్న',
      'मक्का', 'भुट्टा',
    ],
  },
  {
    id: 'banana',
    names: { en: 'Banana', te: 'అరటి', hi: 'केला' },
    season: {
      en: 'Year-round',
      te: 'సంవత్సరం పొడవునా',
      hi: 'साल भर',
    },
    commonSymptoms: ['yellow_leaves', 'wilting', 'leaf_spots'],
    quickTip: {
      en: 'Remove dried outer leaves with clean tools, maintain steady moisture without stagnation, and check soil drainage.',
      te: 'శుభ్రమైన కత్తితో ఎండిన పాత ఆకులను తొలగించండి, నీరు నిలవకుండా తేమను సమానంగా ఉంచండి.',
      hi: 'साफ औजार से सूखी पुरानी पत्तियां हटाएं और जलभराव से बचाते हुए संतुलित नमी रखें।',
    },
    samplePrompt: {
      en: 'My banana leaves are yellowing from the edges.',
      te: 'నా అరటి చెట్ల ఆకులు అంచుల నుండి పసుపు రంగులోకి మారుతున్నాయి.',
      hi: 'मेरे केले के पत्तों के किनारे पीले पड़ रहे हैं।',
    },
    keywords: [
      'banana', 'arati', 'kela', 'kele',
      'అరటి', 'అరటిపంట',
      'केला', 'केले',
    ],
  },
  {
    id: 'wheat',
    names: { en: 'Wheat', te: 'గోధుమ', hi: 'गेहूँ' },
    season: {
      en: 'Rabi',
      te: 'రబీ',
      hi: 'रबी',
    },
    commonSymptoms: ['yellow_leaves', 'leaf_spots', 'wilting'],
    quickTip: {
      en: 'Inspect leaves during cool humid mornings for yellow/orange powdery streaks and avoid excess irrigation.',
      te: 'చల్లని తేమతో కూడిన ఉదయాలలో ఆకులపై పసుపు లేదా నారింజ చారలు ఉన్నాయో పరిశీలించి, అధిక నీటిని నివారించండి.',
      hi: 'ठंडी व नम सुबह में पत्तियों पर पीली या नारंगी धारियों की जांच करें और अधिक सिंचाई से बचें।',
    },
    samplePrompt: {
      en: 'Yellow patches are spreading in my wheat field.',
      te: 'నా గోధుమ పొలంలో ఆకులు పసుపుగా మారుతున్నాయి.',
      hi: 'मेरे गेहूँ के खेत में पत्तियां पीली पड़ रही हैं।',
    },
    keywords: [
      'wheat', 'godhuma', 'gehun', 'gehu', 'kanak',
      'గోధుమ', 'గోధుమలు',
      'गेहूँ', 'गेहूं', 'गेंहू',
    ],
  },
];

export const SYMPTOM_CATALOG: SymptomDefinition[] = [
  {
    id: 'yellow_leaves',
    labels: {
      en: 'Yellowing leaves',
      te: 'ఆకులు పసుపు రంగులోకి మారడం',
      hi: 'पत्तियों का पीला पड़ना',
    },
    keywords: [
      'yellow', 'yellowing', 'yellowish', 'pale', 'chlorosis',
      'pasupu', 'pasupuga', 'pachaga', 'rangulo', 'aakulu pasupu', 'akulu pasupu',
      'పసుపు', 'పసుపు రంగు', 'పసుపుగా', 'పాలిపోవడం',
      'peela', 'peeli', 'pila', 'pili', 'peele', 'पीला', 'पीली', 'पीले', 'पीलापन',
    ],
  },
  {
    id: 'leaf_curl',
    labels: {
      en: 'Leaf curling / crinkling',
      te: 'ఆకు ముడత',
      hi: 'पत्ती का मुड़ना / मरोड़िया',
    },
    keywords: [
      'curl', 'curling', 'curled', 'crinkle', 'twisted', 'shrunk', 'cupping',
      'mudatha', 'mudata', 'muduchukoni', 'muduchukuntunnayi', 'aaku mudatha',
      'ముడత', 'ముడుచుకు', 'ఆకు ముడత', 'ముడుత',
      'mudna', 'mud rahi', 'mudi', 'marodiya', 'sikud', 'मुड़', 'मुड़ना', 'मरोड़िया', 'सिकुड़',
    ],
  },
  {
    id: 'leaf_spots',
    labels: {
      en: 'Spots or patches on leaves',
      te: 'ఆకులపై మచ్చలు',
      hi: 'पत्तियों पर धब्बे',
    },
    keywords: [
      'spot', 'spots', 'patch', 'patches', 'blight', 'lesion', 'brown spot', 'black spot', 'rust', 'powder',
      'machalu', 'macha', 'nalla machalu', 'godhuma machalu', 'chukkalu',
      'మచ్చలు', 'మచ్చ', 'నల్ల మచ్చలు', 'గోధుమ రంగు మచ్చలు', 'చుక్కలు',
      'dhabbe', 'dhabba', 'daag', 'bhure dhabbe', 'kale dhabbe', 'धब्बे', 'धब्बा', 'दाग',
    ],
  },
  {
    id: 'wilting',
    labels: {
      en: 'Wilting or drooping plants',
      te: 'మొక్కలు వాడిపోవడం',
      hi: 'पौधों का मुरझाना / सूखना',
    },
    keywords: [
      'wilt', 'wilting', 'droop', 'drooping', 'dry', 'drying', 'dying', 'sagging',
      'vadipovadam', 'vadipotunnayi', 'endipovadam', 'endipotunnayi', 'vaadi',
      'వాడిపో', 'వాడిపోతున్నాయి', 'ఎండిపో', 'ఎండిపోతున్నాయి',
      'murjha', 'murjhana', 'sookh', 'sukh', 'मुरझा', 'सूख',
    ],
  },
  {
    id: 'pests_worms',
    labels: {
      en: 'Insects, worms, or leaf holes',
      te: 'పురుగులు లేదా ఆకులలో రంధ్రాలు',
      hi: 'कीड़े या पत्तियों में छेद',
    },
    keywords: [
      'pest', 'pests', 'insect', 'insects', 'worm', 'worms', 'caterpillar', 'bug', 'bugs', 'holes', 'eaten', 'borer', 'whitefly', 'aphid', 'thrips', 'mite',
      'purugu', 'purugulu', 'randhralu', 'korikina', 'tella doma', 'doma',
      'పురుగు', 'పురుగులు', 'రంధ్రాలు', 'తెల్ల దోమ', 'దోమ', 'కాయ తొలుచు',
      'keeda', 'keede', 'kida', 'kide', 'sundi', 'ched', 'chhed', 'safed makkhi', 'कीड़ा', 'कीड़े', 'सुंडी', 'छेद', 'सफेद मक्खी',
    ],
  },
  {
    id: 'flower_fruit_drop',
    labels: {
      en: 'Flower or fruit drop',
      te: 'పూత లేదా కాయ రాలడం',
      hi: 'फूल या फल गिरना',
    },
    keywords: [
      'flower drop', 'fruit drop', 'falling', 'shedding', 'dropping', 'flowers falling', 'boll drop',
      'pootha', 'putha', 'raladam', 'ralutondi', 'ralipotunnayi', 'kaya raladam',
      'పూత', 'రాలడం', 'రాలుతోంది', 'రాలిపోతున్నాయి', 'కాయ రాలడం',
      'phool gir', 'fal gir', 'jhad', 'jhadna', 'फूल गिर', 'फल गिर', 'झड़',
    ],
  },
  {
    id: 'root_stem_rot',
    labels: {
      en: 'Root or stem rotting / waterlogging',
      te: 'వేరు లేదా కాండం కుళ్ళు',
      hi: 'जड़ या तना सड़ना',
    },
    keywords: [
      'rot', 'rotting', 'root rot', 'stem rot', 'waterlog', 'waterlogging', 'soggy', 'collar rot',
      'kullu', 'veru kullu', 'kandam kullu', 'neeru nilava',
      'కుళ్ళు', 'వేరు కుళ్ళు', 'కాండం కుళ్ళు', 'కుళ్ళిపో',
      'sadna', 'sad rahi', 'jad sad', 'tana sad', 'galna', 'सड़', 'गलन', 'जड़ सड़',
    ],
  },
];

export const SYMPTOM_GUIDANCE: Record<SymptomId, GuidanceEntry> = {
  yellow_leaves: {
    summary: {
      en: 'Yellowing leaves commonly point to moisture stress, root drainage issues, nutrient imbalance, or early pest/leaf stress. Starting with gentle field checks helps narrow down the cause safely.',
      te: 'ఆకులు పసుపు రంగులోకి మారడం సాధారణంగా నీటి తేమలో మార్పులు, నీరు నిలవడం, పోషకాల లోపం లేదా ప్రారంభ దశ ఆకు ఒత్తిడి వల్ల జరుగుతుంది. ముందుగా పొలంలో సాధారణ పరిశీలన చేయడం సురక్షితం.',
      hi: 'पत्तियों का पीला पड़ना आमतौर पर सिंचाई की गड़बड़ी, खेत में जलभराव, पोषक तत्वों की कमी या शुरुआती कीट/पत्ती तनाव का संकेत हो सकता है। पहले सुरक्षित खेत जांच करना सबसे अच्छा कदम है।',
    },
    possibleCauses: {
      en: [
        'Excess moisture or poor soil drainage reducing oxygen around roots (especially after heavy rain or frequent watering).',
        'Possible nutrient imbalance such as low nitrogen, magnesium, or iron availability in the soil.',
        'Early stress from sap-sucking insects underneath leaves or beginning fungal/viral leaf stress.',
      ],
      te: [
        'అధిక నీరు లేదా నేలలో నీరు నిలవడం వల్ల వేర్లకు గాలి అందకపోవడం (ముఖ్యంగా వర్షం లేదా ఎక్కువ నీరు పెట్టిన తర్వాత).',
        'నత్రజని, మెగ్నీషియం లేదా ఐరన్ వంటి పోషకాల అసమతుల్యత ఉండే అవకాశం.',
        'ఆకుల అడుగు భాగంలో రసం పీల్చే పురుగులు లేదా ప్రారంభ దశ శిలీంధ్ర/వైరస్ ఒత్తిడి.',
      ],
      hi: [
        'अधिक पानी या खराब जल निकासी के कारण जड़ों को पर्याप्त हवा न मिलना (विशेषकर बारिश या ज्यादा सिंचाई के बाद)।',
        'मिट्टी में नाइट्रोजन, मैग्नीशियम या आयरन जैसे पोषक तत्वों की संभावित कमी।',
        'पत्तियों के नीचे रस चूसने वाले कीट या शुरुआती फफूंद/वायरल तनाव।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Check soil moisture 3–4 inches deep near the root zone; pause watering briefly if the soil feels waterlogged and clear drainage channels.',
        'Inspect the underside of 5–6 yellow leaves in morning light for tiny whiteflies, aphids, or webbing.',
        'Remove severely yellowed, dying lower leaves gently with clean hands/tools and keep them away from healthy rows.',
        'Avoid applying unverified mixed sprays or extra chemical fertilizer until the cause is confirmed.',
      ],
      te: [
        'మొక్క వేర్ల వద్ద 3–4 అంగుళాల లోతులో తేమను పరిశీలించండి; నీరు ఎక్కువగా ఉంటే తాత్కాలికంగా నీరు పెట్టడం ఆపి, కాలువల ద్వారా అధిక నీటిని బయటకు పంపండి.',
        'ఉదయం వెలుతురులో 5–6 పసుపు ఆకుల అడుగు భాగాన్ని పరిశీలించి చిన్న పురుగులు లేదా దోమ ఉందో చూడండి.',
        'పూర్తిగా పసుపుగా మారి ఎండిపోతున్న కింది ఆకులను శుభ్రంగా తొలగించి పొలం బయట పడేయండి.',
        'కారణం ఖచ్చితంగా తెలియకుండా రసాయన మందులు లేదా అదనపు ఎరువులు కలపి వేయకండి.',
      ],
      hi: [
        'जड़ों के पास 3–4 इंच गहराई में मिट्टी की नमी जांचें; अगर मिट्टी अधिक गीली है तो कुछ समय सिंचाई रोकें और जल निकासी की नाली साफ करें।',
        'सुबह की रोशनी में 5–6 पीली पत्तियों के नीचे देखें कि कोई छोटे कीड़े या सफेद मक्खी तो नहीं हैं।',
        'अधिक पीली और सूख रही निचली पत्तियों को सावधानी से हटाकर खेत से दूर रखें।',
        'सही कारण जाने बिना बिना जांच किए रासायनिक छिड़काव या अतिरिक्त खाद न डालें।',
      ],
    },
    whatToObserve: {
      en: [
        'Did yellowing start on older bottom leaves first or on brand-new top shoots?',
        'Are leaf veins still dark green while the rest of the leaf turns pale yellow?',
        'Is yellowing patchy in low-lying wet corners of the field or uniform across the whole plot?',
      ],
      te: [
        'పసుపు రంగు ముందుగా కింది పాత ఆకులలో మొదలైందా లేక పై లేత చిగుర్లలో మొదలైందా?',
        'ఆకు ఈనెలు ఆకుపచ్చగా ఉండి మిగిలిన భాగం మాత్రమే పసుపుగా మారుతోందా?',
        'ఈ సమస్య పొలంలో నీరు నిలిచే చోట్ల మాత్రమే ఉందా లేక పొలం అంతా సమానంగా ఉందా?',
      ],
      hi: [
        'क्या पीलापन पहले नीचे की पुरानी पत्तियों से शुरू हुआ या ऊपर की नई पत्तियों से?',
        'क्या पत्तियों की नसें हरी हैं और बाकी हिस्सा पीला पड़ रहा है?',
        'क्या यह समस्या खेत के निचले गीले हिस्सों में है या पूरे खेत में एक जैसी है?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'If yellowing spreads rapidly to new leaves within 3–4 days or plants begin wilting despite moist soil.',
        'Carry 2–3 affected leaves (or a clear daylight photo) to your nearest Rythu Bharosa Kendra / KVK or call Kisan Call Centre (1800-180-1551).',
      ],
      te: [
        'పసుపు రంగు 3–4 రోజుల్లో వేగంగా కొత్త ఆకులకు వ్యాపిస్తే లేదా నేలలో తేమ ఉన్నప్పటికీ మొక్కలు వాడిపోతే వెంటనే నిపుణులను సంప్రదించండి.',
        '2–3 ప్రభావిత ఆకులను (లేదా స్పష్టమైన ఫోటోను) సమీప రైతు భరోసా కేంద్రం / KVK వద్ద చూపించండి లేదా కిసాన్ కాల్ సెంటర్ (1800-180-1551) కు కాల్ చేయండి.',
      ],
      hi: [
        'यदि पीलापन 3–4 दिनों में तेजी से नई पत्तियों तक फैल जाए या नमी होने पर भी पौधे मुरझाने लगें।',
        '2–3 प्रभावित पत्तियां (या दिन की साफ फोटो) लेकर नजदीकी कृषि विज्ञान केंद्र / कृषि अधिकारी से मिलें या किसान कॉल सेंटर (1800-180-1551) पर कॉल करें।',
      ],
    },
  },
  leaf_curl: {
    summary: {
      en: 'Curling or crinkled leaves are frequently linked to sap-sucking insects (like thrips, mites, or whiteflies), sudden heat/moisture stress, or early viral stress.',
      te: 'ఆకు ముడత సాధారణంగా రసం పీల్చే చిన్న పురుగులు (తామర పురుగులు, నల్లి, తెల్ల దోమ), అధిక వేడి లేదా తేమ అసమతుల్యత వల్ల కనిపిస్తుంది.',
      hi: 'पत्तियों का मुड़ना या सिकुड़ना अक्सर रस चूसने वाले कीटों (थ्रिप्स, माइट्स या सफेद मक्खी), तेज गर्मी या नमी के तनाव से जुड़ा हो सकता है।',
    },
    possibleCauses: {
      en: [
        'Sap-sucking pests feeding on tender shoots and the underside of young leaves.',
        'Heat stress, dry winds, or irregular irrigation cycles.',
        'Possible viral leaf-curl transmission spread by sucking insects from nearby weeds.',
      ],
      te: [
        'లేత చిగుర్లు మరియు ఆకుల అడుగు భాగంలో రసం పీల్చే పురుగుల ప్రభావం.',
        'అధిక ఎండ, పొడి గాలులు లేదా నీరు పెట్టే సమయాల్లో అసమానత.',
        'సమీప కలుపు మొక్కల నుండి పురుగుల ద్వారా వ్యాపించే వైరస్ ఒత్తిడి ఉండే అవకాశం.',
      ],
      hi: [
        'नई कोपलों और पत्तियों के नीचे रस चूसने वाले छोटे कीटों का प्रभाव।',
        'तेज गर्मी, शुष्क हवा या अनियमित सिंचाई से पौधों पर तनाव।',
        'आसपास के खरपतवार से कीटों द्वारा फैलने वाला संभावित वायरल तनाव।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Check whether leaves curl upward (boat-shaped) or downward; gently tap a shoot over white paper to spot tiny moving insects.',
        'Remove alternate host weeds cleanly from field borders and bunds.',
        'Irrigate steadily during cool morning hours rather than hot afternoon periods.',
        'Wash hands and tools after touching severely curled plants before handling healthy rows.',
      ],
      te: [
        'ఆకులు పైకి ముడుచుకున్నాయో లేక కిందికి ముడుచుకున్నాయో గమనించండి; తెల్ల కాగితంపై లేత చిగురును మెల్లగా తట్టి చిన్న పురుగులు ఉన్నాయో చూడండి.',
        'పొలం గట్లపై ఉన్న కలుపు మొక్కలను శుభ్రంగా తొలగించండి.',
        'మధ్యాహ్న ఎండలో కాకుండా చల్లని ఉదయం వేళ సమానంగా నీరు పెట్టండి.',
        'ఎక్కువ ముడత ఉన్న మొక్కలను తాకిన తర్వాత చేతులను శుభ్రంగా కడుక్కుని ఆరోగ్యకరమైన మొక్కల వద్దకు వెళ్ళండి.',
      ],
      hi: [
        'देखें कि पत्तियां ऊपर की ओर मुड़ रही हैं या नीचे की ओर; नई टहनी को सफेद कागज पर हल्के से थपथपाकर छोटे कीटों की जांच करें।',
        'खेत की मेड़ों और किनारों से खरपतवार साफ रखें।',
        'तेज दोपहर के बजाय सुबह ठंडे समय में संतुलित सिंचाई करें।',
        'अधिक मुड़े पौधों को छूने के बाद हाथ धोकर ही स्वस्थ पौधों को छुएं।',
      ],
    },
    whatToObserve: {
      en: [
        'Are leaves curling upward at edges or bending downward with darkened undersides?',
        'Are plants stunted in height compared to neighbouring healthy plants?',
        'How many plants per row are affected — isolated plants or wide patches?',
      ],
      te: [
        'ఆకుల అంచులు పైకి ముడుచుకున్నాయా లేక కిందికి వంగి ఉన్నాయా?',
        'పక్కన ఉన్న ఆరోగ్యకరమైన మొక్కలతో పోలిస్తే వీటి ఎదుగుదల ఆగిపోయిందా?',
        'వరుసలో కొన్ని మొక్కలకే ఉందా లేక ఎక్కువ విస్తీర్ణంలో కనిపిస్తోందా?',
      ],
      hi: [
        'क्या पत्तियां किनारों से ऊपर मुड़ रही हैं या नीचे की ओर झुक रही हैं?',
        'क्या प्रभावित पौधों की बढ़वार स्वस्थ पौधों की तुलना में रुक गई है?',
        'क्या यह समस्या कुछ ही पौधों में है या बड़े हिस्से में फैल गई है?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'If curling spreads to more than 10–15% of plants or new flower buds stop forming.',
        'Ask your local Agriculture Extension Officer / KVK for verified Integrated Pest Management (IPM) guidance.',
      ],
      te: [
        '10–15% కంటే ఎక్కువ మొక్కలకు ముడత వ్యాపిస్తే లేదా కొత్త పూత ఆగిపోతే వెంటనే వ్యవసాయ అధికారిని సంప్రదించండి.',
        'సమగ్ర సస్యరక్షణ (IPM) సలహా కోసం మీ సమీప RBK / KVK నిపుణులను అడగండి.',
      ],
      hi: [
        'यदि 10–15% से अधिक पौधों में पत्ती मुड़ना फैल जाए या नए फूल आना बंद हो जाएं।',
        'एकीकृत कीट प्रबंधन (IPM) के सही मार्गदर्शन के लिए नजदीकी कृषि अधिकारी या KVK से संपर्क करें।',
      ],
    },
  },
  leaf_spots: {
    summary: {
      en: 'Brown, black, or concentric spots on leaves often appear during humid, cloudy, or rainy weather and may indicate early fungal or bacterial leaf stress.',
      te: 'తేమ, మబ్బులు లేదా వర్షపు వాతావరణంలో ఆకులపై గోధుమ లేదా నల్ల మచ్చలు తరచుగా కనిపిస్తాయి. ఇవి ప్రారంభ దశ ఆకు మచ్చ ఒత్తిడికి సంకేతం కావచ్చు.',
      hi: 'नमी, बादल या बारिश के मौसम में पत्तियों पर भूरे या काले धब्बे अक्सर दिखते हैं, जो शुरुआती फफूंद या जीवाणु तनाव का संकेत हो सकते हैं।',
    },
    possibleCauses: {
      en: [
        'High humidity, morning dew staying long on foliage, or splash from heavy rain.',
        'Early fungal or bacterial leaf-spot pressure starting on lower shaded leaves.',
        'Crowded crop canopy limiting air circulation between rows.',
      ],
      te: [
        'అధిక తేమ, ఆకులపై మంచు ఎక్కువసేపు ఉండటం లేదా వర్షపు నీటి చినుకులు నేల నుండి ఆకులపై పడటం.',
        'నీడలో ఉండే కింది ఆకులపై ప్రారంభ దశ శిలీంధ్ర లేదా బ్యాక్టీరియా మచ్చల ఒత్తిడి.',
        'మొక్కలు చాలా దగ్గరగా ఉండటం వల్ల గాలి ప్రసరణ తగ్గడం.',
      ],
      hi: [
        'अधिक नमी, पत्तियों पर लंबे समय तक ओस बने रहना या तेज बारिश की छींटें।',
        'निचली छायादार पत्तियों पर शुरुआती फफूंद या जीवाणु धब्बों का दबाव।',
        'पौधों के बहुत घने होने से हवा का बहाव कम होना।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Avoid overhead or evening watering that leaves foliage wet overnight; water gently at the soil base in the morning.',
        'Avoid walking through wet fields when leaves are covered in dew to limit mechanical spread.',
        'Collect and dispose of heavily spotted fallen leaves away from the crop plot.',
        'Do not spray unknown fungicide mixtures without an expert confirming whether spots are fungal or bacterial.',
      ],
      te: [
        'సాయంత్రం వేళ లేదా ఆకులపై తడిచేలా నీరు పెట్టకండి; ఉదయం వేళ మొక్క మొదలు వద్ద మాత్రమే నీరు పెట్టండి.',
        'ఆకులపై మంచు ఉన్నప్పుడు పొలంలో తిరగడం తగ్గించండి, దీనివల్ల మచ్చలు ఇతర మొక్కలకు వ్యాపించకుండా ఉంటాయి.',
        'ఎక్కువ మచ్చలు ఉన్న రాలిన ఆకులను పొలం నుండి దూరంగా తీసివేయండి.',
        'మచ్చలు శిలీంధ్రమా లేక బ్యాక్టీరియానా అని నిపుణులు నిర్ధారించకుండా ఏ మందునూ పిచికారీ చేయకండి.',
      ],
      hi: [
        'शाम के समय या पत्तियों के ऊपर से सिंचाई न करें; सुबह जड़ों के पास हल्की सिंचाई करें।',
        'पत्तियों पर ओस होने के समय खेत में अनावश्यक घूमने से बचें ताकि धब्बे कम फैलें।',
        'अधिक धब्बेदार गिरी हुई पत्तियों को खेत से दूर हटा दें।',
        'विशेषज्ञ द्वारा जांच के बिना किसी भी फफूंदनाशी का अंदाजे से छिड़काव न करें।',
      ],
    },
    whatToObserve: {
      en: [
        'Are the spots circular with rings, irregular water-soaked marks, or powdery on the underside?',
        'Are spots also appearing on stems or fruits/panicles?',
        'Did spots appear shortly after rain, fog, or overhead irrigation?',
      ],
      te: [
        'మచ్చలు గుండ్రని వలయాల్లా ఉన్నాయా, తడి మచ్చల్లా ఉన్నాయా లేదా ఆకు కింద పొడిలా ఉందా?',
        'మచ్చలు కాండం, కాయలు లేదా వెన్నులపై కూడా కనిపిస్తున్నాయా?',
        'వర్షం లేదా మంచు కురిసిన వెంటనే ఇవి మొదలయ్యాయా?',
      ],
      hi: [
        'क्या धब्बे गोल छल्लेदार हैं, पानी से भीगे जैसे हैं या पत्ती के नीचे पाउडर जैसे हैं?',
        'क्या धब्बे तने, फल या बालियों पर भी दिखाई दे रहे हैं?',
        'क्या ये धब्बे बारिश, कोहरे या सिंचाई के तुरंत बाद दिखे?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'If spots expand quickly onto upper leaves, stems, or developing fruits/grains.',
        'Share close-up daylight photos or leaf samples with your local KVK / Agriculture Officer for accurate identification.',
      ],
      te: [
        'మచ్చలు పై ఆకులు, కాండం లేదా కాయలు/ధాన్యంపైకి వేగంగా వ్యాపిస్తే వెంటనే నిపుణులను సంప్రదించండి.',
        'ఖచ్చితమైన నిర్ధారణ కోసం స్పష్టమైన ఫోటోలు లేదా ఆకు నమూనాను మీ సమీప KVK / వ్యవసాయ అధికారికి చూపించండి.',
      ],
      hi: [
        'यदि धब्बे तेजी से ऊपरी पत्तियों, तनों या फलों/दानों पर फैलने लगें।',
        'सही पहचान के लिए नजदीकी कृषि अधिकारी या KVK को साफ फोटो या पत्ती का नमूना दिखाएं।',
      ],
    },
  },
  wilting: {
    summary: {
      en: 'Wilting or drooping can happen due to dry root zones, waterlogged suffocated roots, afternoon heat stress, or soil-borne vascular stress.',
      te: 'మొక్కలు వాడిపోవడం నేలలో తేమ తగ్గడం వల్ల కావచ్చు, లేదా అధిక నీటితో వేర్లు దెబ్బతినడం, అధిక ఎండ లేదా నేల ద్వారా వచ్చే వేరు ఒత్తిడి వల్ల కూడా కావచ్చు.',
      hi: 'पौधों का मुरझाना मिट्टी सूखने, जलभराव से जड़ों को नुकसान, तेज गर्मी या मिट्टी जनित जड़/तना तनाव के कारण हो सकता है।',
    },
    possibleCauses: {
      en: [
        'Insufficient soil moisture or uneven irrigation reaching the root zone.',
        'Standing water or compacted soil causing root stress even though soil looks wet.',
        'Possible soil-borne root or vascular wilt if plants stay droopy in cool morning hours too.',
      ],
      te: [
        'వేర్ల వద్ద తగినంత తేమ అందకపోవడం లేదా అసమాన నీటిపారుదల.',
        'నీరు నిలిచిపోవడం లేదా నేల గట్టిపడటం వల్ల వేర్లకు గాలి అందకపోవడం.',
        'చల్లని ఉదయం వేళలో కూడా మొక్కలు లేవకుండా వాడిపోయి ఉంటే వేరు లేదా కాండం ఒత్తిడి ఉండే అవకాశం.',
      ],
      hi: [
        'जड़ों तक पर्याप्त नमी न पहुंचना या असमान सिंचाई।',
        'खेत में पानी भरने या मिट्टी सख्त होने से जड़ों पर दबाव।',
        'यदि सुबह के ठंडे समय में भी पौधे मुरझाए रहें तो मिट्टी जनित जड़ या तना समस्या की संभावना।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Feel the soil near the roots before watering: if bone dry, give gentle morning irrigation; if soggy, improve drainage immediately.',
        'Check whether wilted plants recover overnight — afternoon-only droop often indicates temporary heat stress.',
        'Inspect the base of the stem near the soil line for dark discoloration, softening, or stem borer entry holes.',
        'Do not move soil or irrigation water directly from a heavily wilted patch toward healthy rows.',
      ],
      te: [
        'నీరు పెట్టే ముందు వేర్ల వద్ద నేలను తాకి చూడండి: పొడిగా ఉంటే ఉదయం మెల్లగా నీరు పెట్టండి; బురదగా ఉంటే వెంటనే నీరు బయటకు పోయేలా చేయండి.',
        'మధ్యాహ్నం వాడిపోయి ఉదయానికి మళ్ళీ తాజాగా మారితే అది తాత్కాలిక ఎండ ఒత్తిడి కావచ్చు.',
        'మొక్క మొదలు వద్ద నల్లబడటం, మెత్తబడటం లేదా పురుగు రంధ్రాలు ఉన్నాయో పరిశీలించండి.',
        'ఎక్కువ వాడిపోయిన భాగం నుండి నీరు ఆరోగ్యకరమైన వరుసల వైపు వెళ్ళకుండా జాగ్రత్త పడండి.',
      ],
      hi: [
        'सिंचाई से पहले जड़ के पास की मिट्टी छूकर जांचें: सूखी हो तो सुबह हल्की सिंचाई करें, गीली हो तो तुरंत जल निकासी सुधारें।',
        'देखें कि क्या पौधे सुबह तक ठीक हो जाते हैं — केवल दोपहर में मुरझाना अस्थायी गर्मी का तनाव हो सकता है।',
        'मिट्टी की सतह के पास तने के निचले हिस्से में कालापन, गलन या छेद की जांच करें।',
        'अधिक प्रभावित हिस्से का पानी सीधे स्वस्थ कतारों की ओर न बहने दें।',
      ],
    },
    whatToObserve: {
      en: [
        'Do plants recover in the cool morning, or stay wilted all day?',
        'Does the stem base look healthy and firm, or brown and soft?',
        'Are only scattered plants wilting, or an entire low-lying area?',
      ],
      te: [
        'ఉదయం చల్లదనంలో మొక్కలు మళ్ళీ నిటారుగా అవుతున్నాయా లేక రోజంతా వాడిపోయి ఉంటున్నాయా?',
        'మొక్క మొదలు గట్టిగా ఉందా లేక గోధుమ రంగులోకి మారి మెత్తబడిందా?',
        'కొన్ని మొక్కలే వాడుతున్నాయా లేక పల్లపు ప్రాంతం అంతా వాడుతోందా?',
      ],
      hi: [
        'क्या पौधे सुबह के ठंडे समय में संभल जाते हैं या पूरे दिन मुरझाए रहते हैं?',
        'क्या तने का निचला भाग मजबूत है या भूरा व नरम पड़ गया है?',
        'क्या कुछ ही पौधे मुरझा रहे हैं या पूरा निचला हिस्सा प्रभावित है?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'If green plants collapse suddenly even when soil moisture is balanced.',
        'Consult your local Agriculture Officer or KVK promptly to prevent soil-borne issues from spreading across the field.',
      ],
      te: [
        'నేలలో తేమ సరిగ్గా ఉన్నా పచ్చని మొక్కలు అకస్మాత్తుగా వాడిపోతుంటే ఆలస్యం చేయకుండా వ్యవసాయ అధికారిని సంప్రదించండి.',
        'పొలం అంతా వ్యాపించకుండా ఉండటానికి KVK లేదా RBK నిపుణుల పరీక్ష తీసుకోండి.',
      ],
      hi: [
        'यदि संतुलित नमी के बावजूद हरे पौधे अचानक मुरझाकर गिरने लगें।',
        'मिट्टी जनित समस्या को पूरे खेत में फैलने से रोकने के लिए जल्द कृषि अधिकारी या KVK से जांच कराएं।',
      ],
    },
  },
  pests_worms: {
    summary: {
      en: 'Visible insects, worms, or chewed holes require careful identification before any action, because different pests need very different safe management steps.',
      te: 'పురుగులు లేదా ఆకులలో రంధ్రాలు కనిపించినప్పుడు ముందుగా అది ఏ రకమైన పురుగో గుర్తించడం చాలా ముఖ్యం, అప్పుడే సురక్షితమైన నివారణ చర్యలు తీసుకోవచ్చు.',
      hi: 'कीड़े, सुंडी या पत्तियों में छेद दिखने पर पहले कीट की सही पहचान जरूरी है, क्योंकि हर कीट का सुरक्षित प्रबंधन अलग होता है।',
    },
    possibleCauses: {
      en: [
        'Leaf-eating caterpillars or borers (often active at dusk or early morning).',
        'Sap-sucking insects such as aphids, jassids, or whiteflies hiding under leaves.',
        'Nearby weed growth harboring pest eggs before moving into the main crop.',
      ],
      te: [
        'ఆకులు కొరికే గొంగళి పురుగులు లేదా కాండం/కాయ తొలుచు పురుగులు (సాధారణంగా ఉదయం లేదా సాయంత్రం చురుకుగా ఉంటాయి).',
        'ఆకుల అడుగు భాగంలో దాక్కునే పేనుబంక, పచ్చ దోమ లేదా తెల్ల దోమ.',
        'పొలం చుట్టుపక్కల ఉన్న కలుపు మొక్కలలో గుడ్లు పెట్టి ప్రధాన పంటపైకి రావడం.',
      ],
      hi: [
        'पत्तियां खाने वाली सुंडी या तना/फल छेदक कीट (जो अक्सर सुबह या शाम अधिक सक्रिय होते हैं)।',
        'पत्तियों के नीचे छिपने वाले माहू, हरा तेला या सफेद मक्खी जैसे रस चूसक कीट।',
        'खेत के किनारों पर उगे खरपतवार से कीटों का मुख्य फसल पर आना।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Scout 10–15 random plants early morning to check how widespread the pests are and whether beneficial insects (like ladybirds) are present.',
        'Hand-pick visible egg masses or isolated caterpillars carefully in small vegetable plots where practical.',
        'Keep field borders clean of weeds and consider yellow/blue sticky traps or pheromone traps after confirming the pest type with a local advisor.',
        'Avoid broad-spectrum chemical sprays without expert advice, as unnecessary sprays can harm pollinators and natural pest predators.',
      ],
      te: [
        'ఉదయం వేళ పొలంలో 10–15 మొక్కలను పరిశీలించి పురుగుల ఉధృతి ఎంత ఉందో మరియు మిత్ర పురుగులు ఉన్నాయో చూడండి.',
        'చిన్న కూరగాయల తోటలలో కనిపించే గుడ్ల సమూహాలను లేదా పెద్ద పురుగులను జాగ్రత్తగా చేతితో తొలగించవచ్చు.',
        'పొలం గట్లపై కలుపు లేకుండా శుభ్రంగా ఉంచండి మరియు స్థానిక నిపుణుల సలహాతో జిగురు అట్టలు లేదా లింగాకర్షక బుట్టలు వాడవచ్చు.',
        'నిపుణుల సలహా లేకుండా గాఢమైన రసాయనాలు పిచికారీ చేయకండి — అవి మిత్ర పురుగులకు మరియు తేనెటీగలకు హాని చేస్తాయి.',
      ],
      hi: [
        'सुबह के समय खेत में 10–15 पौधों की जांच करें कि कीट कितने फैले हैं और क्या मित्र कीट (जैसे लेडीबर्ड) मौजूद हैं।',
        'छोटे सब्जी प्लॉट में दिखाई देने वाले अंडों के गुच्छे या बड़ी सुंडियों को सावधानी से हाथ से हटाया जा सकता है।',
        'मेड़ों को खरपतवार से साफ रखें और स्थानीय विशेषज्ञ की सलाह से चिपचिपे जाल या फेरोमोन ट्रैप का उपयोग करें।',
        'बिना विशेषज्ञ सलाह के तेज रासायनिक छिड़काव न करें, क्योंकि इससे परागण करने वाले और मित्र कीटों को नुकसान होता है।',
      ],
    },
    whatToObserve: {
      en: [
        'Are insects chewing holes in leaves/fruits, or sucking sap from underneath?',
        'What time of day are they most visible, and what color/size are they?',
        'Roughly how many plants out of 10 show fresh feeding damage?',
      ],
      te: [
        'పురుగులు ఆకులు/కాయలలో రంధ్రాలు చేస్తున్నాయా లేక ఆకుల కింద రసం పీలుస్తున్నాయా?',
        'అవి ఏ రంగులో, ఎంత పరిమాణంలో ఉన్నాయి మరియు ఏ సమయంలో ఎక్కువగా కనిపిస్తున్నాయి?',
        'ప్రతి 10 మొక్కలలో సుమారు ఎన్ని మొక్కలపై తాజా నష్టం కనిపిస్తోంది?',
      ],
      hi: [
        'क्या कीड़े पत्तियों/फलों में छेद कर रहे हैं या नीचे से रस चूस रहे हैं?',
        'उनका रंग और आकार कैसा है और वे किस समय सबसे अधिक दिखते हैं?',
        'हर 10 पौधों में से लगभग कितने पौधों पर ताजा नुकसान दिख रहा है?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'If fresh damage crosses more than 1–2 plants in every 10 or affects flowers, bolls, or developing fruits.',
        'Show a clear photo of the pest to your local Agriculture Officer / KVK or call 1800-180-1551 for safe threshold-based advice.',
      ],
      te: [
        'ప్రతి 10 మొక్కలలో 1–2 కంటే ఎక్కువ మొక్కలపై నష్టం కనిపించినా లేదా పూత, కాయలపై పురుగులు ఉన్నా వెంటనే నిపుణులను సంప్రదించండి.',
        'పురుగు యొక్క స్పష్టమైన ఫోటోను స్థానిక వ్యవసాయ అధికారి / KVK కు చూపించండి లేదా 1800-180-1551 కు కాల్ చేయండి.',
      ],
      hi: [
        'यदि हर 10 में से 1–2 से अधिक पौधों पर ताजा नुकसान दिखे या फूल, टिंडे या फल प्रभावित हों।',
        'कीट की साफ फोटो नजदीकी कृषि अधिकारी / KVK को दिखाएं या सुरक्षित सलाह के लिए 1800-180-1551 पर कॉल करें।',
      ],
    },
  },
  flower_fruit_drop: {
    summary: {
      en: 'Flower or young fruit drop is often triggered by sudden temperature spikes, dry-to-wet irrigation swings, pollination gaps, or nutrient/pest stress.',
      te: 'పూత లేదా పిందె రాలడం తరచుగా అధిక ఉష్ణోగ్రత, నీటి తేమలో ఆకస్మిక మార్పులు, పరాగసంపర్కం తగ్గడం లేదా పోషక/పురుగు ఒత్తిడి వల్ల జరుగుతుంది.',
      hi: 'फूल या कच्चे फल गिरना अक्सर तेज तापमान, सिंचाई में अचानक बदलाव, परागण की कमी या पोषक/कीट तनाव के कारण होता है।',
    },
    possibleCauses: {
      en: [
        'High daytime heat or sudden hot dry winds during flowering.',
        'Irregular watering — letting soil dry severely and then flooding it.',
        'Nutrient imbalance (such as excessive nitrogen pushing leafy growth over fruiting) or sucking insects on flower buds.',
      ],
      te: [
        'పూత సమయంలో అధిక ఎండలు లేదా వేడి గాలులు వీయడం.',
        'నేల బాగా ఎండిన తర్వాత ఒక్కసారిగా ఎక్కువ నీరు పెట్టడం వంటి అసమాన నీటిపారుదల.',
        'నత్రజని ఎక్కువై ఆకుల పెరుగుదల పెరగడం లేదా పూత మొగ్గలపై రసం పీల్చే పురుగుల ప్రభావం.',
      ],
      hi: [
        'फूल आने के समय तेज गर्मी या गर्म शुष्क हवाएं चलना।',
        'मिट्टी को बहुत सुखाकर अचानक अधिक पानी भरने जैसी अनियमित सिंचाई।',
        'पोषक तत्वों का असंतुलन या फूल की कलियों पर छोटे कीटों का प्रभाव।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Maintain light, consistent morning irrigation so soil stays evenly moist without waterlogging.',
        'Inspect dropped flowers gently to see if tiny insects or borer holes are present inside the stalk.',
        'Avoid excessive nitrogen top-dressing during active flowering stages.',
        'Protect bees and natural pollinators by avoiding midday spraying.',
      ],
      te: [
        'నేలలో తేమ సమానంగా ఉండేలా ఉదయం వేళ తేలికపాటి నీటిని క్రమంగా పెట్టండి, నీరు నిలవకుండా చూడండి.',
        'రాలిన పూలను పరిశీలించి వాటి లోపల చిన్న పురుగులు లేదా తొలుచు రంధ్రాలు ఉన్నాయో చూడండి.',
        'పూత దశలో అదనపు నత్రజని ఎరువులు ఎక్కువగా వేయడం తగ్గించండి.',
        'తేనెటీగలు మరియు పరాగసంపర్క కీటకాలను కాపాడుకోవడానికి మధ్యాహ్నం పిచికారీలు నివారించండి.',
      ],
      hi: [
        'सुबह के समय हल्की व नियमित सिंचाई से मिट्टी में एक समान नमी बनाए रखें और जलभराव से बचें।',
        'गिरे हुए फूलों को ध्यान से देखें कि अंदर छोटे कीड़े या छेद तो नहीं हैं।',
        'फूल आने की अवस्था में अतिरिक्त नाइट्रोजन खाद डालने से बचें।',
        'मधुमक्खियों और परागण मित्र कीटों की सुरक्षा के लिए दोपहर में किसी छिड़काव से बचें।',
      ],
    },
    whatToObserve: {
      en: [
        'Have daytime temperatures crossed 35°C or have there been sudden rains recently?',
        'Are flower stalks yellowing before dropping, or snapping cleanly?',
        'Are bees and pollinators active in the field during morning hours?',
      ],
      te: [
        'ఇటీవల పగటి ఉష్ణోగ్రత 35°C దాటిందా లేక అకస్మాత్తుగా వర్షాలు పడ్డాయా?',
        'పూల కాడలు పసుపుగా మారి రాలుతున్నాయా లేక పచ్చగానే రాలిపోతున్నాయా?',
        'ఉదయం వేళ పొలంలో తేనెటీగలు తిరుగుతున్నాయా?',
      ],
      hi: [
        'क्या हाल ही में दिन का तापमान 35°C से ऊपर गया है या अचानक बारिश हुई है?',
        'क्या फूल के डंठल पीले होकर गिर रहे हैं या हरे ही टूट रहे हैं?',
        'क्या सुबह के समय खेत में मधुमक्खियां सक्रिय दिख रही हैं?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'If heavy flower or young fruit drop continues for more than a week despite steady watering.',
        'Ask your local Horticulture/Agriculture Extension Officer about soil-test-based micronutrient guidance.',
      ],
      te: [
        'సమానంగా నీరు పెడుతున్నా ఒక వారం కంటే ఎక్కువగా పూత రాలడం కొనసాగితే వ్యవసాయ అధికారిని సంప్రదించండి.',
        'నేల పరీక్ష ఆధారంగా సూక్ష్మపోషకాల సలహా కోసం మీ సమీప RBK / KVK అధికారిని అడగండి.',
      ],
      hi: [
        'यदि नियमित सिंचाई के बावजूद एक सप्ताह से अधिक समय तक भारी फूल या फल गिरना जारी रहे।',
        'मिट्टी जांच आधारित सूक्ष्म पोषक सलाह के लिए नजदीकी कृषि या उद्यान अधिकारी से संपर्क करें।',
      ],
    },
  },
  root_stem_rot: {
    summary: {
      en: 'Root or stem rotting near the soil surface is strongly linked to standing water, heavy wet soils, and soil-borne moisture stress.',
      te: 'నేల ఉపరితలం వద్ద వేరు లేదా కాండం కుళ్ళిపోవడం ప్రధానంగా నీరు నిలవడం, అధిక తేమ మరియు నేలలోని శిలీంధ్ర ఒత్తిడి వల్ల జరుగుతుంది.',
      hi: 'मिट्टी की सतह के पास जड़ या तने का सड़ना मुख्य रूप से जलभराव, अधिक गीली मिट्टी और मिट्टी जनित नमी के तनाव से जुड़ा होता है।',
    },
    possibleCauses: {
      en: [
        'Water stagnation around the plant collar after rain or heavy flood irrigation.',
        'Deep planting or soil piling tightly around tender stems trapping moisture.',
        'Soil-borne root/collar rot organisms thriving in soggy conditions.',
      ],
      te: [
        'వర్షం లేదా అధిక నీటిపారుదల తర్వాత మొక్క మొదలు వద్ద నీరు నిలవడం.',
        'లేత కాండం చుట్టూ తడి మట్టి ఎక్కువగా పేరుకుపోయి తేమ నిలిచిపోవడం.',
        'అధిక తేమ ఉన్న నేలలో పెరిగే వేరు/కాండం కుళ్ళు కారకాలు.',
      ],
      hi: [
        'बारिश या भारी सिंचाई के बाद पौधे के तने के पास पानी जमा रहना।',
        'कोमल तने के चारों ओर गीली मिट्टी अधिक चढ़ने से नमी फंसी रहना।',
        'गीली मिट्टी में पनपने वाले मिट्टी जनित जड़/तना सड़न कारक।',
      ],
    },
    safeImmediateSteps: {
      en: [
        'Open surface drainage furrows immediately so standing water drains away from plant stems.',
        'Pause irrigation until the top 2–3 inches of soil dry moderately.',
        'Carefully remove completely rotted plants and dispose of them outside the field to reduce spread.',
        'Clean farm tools before moving to healthy plots and consult an officer before any soil drench.',
      ],
      te: [
        'మొక్కల మొదలు వద్ద నిలిచిన నీరు బయటకు పోయేలా వెంటనే మురుగునీటి కాలువలు తీయండి.',
        'పై 2–3 అంగుళాల మట్టి కొద్దిగా ఆరే వరకు నీరు పెట్టడం తాత్కాలికంగా ఆపండి.',
        'పూర్తిగా కుళ్ళిపోయిన మొక్కలను జాగ్రత్తగా తీసి పొలం బయట పడేయండి.',
        'ఆరోగ్యకరమైన పొలంలోకి వెళ్ళే ముందు పనిముట్లను శుభ్రం చేసుకోండి మరియు అధికారి సలహా లేకుండా మందులు పోయకండి.',
      ],
      hi: [
        'खड़े पानी को पौधों के तनों से दूर निकालने के लिए तुरंत जल निकासी नालियां खोलें।',
        'ऊपरी 2–3 इंच मिट्टी के हल्का सूखने तक सिंचाई रोकें।',
        'पूरी तरह सड़े हुए पौधों को सावधानी से निकालकर खेत से बाहर नष्ट करें।',
        'स्वस्थ हिस्सों में काम करने से पहले औजार साफ करें और बिना विशेषज्ञ सलाह के कोई रासायनिक ड्रेन्च न करें।',
      ],
    },
    whatToObserve: {
      en: [
        'Is there a foul smell or white cottony growth near the base of the stem?',
        'Are affected plants mostly in low-lying parts of the field where water collects?',
        'Are adjacent plants beginning to turn pale or droop?',
      ],
      te: [
        'మొక్క మొదలు వద్ద దుర్వాసన లేదా తెల్లని బూజు లాంటిది కనిపిస్తోందా?',
        'ఈ సమస్య ఎక్కువగా నీరు నిలిచే పల్లపు ప్రాంతంలోనే ఉందా?',
        'పక్కన ఉన్న మొక్కలు కూడా పాలిపోవడం లేదా వాడిపోవడం మొదలైందా?',
      ],
      hi: [
        'क्या तने के पास दुर्गंध या सफेद रुई जैसा फफूंद दिख रहा है?',
        'क्या प्रभावित पौधे ज्यादातर खेत के निचले हिस्से में हैं जहां पानी भरता है?',
        'क्या पास के पौधे भी पीले पड़ने या मुरझाने लगे हैं?',
      ],
    },
    whenToSeekExpert: {
      en: [
        'Contact your local Agriculture Extension Officer / KVK promptly if rotting spreads along a row.',
        'Ask about safe soil drainage management and biocontrol options suitable for your district soil.',
      ],
      te: [
        'వరుస వెంట కుళ్ళు వ్యాపిస్తుంటే వెంటనే మీ స్థానిక వ్యవసాయ అధికారి లేదా KVK నిపుణులను సంప్రదించండి.',
        'మీ ప్రాంతపు నేలకు సరిపోయే సురక్షిత జీవ నియంత్రణ (biocontrol) మరియు నీటి యాజమాన్య పద్ధతుల గురించి అడగండి.',
      ],
      hi: [
        'यदि सड़न कतार में आगे बढ़ रही हो तो तुरंत नजदीकी कृषि अधिकारी या KVK से संपर्क करें।',
        'अपने क्षेत्र की मिट्टी के अनुकूल सुरक्षित जल प्रबंधन और जैविक उपायों के बारे में सलाह लें।',
      ],
    },
  },
};

export function getCropById(cropId: CropId | null): CropDefinition | null {
  if (!cropId) return null;
  return CROP_CATALOG.find((c) => c.id === cropId) ?? null;
}

export function getSymptomById(symptomId: SymptomId | null): SymptomDefinition | null {
  if (!symptomId) return null;
  return SYMPTOM_CATALOG.find((s) => s.id === symptomId) ?? null;
}
