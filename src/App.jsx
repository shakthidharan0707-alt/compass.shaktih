import React, { useState, useMemo } from "react";
import { Sparkles, Calculator, MapPin, CheckCircle2, XCircle, Globe, ArrowRight, IndianRupee, Send, Building2, Users, Banknote, Clock, TrendingUp, SlidersHorizontal } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

/* ---------------- i18n ---------------- */
const STRINGS = {
  en: {
    appName: "Compass",
    tagline: "Find your credit scheme, calculate your EMI, locate your partner bank",
    step1: "1. Recommend",
    step2: "2. Calculate",
    step3: "3. Locate",
    step4: "4. Track",
    modeCitizen: "I'm a Citizen",
    modePartner: "I'm a Channel Partner",
    modeImpact: "Impact",
    modeSimulate: "Simulate",
    simulateTitle: "Policy simulator",
    simulateIntro: "Adjust scheme parameters and see how it changes the outcome for a sample applicant — without touching the live rules.",
    simSampleApplicant: "Sample applicant",
    simCost: "Project cost (₹)",
    simIncome: "Annual income (₹)",
    simAdjustPolicy: "Adjust policy",
    simIncomeCeiling: "Income ceiling (₹)",
    simMicroCeiling: "Micro finance ceiling (₹)",
    simMicroRate: "Micro finance rate (% p.a.)",
    simTermRate: "Term loan rate (% p.a.)",
    simCurrentPolicy: "Current policy",
    simSimulatedPolicy: "Simulated policy",
    simResetPolicy: "Reset to current policy",
    simEligibleFor: "Eligible",
    simIneligible: "Not eligible",
    simEmi: "EMI",
    impactTitle: "Ecosystem impact",
    statTotalApps: "Applications routed",
    statTotalRouted: "Total loan value routed",
    statTotalDisbursed: "Total disbursed",
    statTotalSaved: "Total saved vs. informal lending",
    byScheme: "Applications by scheme",
    byCategory: "Applications by community",
    byStatus: "Applications by status",
    noImpactData: "No applications yet — route one as a citizen to see impact data here.",
    formTitle: "Tell us about your need",
    category: "Which community do you belong to?",
    categorySc: "SC",
    categorySt: "ST",
    categoryObc: "OBC",
    categoryPwd: "PWD",
    categoryNo: "None of these",
    categoryNote: "Each community routes through its own dedicated finance corporation (NSFDC / NSTFDC / NBCFDC / NDFDC). If you're not sure, your local SCA office can confirm.",
    projectType: "What is this loan for?",
    micro: "Small business / project",
    education: "Education",
    cost: "Estimated project / course cost (₹)",
    income: "Annual family income (₹)",
    getRecommendation: "Find my scheme",
    notEligible: "Not eligible for a concessional scheme",
    notEligibleCategory: "This channel finance network serves SC, ST, OBC, and PWD beneficiaries only",
    eligibleFor: "Recommended scheme",
    why: "Why this scheme",
    goToCalculator: "Calculate EMI for this scheme",
    loanAmount: "Loan amount (₹)",
    tenure: "Tenure (months)",
    calculate: "Calculate EMI",
    monthlyEMI: "Monthly EMI",
    moratorium: "Moratorium period",
    totalInterest: "Total interest payable",
    totalPayment: "Total repayment",
    goToLocator: "Find nearest partner",
    yourCity: "Your city",
    nearestPartners: "Eligible Channel Partners near you",
    distanceAway: "away",
    eligible: "Eligible",
    notRecommended: "Not recommended — high NPA",
    schemeHandled: "Handles",
    startOver: "Start over",
    trustNote: "Modeled on India's community-specific apex finance corporations (NSFDC, NSTFDC, NBCFDC, NDFDC) and their channel partner networks (SCAs, PSBs, RRBs, NBFC-MFIs). This is a hackathon prototype, not an official government platform.",
    routeButton: "Route application here",
    cannotRoute: "Flagged, cannot route",
    routedNote: "Application routed. You can track its status in the Track tab.",
    myApplications: "My applications",
    noApplicationsCitizen: "You haven't routed an application yet — go to Locate and pick a partner.",
    appId: "Application",
    routedTo: "Routed to",
    statusSubmitted: "Submitted",
    statusApproved: "Approved",
    statusDisbursed: "Disbursed",
    statusRejected: "Rejected",
    partnerDashTitle: "Channel Partner Dashboard",
    selectYourOrg: "Your organization",
    fundUtilization: "Fund utilization status",
    fundHealthy: "Healthy",
    fundHighNpa: "High NPA",
    incomingApplications: "Incoming applications",
    noApplicationsPartner: "No applications routed to your organization yet.",
    actionApprove: "Approve",
    actionReject: "Reject",
    actionDisburse: "Mark disbursed",
    literacyTitle: "Know what you're saving",
    literacyIntro: "The same loan from an informal moneylender typically costs far more. Here's the difference, for your numbers:",
    thisScheme: "This scheme",
    localLender: "Local moneylender (illustrative, ~36% p.a.)",
    youSave: "You save",
    glossaryTitle: "Plain-language glossary",
    glossaryEmiTerm: "EMI",
    glossaryEmiDef: "Equated Monthly Installment — the fixed amount you repay every month until the loan is fully paid off.",
    glossaryMoratoriumTerm: "Moratorium",
    glossaryMoratoriumDef: "A grace period after taking the loan during which you don't have to start repaying yet.",
    glossaryNpaTerm: "NPA",
    glossaryNpaDef: "Non-Performing Asset — a loan a bank hasn't been repaid on for a long time. Partners with high NPAs are flagged so your application isn't delayed by their fund shortage.",
  },
  hi: {
    appName: "दिशा",
    tagline: "अपनी योजना खोजें, EMI की गणना करें, साझेदार बैंक ढूंढें",
    step1: "1. सुझाव",
    step2: "2. गणना",
    step3: "3. स्थान",
    step4: "4. ट्रैक",
    modeCitizen: "मैं एक नागरिक हूं",
    modePartner: "मैं एक चैनल पार्टनर हूं",
    modeImpact: "प्रभाव",
    modeSimulate: "अनुकरण",
    simulateTitle: "नीति सिम्युलेटर",
    simulateIntro: "योजना पैरामीटर समायोजित करें और देखें कि यह एक नमूना आवेदक के परिणाम को कैसे बदलता है — वास्तविक नियमों को छुए बिना।",
    simSampleApplicant: "नमूना आवेदक",
    simCost: "परियोजना लागत (₹)",
    simIncome: "वार्षिक आय (₹)",
    simAdjustPolicy: "नीति समायोजित करें",
    simIncomeCeiling: "आय सीमा (₹)",
    simMicroCeiling: "माइक्रो फाइनेंस सीमा (₹)",
    simMicroRate: "माइक्रो फाइनेंस दर (% प्रति वर्ष)",
    simTermRate: "टर्म लोन दर (% प्रति वर्ष)",
    simCurrentPolicy: "वर्तमान नीति",
    simSimulatedPolicy: "अनुकरणित नीति",
    simResetPolicy: "वर्तमान नीति पर रीसेट करें",
    simEligibleFor: "पात्र",
    simIneligible: "पात्र नहीं",
    simEmi: "EMI",
    impactTitle: "पारिस्थितिकी तंत्र प्रभाव",
    statTotalApps: "भेजे गए आवेदन",
    statTotalRouted: "कुल भेजा गया ऋण मूल्य",
    statTotalDisbursed: "कुल वितरित",
    statTotalSaved: "अनौपचारिक ऋण की तुलना में कुल बचत",
    byScheme: "योजना अनुसार आवेदन",
    byCategory: "समुदाय अनुसार आवेदन",
    byStatus: "स्थिति अनुसार आवेदन",
    noImpactData: "अभी तक कोई आवेदन नहीं — नागरिक के रूप में एक आवेदन भेजें ताकि यहां प्रभाव डेटा दिखे।",
    formTitle: "अपनी आवश्यकता बताएं",
    category: "आप किस समुदाय से हैं?",
    categorySc: "SC",
    categorySt: "ST",
    categoryObc: "OBC",
    categoryPwd: "PWD",
    categoryNo: "इनमें से कोई नहीं",
    categoryNote: "हर समुदाय अपने समर्पित वित्त निगम (NSFDC / NSTFDC / NBCFDC / NDFDC) के माध्यम से आवेदन करता है। यदि आप निश्चित नहीं हैं, तो आपका स्थानीय SCA कार्यालय पुष्टि कर सकता है।",
    projectType: "यह ऋण किसके लिए है?",
    micro: "छोटा व्यवसाय / परियोजना",
    education: "शिक्षा",
    cost: "अनुमानित लागत (₹)",
    income: "वार्षिक पारिवारिक आय (₹)",
    getRecommendation: "मेरी योजना खोजें",
    notEligible: "रियायती योजना के लिए पात्र नहीं",
    notEligibleCategory: "यह चैनल फाइनेंस नेटवर्क केवल SC, ST, OBC और PWD लाभार्थियों के लिए है",
    eligibleFor: "अनुशंसित योजना",
    why: "यह योजना क्यों",
    goToCalculator: "इस योजना के लिए EMI गणना करें",
    loanAmount: "ऋण राशि (₹)",
    tenure: "अवधि (महीने)",
    calculate: "EMI गणना करें",
    monthlyEMI: "मासिक EMI",
    moratorium: "अधिस्थगन अवधि",
    totalInterest: "कुल देय ब्याज",
    totalPayment: "कुल पुनर्भुगतान",
    goToLocator: "निकटतम साझेदार खोजें",
    yourCity: "आपका शहर",
    nearestPartners: "आपके पास पात्र चैनल पार्टनर",
    distanceAway: "दूर",
    eligible: "पात्र",
    notRecommended: "अनुशंसित नहीं — उच्च NPA",
    schemeHandled: "संभालता है",
    startOver: "फिर से शुरू करें",
    trustNote: "भारत के समुदाय-विशिष्ट शीर्ष वित्त निगमों (NSFDC, NSTFDC, NBCFDC, NDFDC) और उनके चैनल पार्टनर नेटवर्क (SCA, PSB, RRB, NBFC-MFI) पर आधारित। यह एक हैकाथॉन प्रोटोटाइप है, आधिकारिक सरकारी प्लेटफ़ॉर्म नहीं।",
    routeButton: "यहां आवेदन भेजें",
    cannotRoute: "फ़्लैग किया गया, भेज नहीं सकते",
    routedNote: "आवेदन भेज दिया गया। आप ट्रैक टैब में स्थिति देख सकते हैं।",
    myApplications: "मेरे आवेदन",
    noApplicationsCitizen: "आपने अभी तक कोई आवेदन नहीं भेजा है — स्थान टैब में जाकर एक साझेदार चुनें।",
    appId: "आवेदन",
    routedTo: "भेजा गया",
    statusSubmitted: "भेजा गया",
    statusApproved: "स्वीकृत",
    statusDisbursed: "वितरित",
    statusRejected: "अस्वीकृत",
    partnerDashTitle: "चैनल पार्टनर डैशबोर्ड",
    selectYourOrg: "आपका संगठन",
    fundUtilization: "फंड उपयोग स्थिति",
    fundHealthy: "स्वस्थ",
    fundHighNpa: "उच्च NPA",
    incomingApplications: "आने वाले आवेदन",
    noApplicationsPartner: "आपके संगठन को अभी तक कोई आवेदन नहीं भेजा गया है।",
    actionApprove: "स्वीकृत करें",
    actionReject: "अस्वीकार करें",
    actionDisburse: "वितरित के रूप में चिह्नित करें",
    literacyTitle: "जानें आप कितनी बचत कर रहे हैं",
    literacyIntro: "अनौपचारिक साहूकार से वही ऋण आमतौर पर कहीं अधिक महंगा पड़ता है। आपके आंकड़ों के अनुसार अंतर यह है:",
    thisScheme: "यह योजना",
    localLender: "स्थानीय साहूकार (उदाहरणस्वरूप, ~36% प्रति वर्ष)",
    youSave: "आपकी बचत",
    glossaryTitle: "सरल भाषा में शब्दावली",
    glossaryEmiTerm: "EMI",
    glossaryEmiDef: "समान मासिक किस्त — वह निश्चित राशि जो आप हर महीने चुकाते हैं जब तक ऋण पूरी तरह चुका न हो जाए।",
    glossaryMoratoriumTerm: "अधिस्थगन",
    glossaryMoratoriumDef: "ऋण लेने के बाद की छूट अवधि जिसमें आपको अभी चुकौती शुरू नहीं करनी होती।",
    glossaryNpaTerm: "NPA",
    glossaryNpaDef: "गैर-निष्पादित परिसंपत्ति — एक ऐसा ऋण जिसकी लंबे समय से चुकौती नहीं हुई है। उच्च NPA वाले साझेदारों को फ़्लैग किया जाता है ताकि आपका आवेदन उनकी फंड कमी से प्रभावित न हो।",
  },
  ta: {
    appName: "திசைகாட்டி",
    tagline: "உங்கள் கடன் திட்டத்தைக் கண்டறியவும், EMI கணக்கிடவும், பங்குதாரர் வங்கியைக் கண்டறியவும்",
    step1: "1. பரிந்துரை",
    step2: "2. கணக்கீடு",
    step3: "3. இடம்",
    step4: "4. கண்காணிப்பு",
    modeCitizen: "நான் ஒரு குடிமகன்",
    modePartner: "நான் ஒரு சேனல் பங்குதாரர்",
    modeImpact: "தாக்கம்",
    modeSimulate: "உருவகப்படுத்து",
    simulateTitle: "கொள்கை உருவகப்படுத்தி",
    simulateIntro: "திட்ட அளவுருக்களை சரிசெய்து, ஒரு மாதிரி விண்ணப்பதாரருக்கான முடிவு எப்படி மாறுகிறது என்பதைப் பாருங்கள் — நேரடி விதிகளைத் தொடாமல்.",
    simSampleApplicant: "மாதிரி விண்ணப்பதாரர்",
    simCost: "திட்ட செலவு (₹)",
    simIncome: "வருடாந்திர வருமானம் (₹)",
    simAdjustPolicy: "கொள்கையை சரிசெய்யவும்",
    simIncomeCeiling: "வருமான வரம்பு (₹)",
    simMicroCeiling: "மைக்ரோ ஃபைனான்ஸ் வரம்பு (₹)",
    simMicroRate: "மைக்ரோ ஃபைனான்ஸ் வட்டி (% ஆண்டுக்கு)",
    simTermRate: "டெர்ம் லோன் வட்டி (% ஆண்டுக்கு)",
    simCurrentPolicy: "தற்போதைய கொள்கை",
    simSimulatedPolicy: "உருவகப்படுத்தப்பட்ட கொள்கை",
    simResetPolicy: "தற்போதைய கொள்கைக்கு மீட்டமை",
    simEligibleFor: "தகுதியானது",
    simIneligible: "தகுதியற்றது",
    simEmi: "EMI",
    impactTitle: "சுற்றுச்சூழல் அமைப்பு தாக்கம்",
    statTotalApps: "அனுப்பப்பட்ட விண்ணப்பங்கள்",
    statTotalRouted: "மொத்த அனுப்பப்பட்ட கடன் மதிப்பு",
    statTotalDisbursed: "மொத்தம் வழங்கப்பட்டது",
    statTotalSaved: "அசாதாரண கடனுடன் ஒப்பிடும்போது மொத்த சேமிப்பு",
    byScheme: "திட்டம் வாரியாக விண்ணப்பங்கள்",
    byCategory: "சமூகம் வாரியாக விண்ணப்பங்கள்",
    byStatus: "நிலை வாரியாக விண்ணப்பங்கள்",
    noImpactData: "இன்னும் விண்ணப்பங்கள் இல்லை — குடிமகனாக ஒரு விண்ணப்பத்தை அனுப்பி இங்கே தாக்க தரவைக் காணவும்.",
    formTitle: "உங்கள் தேவையைச் சொல்லுங்கள்",
    category: "நீங்கள் எந்த சமூகத்தைச் சேர்ந்தவர்?",
    categorySc: "SC",
    categorySt: "ST",
    categoryObc: "OBC",
    categoryPwd: "PWD",
    categoryNo: "இவை எதுவும் இல்லை",
    categoryNote: "ஒவ்வொரு சமூகமும் அதன் சொந்த அர்ப்பணிப்பு நிதி நிறுவனம் (NSFDC / NSTFDC / NBCFDC / NDFDC) மூலம் விண்ணப்பிக்கிறது. உறுதியாக தெரியவில்லை என்றால், உங்கள் உள்ளூர் SCA அலுவலகம் உறுதிப்படுத்தும்.",
    projectType: "இந்த கடன் எதற்காக?",
    micro: "சிறு வணிகம் / திட்டம்",
    education: "கல்வி",
    cost: "மதிப்பிடப்பட்ட செலவு (₹)",
    income: "வருடாந்திர குடும்ப வருமானம் (₹)",
    getRecommendation: "எனது திட்டத்தைக் கண்டறியவும்",
    notEligible: "சலுகை திட்டத்திற்கு தகுதியற்றது",
    notEligibleCategory: "இந்த சேனல் நிதி நெட்வொர்க் SC, ST, OBC மற்றும் PWD பயனாளிகளுக்கு மட்டுமே",
    eligibleFor: "பரிந்துரைக்கப்பட்ட திட்டம்",
    why: "ஏன் இந்த திட்டம்",
    goToCalculator: "இந்த திட்டத்திற்கான EMI ஐ கணக்கிடவும்",
    loanAmount: "கடன் தொகை (₹)",
    tenure: "காலஅளவு (மாதங்கள்)",
    calculate: "EMI கணக்கிடவும்",
    monthlyEMI: "மாதாந்திர EMI",
    moratorium: "தள்ளுபடி காலம்",
    totalInterest: "மொத்த வட்டி",
    totalPayment: "மொத்த திருப்பிச் செலுத்தல்",
    goToLocator: "அருகிலுள்ள பங்குதாரரைக் கண்டறியவும்",
    yourCity: "உங்கள் நகரம்",
    nearestPartners: "உங்களுக்கு அருகிலுள்ள தகுதியான சேனல் பங்குதாரர்கள்",
    distanceAway: "தூரம்",
    eligible: "தகுதியானது",
    notRecommended: "பரிந்துரைக்கப்படவில்லை — அதிக NPA",
    schemeHandled: "கையாளுகிறது",
    startOver: "மீண்டும் தொடங்கு",
    trustNote: "இந்தியாவின் சமூக-குறிப்பிட்ட உயர்நிலை நிதி நிறுவனங்கள் (NSFDC, NSTFDC, NBCFDC, NDFDC) மற்றும் அவற்றின் சேனல் பங்குதாரர் நெட்வொர்க் (SCA, PSB, RRB, NBFC-MFI) அடிப்படையில். இது ஒரு ஹேக்கத்தான் முன்மாதிரி, அதிகாரப்பூர்வ அரசு தளம் அல்ல.",
    routeButton: "விண்ணப்பத்தை இங்கே அனுப்பவும்",
    cannotRoute: "கொடியிடப்பட்டது, அனுப்ப முடியாது",
    routedNote: "விண்ணப்பம் அனுப்பப்பட்டது. கண்காணிப்பு தாவலில் நிலையைக் காணலாம்.",
    myApplications: "எனது விண்ணப்பங்கள்",
    noApplicationsCitizen: "நீங்கள் இன்னும் விண்ணப்பம் அனுப்பவில்லை — இடம் தாவலுக்குச் சென்று ஒரு பங்குதாரரைத் தேர்ந்தெடுக்கவும்.",
    appId: "விண்ணப்பம்",
    routedTo: "அனுப்பப்பட்டது",
    statusSubmitted: "சமர்ப்பிக்கப்பட்டது",
    statusApproved: "அங்கீகரிக்கப்பட்டது",
    statusDisbursed: "வழங்கப்பட்டது",
    statusRejected: "நிராகரிக்கப்பட்டது",
    partnerDashTitle: "சேனல் பங்குதாரர் டாஷ்போர்டு",
    selectYourOrg: "உங்கள் அமைப்பு",
    fundUtilization: "நிதி பயன்பாட்டு நிலை",
    fundHealthy: "ஆரோக்கியமானது",
    fundHighNpa: "அதிக NPA",
    incomingApplications: "வரும் விண்ணப்பங்கள்",
    noApplicationsPartner: "உங்கள் அமைப்புக்கு இன்னும் விண்ணப்பங்கள் அனுப்பப்படவில்லை.",
    actionApprove: "அங்கீகரிக்கவும்",
    actionReject: "நிராகரிக்கவும்",
    actionDisburse: "வழங்கப்பட்டதாகக் குறிக்கவும்",
    literacyTitle: "நீங்கள் சேமிப்பதை அறியுங்கள்",
    literacyIntro: "இதே கடனுக்கு உள்ளூர் வட்டிக்கடைக்காரரிடம் வழக்கமாக அதிக செலவு ஆகும். உங்கள் எண்களுக்கான வேறுபாடு இதோ:",
    thisScheme: "இந்த திட்டம்",
    localLender: "உள்ளூர் வட்டிக்கடைக்காரர் (உதாரணம், ~36% ஆண்டுக்கு)",
    youSave: "நீங்கள் சேமிப்பது",
    glossaryTitle: "எளிய மொழி சொற்களஞ்சியம்",
    glossaryEmiTerm: "EMI",
    glossaryEmiDef: "சம மாதத் தவணை — கடன் முழுவதும் திருப்பிச் செலுத்தப்படும் வரை ஒவ்வொரு மாதமும் நீங்கள் செலுத்தும் நிலையான தொகை.",
    glossaryMoratoriumTerm: "தள்ளுபடி காலம்",
    glossaryMoratoriumDef: "கடன் வாங்கிய பிறகு திருப்பிச் செலுத்தத் தொடங்க வேண்டாத சலுகை காலம்.",
    glossaryNpaTerm: "NPA",
    glossaryNpaDef: "செயல்படாத சொத்து — நீண்ட காலமாக திரும்பச் செலுத்தப்படாத கடன். அதிக NPA உள்ள பங்குதாரர்கள் கொடியிடப்படுவார்கள், இதனால் உங்கள் விண்ணப்பம் அவர்களின் நிதி பற்றாக்குறையால் தாமதமாகாது.",
  },
};

const LANG_ORDER = ["en", "hi", "ta"];
const LANG_LABEL = { en: "EN", hi: "हिं", ta: "தமிழ்" };

/* ---------------- Mock scheme + partner data ---------------- */
const CITIES = {
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.7041, lng: 77.1025 },
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Kolkata: { lat: 22.5726, lng: 88.3639 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714 },
};

const PARTNERS = [
  { name: "Tamil Nadu SC/ST Corp (SCA)", type: "SCA", city: "Chennai", lat: 13.06, lng: 80.25, schemes: ["micro", "term"], categories: ["sc", "st"], status: "healthy" },
  { name: "TN Backward Classes Corp (SCA)", type: "SCA", city: "Chennai", lat: 13.04, lng: 80.23, schemes: ["micro", "term"], categories: ["obc"], status: "healthy" },
  { name: "Canara Bank — Anna Salai", type: "PSB", city: "Chennai", lat: 13.05, lng: 80.24, schemes: ["micro", "term", "education"], categories: ["sc", "st", "obc", "pwd"], status: "healthy" },
  { name: "Tamil Nadu Grama Bank", type: "RRB", city: "Chennai", lat: 13.1, lng: 80.29, schemes: ["micro"], categories: ["sc", "st"], status: "high_npa" },
  { name: "Maharashtra SCA", type: "SCA", city: "Mumbai", lat: 19.06, lng: 72.87, schemes: ["micro", "term"], categories: ["sc", "st"], status: "healthy" },
  { name: "Bank of Baroda — Dadar", type: "PSB", city: "Mumbai", lat: 19.02, lng: 72.84, schemes: ["term", "education"], categories: ["sc", "st", "obc", "pwd"], status: "healthy" },
  { name: "Delhi NBFC-MFI Trust", type: "NBFC-MFI", city: "Delhi", lat: 28.65, lng: 77.23, schemes: ["micro"], categories: ["sc", "obc"], status: "healthy" },
  { name: "NDFDC Regional Office", type: "SCA", city: "Delhi", lat: 28.6, lng: 77.2, schemes: ["micro", "term", "education"], categories: ["pwd"], status: "healthy" },
  { name: "Punjab National Bank — CP", type: "PSB", city: "Delhi", lat: 28.63, lng: 77.22, schemes: ["term", "education"], categories: ["sc", "st", "obc", "pwd"], status: "high_npa" },
  { name: "Karnataka SCA", type: "SCA", city: "Bengaluru", lat: 12.97, lng: 77.59, schemes: ["micro", "term"], categories: ["sc", "st"], status: "healthy" },
  { name: "State Bank — MG Road", type: "PSB", city: "Bengaluru", lat: 12.98, lng: 77.61, schemes: ["micro", "term", "education"], categories: ["sc", "st", "obc", "pwd"], status: "healthy" },
  { name: "West Bengal Grama Bank", type: "RRB", city: "Kolkata", lat: 22.58, lng: 88.4, schemes: ["micro", "education"], categories: ["sc", "st", "obc"], status: "healthy" },
  { name: "Telangana SCA", type: "SCA", city: "Hyderabad", lat: 17.4, lng: 78.48, schemes: ["term"], categories: ["sc", "st"], status: "healthy" },
  { name: "Union Bank — Kothrud", type: "PSB", city: "Pune", lat: 18.5, lng: 73.8, schemes: ["micro", "education"], categories: ["sc", "st", "obc", "pwd"], status: "healthy" },
  { name: "Gujarat NBFC-MFI Sahyog", type: "NBFC-MFI", city: "Ahmedabad", lat: 23.03, lng: 72.58, schemes: ["micro"], categories: ["obc", "pwd"], status: "high_npa" },
];

// Each community routes through its own dedicated apex finance corporation in the real
// channel finance system — this is the structural fact being modeled, not an invented one.
// Loan ceilings and rate bands are kept identical across categories since we have no verified
// per-category source for a prototype; only the corporation/scheme name differs.
const CATEGORY_META = {
  sc: { corp: "NSFDC", corpFull: "National Scheduled Castes Finance & Development Corporation" },
  st: { corp: "NSTFDC", corpFull: "National Scheduled Tribes Finance & Development Corporation" },
  obc: { corp: "NBCFDC", corpFull: "National Backward Classes Finance & Development Corporation" },
  pwd: { corp: "NDFDC", corpFull: "National Divyangjan Finance & Development Corporation" },
};

function schemeSet(corp) {
  const p = corp ? `${corp} ` : "";
  return {
    micro: { label: `${p}Micro Finance Scheme`, rateMin: 6.5, rateMax: 8, moratorium: "3–6 months", ceiling: 140000 },
    term: { label: `${p}Term Loan Scheme`, rateMin: 8, rateMax: 15, moratorium: "6–12 months", ceiling: 5000000 },
    education: { label: `${p}Educational Loan Scheme`, rateMin: 6.5, rateMax: 8, moratorium: "Course duration + 6 months", ceiling: 5000000 },
  };
}

const SCHEME_META = {
  sc: schemeSet(CATEGORY_META.sc.corp),
  st: schemeSet(CATEGORY_META.st.corp),
  obc: schemeSet(CATEGORY_META.obc.corp),
  pwd: schemeSet(CATEGORY_META.pwd.corp),
};

// Same numbers for every category (see note above) — used by the policy simulator and by
// anything that needs a single representative rate/ceiling set regardless of which category
// is selected.
const GENERIC_SCHEME_META = schemeSet("");

// Illustrative reference rate for informal/local moneylenders in India — commonly cited range is 24–60% p.a.
// Used only to show the scale of savings from a concessional scheme; not sourced per-region.
const INFORMAL_LENDER_RATE = 36;

/* ---------------- Rule engine ---------------- */
function recommendScheme({ category, projectType, cost, income }) {
  if (!CATEGORY_META[category]) {
    return { eligible: false, categoryBlock: true, reason: "This concessional channel finance network serves SC, ST, OBC, and PWD beneficiaries. Other applicants should check their state's general MSME or education loan schemes." };
  }
  const meta = SCHEME_META[category];
  if (income > 500000) {
    return { eligible: false, reason: "Annual family income exceeds the ₹5,00,000 ceiling for concessional schemes." };
  }
  if (projectType === "education") {
    return { eligible: true, key: "education", category, reason: `You selected an education loan, and your income qualifies for the concessional ${meta.education.label}.` };
  }
  if (cost <= meta.micro.ceiling) {
    return { eligible: true, key: "micro", category, reason: `Your project cost of ₹${cost.toLocaleString("en-IN")} fits within the ${meta.micro.label}'s ₹1.4 lakh ceiling — the fastest, lowest-rate option.` };
  }
  if (cost <= meta.term.ceiling) {
    return { eligible: true, key: "term", category, reason: `Your project cost of ₹${cost.toLocaleString("en-IN")} exceeds the Micro Finance limit but fits within the ${meta.term.label}'s ₹50 lakh ceiling.` };
  }
  return { eligible: false, reason: "Project cost exceeds the ₹50,00,000 ceiling for any concessional scheme under this channel." };
}

// Parameterized version of the rule engine for the policy simulator — takes officer-adjustable
// ceilings/rates instead of the fixed constants above, so a "what if" doesn't touch the real rules.
function recommendSchemeSim({ projectType, cost, income, params }) {
  if (income > params.incomeCeiling) {
    return { eligible: false, reason: `Income exceeds ₹${params.incomeCeiling.toLocaleString("en-IN")} ceiling` };
  }
  if (projectType === "education") {
    return { eligible: true, key: "education", rate: params.eduRate };
  }
  if (cost <= params.microCeiling) {
    return { eligible: true, key: "micro", rate: params.microRate };
  }
  if (cost <= params.termCeiling) {
    return { eligible: true, key: "term", rate: params.termRate };
  }
  return { eligible: false, reason: `Cost exceeds ₹${params.termCeiling.toLocaleString("en-IN")} ceiling` };
}

function calculateEMI(principal, annualRatePct, tenureMonths) {
  const r = annualRatePct / 1200;
  if (r === 0) return principal / tenureMonths;
  const factor = Math.pow(1 + r, tenureMonths);
  return (principal * r * factor) / (factor - 1);
}

function haversineKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

/* ---------------- UI ---------------- */
const COLORS = {
  bg: "#F7F6F2",
  card: "#FFFFFF",
  primary: "#164B45",
  primaryDark: "#0E332F",
  accent: "#D89B3C",
  text: "#1C1B18",
  muted: "#6B6A62",
  border: "#E4E1D6",
  success: "#2F7D5C",
  danger: "#B4472F",
};

function Pill({ active, children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "12px 18px",
        minHeight: 44,
        borderRadius: 999,
        border: `1px solid ${active ? COLORS.primary : COLORS.border}`,
        background: active ? COLORS.primary : "transparent",
        color: active ? "#fff" : disabled ? "#B7B5AA" : COLORS.text,
        fontSize: 14,
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.15s ease",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </button>
  );
}

function StepTrack({ steps, current, onSelect }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 22 }}>
      {steps.map((s, i) => {
        const isDone = i + 1 < current;
        const isActive = i + 1 === current;
        const dotColor = isDone || isActive ? COLORS.primary : COLORS.border;
        return (
          <React.Fragment key={s.num}>
            <button
              onClick={() => !s.disabled && onSelect(s.num)}
              disabled={s.disabled}
              style={{ background: "none", border: "none", padding: 0, cursor: s.disabled ? "not-allowed" : "pointer", display: "flex", flexDirection: "column", alignItems: "center", width: 64 }}
            >
              <div
                style={{
                  width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: isActive ? COLORS.primary : isDone ? "#DDEFE5" : "#fff",
                  border: `2px solid ${dotColor}`, color: isActive ? "#fff" : isDone ? COLORS.success : s.disabled ? "#B7B5AA" : COLORS.text,
                  fontSize: 12, fontWeight: 800, flexShrink: 0,
                }}
              >
                {isDone ? <CheckCircle2 size={14} /> : s.num}
              </div>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: isActive ? COLORS.text : COLORS.muted, marginTop: 4, textAlign: "center", lineHeight: 1.2 }}>{s.label}</span>
            </button>
            {i < steps.length - 1 && (
              <div style={{ flex: 1, height: 2, background: isDone ? COLORS.primary : COLORS.border, marginTop: 13, borderRadius: 1 }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function EmptyState({ icon: Icon, text }) {
  return (
    <div style={{ textAlign: "center", padding: "28px 16px", color: COLORS.muted }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F0EFE9", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
        <Icon size={18} color={COLORS.muted} />
      </div>
      <p style={{ fontSize: 13, margin: 0, lineHeight: 1.5, maxWidth: 280, marginLeft: "auto", marginRight: "auto" }}>{text}</p>
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div
      style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 16,
        padding: 24,
        boxShadow: "0 1px 2px rgba(20,20,10,0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: "block", marginBottom: 16 }}>
      <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.muted, marginBottom: 6 }}>{label}</span>
      {children}
    </label>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: `1px solid ${COLORS.border}`,
  fontSize: 15,
  color: COLORS.text,
  background: "#FCFCFA",
  boxSizing: "border-box",
  outline: "none",
};

function actionBtnStyle(color) {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    minHeight: 40,
    padding: "8px 14px",
    borderRadius: 8,
    border: `1px solid ${color}`,
    background: "#fff",
    color,
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
  };
}

function PrimaryButton({ children, onClick, disabled, full }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        width: full ? "100%" : "auto",
        minHeight: 48,
        padding: "14px 22px",
        borderRadius: 10,
        border: "none",
        background: disabled ? "#C9C7BC" : COLORS.primary,
        color: "#fff",
        fontSize: 16,
        fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const t = STRINGS[lang];
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({ category: "sc", projectType: "micro", cost: "", income: "" });
  const [recommendation, setRecommendation] = useState(null);

  const [loanAmount, setLoanAmount] = useState("");
  const [tenure, setTenure] = useState(36);
  const [emiResult, setEmiResult] = useState(null);

  const [city, setCity] = useState("Chennai");

  const [mode, setMode] = useState("citizen");
  const [applications, setApplications] = useState([]);
  const [partnerOrg, setPartnerOrg] = useState(PARTNERS[0].name);

  const BASELINE_PARAMS = { incomeCeiling: 500000, microCeiling: 140000, termCeiling: 5000000, microRate: 7.25, termRate: 11.5, eduRate: 7.25 };
  const [simParams, setSimParams] = useState({ ...BASELINE_PARAMS });
  const [simCost, setSimCost] = useState(300000);
  const [simIncome, setSimIncome] = useState(450000);
  const [simProjectType, setSimProjectType] = useState("micro");
  const SIM_TENURE = 36;

  function handleRoute(partner) {
    const id = "APP-" + Math.floor(100000 + Math.random() * 900000);
    const meta = SCHEME_META[recommendation.category][recommendation.key];
    const principal = Number(loanAmount) || 0;
    const rate = (meta.rateMin + meta.rateMax) / 2;
    const emi = calculateEMI(principal, rate, Number(tenure));
    const totalInterest = emi * Number(tenure) - principal;
    const informalEmi = calculateEMI(principal, INFORMAL_LENDER_RATE, Number(tenure));
    const informalTotalInterest = informalEmi * Number(tenure) - principal;
    const savings = informalTotalInterest - totalInterest;
    const newApp = {
      id,
      scheme: recommendation.key,
      category: recommendation.category,
      loanAmount: principal,
      tenure: Number(tenure),
      emi: Math.round(emi),
      totalInterest,
      savings,
      partnerName: partner.name,
      partnerCity: partner.city,
      status: "submitted",
      createdAt: Date.now(),
    };
    setApplications((apps) => [...apps, newApp]);
    setStep(4);
  }

  function updateApplicationStatus(id, newStatus) {
    setApplications((apps) => apps.map((a) => (a.id === id ? { ...a, status: newStatus } : a)));
  }

  function handleRecommend() {
    const cost = Number(form.cost) || 0;
    const income = Number(form.income) || 0;
    const result = recommendScheme({ category: form.category, projectType: form.projectType, cost, income });
    setRecommendation(result);
    if (result.eligible) {
      setLoanAmount(String(cost || SCHEME_META[result.category][result.key].ceiling));
    }
  }

  function handleCalculate() {
    if (!recommendation?.eligible) return;
    const meta = SCHEME_META[recommendation.category][recommendation.key];
    const principal = Number(loanAmount) || 0;
    const rate = (meta.rateMin + meta.rateMax) / 2;
    const emi = calculateEMI(principal, rate, Number(tenure));
    const totalPayment = emi * Number(tenure);
    const totalInterest = totalPayment - principal;

    const informalEmi = calculateEMI(principal, INFORMAL_LENDER_RATE, Number(tenure));
    const informalTotalInterest = informalEmi * Number(tenure) - principal;
    const savings = informalTotalInterest - totalInterest;

    setEmiResult({ emi, totalPayment, totalInterest, rate, informalTotalInterest, savings });
  }

  const nearestPartners = useMemo(() => {
    if (!recommendation?.eligible) return [];
    const origin = CITIES[city];
    return PARTNERS.filter((p) => p.schemes.includes(recommendation.key) && p.categories.includes(recommendation.category))
      .map((p) => ({ ...p, distance: haversineKm(origin, p) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 6);
  }, [recommendation, city]);

  const impactStats = useMemo(() => {
    const totalApps = applications.length;
    const totalRouted = applications.reduce((s, a) => s + a.loanAmount, 0);
    const totalDisbursed = applications.filter((a) => a.status === "disbursed").reduce((s, a) => s + a.loanAmount, 0);
    const totalSaved = applications.reduce((s, a) => s + (a.savings || 0), 0);
    const byScheme = Object.keys(GENERIC_SCHEME_META).map((key) => ({
      key,
      label: GENERIC_SCHEME_META[key].label.replace(" Scheme", ""),
      count: applications.filter((a) => a.scheme === key).length,
    }));
    const byCategory = Object.keys(CATEGORY_META).map((cat) => ({
      key: cat,
      label: CATEGORY_META[cat].corp,
      count: applications.filter((a) => a.category === cat).length,
    }));
    const statusCounts = {
      submitted: applications.filter((a) => a.status === "submitted").length,
      approved: applications.filter((a) => a.status === "approved").length,
      disbursed: applications.filter((a) => a.status === "disbursed").length,
      rejected: applications.filter((a) => a.status === "rejected").length,
    };
    return { totalApps, totalRouted, totalDisbursed, totalSaved, byScheme, byCategory, statusCounts };
  }, [applications]);

  const simResults = useMemo(() => {
    function evaluate(params) {
      const result = recommendSchemeSim({ projectType: simProjectType, cost: simCost, income: simIncome, params });
      if (!result.eligible) return { eligible: false, reason: result.reason };
      const emi = calculateEMI(simCost, result.rate, SIM_TENURE);
      return { eligible: true, key: result.key, rate: result.rate, emi };
    }
    return { baseline: evaluate(BASELINE_PARAMS), simulated: evaluate(simParams) };
  }, [simParams, simCost, simIncome, simProjectType]);

  function reset() {
    setStep(1);
    setForm({ category: "sc", projectType: "micro", cost: "", income: "" });
    setRecommendation(null);
    setEmiResult(null);
    setLoanAmount("");
  }

  return (
    <div style={{ minHeight: "100%", background: COLORS.bg, fontFamily: "Inter, -apple-system, ui-sans-serif, system-ui, sans-serif", color: COLORS.text }}>
      <style>{`
        @keyframes csFadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        .cs-fade { animation: csFadeIn 0.28s ease; }
        .cs-lift { transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease; }
        .cs-lift:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(20,20,10,0.08); }
        button, [role="button"], select, input[type="range"] { transition: filter 0.15s ease, transform 0.1s ease; }
        button:hover:not(:disabled) { filter: brightness(0.97); }
        button:active:not(:disabled) { transform: translateY(1px); }
        button:focus-visible, select:focus-visible, input:focus-visible { outline: 2px solid ${COLORS.accent}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .cs-fade, .cs-lift, button, select, input { animation: none !important; transition: none !important; }
        }
      `}</style>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "28px 20px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="40" height="40" viewBox="0 0 40 40" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                  <circle cx="20" cy="20" r="18.5" fill="none" stroke={COLORS.accent} strokeWidth="1" strokeDasharray="2.5 4" opacity="0.55" />
                </svg>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <IndianRupee size={16} color="#fff" />
                </div>
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0, letterSpacing: -0.3 }}>{t.appName}</h1>
            </div>
            <p style={{ fontSize: 13, color: COLORS.muted, margin: "6px 0 0", maxWidth: 320 }}>{t.tagline}</p>
          </div>
          <button
            onClick={() => setLang(LANG_ORDER[(LANG_ORDER.indexOf(lang) + 1) % LANG_ORDER.length])}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 999, padding: "6px 12px", fontSize: 13, fontWeight: 700, cursor: "pointer", color: COLORS.text }}
          >
            <Globe size={14} /> {LANG_LABEL[LANG_ORDER[(LANG_ORDER.indexOf(lang) + 1) % LANG_ORDER.length]]}
          </button>
        </div>

        {/* Mode switcher */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <Pill active={mode === "citizen"} onClick={() => setMode("citizen")}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Users size={14} /> {t.modeCitizen}</span>
          </Pill>
          <Pill active={mode === "partner"} onClick={() => setMode("partner")}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Building2 size={14} /> {t.modePartner}</span>
          </Pill>
          <Pill active={mode === "simulate"} onClick={() => setMode("simulate")}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><SlidersHorizontal size={14} /> {t.modeSimulate}</span>
          </Pill>
          <Pill active={mode === "impact"} onClick={() => setMode("impact")}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><TrendingUp size={14} /> {t.modeImpact}</span>
          </Pill>
        </div>

        {/* Step nav */}
        {mode === "citizen" && (
          <StepTrack
            current={step}
            onSelect={setStep}
            steps={[
              { num: 1, label: t.step1.replace(/^\d+\.\s*/, ""), disabled: false },
              { num: 2, label: t.step2.replace(/^\d+\.\s*/, ""), disabled: !recommendation?.eligible },
              { num: 3, label: t.step3.replace(/^\d+\.\s*/, ""), disabled: !recommendation?.eligible },
              { num: 4, label: t.step4.replace(/^\d+\.\s*/, ""), disabled: applications.length === 0 },
            ]}
          />
        )}

        {/* Step 1: Recommender */}
        <div key={`${mode}-${step}`} className="cs-fade">
        {mode === "citizen" && step === 1 && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <Sparkles size={16} color={COLORS.accent} /> {t.formTitle}
            </h2>

            <Field label={t.category}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Pill active={form.category === "sc"} onClick={() => setForm((f) => ({ ...f, category: "sc" }))}>{t.categorySc}</Pill>
                <Pill active={form.category === "st"} onClick={() => setForm((f) => ({ ...f, category: "st" }))}>{t.categorySt}</Pill>
                <Pill active={form.category === "obc"} onClick={() => setForm((f) => ({ ...f, category: "obc" }))}>{t.categoryObc}</Pill>
                <Pill active={form.category === "pwd"} onClick={() => setForm((f) => ({ ...f, category: "pwd" }))}>{t.categoryPwd}</Pill>
                <Pill active={form.category === "other"} onClick={() => setForm((f) => ({ ...f, category: "other" }))}>{t.categoryNo}</Pill>
              </div>
              <p style={{ fontSize: 12, color: COLORS.muted, margin: "8px 0 0", lineHeight: 1.5 }}>{t.categoryNote}</p>
            </Field>

            <Field label={t.projectType}>
              <div style={{ display: "flex", gap: 8 }}>
                <Pill active={form.projectType === "micro"} onClick={() => setForm((f) => ({ ...f, projectType: "micro" }))}>{t.micro}</Pill>
                <Pill active={form.projectType === "education"} onClick={() => setForm((f) => ({ ...f, projectType: "education" }))}>{t.education}</Pill>
              </div>
            </Field>

            <Field label={t.cost}>
              <input style={inputStyle} type="number" min="0" value={form.cost} onChange={(e) => setForm((f) => ({ ...f, cost: e.target.value }))} placeholder="e.g. 120000" />
            </Field>

            <Field label={t.income}>
              <input style={inputStyle} type="number" min="0" value={form.income} onChange={(e) => setForm((f) => ({ ...f, income: e.target.value }))} placeholder="e.g. 350000" />
            </Field>

            <PrimaryButton full onClick={handleRecommend} disabled={!form.cost || !form.income}>
              {t.getRecommendation} <ArrowRight size={16} />
            </PrimaryButton>

            {recommendation && (
              <div style={{ marginTop: 20, padding: 16, borderRadius: 12, background: recommendation.eligible ? "#EFF6F2" : "#FBEEEA", border: `1px solid ${recommendation.eligible ? COLORS.success : COLORS.danger}22` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  {recommendation.eligible ? <CheckCircle2 size={18} color={COLORS.success} /> : <XCircle size={18} color={COLORS.danger} />}
                  <span style={{ fontWeight: 800, fontSize: 15 }}>
                    {recommendation.eligible ? `${t.eligibleFor}: ${SCHEME_META[recommendation.category][recommendation.key].label}` : recommendation.categoryBlock ? t.notEligibleCategory : t.notEligible}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: COLORS.muted, margin: "0 0 12px" }}>
                  <strong style={{ color: COLORS.text }}>{t.why}: </strong>
                  {recommendation.reason}
                </p>
                {recommendation.eligible && (
                  <PrimaryButton onClick={() => setStep(2)}>
                    {t.goToCalculator} <ArrowRight size={16} />
                  </PrimaryButton>
                )}
              </div>
            )}
          </Card>
        )}

        {/* Step 2: Calculator */}
        {mode === "citizen" && step === 2 && recommendation?.eligible && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <Calculator size={16} color={COLORS.accent} /> {SCHEME_META[recommendation.category][recommendation.key].label}
            </h2>

            <Field label={t.loanAmount}>
              <input style={inputStyle} type="number" min="0" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            </Field>

            <Field label={t.tenure}>
              <input style={inputStyle} type="range" min="6" max="120" step="6" value={tenure} onChange={(e) => setTenure(e.target.value)} />
              <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 4 }}>{tenure} months</div>
            </Field>

            <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 16 }}>
              {t.moratorium}: <strong style={{ color: COLORS.text }}>{SCHEME_META[recommendation.category][recommendation.key].moratorium}</strong> · Rate: {SCHEME_META[recommendation.category][recommendation.key].rateMin}–{SCHEME_META[recommendation.category][recommendation.key].rateMax}% p.a.
            </div>

            <PrimaryButton full onClick={handleCalculate}>{t.calculate}</PrimaryButton>

            {emiResult && (
              <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ gridColumn: "1 / -1", padding: 16, borderRadius: 12, background: COLORS.primary, color: "#fff" }}>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>{t.monthlyEMI}</div>
                  <div style={{ fontSize: 26, fontWeight: 800 }}>₹{Math.round(emiResult.emi).toLocaleString("en-IN")}</div>
                </div>
                <div style={{ padding: 14, borderRadius: 12, background: "#FCFCFA", border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>{t.totalInterest}</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>₹{Math.round(emiResult.totalInterest).toLocaleString("en-IN")}</div>
                </div>
                <div style={{ padding: 14, borderRadius: 12, background: "#FCFCFA", border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>{t.totalPayment}</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>₹{Math.round(emiResult.totalPayment).toLocaleString("en-IN")}</div>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <PrimaryButton full onClick={() => setStep(3)}>
                    {t.goToLocator} <ArrowRight size={16} />
                  </PrimaryButton>
                </div>
              </div>
            )}

            {emiResult && (
              <div style={{ marginTop: 20, padding: 16, borderRadius: 12, background: "#FBF7EE", border: `1px solid ${COLORS.accent}44` }}>
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6 }}>{t.literacyTitle}</div>
                <p style={{ fontSize: 12, color: COLORS.muted, margin: "0 0 12px", lineHeight: 1.5 }}>{t.literacyIntro}</p>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span>{t.thisScheme}</span>
                  <strong>₹{Math.round(emiResult.totalInterest).toLocaleString("en-IN")}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 10, color: COLORS.muted }}>
                  <span>{t.localLender}</span>
                  <span>₹{Math.round(emiResult.informalTotalInterest).toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: `1px solid ${COLORS.accent}44` }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{t.youSave}</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: COLORS.success }}>₹{Math.round(emiResult.savings).toLocaleString("en-IN")}</span>
                </div>
              </div>
            )}

            <div style={{ marginTop: 16, padding: 16, borderRadius: 12, border: `1px solid ${COLORS.border}`, background: "#FCFCFA" }}>
              <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 10 }}>{t.glossaryTitle}</div>
              {[
                [t.glossaryEmiTerm, t.glossaryEmiDef],
                [t.glossaryMoratoriumTerm, t.glossaryMoratoriumDef],
                [t.glossaryNpaTerm, t.glossaryNpaDef],
              ].map(([term, def]) => (
                <div key={term} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.primary }}>{term}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.5 }}>{def}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Step 3: Locator */}
        {mode === "citizen" && step === 3 && recommendation?.eligible && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <MapPin size={16} color={COLORS.accent} /> {t.nearestPartners}
            </h2>

            <Field label={t.yourCity}>
              <select style={inputStyle} value={city} onChange={(e) => setCity(e.target.value)}>
                {Object.keys(CITIES).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
              {nearestPartners.map((p) => (
                <div
                  key={p.name}
                  className="cs-lift"
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    border: `1px solid ${COLORS.border}`,
                    background: p.status === "high_npa" ? "#FBF3EF" : "#FCFCFA",
                    opacity: p.status === "high_npa" ? 0.8 : 1,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>
                        {p.type} · {p.city} · {p.distance.toFixed(0)} km {t.distanceAway}
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.primary, marginTop: 2, fontWeight: 600 }}>
                        {p.categories.map((c) => c.toUpperCase()).join(" · ")}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: 999,
                        background: p.status === "high_npa" ? "#F3DED4" : "#DDEFE5",
                        color: p.status === "high_npa" ? COLORS.danger : COLORS.success,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.status === "high_npa" ? t.notRecommended : t.eligible}
                    </span>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    {p.status === "high_npa" ? (
                      <span style={{ fontSize: 12, color: COLORS.danger, fontWeight: 600 }}>{t.cannotRoute}</span>
                    ) : (
                      <button
                        onClick={() => handleRoute(p)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          minHeight: 40,
                          padding: "8px 14px",
                          borderRadius: 8,
                          border: `1px solid ${COLORS.primary}`,
                          background: "#fff",
                          color: COLORS.primary,
                          fontSize: 13,
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        <Send size={13} /> {t.routeButton}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {nearestPartners.length === 0 && (
                <EmptyState icon={MapPin} text={`No partners found for this scheme near ${city}.`} />
              )}
            </div>
          </Card>
        )}

        {/* Step 4: Track applications (citizen) */}
        {mode === "citizen" && step === 4 && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <Clock size={16} color={COLORS.accent} /> {t.myApplications}
            </h2>
            {applications.length === 0 && <EmptyState icon={Clock} text={t.noApplicationsCitizen} />}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {applications.map((a) => {
                const stages = ["submitted", "approved", "disbursed"];
                const isRejected = a.status === "rejected";
                const currentIndex = stages.indexOf(a.status);
                return (
                  <div key={a.id} className="cs-lift" style={{ padding: 16, borderRadius: 12, border: `1px solid ${COLORS.border}`, background: "#FCFCFA" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, fontSize: 13 }}>{t.appId}: {a.id}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: isRejected ? COLORS.danger : COLORS.success }}>
                        {isRejected ? t.statusRejected : t[`status${a.status.charAt(0).toUpperCase() + a.status.slice(1)}`]}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 10 }}>
                      {SCHEME_META[a.category][a.scheme].label} · ₹{a.loanAmount.toLocaleString("en-IN")} · {t.routedTo} {a.partnerName}
                    </div>
                    {!isRejected && (
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        {stages.map((s, i) => (
                          <React.Fragment key={s}>
                            <div
                              style={{
                                width: 12,
                                height: 12,
                                borderRadius: "50%",
                                background: i <= currentIndex ? COLORS.primary : COLORS.border,
                                flexShrink: 0,
                              }}
                            />
                            {i < stages.length - 1 && (
                              <div style={{ flex: 1, height: 2, background: i < currentIndex ? COLORS.primary : COLORS.border }} />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Partner dashboard */}
        {mode === "partner" && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <Building2 size={16} color={COLORS.accent} /> {t.partnerDashTitle}
            </h2>

            <Field label={t.selectYourOrg}>
              <select style={inputStyle} value={partnerOrg} onChange={(e) => setPartnerOrg(e.target.value)}>
                {PARTNERS.map((p) => (
                  <option key={p.name} value={p.name}>{p.name}</option>
                ))}
              </select>
            </Field>

            {(() => {
              const org = PARTNERS.find((p) => p.name === partnerOrg);
              return (
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                  <span style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600 }}>{t.fundUtilization}:</span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 999,
                      background: org.status === "high_npa" ? "#F3DED4" : "#DDEFE5",
                      color: org.status === "high_npa" ? COLORS.danger : COLORS.success,
                    }}
                  >
                    {org.status === "high_npa" ? t.fundHighNpa : t.fundHealthy}
                  </span>
                </div>
              );
            })()}

            <h3 style={{ fontSize: 13, fontWeight: 700, color: COLORS.muted, margin: "0 0 10px" }}>{t.incomingApplications}</h3>
            {applications.filter((a) => a.partnerName === partnerOrg).length === 0 && (
              <EmptyState icon={Building2} text={t.noApplicationsPartner} />
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {applications
                .filter((a) => a.partnerName === partnerOrg)
                .map((a) => (
                  <div key={a.id} className="cs-lift" style={{ padding: 14, borderRadius: 12, border: `1px solid ${COLORS.border}`, background: "#FCFCFA" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                      <span style={{ fontWeight: 700, fontSize: 13 }}>{a.id}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: a.status === "rejected" ? COLORS.danger : COLORS.success }}>
                        {t[`status${a.status.charAt(0).toUpperCase() + a.status.slice(1)}`]}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 10 }}>
                      {SCHEME_META[a.category][a.scheme].label} · ₹{a.loanAmount.toLocaleString("en-IN")} · {a.tenure}mo · EMI ₹{a.emi?.toLocaleString("en-IN")}
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {a.status === "submitted" && (
                        <>
                          <button onClick={() => updateApplicationStatus(a.id, "approved")} style={actionBtnStyle(COLORS.success)}>
                            <CheckCircle2 size={13} /> {t.actionApprove}
                          </button>
                          <button onClick={() => updateApplicationStatus(a.id, "rejected")} style={actionBtnStyle(COLORS.danger)}>
                            <XCircle size={13} /> {t.actionReject}
                          </button>
                        </>
                      )}
                      {a.status === "approved" && (
                        <button onClick={() => updateApplicationStatus(a.id, "disbursed")} style={actionBtnStyle(COLORS.primary)}>
                          <Banknote size={13} /> {t.actionDisburse}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* Simulate: policy sandbox */}
        {mode === "simulate" && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 6px", display: "flex", alignItems: "center", gap: 8 }}>
              <SlidersHorizontal size={16} color={COLORS.accent} /> {t.simulateTitle}
            </h2>
            <p style={{ fontSize: 12, color: COLORS.muted, margin: "0 0 18px", lineHeight: 1.5 }}>{t.simulateIntro}</p>

            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.muted, marginBottom: 8 }}>{t.simSampleApplicant}</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              <Pill active={simProjectType === "micro"} onClick={() => setSimProjectType("micro")}>{t.micro}</Pill>
              <Pill active={simProjectType === "education"} onClick={() => setSimProjectType("education")}>{t.education}</Pill>
            </div>
            <Field label={`${t.simCost}: ₹${simCost.toLocaleString("en-IN")}`}>
              <input style={inputStyle} type="range" min="20000" max="6000000" step="10000" value={simCost} onChange={(e) => setSimCost(Number(e.target.value))} />
            </Field>
            <Field label={`${t.simIncome}: ₹${simIncome.toLocaleString("en-IN")}`}>
              <input style={inputStyle} type="range" min="50000" max="800000" step="10000" value={simIncome} onChange={(e) => setSimIncome(Number(e.target.value))} />
            </Field>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 20, marginBottom: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.muted }}>{t.simAdjustPolicy}</div>
              <button
                onClick={() => setSimParams({ ...BASELINE_PARAMS })}
                style={{ background: "none", border: "none", color: COLORS.primary, fontSize: 12, fontWeight: 700, textDecoration: "underline", cursor: "pointer" }}
              >
                {t.simResetPolicy}
              </button>
            </div>
            <Field label={`${t.simIncomeCeiling}: ₹${simParams.incomeCeiling.toLocaleString("en-IN")}`}>
              <input style={inputStyle} type="range" min="200000" max="1000000" step="10000" value={simParams.incomeCeiling} onChange={(e) => setSimParams((p) => ({ ...p, incomeCeiling: Number(e.target.value) }))} />
            </Field>
            <Field label={`${t.simMicroCeiling}: ₹${simParams.microCeiling.toLocaleString("en-IN")}`}>
              <input style={inputStyle} type="range" min="50000" max="500000" step="10000" value={simParams.microCeiling} onChange={(e) => setSimParams((p) => ({ ...p, microCeiling: Number(e.target.value) }))} />
            </Field>
            <Field label={`${t.simMicroRate}: ${simParams.microRate.toFixed(2)}%`}>
              <input style={inputStyle} type="range" min="4" max="12" step="0.25" value={simParams.microRate} onChange={(e) => setSimParams((p) => ({ ...p, microRate: Number(e.target.value) }))} />
            </Field>
            <Field label={`${t.simTermRate}: ${simParams.termRate.toFixed(2)}%`}>
              <input style={inputStyle} type="range" min="6" max="20" step="0.25" value={simParams.termRate} onChange={(e) => setSimParams((p) => ({ ...p, termRate: Number(e.target.value) }))} />
            </Field>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 20 }}>
              {[
                [t.simCurrentPolicy, simResults.baseline, "#FCFCFA", COLORS.text],
                [t.simSimulatedPolicy, simResults.simulated, COLORS.primary, "#fff"],
              ].map(([label, r, bg, fg], i) => (
                <div key={i} style={{ padding: 14, borderRadius: 12, background: bg, border: `1px solid ${COLORS.border}`, color: fg }}>
                  <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.8, marginBottom: 6 }}>{label}</div>
                  {r.eligible ? (
                    <>
                      <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 2 }}>{GENERIC_SCHEME_META[r.key].label}</div>
                      <div style={{ fontSize: 11, opacity: 0.8 }}>{t.simEmi}: ₹{Math.round(r.emi).toLocaleString("en-IN")}</div>
                    </>
                  ) : (
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{t.simIneligible}</div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Impact dashboard */}
        {mode === "impact" && (
          <Card>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 16px", display: "flex", alignItems: "center", gap: 8 }}>
              <TrendingUp size={16} color={COLORS.accent} /> {t.impactTitle}
            </h2>

            {impactStats.totalApps === 0 ? (
              <EmptyState icon={TrendingUp} text={t.noImpactData} />
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                  <div style={{ padding: 16, borderRadius: 12, background: COLORS.primary, color: "#fff" }}>
                    <div style={{ fontSize: 11, opacity: 0.8 }}>{t.statTotalApps}</div>
                    <div style={{ fontSize: 24, fontWeight: 800 }}>{impactStats.totalApps}</div>
                  </div>
                  <div style={{ padding: 16, borderRadius: 12, background: "#DDEFE5", border: `1px solid ${COLORS.success}33` }}>
                    <div style={{ fontSize: 11, color: COLORS.success, fontWeight: 700 }}>{t.statTotalSaved}</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.success }}>₹{Math.round(impactStats.totalSaved).toLocaleString("en-IN")}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 12, background: "#FCFCFA", border: `1px solid ${COLORS.border}` }}>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{t.statTotalRouted}</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>₹{Math.round(impactStats.totalRouted).toLocaleString("en-IN")}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 12, background: "#FCFCFA", border: `1px solid ${COLORS.border}` }}>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{t.statTotalDisbursed}</div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>₹{Math.round(impactStats.totalDisbursed).toLocaleString("en-IN")}</div>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.muted, marginBottom: 8 }}>{t.byScheme}</div>
                  <div style={{ width: "100%", height: 160 }}>
                    <ResponsiveContainer>
                      <BarChart data={impactStats.byScheme} margin={{ top: 4, right: 8, left: -20, bottom: 4 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
                        <XAxis dataKey="label" tick={{ fontSize: 11, fill: COLORS.muted }} axisLine={{ stroke: COLORS.border }} tickLine={false} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: COLORS.muted }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: `1px solid ${COLORS.border}` }} />
                        <Bar dataKey="count" fill={COLORS.primary} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.muted, marginBottom: 8 }}>{t.byCategory}</div>
                  <div style={{ width: "100%", height: 160 }}>
                    <ResponsiveContainer>
                      <BarChart data={impactStats.byCategory} margin={{ top: 4, right: 8, left: -20, bottom: 4 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border} vertical={false} />
                        <XAxis dataKey="key" tickFormatter={(k) => k.toUpperCase()} tick={{ fontSize: 11, fill: COLORS.muted }} axisLine={{ stroke: COLORS.border }} tickLine={false} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: COLORS.muted }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: `1px solid ${COLORS.border}` }} formatter={(value, name, props) => [value, props.payload.label]} />
                        <Bar dataKey="count" fill={COLORS.accent} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.muted, marginBottom: 8 }}>{t.byStatus}</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {[
                      ["submitted", COLORS.muted],
                      ["approved", COLORS.success],
                      ["disbursed", COLORS.primary],
                      ["rejected", COLORS.danger],
                    ].map(([key, color]) => (
                      <div key={key} style={{ flex: "1 1 100px", padding: 12, borderRadius: 10, border: `1px solid ${COLORS.border}`, background: "#FCFCFA", textAlign: "center" }}>
                        <div style={{ fontSize: 18, fontWeight: 800, color }}>{impactStats.statusCounts[key]}</div>
                        <div style={{ fontSize: 11, color: COLORS.muted }}>
                          {t[`status${key.charAt(0).toUpperCase() + key.slice(1)}`]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </Card>
        )}
        </div>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <button onClick={reset} style={{ background: "none", border: "none", color: COLORS.muted, fontSize: 13, textDecoration: "underline", cursor: "pointer", minHeight: 44, padding: "8px 4px" }}>
            {t.startOver}
          </button>
          <p style={{ fontSize: 11, color: COLORS.muted, lineHeight: 1.6, maxWidth: 420, margin: "12px auto 0" }}>{t.trustNote}</p>
        </div>
      </div>
    </div>
  );
}
