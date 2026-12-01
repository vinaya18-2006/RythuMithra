import type {
  AdvisorApiRequest,
  AdvisorApiResponse,
  AdvisorSessionState,
  CropId,
  GuidanceReport,
  LanguageCode,
  QuickReplyOption,
  SymptomId,
} from '../src/types/advisor';
import {
  CHEMICAL_SAFETY_NOTE,
  CROP_CATALOG,
  EXPERT_DISCLAIMER,
  getCropById,
  getSymptomById,
  KISAN_HELPLINE,
  SYMPTOM_CATALOG,
  SYMPTOM_GUIDANCE,
} from './knowledgeBase';
import { tryOptionalGeminiFallback } from './geminiOptional';

function normalizeInput(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:"'()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesKeyword(normalized: string, keyword: string): boolean {
  const kw = keyword.toLowerCase().trim();
  if (!kw) return false;
  // For non-ASCII scripts (Telugu, Devanagari), substring match is accurate and handles agglutinative suffixes
  if (/[^\x00-\x7F]/.test(kw)) {
    return normalized.includes(kw);
  }
  // For Latin/Romanized text, allow word-boundary prefix match so Telugu/Hindi suffixes work cleanly
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(^|\\s)${escaped}`, 'i');
  return regex.test(normalized);
}

export function detectCrop(text: string): CropId | null {
  const normalized = normalizeInput(text);
  for (const crop of CROP_CATALOG) {
    if (crop.keywords.some((kw) => matchesKeyword(normalized, kw))) {
      return crop.id;
    }
  }
  return null;
}

export function detectSymptom(text: string): SymptomId | null {
  const normalized = normalizeInput(text);
  for (const symptom of SYMPTOM_CATALOG) {
    if (symptom.keywords.some((kw) => matchesKeyword(normalized, kw))) {
      return symptom.id;
    }
  }
  return null;
}

export function detectDurationOrContext(text: string): string | null {
  const trimmed = text.trim();
  const normalized = normalizeInput(text);

  const durationPatterns: RegExp[] = [
    /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|few|couple|several)\s*(day|days|week|weeks|month|months|hour|hours)\b/i,
    /\b(yesterday|today|this morning|last week|last night|recently|just started|since yesterday|after rain|after watering|after irrigation|after spraying)\b/i,
    // Romanized Telugu duration expressions
    /\b(oka|rendu|moodu|nalugu|aidu|aaru|edu|konni)\s*(roju|rojulu|rojula|varam|vaaram|varalu|nela|nelalu)\b/i,
    /\b(ninna|ivala|eeroju|monna|varsham tarvata|neeru pettaka|varam nunchi|rojulu nunchi|rojuluga)\b/i,
    // Native Telugu duration expressions
    /(నిన్న|ఈరోజు|మొన్న|రోజు|రోజులు|రోజుల|వారం|వారాలు|నెల|వర్షం|నీరు పెట్టిన|ఇటీవల|కొన్ని రోజులు)/,
    // Romanized Hindi duration expressions
    /\b(ek|do|teen|char|paanch|chhah|saat|kuch|kai)\s*(din|dino|hafta|hafte|mahina|mahine)\b/i,
    /\b(kal se|aaj se|parso|barish ke baad|sinchai ke baad|hafte se|din se)\b/i,
    // Native Hindi duration expressions
    /(कल से|आज से|परसों|दिन|दिनों|हफ्ता|हफ्ते|सप्ताह|महीना|बारिश के बाद|सिंचाई के बाद|हाल ही)/,
  ];

  for (const pattern of durationPatterns) {
    if (pattern.test(normalized) || pattern.test(trimmed)) {
      return trimmed;
    }
  }
  return null;
}

function getDurationQuickReplies(lang: LanguageCode): QuickReplyOption[] {
  if (lang === 'te') {
    return [
      { id: 'dur-2d', label: '2–3 రోజులుగా', value: '2 నుండి 3 రోజులుగా ఈ సమస్య ఉంది.' },
      { id: 'dur-1w', label: 'ఒక వారంగా', value: 'ఒక వారం నుండి ఆకులు ఇలా ఉన్నాయి.' },
      { id: 'dur-rain', label: 'వర్షం తర్వాత', value: 'ఇటీవల వర్షం పడిన తర్వాత మొదలైంది.' },
    ];
  }
  if (lang === 'hi') {
    return [
      { id: 'dur-2d', label: '2–3 दिनों से', value: 'यह समस्या 2 से 3 दिनों से है।' },
      { id: 'dur-1w', label: 'एक सप्ताह से', value: 'यह समस्या करीब एक सप्ताह से है।' },
      { id: 'dur-rain', label: 'बारिश के बाद से', value: 'हाल की बारिश के बाद से शुरू हुआ है।' },
    ];
  }
  return [
    { id: 'dur-2d', label: '2–3 days', value: 'It started about 2 to 3 days ago.' },
    { id: 'dur-1w', label: 'About 1 week', value: 'It has been happening for about a week.' },
    { id: 'dur-rain', label: 'After recent rain', value: 'It started right after recent rain.' },
  ];
}

function getCropQuickReplies(lang: LanguageCode): QuickReplyOption[] {
  const featured: CropId[] = ['tomato', 'paddy', 'cotton', 'chilli'];
  return featured.map((id) => {
    const crop = getCropById(id)!;
    return {
      id: `crop-${id}`,
      label: crop.names[lang],
      value: crop.names[lang],
    };
  });
}

function getSymptomQuickReplies(lang: LanguageCode): QuickReplyOption[] {
  const featured: SymptomId[] = ['yellow_leaves', 'leaf_curl', 'leaf_spots', 'pests_worms'];
  return featured.map((id) => {
    const symptom = getSymptomById(id)!;
    return {
      id: `sym-${id}`,
      label: symptom.labels[lang],
      value: symptom.labels[lang],
    };
  });
}

function buildCropSpecificTip(cropId: CropId, symptomId: SymptomId, lang: LanguageCode): string | null {
  if (cropId === 'tomato' && symptomId === 'yellow_leaves') {
    return {
      en: 'For tomato crops specifically, check whether older bottom leaves are yellowing first (often moisture or nutrient stress) and avoid splashing soil onto lower foliage while watering.',
      te: 'టమాటా పంటలో ముఖ్యంగా కింది పాత ఆకులు ముందుగా పసుపుగా మారుతున్నాయో గమనించండి మరియు నీరు పెట్టేటప్పుడు మట్టి కింది ఆకులపై చిమ్మకుండా చూడండి.',
      hi: 'टमाटर की फसल में खासतौर पर देखें कि क्या नीचे की पुरानी पत्तियां पहले पीली पड़ रही हैं, और सिंचाई करते समय मिट्टी की छींटें निचली पत्तियों पर न पड़ने दें।',
    }[lang];
  }
  if (cropId === 'paddy' && symptomId === 'leaf_spots') {
    return {
      en: 'In paddy fields, avoid excess standing water during cloudy spells and check whether spots appear on lower blades near bund edges first.',
      te: 'వరి పొలంలో మబ్బు వాతావరణంలో అధిక నీరు నిలవకుండా చూడండి మరియు గట్ల అంచున ఉన్న కింది ఆకులపై మచ్చలు ముందుగా వస్తున్నాయో గమనించండి.',
      hi: 'धान के खेत में बादल वाले मौसम में अधिक पानी जमा न होने दें और देखें कि धब्बे पहले मेड़ के पास वाली निचली पत्तियों पर तो नहीं आ रहे।',
    }[lang];
  }
  if (cropId === 'cotton' && symptomId === 'leaf_curl') {
    return {
      en: 'In cotton crops, gently check the underside of young top leaves in the morning for tiny whiteflies or aphids and keep surrounding bunds weed-free.',
      te: 'పత్తి పంటలో ఉదయం వేళ పై లేత ఆకుల అడుగు భాగంలో తెల్ల దోమ లేదా పేనుబంక ఉందో పరిశీలించి గట్లపై కలుపు లేకుండా చూడండి.',
      hi: 'कपास की फसल में सुबह के समय ऊपरी नई पत्तियों के नीचे सफेद मक्खी या माहू की जांच करें और मेड़ों को साफ रखें।',
    }[lang];
  }
  if (cropId === 'chilli' && symptomId === 'leaf_curl') {
    return {
      en: 'In chilli plots, distinguish upward curling (often linked to thrips) from downward curling (often linked to mites) when describing the plant to your local officer.',
      te: 'మిరప తోటలో ఆకులు పైకి ముడుచుకున్నాయో (తామర పురుగు సంకేతం కావచ్చు) లేక కిందికి ముడుచుకున్నాయో (నల్లి సంకేతం కావచ్చు) గమనించి వ్యవసాయ అధికారికి చెప్పండి.',
      hi: 'मिर्च में यह नोट करें कि पत्तियां ऊपर की ओर मुड़ रही हैं या नीचे की ओर — यह जानकारी कृषि अधिकारी को सही पहचान में मदद करती है।',
    }[lang];
  }
  return null;
}

function buildGuidanceReport(
  cropId: CropId,
  symptomId: SymptomId,
  durationText: string,
  lang: LanguageCode
): GuidanceReport {
  const crop = getCropById(cropId)!;
  const symptom = getSymptomById(symptomId)!;
  const entry = SYMPTOM_GUIDANCE[symptomId];
  const cropTip = buildCropSpecificTip(cropId, symptomId, lang);

  const safeSteps = [...entry.safeImmediateSteps[lang]];
  if (cropTip) {
    safeSteps.unshift(cropTip);
  }

  return {
    cropLabel: crop.names[lang],
    symptomLabel: symptom.labels[lang],
    durationSummary: durationText,
    summary: entry.summary[lang],
    possibleCauses: entry.possibleCauses[lang],
    safeImmediateSteps: safeSteps,
    whatToObserve: entry.whatToObserve[lang],
    whenToSeekExpert: entry.whenToSeekExpert[lang],
    expertDisclaimer: EXPERT_DISCLAIMER[lang],
    chemicalSafetyNote: CHEMICAL_SAFETY_NOTE[lang],
    helplineNumber: KISAN_HELPLINE,
    source: 'local-knowledge-base',
  };
}

function buildGuidanceSpokenReply(report: GuidanceReport, lang: LanguageCode): {
  replyText: string;
  transliterationHelper?: string;
  spokenText: string;
} {
  if (lang === 'te') {
    const firstStep = report.safeImmediateSteps[0] ?? '';
    const secondStep = report.safeImmediateSteps[1] ?? '';
    const replyText = `మీ ${report.cropLabel} పంటలో "${report.symptomLabel}" (${report.durationSummary}) సమస్యకు ప్రాథమిక సూచనలు సిద్ధంగా ఉన్నాయి. ${report.summary} ముందుగా: ${firstStep} దయచేసి ఇది ప్రాథమిక సలహా మాత్రమే — ఖచ్చితమైన నిర్ధారణ కోసం మీ సమీప రైతు భరోసా కేంద్రం లేదా కిసాన్ కాల్ సెంటర్ (${report.helplineNumber}) వారిని సంప్రదించండి.`;
    const spokenText = `${report.cropLabel} పంటలో ${report.symptomLabel} కోసం ప్రాథమిక సూచన. ${report.summary} మొదటి జాగ్రత్త: ${firstStep} రెండవ జాగ్రత్త: ${secondStep} ఖచ్చితమైన నిర్ధారణ కోసం దయచేసి మీ స్థానిక వ్యవసాయ అధికారి లేదా కిసాన్ కాల్ సెంటర్ 1800 180 1551 ను సంప్రదించండి.`;
    return {
      replyText,
      transliterationHelper: `Preliminary guidance ready for ${report.cropLabel} · ${report.symptomLabel}. Review the safe field steps below and verify with your local Agriculture Officer / KVK.`,
      spokenText,
    };
  }

  if (lang === 'hi') {
    const firstStep = report.safeImmediateSteps[0] ?? '';
    const secondStep = report.safeImmediateSteps[1] ?? '';
    const replyText = `आपकी ${report.cropLabel} की फसल में "${report.symptomLabel}" (${report.durationSummary}) के लिए प्रारंभिक मार्गदर्शन तैयार है। ${report.summary} पहला सुरक्षित कदम: ${firstStep} कृपया ध्यान दें कि यह प्रारंभिक सलाह है — पक्की जांच के लिए नजदीकी कृषि अधिकारी या किसान कॉल सेंटर (${report.helplineNumber}) से संपर्क करें।`;
    const spokenText = `${report.cropLabel} में ${report.symptomLabel} के लिए प्रारंभिक सलाह। ${report.summary} पहला कदम: ${firstStep} दूसरा कदम: ${secondStep} पक्के निदान के लिए नजदीकी कृषि अधिकारी या किसान कॉल सेंटर 1800 180 1551 पर संपर्क करें।`;
    return {
      replyText,
      transliterationHelper: `Preliminary guidance ready for ${report.cropLabel} · ${report.symptomLabel}.`,
      spokenText,
    };
  }

  const firstStep = report.safeImmediateSteps[0] ?? '';
  const secondStep = report.safeImmediateSteps[1] ?? '';
  const replyText = `Here is preliminary field guidance for ${report.symptomLabel.toLowerCase()} in ${report.cropLabel} (${report.durationSummary}). ${report.summary} Start with safe checks below and verify with your local Agriculture Extension Officer or Kisan Call Centre (${report.helplineNumber}) before applying any treatment.`;
  const spokenText = `Preliminary guidance for ${report.symptomLabel} in ${report.cropLabel}. ${report.summary} First safe step: ${firstStep} Next: ${secondStep} Please verify with your local Agriculture Officer or call Kisan Call Centre at 1800 180 1551.`;
  return { replyText, spokenText };
}

export async function processFarmerQuery(req: AdvisorApiRequest): Promise<AdvisorApiResponse> {
  const { transcript, language, session } = req;
  const cleaned = transcript.trim();

  if (!cleaned) {
    const emptyMsg = {
      en: 'I did not hear a clear question. Please speak again or type your crop and symptom below.',
      te: 'మీ ప్రశ్న స్పష్టంగా వినిపించలేదు. దయచేసి మళ్ళీ మాట్లాడండి లేదా కింద మీ పంట సమస్యను టైప్ చేయండి.',
      hi: 'आपका सवाल साफ सुनाई नहीं दिया। कृपया फिर से बोलें या नीचे अपनी फसल की समस्या लिखें।',
    }[language];

    return {
      replyText: emptyMsg,
      spokenText: emptyMsg,
      detectedCrop: session.cropId
        ? { id: session.cropId, label: getCropById(session.cropId)!.names[language] }
        : null,
      detectedSymptom: session.symptomId
        ? { id: session.symptomId, label: getSymptomById(session.symptomId)!.labels[language] }
        : null,
      detectedDuration: session.durationText,
      needsFollowUp: true,
      quickReplies: [],
      guidance: null,
      updatedSession: session,
      source: 'local-knowledge-base',
    };
  }

  const newlyDetectedCrop = detectCrop(cleaned);
  const newlyDetectedSymptom = detectSymptom(cleaned);
  const newlyDetectedDuration = detectDurationOrContext(cleaned);

  // If previous guidance was already finished and user mentions a new crop or new symptom, start fresh for that query
  const startingNewConsultation =
    session.stage === 'guidance_ready' && (newlyDetectedCrop !== null || newlyDetectedSymptom !== null);

  const activeCropId: CropId | null = startingNewConsultation
    ? newlyDetectedCrop
    : newlyDetectedCrop ?? session.cropId;

  const activeSymptomId: SymptomId | null = startingNewConsultation
    ? newlyDetectedSymptom
    : newlyDetectedSymptom ?? session.symptomId;

  // If we were specifically awaiting duration and the user responded with a short answer even without regex keywords, accept it gracefully
  let activeDuration: string | null = startingNewConsultation
    ? newlyDetectedDuration
    : newlyDetectedDuration ?? session.durationText;

  if (
    !activeDuration &&
    session.stage === 'awaiting_duration' &&
    !newlyDetectedCrop &&
    !newlyDetectedSymptom &&
    cleaned.length >= 2 &&
    cleaned.length <= 120
  ) {
    activeDuration = cleaned;
  }

  const cropObj = getCropById(activeCropId);
  const symptomObj = getSymptomById(activeSymptomId);

  const detectedCropInfo = cropObj ? { id: cropObj.id, label: cropObj.names[language] } : null;
  const detectedSymptomInfo = symptomObj
    ? { id: symptomObj.id, label: symptomObj.labels[language] }
    : null;

  // Case 1: Both crop & symptom identified, duration/context missing -> Ask duration follow-up!
  if (activeCropId && activeSymptomId && !activeDuration) {
    const cropName = cropObj!.names[language];
    const symptomName = symptomObj!.labels[language];

    const updatedSession: AdvisorSessionState = {
      cropId: activeCropId,
      symptomId: activeSymptomId,
      durationText: null,
      stage: 'awaiting_duration',
    };

    if (language === 'te') {
      const followUp = 'ఈ సమస్య ఎప్పటి నుంచి ఉంది?';
      const replyText = `మీ ${cropName} పంటలో "${symptomName}" ఉన్నట్లు గుర్తించాను. ${followUp} (ఉదాహరణకు: 2–3 రోజులు, ఒక వారం, లేదా ఇటీవల వర్షం తర్వాత?)`;
      return {
        replyText,
        transliterationHelper: `Ee samasya eppati nunchi undi? · How long has this problem been occurring?`,
        spokenText: `మీ ${cropName} పంటలో ${symptomName} ఉన్నట్లు అర్థమైంది. ఈ సమస్య ఎప్పటి నుంచి ఉంది?`,
        detectedCrop: detectedCropInfo,
        detectedSymptom: detectedSymptomInfo,
        detectedDuration: null,
        needsFollowUp: true,
        followUpQuestion: followUp,
        quickReplies: getDurationQuickReplies('te'),
        guidance: null,
        updatedSession,
        source: 'local-knowledge-base',
      };
    }

    if (language === 'hi') {
      const followUp = 'यह समस्या कितने समय से हो रही है?';
      const replyText = `मैंने समझा कि आपकी ${cropName} की फसल में "${symptomName}" दिखाई दे रहा है। ${followUp} (जैसे 2–3 दिन, एक सप्ताह, या हाल की बारिश के बाद से?)`;
      return {
        replyText,
        transliterationHelper: `Yah samasya kitne samay se ho rahi hai? · How long has this problem been occurring?`,
        spokenText: `आपकी ${cropName} की फसल में ${symptomName} की जानकारी मिली। यह समस्या कितने समय से हो रही है?`,
        detectedCrop: detectedCropInfo,
        detectedSymptom: detectedSymptomInfo,
        detectedDuration: null,
        needsFollowUp: true,
        followUpQuestion: followUp,
        quickReplies: getDurationQuickReplies('hi'),
        guidance: null,
        updatedSession,
        source: 'local-knowledge-base',
      };
    }

    const followUp = 'How long has this problem been occurring?';
    const replyText = `I understood that your ${cropName} crop is showing ${symptomName.toLowerCase()}. ${followUp} For example, 2–3 days, about a week, or right after recent rain?`;
    return {
      replyText,
      spokenText: replyText,
      detectedCrop: detectedCropInfo,
      detectedSymptom: detectedSymptomInfo,
      detectedDuration: null,
      needsFollowUp: true,
      followUpQuestion: followUp,
      quickReplies: getDurationQuickReplies('en'),
      guidance: null,
      updatedSession,
      source: 'local-knowledge-base',
    };
  }

  // Case 2: All 3 pieces available (crop + symptom + duration) -> Deliver cautious structured guidance
  if (activeCropId && activeSymptomId && activeDuration) {
    const guidance = buildGuidanceReport(activeCropId, activeSymptomId, activeDuration, language);
    const { replyText, transliterationHelper, spokenText } = buildGuidanceSpokenReply(
      guidance,
      language
    );

    return {
      replyText,
      transliterationHelper,
      spokenText,
      detectedCrop: detectedCropInfo,
      detectedSymptom: detectedSymptomInfo,
      detectedDuration: activeDuration,
      needsFollowUp: false,
      quickReplies: [],
      guidance,
      updatedSession: {
        cropId: activeCropId,
        symptomId: activeSymptomId,
        durationText: activeDuration,
        stage: 'guidance_ready',
      },
      source: 'local-knowledge-base',
    };
  }

  // Case 3: Crop identified, symptom missing -> Ask what symptom they observe
  if (activeCropId && !activeSymptomId) {
    const cropName = cropObj!.names[language];
    const updatedSession: AdvisorSessionState = {
      cropId: activeCropId,
      symptomId: null,
      durationText: activeDuration,
      stage: 'awaiting_symptom',
    };

    if (language === 'te') {
      const followUp = `మీ ${cropName} పంటలో ఏ లక్షణాలు కనిపిస్తున్నాయి?`;
      const replyText = `${followUp} (ఆకులు పసుపుగా మారడం, ఆకు ముడత, మచ్చలు, వాడిపోవడం లేదా పురుగులు?)`;
      return {
        replyText,
        transliterationHelper: `Mee ${cropObj!.names.en} pantalo ye lakshanalu kanipistunnayi? · What symptoms do you see on your ${cropObj!.names.en} plants?`,
        spokenText: replyText,
        detectedCrop: detectedCropInfo,
        detectedSymptom: null,
        detectedDuration: activeDuration,
        needsFollowUp: true,
        followUpQuestion: followUp,
        quickReplies: getSymptomQuickReplies('te'),
        guidance: null,
        updatedSession,
        source: 'local-knowledge-base',
      };
    }

    if (language === 'hi') {
      const followUp = `आपकी ${cropName} की फसल में कौन से लक्षण दिख रहे हैं?`;
      const replyText = `${followUp} (जैसे पत्तियों का पीला पड़ना, पत्ती मुड़ना, धब्बे, मुरझाना या कीड़े?)`;
      return {
        replyText,
        transliterationHelper: `Aapki ${cropObj!.names.en} fasal mein kaun se lakshan dikh rahe hain?`,
        spokenText: replyText,
        detectedCrop: detectedCropInfo,
        detectedSymptom: null,
        detectedDuration: activeDuration,
        needsFollowUp: true,
        followUpQuestion: followUp,
        quickReplies: getSymptomQuickReplies('hi'),
        guidance: null,
        updatedSession,
        source: 'local-knowledge-base',
      };
    }

    const followUp = `What visible signs are you seeing on your ${cropName} plants?`;
    const replyText = `${followUp} For example: yellowing leaves, leaf curling, spots, wilting, or insects?`;
    return {
      replyText,
      spokenText: replyText,
      detectedCrop: detectedCropInfo,
      detectedSymptom: null,
      detectedDuration: activeDuration,
      needsFollowUp: true,
      followUpQuestion: followUp,
      quickReplies: getSymptomQuickReplies('en'),
      guidance: null,
      updatedSession,
      source: 'local-knowledge-base',
    };
  }

  // Case 4: Symptom identified, crop missing -> Ask which crop is affected
  if (!activeCropId && activeSymptomId) {
    const symptomName = symptomObj!.labels[language];
    const updatedSession: AdvisorSessionState = {
      cropId: null,
      symptomId: activeSymptomId,
      durationText: activeDuration,
      stage: 'awaiting_crop',
    };

    if (language === 'te') {
      const followUp = 'ఇది ఏ పంటలో కనిపిస్తోంది?';
      const replyText = `"${symptomName}" సమస్య గురించి అర్థమైంది. ${followUp} (ఉదాహరణకు: టమాటా, వరి, పత్తి లేదా మిరప?)`;
      return {
        replyText,
        transliterationHelper: `Idi ye pantalo kanipistondi? · Which crop is showing this symptom?`,
        spokenText: `${symptomName} గురించి అర్థమైంది. ఇది ఏ పంటలో కనిపిస్తోంది?`,
        detectedCrop: null,
        detectedSymptom: detectedSymptomInfo,
        detectedDuration: activeDuration,
        needsFollowUp: true,
        followUpQuestion: followUp,
        quickReplies: getCropQuickReplies('te'),
        guidance: null,
        updatedSession,
        source: 'local-knowledge-base',
      };
    }

    if (language === 'hi') {
      const followUp = 'यह समस्या किस फसल में दिखाई दे रही है?';
      const replyText = `"${symptomName}" की जानकारी मिली। ${followUp} (जैसे टमाटर, धान, कपास या मिर्च?)`;
      return {
        replyText,
        transliterationHelper: `Yah samasya kis fasal mein dikhai de rahi hai?`,
        spokenText: `${symptomName} की जानकारी मिली। यह किस फसल में हो रहा है?`,
        detectedCrop: null,
        detectedSymptom: detectedSymptomInfo,
        detectedDuration: activeDuration,
        needsFollowUp: true,
        followUpQuestion: followUp,
        quickReplies: getCropQuickReplies('hi'),
        guidance: null,
        updatedSession,
        source: 'local-knowledge-base',
      };
    }

    const followUp = 'Which crop is affected?';
    const replyText = `I noted ${symptomName.toLowerCase()}. ${followUp} For example: tomato, paddy, cotton, or chilli?`;
    return {
      replyText,
      spokenText: replyText,
      detectedCrop: null,
      detectedSymptom: detectedSymptomInfo,
      detectedDuration: activeDuration,
      needsFollowUp: true,
      followUpQuestion: followUp,
      quickReplies: getCropQuickReplies('en'),
      guidance: null,
      updatedSession,
      source: 'local-knowledge-base',
    };
  }

  // Case 5: Neither crop nor symptom recognized from local KB
  // Optional server-side Gemini fallback ONLY if a valid GEMINI_API_KEY is present; otherwise safe local fallback
  const optionalGeminiReply = await tryOptionalGeminiFallback(cleaned, language);
  if (optionalGeminiReply) {
    return {
      replyText: optionalGeminiReply.replyText,
      spokenText: optionalGeminiReply.spokenText,
      detectedCrop: null,
      detectedSymptom: null,
      detectedDuration: null,
      needsFollowUp: true,
      quickReplies: getCropQuickReplies(language),
      guidance: null,
      updatedSession: {
        cropId: null,
        symptomId: null,
        durationText: null,
        stage: 'initial',
      },
      source: 'local-plus-gemini',
    };
  }

  // Deterministic safe fallback for unknown crops/symptoms (never fabricates diagnosis)
  if (language === 'te') {
    const replyText = `మీరు చెప్పిన "${cleaned}" లో పంట పేరు లేదా స్పష్టమైన లక్షణాన్ని నేను ఖచ్చితంగా గుర్తించలేకపోయాను. ఊహించి తప్పుడు సలహా ఇవ్వకుండా, దయచేసి పంట పేరు (ఉదా: టమాటా, వరి, పత్తి, మిరప) మరియు ఆకులపై కనిపించే మార్పును చెప్పండి. అత్యవసరమైతే కిసాన్ కాల్ సెంటర్ (${KISAN_HELPLINE}) ను సంప్రదించండి.`;
    return {
      replyText,
      transliterationHelper:
        'Could not clearly match a crop and symptom yet. Please mention your crop name and what you notice on leaves, stems, or fruits.',
      spokenText:
        'పంట పేరు మరియు లక్షణం స్పష్టంగా గుర్తించలేకపోయాను. దయచేసి పంట పేరు మరియు ఆకులపై కనిపించే సమస్యను చెప్పండి.',
      detectedCrop: null,
      detectedSymptom: null,
      detectedDuration: null,
      needsFollowUp: true,
      quickReplies: getCropQuickReplies('te'),
      guidance: null,
      updatedSession: {
        cropId: null,
        symptomId: null,
        durationText: null,
        stage: 'initial',
      },
      source: 'local-knowledge-base',
    };
  }

  if (language === 'hi') {
    const replyText = `आपके संदेश "${cleaned}" में फसल का नाम और साफ लक्षण स्पष्ट नहीं हो पाए। गलत अनुमान से बचने के लिए कृपया फसल का नाम (जैसे टमाटर, धान, कपास, मिर्च) और पत्तियों या पौधे पर दिखने वाला बदलाव बताएं। जरूरत होने पर किसान कॉल सेंटर (${KISAN_HELPLINE}) पर भी बात कर सकते हैं।`;
    return {
      replyText,
      transliterationHelper:
        'Could not clearly match a crop and symptom yet. Please tell me your crop name and the visible sign on leaves or stems.',
      spokenText:
        'फसल का नाम और लक्षण साफ नहीं मिल पाए। कृपया फसल का नाम और पौधे पर दिखने वाली समस्या बताएं।',
      detectedCrop: null,
      detectedSymptom: null,
      detectedDuration: null,
      needsFollowUp: true,
      quickReplies: getCropQuickReplies('hi'),
      guidance: null,
      updatedSession: {
        cropId: null,
        symptomId: null,
        durationText: null,
        stage: 'initial',
      },
      source: 'local-knowledge-base',
    };
  }

  const replyText = `I could not clearly identify a specific crop and visible symptom from "${cleaned}". To avoid guessing or giving inaccurate advice, please tell me which crop you are growing (such as tomato, paddy, cotton, or chilli) and what you see on the leaves, stems, or fruits. For urgent local help, you can also call Kisan Call Centre at ${KISAN_HELPLINE}.`;
  return {
    replyText,
    spokenText:
      'I could not clearly identify the crop and symptom yet. Please tell me which crop you are growing and what changes you see on the leaves or plants.',
    detectedCrop: null,
    detectedSymptom: null,
    detectedDuration: null,
    needsFollowUp: true,
    quickReplies: getCropQuickReplies('en'),
    guidance: null,
    updatedSession: {
      cropId: null,
      symptomId: null,
      durationText: null,
      stage: 'initial',
    },
    source: 'local-knowledge-base',
  };
}
