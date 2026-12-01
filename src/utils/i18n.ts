import type { CropId, LanguageCode } from '../types/advisor';

export interface ExampleQuestionItem {
  id: string;
  language: LanguageCode;
  cropLabel: string;
  text: string;
  helperTranslation?: string;
}

export const CROP_IMAGE_PATHS: Partial<Record<CropId, string>> = {
  tomato: '/src/assets/images/crop_tomato_1795770098642.jpg',
  paddy: '/src/assets/images/crop_paddy_1795770097595.jpg',
  cotton: '/src/assets/images/crop_cotton_1795770100181.jpg',
  chilli: '/src/assets/images/crop_chilli_1795770101029.jpg',
};

export const HERO_FARMLAND_IMAGE = '/src/assets/images/hero_farmland_1795770100911.jpg';

export const LANGUAGE_OPTIONS: {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  bcp47: string;
}[] = [
  { code: 'te', nativeLabel: 'తెలుగు', shortLabel: 'Telugu', bcp47: 'te-IN' },
  { code: 'en', nativeLabel: 'English', shortLabel: 'English', bcp47: 'en-IN' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'Hindi', bcp47: 'hi-IN' },
];

export const UI_COPY: Record<
  LanguageCode,
  {
    navVoice: string;
    navConversation: string;
    navCrops: string;
    navExamples: string;
    newQuestionBtn: string;
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    languageSectionLabel: string;
    speakSectionTitle: string;
    micTapToSpeak: string;
    micListening: string;
    micStop: string;
    micRequesting: string;
    micProcessing: string;
    liveHeardLabel: string;
    autoSpeakLabel: string;
    stopSpeakingBtn: string;
    textAlternativeLabel: string;
    textPlaceholder: string;
    sendBtn: string;
    conversationTitle: string;
    conversationEmptyTitle: string;
    conversationEmptyDesc: string;
    farmerLabel: string;
    assistantLabel: string;
    voiceInputTag: string;
    textInputTag: string;
    exampleInputTag: string;
    listenAgainBtn: string;
    stopAudioBtn: string;
    contextCardTitle: string;
    contextCrop: string;
    contextSymptom: string;
    contextDuration: string;
    contextWaiting: string;
    guidanceSectionTitle: string;
    guidanceSubtitle: string;
    causesTitle: string;
    stepsTitle: string;
    observeTitle: string;
    expertTitle: string;
    helplineLabel: string;
    examplesTitle: string;
    examplesSubtitle: string;
    examplesTryLabel: string;
    cropsTitle: string;
    cropsSubtitle: string;
    askAboutCropBtn: string;
    askAnotherPrompt: string;
    footerNote: string;
    ttsFallbackNotice: string;
  }
> = {
  te: {
    navVoice: 'వాయిస్ డెస్క్',
    navConversation: 'సంభాషణ',
    navCrops: 'పంటల గైడ్',
    navExamples: 'ఉదాహరణలు',
    newQuestionBtn: 'కొత్త ప్రశ్న',
    heroKicker: 'వాయిస్-ఫస్ట్ వ్యవసాయ సహాయకుడు · తెలుగు · English · हिन्दी',
    heroTitle: 'RythuMitra AI కు స్వాగతం',
    heroSubtitle:
      'మీ పంట సమస్యను తెలుగు, ఇంగ్లీష్ లేదా హిందీలో సహజంగా మాట్లాడి అడగండి. ప్రాథమిక సూచనలను చదవండి మరియు వినండి.',
    languageSectionLabel: 'భాషను ఎంచుకోండి',
    speakSectionTitle: 'మీ వ్యవసాయ సహాయకుడితో మాట్లాడండి',
    micTapToSpeak: 'మాట్లాడటానికి మైక్ నొక్కండి',
    micListening: 'వింటున్నాను... స్పష్టంగా మాట్లాడండి',
    micStop: 'ఆపండి',
    micRequesting: 'మైక్రోఫోన్ అనుమతి అడుగుతోంది...',
    micProcessing: 'మీ ప్రశ్నను పరిశీలిస్తోంది...',
    liveHeardLabel: 'వినిపిస్తున్న మాటలు',
    autoSpeakLabel: 'సమాధానం వినిపించు',
    stopSpeakingBtn: 'వాయిస్ ఆపు',
    textAlternativeLabel: 'లేదా మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి',
    textPlaceholder: 'ఉదా: Naa tomato chetla aakulu pasupu rangulo maarutunnayi...',
    sendBtn: 'పంపండి',
    conversationTitle: 'సంభాషణ & గుర్తించిన వివరాలు',
    conversationEmptyTitle: 'మీ పంట గురించి మాట్లాడి లేదా టైప్ చేసి ప్రారంభించండి',
    conversationEmptyDesc:
      'మీరు పంట పేరు మరియు ఆకులపై కనిపించే లక్షణం చెబితే, RythuMitra AI అవసరమైన తదుపరి ప్రశ్న అడిగి సురక్షితమైన ప్రాథమిక సూచనలు అందిస్తుంది.',
    farmerLabel: 'రైతు',
    assistantLabel: 'RythuMitra AI',
    voiceInputTag: 'వాయిస్ ద్వారా',
    textInputTag: 'టెక్స్ట్ ద్వారా',
    exampleInputTag: 'ఉదాహరణ ప్రశ్న',
    listenAgainBtn: 'మళ్ళీ వినండి',
    stopAudioBtn: 'ఆపండి',
    contextCardTitle: 'ప్రస్తుత పంట పరిశీలన',
    contextCrop: 'పంట',
    contextSymptom: 'లక్షణం',
    contextDuration: 'వ్యవధి',
    contextWaiting: 'ఇంకా గుర్తించబడలేదు',
    guidanceSectionTitle: 'ప్రాథమిక వ్యవసాయ సూచన కార్డులు',
    guidanceSubtitle: 'స్థానిక వ్యవసాయ విజ్ఞాన ఆధారిత సురక్షిత ప్రాథమిక మార్గదర్శకం',
    causesTitle: 'సంభావ్య కారణాలు',
    stepsTitle: 'సురక్షితమైన తక్షణ చర్యలు',
    observeTitle: 'పొలంలో గమనించాల్సినవి',
    expertTitle: 'నిపుణుల సలహా ఎప్పుడు తీసుకోవాలి',
    helplineLabel: 'కిసాన్ కాల్ సెంటర్',
    examplesTitle: 'ఉదాహరణ ప్రశ్నలు',
    examplesSubtitle: 'వేగంగా పరీక్షించడానికి కింది ప్రశ్నలలో ఒకదాన్ని ఎంచుకోండి లేదా మైక్‌లో మాట్లాడండి',
    examplesTryLabel: 'ఈ ప్రశ్న అడగండి',
    cropsTitle: 'ప్రధాన పంటల ప్రాథమిక గైడ్',
    cropsSubtitle: 'మీ పంటను ఎంచుకుని వెంటనే సమస్య గురించి అడగండి',
    askAboutCropBtn: 'ఈ పంట గురించి అడగండి',
    askAnotherPrompt: 'మరొక పంట లేదా సమస్య గురించి అడగాలనుకుంటున్నారా? మైక్ నొక్కండి లేదా కింద టైప్ చేయండి.',
    footerNote:
      'RythuMitra AI ప్రాథమిక వ్యవసాయ సమాచారం మాత్రమే అందిస్తుంది. ఇది వ్యవసాయ అధికారి లేదా KVK నిర్ధారణకు ప్రత్యామ్నాయం కాదు.',
    ttsFallbackNotice:
      'ఈ బ్రౌజర్‌లో తెలుగు వాయిస్ ప్యాక్ అందుబాటులో లేదు; సమాధానం స్క్రీన్‌పై స్పష్టంగా చూపబడింది.',
  },
  en: {
    navVoice: 'Voice Desk',
    navConversation: 'Conversation',
    navCrops: 'Crop Guide',
    navExamples: 'Examples',
    newQuestionBtn: 'New Question',
    heroKicker: 'Your Personal Voice-First Farm Companion · Telugu · English · हिन्दी',
    heroTitle: 'Welcome to RythuMitra AI',
    heroSubtitle:
      'Speak naturally about your crops in Telugu, English, or Hindi to receive cautious, easy-to-follow preliminary field guidance.',
    languageSectionLabel: 'Choose Language',
    speakSectionTitle: 'Speak to your farm assistant',
    micTapToSpeak: 'Tap microphone to speak',
    micListening: 'Listening... speak naturally',
    micStop: 'Stop listening',
    micRequesting: 'Requesting microphone permission...',
    micProcessing: 'Analyzing your crop question...',
    liveHeardLabel: 'Recognized speech',
    autoSpeakLabel: 'Read responses aloud',
    stopSpeakingBtn: 'Stop voice',
    textAlternativeLabel: 'Text input alternative',
    textPlaceholder: 'Type your crop and symptom (e.g., My tomato plant leaves are turning yellow)',
    sendBtn: 'Ask',
    conversationTitle: 'Conversation & Field Context',
    conversationEmptyTitle: 'Ask about your crop by voice or text to begin',
    conversationEmptyDesc:
      'Mention your crop and what you notice on leaves, stems, or fruits. RythuMitra AI asks helpful follow-up questions before offering safe preliminary guidance.',
    farmerLabel: 'Farmer',
    assistantLabel: 'RythuMitra AI',
    voiceInputTag: 'Voice input',
    textInputTag: 'Text input',
    exampleInputTag: 'Example prompt',
    listenAgainBtn: 'Read aloud',
    stopAudioBtn: 'Stop',
    contextCardTitle: 'Active Field Notes',
    contextCrop: 'Identified Crop',
    contextSymptom: 'Reported Symptom',
    contextDuration: 'Duration / Context',
    contextWaiting: 'Waiting for details',
    guidanceSectionTitle: 'Agricultural Guidance Cards',
    guidanceSubtitle: 'Preliminary field guidance from our curated local agricultural knowledge base',
    causesTitle: 'Possible Causes',
    stepsTitle: 'Safe Immediate Checks & Care',
    observeTitle: 'What to Observe in the Field',
    expertTitle: 'When to Consult an Expert',
    helplineLabel: 'Kisan Call Centre',
    examplesTitle: 'Example Questions',
    examplesSubtitle: 'Select a realistic farmer prompt to try the full multi-turn guidance flow',
    examplesTryLabel: 'Ask this question',
    cropsTitle: 'Featured Crops Guide',
    cropsSubtitle: 'Explore quick field hygiene notes or start a question about a specific crop',
    askAboutCropBtn: 'Ask about this crop',
    askAnotherPrompt: 'Want to ask about another crop or symptom? Tap the microphone or type a new question.',
    footerNote:
      'RythuMitra AI provides preliminary agricultural guidance only and never replaces verified advice from local Agriculture Extension Officers or Krishi Vigyan Kendras.',
    ttsFallbackNotice:
      'Spoken voice output is unavailable for this language in your current browser; full written guidance is displayed.',
  },
  hi: {
    navVoice: 'वॉइस डेस्क',
    navConversation: 'बातचीत',
    navCrops: 'फसल गाइड',
    navExamples: 'उदाहरण',
    newQuestionBtn: 'नया सवाल',
    heroKicker: 'आपका वॉइस-फर्स्ट कृषि साथी · తెలుగు · English · हिन्दी',
    heroTitle: 'RythuMitra AI में आपका स्वागत है',
    heroSubtitle:
      'अपनी फसल की समस्या तेलुगु, अंग्रेज़ी या हिंदी में सहजता से बोलकर पूछें और सुरक्षित प्रारंभिक मार्गदर्शन सुनें।',
    languageSectionLabel: 'भाषा चुनें',
    speakSectionTitle: 'अपने कृषि सहायक से बोलें',
    micTapToSpeak: 'बोलने के लिए माइक दबाएं',
    micListening: 'सुन रहा हूँ... साफ बोलें',
    micStop: 'रोकें',
    micRequesting: 'माइक्रोफ़ोन की अनुमति मांगी जा रही है...',
    micProcessing: 'आपके सवाल को समझा जा रहा है...',
    liveHeardLabel: 'पहचाने गए शब्द',
    autoSpeakLabel: 'जवाब बोलकर सुनाएं',
    stopSpeakingBtn: 'आवाज़ रोकें',
    textAlternativeLabel: 'या यहाँ लिखकर पूछें (टेक्स्ट विकल्प)',
    textPlaceholder: 'उदा: मेरे टमाटर के पौधे की पत्तियां पीली पड़ रही हैं...',
    sendBtn: 'पूछें',
    conversationTitle: 'बातचीत और पहचानी गई जानकारी',
    conversationEmptyTitle: 'बोलकर या लिखकर अपनी फसल के बारे में पूछें',
    conversationEmptyDesc:
      'अपनी फसल का नाम और पत्तियों या पौधे पर दिखने वाला लक्षण बताएं। RythuMitra AI जरूरी सवाल पूछकर सुरक्षित प्रारंभिक मार्गदर्शन देगा।',
    farmerLabel: 'किसान',
    assistantLabel: 'RythuMitra AI',
    voiceInputTag: 'आवाज़ द्वारा',
    textInputTag: 'टेक्स्ट द्वारा',
    exampleInputTag: 'उदाहरण सवाल',
    listenAgainBtn: 'फिर से सुनें',
    stopAudioBtn: 'रोकें',
    contextCardTitle: 'वर्तमान खेत विवरण',
    contextCrop: 'फसल',
    contextSymptom: 'लक्षण',
    contextDuration: 'अवधि',
    contextWaiting: 'अभी जानकारी बाकी है',
    guidanceSectionTitle: 'कृषि मार्गदर्शन कार्ड',
    guidanceSubtitle: 'स्थानीय कृषि ज्ञान आधारित सुरक्षित प्रारंभिक मार्गदर्शन',
    causesTitle: 'संभावित कारण',
    stepsTitle: 'सुरक्षित त्वरित कदम',
    observeTitle: 'खेत में क्या देखें',
    expertTitle: 'विशेषज्ञ से कब संपर्क करें',
    helplineLabel: 'किसान कॉल सेंटर',
    examplesTitle: 'उदाहरण प्रश्न',
    examplesSubtitle: 'तुरंत जांचने के लिए किसी प्रश्न पर क्लिक करें या माइक से बोलें',
    examplesTryLabel: 'यह सवाल पूछें',
    cropsTitle: 'प्रमुख फसल गाइड',
    cropsSubtitle: 'अपनी फसल चुनें और तुरंत समस्या पूछें',
    askAboutCropBtn: 'इस फसल के बारे में पूछें',
    askAnotherPrompt: 'क्या आप किसी अन्य फसल के बारे में पूछना चाहते हैं? माइक दबाएं या नीचे लिखें।',
    footerNote:
      'RythuMitra AI केवल प्रारंभिक कृषि मार्गदर्शन देता है। यह स्थानीय कृषि अधिकारी या KVK की प्रमाणित सलाह का विकल्प नहीं है।',
    ttsFallbackNotice:
      'इस ब्राउज़र में हिंदी आवाज़ उपलब्ध नहीं है; पूरा मार्गदर्शन स्क्रीन पर दिखाया गया है।',
  },
};

export const EXAMPLE_QUESTIONS: ExampleQuestionItem[] = [
  {
    id: 'ex-te-tomato',
    language: 'te',
    cropLabel: 'టమాటా · Tomato',
    text: 'Naa tomato chetla aakulu pasupu rangulo maarutunnayi.',
    helperTranslation: 'నా టమాటా చెట్ల ఆకులు పసుపు రంగులోకి మారుతున్నాయి. (My tomato plant leaves are turning yellow.)',
  },
  {
    id: 'ex-te-chilli',
    language: 'te',
    cropLabel: 'మిరప · Chilli',
    text: 'నా మిరప మొక్కల ఆకులు ముడత పడుతున్నాయి.',
    helperTranslation: 'My chilli plant leaves are curling.',
  },
  {
    id: 'ex-en-paddy',
    language: 'en',
    cropLabel: 'Paddy (Rice)',
    text: 'Brown spots are appearing on my paddy crop leaves.',
  },
  {
    id: 'ex-en-cotton',
    language: 'en',
    cropLabel: 'Cotton',
    text: 'My cotton plants have insects and holes on leaves for 4 days.',
  },
  {
    id: 'ex-hi-tomato',
    language: 'hi',
    cropLabel: 'टमाटर · Tomato',
    text: 'मेरे टमाटर के पौधे की पत्तियां पीली पड़ रही हैं।',
    helperTranslation: 'My tomato plant leaves are turning yellow.',
  },
  {
    id: 'ex-hi-cotton',
    language: 'hi',
    cropLabel: 'कपास · Cotton',
    text: 'मेरी कपास की पत्तियां मुड़ रही हैं।',
    helperTranslation: 'My cotton leaves are curling.',
  },
];
