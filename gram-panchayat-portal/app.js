// ==========================================================
// Dhoki Gram Panchayat (Dharashiv, Maharashtra) — Demo App
// Default language: Marathi ('mr') with English ('en') toggle
// ==========================================================

const STORAGE_KEYS = {
  lang: "gp_dhoki_lang_v1",
  recipients: "gp_dhoki_recipients_v1",
  complaints: "gp_dhoki_complaints_v1",
};

let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || "mr";
if (currentLang !== "mr" && currentLang !== "en") currentLang = "mr";

const I18N = {
  mr: {
    pageTitle: "ढोकी ग्रामपंचायत, जि. धाराशिव — डिजिटल नागरिक पोर्टल (डेमो)",
    demoBadge: "डेमो पोर्टल",
    utilityHours: "ग्रामपंचायत कार्यालय ढोकी • वेळ: सोमवार ते शनिवार, सकाळी १०:०० ते सायं. ५:३०",
    helplineText: "तक्रार हेल्पलाईन: +91 98765 43210",
    brandTitle: "ढोकी ग्रामपंचायत",
    brandSub: "ता. धाराशिव, जि. धाराशिव, महाराष्ट्र • पिन: ४१३५०८",
    navOverview: "मुख्यपृष्ठ",
    navAbout: "माहिती व पदाधिकारी",
    navWorks: "विकास कामे",
    navSchemes: "शासकीय योजना",
    navMap: "गाव नकाशा",
    navComplaint: "तक्रार नोंदवा",
    heroEyebrow: "पारदर्शक व डिजिटल ग्रामस्वराज्य — ढोकी, जि. धाराशिव",
    heroTitle: "गावातील विकासकामे, शासकीय योजना, गाव नकाशा व तक्रार निवारण एकाच ठिकाणी",
    heroDesc:
      "ढोकी ग्रामपंचायतीतील सुरू असलेली आणि पूर्ण झालेली विकासकामे पहा, केंद्र व राज्य शासनाच्या योजनांची पात्रता तपासा, नकाशावर ग्रामपंचायत भवन व जिल्हा परिषद शाळेचे ठिकाण पहा आणि WhatsApp किंवा ईमेलद्वारे थेट तक्रार पाठवा.",
    heroBtnWorks: "विकास कामे पहा",
    heroBtnMap: "गाव नकाशा पहा",
    heroBtnComplain: "तक्रार पाठवा",
    statOngoingLabel: "सुरू असलेली कामे",
    statOngoingMeta: "गावातील विविध प्रभागांत प्रगतीपथावर",
    statCompletedLabel: "पूर्ण झालेली कामे",
    statCompletedMeta: "आर्थिक वर्ष २०२५–२६ मध्ये पूर्ण",
    statSchemesLabel: "शासकीय योजना",
    statSchemesMeta: "केंद्र व राज्य शासन योजना",
    statPopLabel: "लोकसंख्या (जनगणना २०११)",
    statPopMeta: "ता. धाराशिव • पिन: ४१३५०८",
    noticeTag: "सूचना फलक",
    aboutKicker: "ढोकी ग्रामपंचायत परिचय",
    aboutTitle: "ग्रामपंचायत माहिती, सरपंच व ग्रामपंचायत सचिव",
    aboutSubtitle: "धाराशिव जिल्ह्यातील ढोकी गावची प्रशासकीय माहिती, पदाधिकारी व कार्यालयीन संपर्क तपशील.",
    bhavanBadge: "ढोकी ग्रामपंचायत भवन (प्रतीकात्मक फोटो)",
    aboutCardHeading: "ढोकी ग्रामपंचायत (ता. धाराशिव, जि. धाराशिव)",
    aboutCardDesc:
      "ढोकी हे महाराष्ट्र राज्यातील धाराशिव (पूर्वीचे उस्मानाबाद) जिल्ह्यातील धाराशिव तालुक्यातील एक प्रमुख व ऐतिहासिक गाव आहे. २०११ च्या जनगणनेनुसार गावाची लोकसंख्या १५,३०३ आहे. ढोकी येथे स्वतःचे रेल्वे स्टेशन, प्राथमिक आरोग्य केंद्र, जिल्हा परिषद शाळा, हायस्कूल आणि विविध शासकीय सेवा उपलब्ध आहेत.",
    hlLocLabel: "तालुका व जिल्हा",
    hlLocVal: "ता. धाराशिव, जि. धाराशिव",
    hlPinLabel: "पिन कोड व अक्षांश-रेखांश",
    hlPinVal: "४१३५०८ • 18.2786° N, 76.0536° E",
    hlConnLabel: "दळणवळण सुविधा",
    hlConnVal: "ढोकी रेल्वे स्टेशन व मुख्य रस्ते मार्ग",
    hlFacLabel: "शिक्षण व आरोग्य",
    hlFacVal: "जि. प. शाळा, हायस्कूल व प्रा. आरोग्य केंद्र",
    sarpanchRole: "मा. सरपंच • ग्रामपंचायत ढोकी",
    sarpanchName: "मा. सरपंच (नमुना प्रोफाइल)",
    sarpanchDesc: "गावाच्या सर्वांगीण विकासकामांचे नियोजन, ग्रामसभा अध्यक्षपद व नागरिक तक्रारींचे निराकरण.",
    sarpanchHours: "भेटण्याची वेळ: सोम ते शुक्र (सकाळी ११ ते दुपारी ३)",
    sarpanchPhone: "संपर्क (डेमो): +91 98220 11223",
    sarpanchWard: "कार्यालय: ग्रामपंचायत भवन, ढोकी",
    secretaryRole: "ग्रामपंचायत सचिव (ग्रामसेवक) • ढोकी",
    secretaryName: "ग्रामपंचायत सचिव (नमुना प्रोफाइल)",
    secretaryDesc:
      "ग्रामपंचायत प्रशासन, जन्म-मृत्यू व रहिवासी दाखले, घरपट्टी/पाणीपट्टी व शासकीय योजनांची अंमलबजावणी.",
    secretaryHours: "कार्यालयीन वेळ: सोम ते शनि (सकाळी १० ते सायं. ५:३०)",
    secretaryPhone: "संपर्क (डेमो): +91 98765 43210",
    upSarpanchRole: "उपसरपंच व बांधकाम समिती",
    upSarpanchName: "मा. उपसरपंच (नमुना प्रोफाइल)",
    upSarpanchDesc: "रस्ते, गटारे, पथदिवे व पाणीपुरवठा कामांची पाहणी व प्रभाग समन्वय.",
    upSarpanchHours: "वेळ: मंगळ, गुरु, शनि (सकाळी १० ते दुपारी २)",
    upSarpanchPhone: "संपर्क (डेमो): +91 98220 44556",
    servicesRole: "नागरिक ई-सेवा केंद्र",
    servicesTitle: "ग्रामपंचायत उपलब्ध दाखले व सेवा",
    worksKicker: "पारदर्शकता डॅशबोर्ड",
    worksTitle: "ढोकी ग्रामपंचायत विकास कामे",
    worksSubtitle: "गावात सुरू असलेली कामे, पूर्ण झालेली कामे आणि मंजूर आगामी प्रकल्पांची सविस्तर माहिती.",
    filterAllWorks: "सर्व कामे",
    filterOngoing: "सुरू असलेली",
    filterCompleted: "पूर्ण झालेली",
    filterPlanned: "नियोजित",
    workSearchPlaceholder: "काम, प्रभाग, रस्ता किंवा शाळा शोधा...",
    schemesKicker: "नागरिक कल्याणकारी योजना",
    schemesTitle: "शासकीय योजना व पात्रता माहिती",
    schemesSubtitle: "केंद्र व महाराष्ट्र शासनाकडून ढोकी ग्रामपंचायतीमार्फत राबविल्या जाणाऱ्या प्रमुख योजना.",
    schemeAll: "सर्व योजना",
    schemeHousing: "घरकुल",
    schemeEmployment: "रोजगार",
    schemeWater: "पाणी व स्वच्छता",
    schemeAgri: "शेती",
    schemeHealthEdu: "आरोग्य व शिक्षण",
    mapKicker: "गाव नकाशा व महत्त्वाची ठिकाणे",
    mapTitle: "ढोकी गावाचा संवादात्मक नकाशा (शाळा, ग्रामपंचायत व कामे)",
    mapSubtitle:
      "ढोकी ग्रामपंचायत भवन, जिल्हा परिषद शाळा, प्राथमिक आरोग्य केंद्र, रेल्वे स्टेशन आणि विकासकामांची ठिकाणे नकाशावर पहा.",
    mapAll: "सर्व ठिकाणे",
    mapGp: "ग्रामपंचायत",
    mapSchool: "शाळा व अंगणवाडी",
    mapCivic: "आरोग्य, पाणी व स्टेशन",
    mapWorks: "कामाची ठिकाणे",
    mapModeLayout: "गाव नकाशा (ऑफलाईन)",
    mapModeLive: "लाईव्ह नकाशा (ढोकी GPS)",
    legGp: "ग्रामपंचायत",
    legSchool: "शाळा / अंगणवाडी",
    legCivic: "आरोग्य / पाणी / स्टेशन",
    legWork: "सुरू कामाचे ठिकाण",
    leafletFallback:
      "लाईव्ह नकाशा लोड होऊ शकला नाही (इंटरनेट उपलब्ध नसल्यास). कृपया 'गाव नकाशा (ऑफलाईन)' पर्याय वापरा.",
    btnGmaps: "Google Maps वर पहा",
    btnReportHere: "येथील तक्रार नोंदवा",
    quickPlacesTitle: "महत्त्वाच्या ठिकाणांवर थेट जा",
    compKicker: "नागरिक तक्रार निवारण कक्ष",
    compTitle: "WhatsApp किंवा ईमेलद्वारे तक्रार पाठवा",
    compSubtitle:
      "खालील फॉर्ममध्ये तक्रारीची माहिती भरा आणि ढोकी ग्रामपंचायतीच्या WhatsApp नंबरवर किंवा अधिकृत ईमेलवर थेट पाठवा.",
    recTitle: "अधिकृत संपर्क (डेमो चाचणीसाठी बदलता येतील)",
    btnEditContacts: "संपर्क बदला",
    lblWaInput: "ग्रामपंचायत WhatsApp नंबर (91 सह)",
    lblEmailInput: "ग्रामपंचायत अधिकृत ईमेल",
    btnSaveContacts: "संपर्क जतन करा",
    lblName: "तुमचे पूर्ण नाव *",
    phName: "उदा. रमेश जाधव",
    lblPhone: "मोबाईल नंबर *",
    phPhone: "उदा. 98765 43210",
    lblWard: "प्रभाग / परिसर *",
    lblCat: "तक्रारीचा विषय *",
    lblLoc: "नेमके ठिकाण / खूण",
    phLoc: "उदा. ढोकी जिल्हा परिषद शाळेजवळ",
    lblPriority: "तातडीची पातळी",
    lblDesc: "समस्येचे सविस्तर वर्णन *",
    phDesc: "समस्येची सविस्तर माहिती लिहा (उदा. शाळेजवळ पिण्याच्या पाण्याची पाईपलाईन २ दिवसांपासून गळती होत आहे)...",
    btnSendWa: "WhatsApp वर पाठवा",
    btnSendEmail: "Email ने पाठवा",
    btnCopyMsg: "संदेश कॉपी करा",
    previewTitle: "पाठवल्या जाणाऱ्या तक्रारीचा नमुना",
    previewHint: "WhatsApp किंवा Email बटनावर क्लिक केल्यावर खालील तयार संदेश आपोआप पाठवला जातो.",
    logTitle: "नोंदवलेल्या तक्रारींची यादी (डेमो)",
    btnClearLog: "यादी साफ करा",
    footerTitle: "ढोकी ग्रामपंचायत डिजिटल नागरिक पोर्टल (ता. धाराशिव, जि. धाराशिव) — डेमो",
    footerDesc: "गावातील विकासकामे, शासकीय योजना, गाव नकाशा व WhatsApp/Email तक्रार प्रणालीसाठी नमुना डिजिटल पोर्टल.",
    modalEligHeading: "पात्रता निकष",
    modalDocsHeading: "आवश्यक कागदपत्रे",
    modalApplyHeading: "अर्ज कसा करावा",
    modalAskBtn: "या योजनेसाठी तक्रार/चौकशी कक्षात विचारा",
    // Dynamic UI labels
    statusOngoing: "सुरू आहे",
    statusCompleted: "पूर्ण झाले",
    statusPlanned: "नियोजित",
    lblBudget: "मंजूर निधी",
    lblSpent: "खर्च निधी",
    lblCategory: "प्रकार",
    lblTimeline: "कालावधी",
    lblProgress: "कामाची प्रगती",
    lblSchemeAgency: "निधी / योजना",
    btnViewOnMap: "नकाशावर पहा →",
    emptyWorks: "निवडलेल्या निकषांनुसार कोणतेही काम आढळले नाही.",
    lblEligibility: "पात्रता:",
    btnSchemeDetails: "पात्रता व कागदपत्रे पहा",
    locTimingsLabel: "वेळ / स्थिती:",
    locContactLabel: "संपर्क:",
    locCoordsLabel: "ढोकी नकाशा निर्देशांक:",
    svgRiver: "स्थानिक ओढा / पाणी साठा परिसर",
    svgNorthFarm: "उत्तर शेती क्षेत्र (प्रभाग ६)",
    svgEastFarm: "पूर्व शिवार (प्रभाग ५)",
    svgWard12: "प्रभाग १ व २ वस्ती",
    svgWard34: "प्रभाग ३ व ४ वस्ती",
    svgMainRoad: "ढोकी मुख्य रस्ता (धाराशिव महामार्ग जोड रस्ता)",
    noComplaintsYet: "अद्याप या ब्राउझरमध्ये कोणतीही तक्रार नोंदवली गेली नाही. WhatsApp किंवा Email द्वारे डेमो तक्रार पाठवून पहा!",
    errName: "कृपया तुमचे पूर्ण नाव प्रविष्ट करा.",
    errPhone: "कृपया वैध १० अंकी मोबाईल नंबर टाका.",
    errDesc: "कृपया समस्येचे सविस्तर वर्णन लिहा (किमान १० अक्षरे).",
    errContacts: "कृपया वैध WhatsApp नंबर (देश कोडसह) आणि ईमेल पत्ता प्रविष्ट करा.",
    msgContactsSaved: "डेमो संपर्क तपशील यशस्वीरित्या अद्यतनित केले.",
    msgCopied: "तक्रारीचा संदेश क्लिपबोर्डवर कॉपी केला आहे.",
    msgCopyFallback: "कृपया प्रिव्ह्यू बॉक्समधून संदेश निवडून कॉपी करा.",
    allWardsOption: "सर्व प्रभाग",
  },
  en: {
    pageTitle: "Dhoki Gram Panchayat, Dist. Dharashiv — Digital Citizen Portal (Demo)",
    demoBadge: "DEMO PORTAL",
    utilityHours: "Gram Panchayat Office Dhoki • Hours: Mon–Sat, 10:00 AM – 5:30 PM",
    helplineText: "Grievance Helpline: +91 98765 43210",
    brandTitle: "Dhoki Gram Panchayat",
    brandSub: "Tal. Dharashiv, Dist. Dharashiv, Maharashtra • PIN: 413508",
    navOverview: "Home",
    navAbout: "About & Officials",
    navWorks: "Village Works",
    navSchemes: "Govt Schemes",
    navMap: "Village Map",
    navComplaint: "File Complaint",
    heroEyebrow: "Transparent Digital Governance — Dhoki, Dist. Dharashiv",
    heroTitle: "Village Works, Government Schemes, Dhoki Map & Citizen Complaints in One Place",
    heroDesc:
      "Track ongoing and completed works in Dhoki Gram Panchayat, check Central and State scheme eligibility, locate the Gram Panchayat Bhavan and ZP School on the village map, and send complaints directly via WhatsApp or Email.",
    heroBtnWorks: "View Village Works",
    heroBtnMap: "View Village Map",
    heroBtnComplain: "Send Complaint",
    statOngoingLabel: "Ongoing Works",
    statOngoingMeta: "Active across village wards",
    statCompletedLabel: "Completed Works",
    statCompletedMeta: "Delivered in FY 2025–26",
    statSchemesLabel: "Govt Schemes",
    statSchemesMeta: "Central & Maharashtra State",
    statPopLabel: "Population (2011 Census)",
    statPopMeta: "Tal. Dharashiv • PIN: 413508",
    noticeTag: "NOTICE BOARD",
    aboutKicker: "About Dhoki Gram Panchayat",
    aboutTitle: "Gram Panchayat Overview, Sarpanch & Secretary",
    aboutSubtitle: "Administrative profile, village leadership, and office contact directory for Dhoki, Dharashiv.",
    bhavanBadge: "Dhoki Gram Panchayat Bhavan (Representative Photo)",
    aboutCardHeading: "Dhoki Gram Panchayat (Taluka Dharashiv, District Dharashiv)",
    aboutCardDesc:
      "Dhoki is a prominent and historic village in Dharashiv taluka of Dharashiv district (formerly Osmanabad), Maharashtra. Per the 2011 Census, Dhoki has a population of 15,303. It features Dhoki Railway Station, a Primary Health Centre, Zilla Parishad schools, high schools, and local e-governance services.",
    hlLocLabel: "Taluka & District",
    hlLocVal: "Tal. Dharashiv, Dist. Dharashiv",
    hlPinLabel: "PIN Code & Coordinates",
    hlPinVal: "413508 • 18.2786° N, 76.0536° E",
    hlConnLabel: "Connectivity",
    hlConnVal: "Dhoki Railway Station & Main Road",
    hlFacLabel: "Education & Health",
    hlFacVal: "ZP Schools, High School & PHC Dhoki",
    sarpanchRole: "Sarpanch • Dhoki Gram Panchayat",
    sarpanchName: "Hon. Sarpanch (Demo Profile)",
    sarpanchDesc: "Leads village development planning, Gram Sabha meetings, and citizen grievance resolution.",
    sarpanchHours: "Visiting Hours: Mon–Fri (11:00 AM – 3:00 PM)",
    sarpanchPhone: "Contact (Demo): +91 98220 11223",
    sarpanchWard: "Office: Gram Panchayat Bhavan, Dhoki",
    secretaryRole: "Gram Panchayat Secretary (Gram Sevak) • Dhoki",
    secretaryName: "Gram Panchayat Secretary (Demo Profile)",
    secretaryDesc:
      "Handles Panchayat administration, birth/death/residence certificates, tax records, and scheme execution.",
    secretaryHours: "Office Hours: Mon–Sat (10:00 AM – 5:30 PM)",
    secretaryPhone: "Contact (Demo): +91 98765 43210",
    upSarpanchRole: "Up-Sarpanch & Public Works Committee",
    upSarpanchName: "Hon. Up-Sarpanch (Demo Profile)",
    upSarpanchDesc: "Inspection and ward coordination for roads, drains, street lighting, and water supply works.",
    upSarpanchHours: "Hours: Tue, Thu, Sat (10:00 AM – 2:00 PM)",
    upSarpanchPhone: "Contact (Demo): +91 98220 44556",
    servicesRole: "Citizen e-Service Kendra",
    servicesTitle: "Available Panchayat Certificates & Services",
    worksKicker: "Transparency Dashboard",
    worksTitle: "Dhoki Gram Panchayat Development Works",
    worksSubtitle: "Monitor ongoing works, recently completed projects, and planned sanctioned works in Dhoki.",
    filterAllWorks: "All Works",
    filterOngoing: "Ongoing",
    filterCompleted: "Completed",
    filterPlanned: "Planned",
    workSearchPlaceholder: "Search work, ward, road, or school...",
    schemesKicker: "Citizen Welfare",
    schemesTitle: "Government Schemes & Eligibility",
    schemesSubtitle: "Major Central and Maharashtra State schemes accessible through Dhoki Gram Panchayat.",
    schemeAll: "All Schemes",
    schemeHousing: "Housing",
    schemeEmployment: "Employment",
    schemeWater: "Water & Sanitation",
    schemeAgri: "Agriculture",
    schemeHealthEdu: "Health & Education",
    mapKicker: "GIS & Landmarks",
    mapTitle: "Interactive Map of Dhoki (School, Panchayat & Works)",
    mapSubtitle:
      "Locate Dhoki Gram Panchayat Bhavan, ZP School, Primary Health Centre, Railway Station, and work sites.",
    mapAll: "All Locations",
    mapGp: "Gram Panchayat",
    mapSchool: "School & Anganwadi",
    mapCivic: "Health, Water & Station",
    mapWorks: "Work Sites",
    mapModeLayout: "Village Map (Offline)",
    mapModeLive: "Live Map (Dhoki GPS)",
    legGp: "Gram Panchayat",
    legSchool: "School / Anganwadi",
    legCivic: "Health / Water / Station",
    legWork: "Active Work Site",
    leafletFallback:
      "Live street map tiles could not load (offline or blocked). Use 'Village Map (Offline)' for full view.",
    btnGmaps: "Open in Google Maps",
    btnReportHere: "Report Issue Here",
    quickPlacesTitle: "Quick Jump to Key Locations",
    compKicker: "Citizen Grievance Redressal",
    compTitle: "Send Complaint via WhatsApp or Email",
    compSubtitle:
      "Fill in your complaint details below and send directly to Dhoki Gram Panchayat's WhatsApp desk or official email.",
    recTitle: "Official Recipients (Customizable for Demo Testing)",
    btnEditContacts: "Edit Contacts",
    lblWaInput: "Panchayat WhatsApp Number (with 91)",
    lblEmailInput: "Panchayat Official Email",
    btnSaveContacts: "Save Contacts",
    lblName: "Your Full Name *",
    phName: "e.g. Ramesh Jadhav",
    lblPhone: "Mobile Number *",
    phPhone: "e.g. 98765 43210",
    lblWard: "Ward / Area *",
    lblCat: "Complaint Category *",
    lblLoc: "Landmark / Exact Location",
    phLoc: "e.g. Near ZP School Dhoki Gate",
    lblPriority: "Urgency Level",
    lblDesc: "Describe the Problem *",
    phDesc: "Write clear issue details (e.g. drinking water pipe leaking near ZP School for 2 days)...",
    btnSendWa: "Send via WhatsApp",
    btnSendEmail: "Send via Email",
    btnCopyMsg: "Copy Message",
    previewTitle: "Live Complaint Message Preview",
    previewHint: "This formatted message is sent automatically when you click WhatsApp or Email.",
    logTitle: "Recent Complaints Log (Demo)",
    btnClearLog: "Clear Log",
    footerTitle: "Dhoki Gram Panchayat Digital Citizen Portal (Tal. Dharashiv, Dist. Dharashiv) — Demo",
    footerDesc: "Blueprint portal for village works, government schemes, interactive map, and WhatsApp/Email complaints.",
    modalEligHeading: "Eligibility Criteria",
    modalDocsHeading: "Required Documents",
    modalApplyHeading: "How to Apply",
    modalAskBtn: "Inquire / Apply via Complaint Desk",
    statusOngoing: "Ongoing",
    statusCompleted: "Completed",
    statusPlanned: "Planned",
    lblBudget: "Sanctioned",
    lblSpent: "Utilized",
    lblCategory: "Category",
    lblTimeline: "Timeline",
    lblProgress: "Work Progress",
    lblSchemeAgency: "Scheme / Fund",
    btnViewOnMap: "View on Map →",
    emptyWorks: "No development works match your selected filters.",
    lblEligibility: "Eligibility:",
    btnSchemeDetails: "View Eligibility & Documents",
    locTimingsLabel: "Timings / Status:",
    locContactLabel: "Contact:",
    locCoordsLabel: "Dhoki Coordinates:",
    svgRiver: "Local Stream / Water Basin",
    svgNorthFarm: "North Farm Zone (Ward 6)",
    svgEastFarm: "East Farm Zone (Ward 5)",
    svgWard12: "Ward 1 & Ward 2 Area",
    svgWard34: "Ward 3 & Ward 4 Area",
    svgMainRoad: "Dhoki Main Road (Dharashiv Highway Link)",
    noComplaintsYet: "No complaints submitted in this browser yet. Try sending a demo complaint via WhatsApp or Email!",
    errName: "Please enter your full name.",
    errPhone: "Please enter a valid 10-digit mobile number.",
    errDesc: "Please describe the issue clearly (at least 10 characters).",
    errContacts: "Please enter a valid WhatsApp number (with country code) and email address.",
    msgContactsSaved: "Demo recipient contacts updated successfully.",
    msgCopied: "Formatted complaint message copied to clipboard.",
    msgCopyFallback: "Please select and copy the message from the preview box.",
    allWardsOption: "All Wards",
  },
};

const NOTICES_DATA = {
  mr: [
    "<strong>ग्रामसभा बैठक:</strong> रविवार दि. २० डिसेंबर २०२६ रोजी सकाळी १०:३० वा. ढोकी ग्रामपंचायत सभागृहात आयोजित.",
    "<strong>पाणीपुरवठा सूचना:</strong> प्रभाग २ व ३ मधील मुख्य टाकी स्वच्छतेमुळे रविवारी सकाळी ७ ते १० पाणीपुरवठा बंद राहील.",
    "<strong>घरकुल यादी अद्ययावत:</strong> प्रलंबित अर्जदारांनी ३० डिसेंबरपूर्वी कागदपत्रे ग्रामसेवकांकडे जमा करावीत.",
  ],
  en: [
    "<strong>Gram Sabha Meeting:</strong> Scheduled on Sunday, 20 Dec 2026 at 10:30 AM at Dhoki Gram Panchayat Hall.",
    "<strong>Water Supply Notice:</strong> Ward 2 & Ward 3 supply paused Sunday 7 AM – 10 AM for tank cleaning.",
    "<strong>PMAY-G Verification:</strong> Pending applicants should submit documents to the Secretary before 30 Dec 2026.",
  ],
};

const SERVICES_DATA = {
  mr: [
    "जन्म, मृत्यू व विवाह नोंदणी दाखले",
    "रहिवासी, उत्पन्न व नमुना ८अ उतारा",
    "घरपट्टी व पाणीपट्टी ऑनलाइन/काउंटर भरणा",
    "शेतकरी व घरकुल योजना अर्ज मार्गदर्शन",
  ],
  en: [
    "Birth, Death & Marriage Registration Certificates",
    "Residence Certificate & Form 8A Property Extract",
    "House Tax & Water Tax Counter / Digital Receipt",
    "Farmer & Housing Scheme Application Assistance",
  ],
};

const WARDS_DATA = [
  { value: "Ward 1", mr: "प्रभाग १ (मुख्य बाजार पेठ)", en: "Ward 1 (Main Market)" },
  { value: "Ward 2", mr: "प्रभाग २ (शाळा रस्ता)", en: "Ward 2 (School Road)" },
  { value: "Ward 3", mr: "प्रभाग ३ (मंदिर चौक)", en: "Ward 3 (Temple Chowk)" },
  { value: "Ward 4", mr: "प्रभाग ४ (पाणी टाकी व आरोग्य केंद्र)", en: "Ward 4 (Water Tank & PHC)" },
  { value: "Ward 5", mr: "प्रभाग ५ (रेल्वे स्टेशन परिसर)", en: "Ward 5 (Railway Station Area)" },
  { value: "Ward 6", mr: "प्रभाग ६ (उत्तर शेती परिसर)", en: "Ward 6 (North Farm Zone)" },
];

const COMPLAINT_CATEGORIES = [
  { value: "Water Supply", mr: "पाणीपुरवठा व पाईपलाईन", en: "Water Supply & Pipeline" },
  { value: "Roads & Drainage", mr: "रस्ते व गटार दुरुस्ती", en: "Roads & Drainage" },
  { value: "Street Lights", mr: "पथदिवे / सोलर लाईट", en: "Street Lights" },
  { value: "Sanitation", mr: "स्वच्छता व कचरा संकलन", en: "Sanitation & Waste" },
  { value: "School / Anganwadi", mr: "गावातील शाळा / अंगणवाडी", en: "Village School / Anganwadi" },
  { value: "Schemes / Certificates", mr: "शासकीय योजना / दाखले", en: "Govt Schemes / Certificates" },
  { value: "Other", mr: "इतर नागरी समस्या", en: "Other Civic Issue" },
];

const PRIORITIES = [
  { value: "Normal", mr: "सामान्य (३ ते ५ दिवसांत)", en: "Normal (3–5 Days)" },
  { value: "Urgent", mr: "तातडीची (त्वरित दखल)", en: "Urgent (Immediate Attention)" },
];

const WORKS_DATA = [
  {
    id: "DH-2026-01",
    status: "ongoing",
    ward: "Ward 2",
    budget: "₹14,50,000",
    spent: "₹9,40,000",
    progress: 65,
    mapLocationId: "work-road",
    mr: {
      title: "प्रभाग २ सिमेंट काँक्रिट रस्ता व बंदिस्त गटार",
      category: "रस्ते व गटारे",
      timeline: "ऑक्टो २०२६ – जाने २०२७",
      agency: "१५ वा वित्त आयोग",
      description: "ढोकी जिल्हा परिषद शाळा रस्त्यावर ४२० मीटर लांबीचा सिमेंट रस्ता व पावसाळी गटार बांधकाम.",
    },
    en: {
      title: "Ward 2 Cement Concrete Road & Covered Drain",
      category: "Roads & Drainage",
      timeline: "Oct 2026 – Jan 2027",
      agency: "15th Finance Commission",
      description: "420m CC road and covered storm-water drain along ZP School approach road in Dhoki.",
    },
  },
  {
    id: "DH-2026-02",
    status: "ongoing",
    ward: "Ward 2",
    budget: "₹8,20,000",
    spent: "₹6,15,000",
    progress: 75,
    mapLocationId: "work-school-wall",
    mr: {
      title: "जि. प. शाळा ढोकी स्मार्ट वर्गखोल्या व संरक्षण भिंत",
      category: "शिक्षण",
      timeline: "सप्टें २०२६ – डिसें २०२६",
      agency: "समग्र शिक्षा + ग्रामपंचायत निधी",
      description: "२ डिजिटल स्मार्ट क्लासरूम नूतनीकरण व शाळेभोवती १८० मीटर सुरक्षा भिंत बांधकाम.",
    },
    en: {
      title: "ZP School Dhoki Smart Classrooms & Compound Wall",
      category: "Education",
      timeline: "Sep 2026 – Dec 2026",
      agency: "Samagra Shiksha + GP Fund",
      description: "Upgrade of 2 smart classrooms with digital boards and 180m protective boundary wall.",
    },
  },
  {
    id: "DH-2026-03",
    status: "ongoing",
    ward: "Ward 4",
    budget: "₹11,00,000",
    spent: "₹5,50,000",
    progress: 50,
    mapLocationId: "water-tank",
    mr: {
      title: "जल जीवन मिशन नळ पाणीपुरवठा विस्तार",
      category: "पाणीपुरवठा",
      timeline: "नोव्हें २०२६ – फेब्रु २०२७",
      agency: "जल जीवन मिशन",
      description: "प्रभाग ४ व ५ मधील उर्वरित १६० घरांना मीटरयुक्त नळ जोडणीचे काम सुरू.",
    },
    en: {
      title: "Jal Jeevan Mission Piped Water Extension",
      category: "Water Supply",
      timeline: "Nov 2026 – Feb 2027",
      agency: "Jal Jeevan Mission",
      description: "Connecting remaining 160 households in Wards 4 & 5 to metered tap drinking water.",
    },
  },
  {
    id: "DH-2026-04",
    status: "ongoing",
    ward: "Ward 5",
    budget: "₹6,40,000",
    spent: "₹5,10,000",
    progress: 80,
    mapLocationId: "work-solar",
    mr: {
      title: "ढोकी स्टेशन रोड सोलर एलईडी पथदिवे टप्पा-२",
      category: "पथदिवे",
      timeline: "ऑक्टो २०२६ – डिसें २०२६",
      agency: "राज्य ऊर्जा अनुदान",
      description: "ढोकी रेल्वे स्टेशन रोड व पूर्व शिवारात ४० स्वयंचलित सोलर एलईडी पथदिवे बसविणे.",
    },
    en: {
      title: "Dhoki Station Road Solar LED Streetlights Phase II",
      category: "Street Lighting",
      timeline: "Oct 2026 – Dec 2026",
      agency: "State Energy Grant",
      description: "Installing 40 dusk-to-dawn solar LED streetlight poles along Station Road & Ward 5.",
    },
  },
  {
    id: "DH-2025-11",
    status: "completed",
    ward: "Ward 1",
    budget: "₹7,80,000",
    spent: "₹7,65,000",
    progress: 100,
    mapLocationId: "gp-bhavan",
    mr: {
      title: "ढोकी ग्रामपंचायत भवन सौर ऊर्जा व ई-सेवा केंद्र",
      category: "नागरी सुविधा",
      timeline: "पूर्ण: ऑगस्ट २०२६",
      agency: "डिजिटल ग्रामपंचायत निधी",
      description: "५ kW सोलर रूफटॉप यंत्रणा व नागरिकांना तात्काळ दाखले देण्यासाठी संगणक कक्ष.",
    },
    en: {
      title: "Dhoki GP Bhavan Solar Rooftop & Digital Kendra",
      category: "Civic Infrastructure",
      timeline: "Completed Aug 2026",
      agency: "Digital GP Fund",
      description: "5 kW solar power backup and citizen e-service counter for digital certificates.",
    },
  },
  {
    id: "DH-2025-12",
    status: "completed",
    ward: "Ward 4",
    budget: "₹9,50,000",
    spent: "₹9,50,000",
    progress: 100,
    mapLocationId: "phc-center",
    mr: {
      title: "प्राथमिक आरोग्य केंद्र (PHC) ढोकी प्रसूती कक्ष दुरुस्ती",
      category: "आरोग्य",
      timeline: "पूर्ण: जून २०२६",
      agency: "राष्ट्रीय आरोग्य अभियान",
      description: "रुग्ण प्रतीक्षा कक्ष, औषध साठवणूक कोल्ड-चेन व दिव्यांग रॅम्पचे काम पूर्ण.",
    },
    en: {
      title: "PHC Dhoki Maternal Ward & Waiting Hall Upgrade",
      category: "Healthcare",
      timeline: "Completed Jun 2026",
      agency: "National Health Mission",
      description: "Upgraded patient waiting hall, vaccine cold-chain room, and accessible ramp at PHC Dhoki.",
    },
  },
  {
    id: "DH-2025-13",
    status: "completed",
    ward: "Ward 3",
    budget: "₹6,90,000",
    spent: "₹6,82,000",
    progress: 100,
    mapLocationId: "gp-bhavan",
    mr: {
      title: "प्रभाग १ व ३ अंतर्गत पेव्हर ब्लॉक रस्ते",
      category: "रस्ते व गटारे",
      timeline: "पूर्ण: एप्रिल २०२६",
      agency: "१५ वा वित्त आयोग",
      description: "मंदिर चौक व मुख्य वस्तीतील ६ अंतर्गत बोळांमध्ये इंटरलॉकिंग पेव्हर ब्लॉक बसवले.",
    },
    en: {
      title: "Ward 1 & Ward 3 Paver Block Internal Lanes",
      category: "Roads & Drainage",
      timeline: "Completed Apr 2026",
      agency: "15th Finance Commission",
      description: "Interlocking paver blocks laid across 6 internal lanes around Temple Chowk.",
    },
  },
  {
    id: "DH-2025-14",
    status: "completed",
    ward: "Ward 4",
    budget: "₹18,40,000",
    spent: "₹18,10,000",
    progress: 100,
    mapLocationId: "water-tank",
    mr: {
      title: "१,००,००० लिटर क्षमतेची उंच पाणी टाकी",
      category: "पाणीपुरवठा",
      timeline: "पूर्ण: फेब्रु २०२६",
      agency: "ग्रामीण पाणीपुरवठा विभाग",
      description: "प्रभाग १ ते ४ मधील नागरिकांना शुद्ध पिण्याच्या पाण्यासाठी उंच जलकुंभ पूर्ण.",
    },
    en: {
      title: "1,00,000 Litre Elevated Drinking Water Tank",
      category: "Water Supply",
      timeline: "Completed Feb 2026",
      agency: "Rural Water Supply Dept",
      description: "Elevated storage reservoir with chlorination unit serving Wards 1 through 4.",
    },
  },
  {
    id: "DH-2027-01",
    status: "planned",
    ward: "Ward 1",
    budget: "₹12,00,000",
    spent: "₹0",
    progress: 10,
    mapLocationId: "gp-bhavan",
    mr: {
      title: "आठवडी बाजार शेड व घनकचरा विलगीकरण केंद्र",
      category: "स्वच्छता",
      timeline: "प्रस्तावित: जाने २०२७",
      agency: "स्वच्छ भारत मिशन (ग्रामीण)",
      description: "शेतकरी आठवडी बाजारासाठी छत शेड आणि ओला-सुका कचरा खत प्रकल्प.",
    },
    en: {
      title: "Weekly Bazaar Shed & Waste Segregation Unit",
      category: "Sanitation",
      timeline: "Starts Jan 2027 (Tender)",
      agency: "Swachh Bharat Mission (G)",
      description: "Covered farmer market stalls and wet/dry waste composting unit.",
    },
  },
  {
    id: "DH-2027-02",
    status: "planned",
    ward: "Ward 6",
    budget: "₹5,50,000",
    spent: "₹0",
    progress: 5,
    mapLocationId: "work-solar",
    mr: {
      title: "उत्तर शिवार ओढा खोलीकरण व बंधारा दुरुस्ती",
      category: "जलसंधारण",
      timeline: "मंजूर: फेब्रु २०२७",
      agency: "मनरेगा अभिसरण",
      description: "शेतकऱ्यांच्या विहिरींचे पुनर्भरण वाढविण्यासाठी गाळ काढणे व बांध दुरुस्ती.",
    },
    en: {
      title: "North Farm Stream Desilting & Check-Dam Repair",
      category: "Irrigation",
      timeline: "Approved Feb 2027",
      agency: "MGNREGA Convergence",
      description: "Desilting and bund strengthening to boost groundwater recharge for farmers.",
    },
  },
];

const SCHEMES_DATA = [
  {
    id: "pmay-g",
    category: "Housing",
    mr: {
      name: "प्रधानमंत्री आवास योजना – ग्रामीण (PMAY-G) / रमाई व शबरी घरकुल",
      department: "केंद्र व महाराष्ट्र शासन",
      categoryLabel: "घरकुल",
      benefit: "पक्के घर बांधकामासाठी ₹१,२०,००० ते ₹१,३०,००० अनुदान + ₹१२,००० शौचालय + ९० दिवसांची मनरेगा मजुरी.",
      eligibility: "बेघर कुटुंबे किंवा कच्च्या घरात राहणारे SECC / आवास+ यादीतील पात्र ग्रामीण नागरिक.",
      documents: ["आधार कार्ड व बँक पासबुक (DBT संलग्न)", "मनरेगा जॉब कार्ड", "जागेचा उतारा / ग्रामपंचायत ना-हरकत प्रमाणपत्र", "रेशन कार्ड व पासपोर्ट फोटो"],
      howToApply: "आवास+ प्राधान्य यादीत नाव तपासण्यासाठी ढोकी ग्रामपंचायत कार्यालयात ग्रामसेवकांशी संपर्क साधा.",
    },
    en: {
      name: "PM Awas Yojana – Gramin (PMAY-G) & State Housing",
      department: "Central & Maharashtra Govt",
      categoryLabel: "Housing",
      benefit: "₹1,20,000–₹1,30,000 housing assistance + ₹12,000 toilet grant + 90 days MGNREGA wages.",
      eligibility: "Houseless rural families or kutcha-house households listed in SECC / Awaas+ priority list.",
      documents: ["Aadhaar Card & Bank Passbook (DBT linked)", "MGNREGA Job Card", "Land / Plot Proof or GP NOC", "Ration Card & Passport Photos"],
      howToApply: "Visit the Gram Panchayat Secretary at Dhoki GP Bhavan to verify your Awaas+ eligibility.",
    },
  },
  {
    id: "mgnrega",
    category: "Employment",
    mr: {
      name: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)",
      department: "केंद्र + राज्य शासन",
      categoryLabel: "रोजगार",
      benefit: "प्रत्येक ग्रामीण कुटुंबाला आर्थिक वर्षात किमान १०० दिवसांच्या अकुशल रोजगाराची हमी.",
      eligibility: "१८ वर्षांवरील काम करण्यास इच्छुक प्रत्येक ग्रामीण प्रौढ नागरिक.",
      documents: ["आधार कार्ड", "रेशन कार्ड / रहिवासी पुरावा", "बँक किंवा पोस्ट ऑफिस खाते पासबुक", "२ पासपोर्ट फोटो"],
      howToApply: "ग्रामपंचायत ढोकी येथे जॉब कार्डसाठी विनामूल्य अर्ज करा; १५ दिवसांत जॉब कार्ड मिळते.",
    },
    en: {
      name: "MGNREGA (100-Day Guaranteed Rural Employment)",
      department: "Central + State",
      categoryLabel: "Employment",
      benefit: "Guaranteed 100 days of wage employment per financial year per rural household.",
      eligibility: "Any adult member (18+ years) of a rural household willing to do unskilled manual work.",
      documents: ["Aadhaar Card", "Ration Card / Residence Proof", "Bank or Post Office Passbook", "2 Passport-size Photos"],
      howToApply: "Submit a Job Card application at Dhoki Gram Panchayat Office; issued free within 15 days.",
    },
  },
  {
    id: "jjm",
    category: "Water & Sanitation",
    mr: {
      name: "जल जीवन मिशन (हर घर नळ योजना)",
      department: "केंद्र व राज्य शासन",
      categoryLabel: "पाणी व स्वच्छता",
      benefit: "प्रत्येक ग्रामीण घरापर्यंत सुरक्षित व नियमित पिण्याच्या पाण्याची नळ जोडणी.",
      eligibility: "ढोकी ग्रामपंचायतीतील ज्या घरांना अद्याप नळ जोडणी नाही अशी सर्व कुटुंबे.",
      documents: ["कुटुंबप्रमुखाचे आधार कार्ड", "घरपट्टी पावती / मालमत्ता उतारा", "संपर्क मोबाईल नंबर"],
      howToApply: "ग्रामपंचायत भवन येथील ग्राम पाणीपुरवठा व स्वच्छता समिती काउंटरवर अर्ज नोंदवा.",
    },
    en: {
      name: "Jal Jeevan Mission (Har Ghar Jal)",
      department: "Central & State Govt",
      categoryLabel: "Water & Sanitation",
      benefit: "Functional household tap connection providing safe drinking water.",
      eligibility: "All households in Dhoki Gram Panchayat without an existing piped tap connection.",
      documents: ["Head of Household Aadhaar Card", "House Tax Receipt / Property Card", "Mobile Number"],
      howToApply: "Apply at the Village Water & Sanitation Committee desk inside Dhoki GP Bhavan.",
    },
  },
  {
    id: "pm-kisan",
    category: "Agriculture",
    mr: {
      name: "पीएम-किसान सन्मान निधी व नमो शेतकरी महासन्मान योजना",
      department: "केंद्र व महाराष्ट्र शासन",
      categoryLabel: "शेती",
      benefit: "केंद्राचे ₹६,००० व राज्य शासनाचे ₹६,००० असे एकूण ₹१२,००० वार्षिक शेतकरी सहाय्य (DBT).",
      eligibility: "लागवडीयोग्य शेतीचे ७/१२ व ८अ नाव असलेले आणि e-KYC पूर्ण केलेले पात्र शेतकरी.",
      documents: ["७/१२ व ८अ उतारा", "आधार कार्ड (e-KYC पूर्ण)", "आधार संलग्न बँक खाते"],
      howToApply: "ढोकी ग्रामपंचायत ई-सेवा केंद्र (CSC) किंवा तलाठी कार्यालयामार्फत नोंदणी व e-KYC करा.",
    },
    en: {
      name: "PM-KISAN & Namo Shetkari Mahasanman Nidhi",
      department: "Central & Maharashtra Govt",
      categoryLabel: "Agriculture",
      benefit: "Combined ₹12,000/year direct benefit support (₹6,000 Central + ₹6,000 State) to farmers.",
      eligibility: "Landholding farmers with valid 7/12 & 8A records and completed Aadhaar e-KYC.",
      documents: ["7/12 & 8A Land Extract", "Aadhaar Card (e-KYC done)", "Aadhaar-linked Bank Account"],
      howToApply: "Register and complete e-KYC at Dhoki CSC / Digital Kendra or Talathi office.",
    },
  },
  {
    id: "sbm-g",
    category: "Water & Sanitation",
    mr: {
      name: "स्वच्छ भारत मिशन (ग्रामीण) – वैयक्तिक शौचालय अनुदान",
      department: "केंद्र + राज्य शासन",
      categoryLabel: "पाणी व स्वच्छता",
      benefit: "वैयक्तिक घरगुती शौचालय बांधकामासाठी ₹१२,००० प्रोत्साहनपर अनुदान.",
      eligibility: "शौचालय सुविधा नसलेली पात्र ग्रामीण कुटुंबे.",
      documents: ["आधार कार्ड", "बँक पासबुक", "बांधकामापूर्वी व नंतरचा जिओ-टॅग फोटो"],
      howToApply: "ग्रामपंचायत स्वच्छता कक्षात अर्ज जमा करा; पडताळणीनंतर निधी थेट खात्यात जमा होतो.",
    },
    en: {
      name: "Swachh Bharat Mission (Gramin) – Household Toilet Grant",
      department: "Central + State",
      categoryLabel: "Water & Sanitation",
      benefit: "₹12,000 financial incentive for Individual Household Latrine (IHHL) construction.",
      eligibility: "Eligible rural households without an existing functional sanitary toilet.",
      documents: ["Aadhaar Card", "Bank Passbook", "Geo-tagged before & after photos"],
      howToApply: "Submit form at Dhoki Sanitation Desk; grant is transferred after site verification.",
    },
  },
  {
    id: "health-edu",
    category: "Health & Education",
    mr: {
      name: "आयुष्मान भारत / महात्मा फुले जन आरोग्य व शालेय शिष्यवृत्ती",
      department: "केंद्र व महाराष्ट्र शासन",
      categoryLabel: "आरोग्य व शिक्षण",
      benefit: "प्रति कुटुंब वार्षिक ₹५,००,००० पर्यंत मोफत रुग्णालय उपचार व जि. प. शाळेतील विद्यार्थ्यांना मोफत पुस्तके/गणवेश.",
      eligibility: "रेशन कार्डधारक पात्र कुटुंबे व ढोकी जि. प. शाळेत प्रवेशित सर्व विद्यार्थी.",
      documents: ["रेशन कार्ड व आधार कार्ड", "शाळा बोनाफाईड दाखला (शिष्यवृत्तीसाठी)", "उत्पन्नाचा दाखला"],
      howToApply: "प्राथमिक आरोग्य केंद्र ढोकी / CSC केंद्रावर आयुष्मान कार्ड काढा; शिष्यवृत्तीसाठी शाळेच्या मुख्याध्यापकांशी संपर्क साधा.",
    },
    en: {
      name: "Ayushman Bharat / MJPJAY Health Cover & School Scholarships",
      department: "Central & Maharashtra Govt",
      categoryLabel: "Health & Education",
      benefit: "Up to ₹5,00,000 annual cashless hospital cover + free textbooks, uniforms & scholarships at ZP School.",
      eligibility: "Eligible ration-card families and students enrolled in Zilla Parishad School, Dhoki.",
      documents: ["Ration Card & Aadhaar Card", "School Bonafide Certificate", "Income Certificate"],
      howToApply: "Get Ayushman Card at PHC Dhoki / CSC Kendra; apply for scholarships via ZP School Headmaster.",
    },
  },
];

// Real Dhoki, Dharashiv coordinates (~18.2786 N, 76.0536 E)
const MAP_LOCATIONS = [
  {
    id: "gp-bhavan",
    type: "panchayat",
    svgX: 455,
    svgY: 290,
    lat: 18.2786,
    lng: 76.0536,
    color: "#0b1f4d",
    contact: "+91 98765 43210",
    mr: {
      name: "ढोकी ग्रामपंचायत भवन",
      typeLabel: "ग्रामपंचायत कार्यालय",
      ward: "प्रभाग १ (मुख्य बाजार पेठ)",
      address: "मुख्य चौक, ढोकी, ता. धाराशिव, जि. धाराशिव - ४१३५०८",
      timings: "सोम ते शनि: सकाळी १०:०० – सायं. ५:३०",
      description: "सरपंच कक्ष, ग्रामपंचायत सचिव (ग्रामसेवक) कार्यालय, ग्रामसभा सभागृह व नागरिक ई-सेवा केंद्र.",
      shortLabel: "ग्रामपंचायत ढोकी",
    },
    en: {
      name: "Dhoki Gram Panchayat Bhavan",
      typeLabel: "Gram Panchayat Office",
      ward: "Ward 1 (Main Market)",
      address: "Main Chowk, Dhoki, Tal. & Dist. Dharashiv - 413508",
      timings: "Mon–Sat: 10:00 AM – 5:30 PM",
      description: "Houses the Sarpanch Office, Gram Panchayat Secretary desk, Gram Sabha Hall, and Citizen e-Service Kendra.",
      shortLabel: "Dhoki Panchayat",
    },
  },
  {
    id: "zp-school",
    type: "school",
    svgX: 255,
    svgY: 220,
    lat: 18.2804,
    lng: 76.0508,
    color: "#f97316",
    contact: "मुख्याध्यापक / Headmaster: +91 98221 77889",
    mr: {
      name: "जिल्हा परिषद शाळा व हायस्कूल, ढोकी",
      typeLabel: "गावातील शाळा",
      ward: "प्रभाग २ (शाळा रस्ता)",
      address: "शाळा रस्ता, मुख्य चौकाच्या पश्चिमेस, ढोकी",
      timings: "सोम ते शनि: सकाळी ८:०० – दुपारी ३:३०",
      description: "ढोकी गावातील प्रमुख जिल्हा परिषद प्राथमिक व माध्यमिक शाळा परिसर, क्रीडांगण, मध्यान्ह भोजन व स्मार्ट क्लासरूम.",
      shortLabel: "जि. प. शाळा ढोकी",
    },
    en: {
      name: "Zilla Parishad Primary & High School, Dhoki",
      typeLabel: "Village School",
      ward: "Ward 2 (School Road)",
      address: "School Road, West of Main Chowk, Dhoki",
      timings: "Mon–Sat: 8:00 AM – 3:30 PM",
      description: "Main ZP School and High School campus in Dhoki with playground, mid-day meal kitchen, and smart classrooms.",
      shortLabel: "ZP School Dhoki",
    },
  },
  {
    id: "anganwadi-1",
    type: "school",
    svgX: 575,
    svgY: 215,
    lat: 18.2798,
    lng: 76.0562,
    color: "#f97316",
    contact: "+91 97654 11002",
    mr: {
      name: "अंगणवाडी केंद्र क्र. १, ढोकी",
      typeLabel: "शाळा व अंगणवाडी",
      ward: "प्रभाग ३ (मंदिर चौक)",
      address: "हनुमान मंदिराजवळ, प्रभाग ३, ढोकी",
      timings: "सोम ते शनि: सकाळी ९:३० – दुपारी १:३०",
      description: "० ते ६ वर्षे वयोगटातील बालकांचे पूर्वप्राथमिक शिक्षण, पोषण आहार व माता आरोग्य तपासणी केंद्र.",
      shortLabel: "अंगणवाडी क्र. १",
    },
    en: {
      name: "Anganwadi Center No. 1, Dhoki",
      typeLabel: "School & Anganwadi",
      ward: "Ward 3 (Temple Chowk)",
      address: "Near Temple Chowk, Ward 3, Dhoki",
      timings: "Mon–Sat: 9:30 AM – 1:30 PM",
      description: "Early childhood nutrition, pre-school learning, and maternal care support center.",
      shortLabel: "Anganwadi No. 1",
    },
  },
  {
    id: "phc-center",
    type: "civic",
    svgX: 525,
    svgY: 350,
    lat: 18.2768,
    lng: 76.0554,
    color: "#2563eb",
    contact: "+91 98230 55441",
    mr: {
      name: "प्राथमिक आरोग्य केंद्र (PHC), ढोकी",
      typeLabel: "आरोग्य व पाणी",
      ward: "प्रभाग ४ (आरोग्य केंद्र परिसर)",
      address: "दक्षिण जोड रस्ता, प्रभाग ४, ढोकी",
      timings: "सोम ते शनि: सकाळी ९:०० – दुपारी ४:०० (आपत्कालीन सेवा)",
      description: "बाह्यरुग्ण तपासणी (OPD), लसीकरण, प्रसूती सुविधा, मोफत औषधे व आयुष्मान भारत आरोग्य सेवा.",
      shortLabel: "प्रा. आरोग्य केंद्र",
    },
    en: {
      name: "Primary Health Centre (PHC), Dhoki",
      typeLabel: "Health & Civic",
      ward: "Ward 4 (PHC Area)",
      address: "South Link Road, Ward 4, Dhoki",
      timings: "Mon–Sat: 9:00 AM – 4:00 PM (Emergency On-Call)",
      description: "Primary OPD, child immunization, maternal care ward, essential medicines, and Ayushman Bharat desk.",
      shortLabel: "PHC Dhoki",
    },
  },
  {
    id: "water-tank",
    type: "civic",
    svgX: 685,
    svgY: 340,
    lat: 18.2775,
    lng: 76.0588,
    color: "#2563eb",
    contact: "+91 98500 33221",
    mr: {
      name: "मुख्य उंच पाणी टाकी (१,००,००० लिटर)",
      typeLabel: "पाणीपुरवठा केंद्र",
      ward: "प्रभाग ४ (पाणी टाकी परिसर)",
      address: "जलकुंभ आवार, प्रभाग ४, ढोकी",
      timings: "पाणीपुरवठा वेळ: सकाळी ६:३०–८:३० व सायं. ५:३०–७:००",
      description: "जल जीवन मिशन नळ जोडणीद्वारे संपूर्ण गावास शुद्ध पिण्याच्या पाण्याचा पुरवठा करणारे केंद्र.",
      shortLabel: "पाणी टाकी ढोकी",
    },
    en: {
      name: "Main Overhead Water Tank (1,00,000 L)",
      typeLabel: "Water Supply",
      ward: "Ward 4 (Water Tank Area)",
      address: "Water Works Compound, Ward 4, Dhoki",
      timings: "Supply: 6:30–8:30 AM & 5:30–7:00 PM",
      description: "Central elevated reservoir supplying chlorinated piped water across Dhoki under Jal Jeevan Mission.",
      shortLabel: "Water Tank",
    },
  },
  {
    id: "dhoki-station",
    type: "civic",
    svgX: 390,
    svgY: 398,
    lat: 18.2735,
    lng: 76.0521,
    color: "#2563eb",
    contact: "Station Helpdesk (139)",
    mr: {
      name: "ढोकी रेल्वे स्टेशन परिसर",
      typeLabel: "दळणवळण व स्टेशन",
      ward: "प्रभाग ५ (रेल्वे स्टेशन परिसर)",
      address: "स्टेशन रोड, ढोकी, ता. धाराशिव",
      timings: "२४ तास प्रवासी वाहतूक सुविधा",
      description: "ढोकी गावाला धाराशिव (२४ किमी) व प्रादेशिक रेल्वे मार्गाशी जोडणारे स्थानक.",
      shortLabel: "ढोकी रेल्वे स्टेशन",
    },
    en: {
      name: "Dhoki Railway Station Area",
      typeLabel: "Transport & Station",
      ward: "Ward 5 (Station Area)",
      address: "Station Road, Dhoki, Tal. Dharashiv",
      timings: "24x7 Passenger Rail Connectivity",
      description: "Local railway station connecting Dhoki with regional towns and Dharashiv hub (~24 km away).",
      shortLabel: "Dhoki Station",
    },
  },
  {
    id: "work-road",
    type: "work",
    svgX: 175,
    svgY: 290,
    lat: 18.2791,
    lng: 76.0485,
    color: "#16a34a",
    contact: "+91 98220 99881",
    mr: {
      name: "कामाचे ठिकाण: प्रभाग २ सिमेंट रस्ता व गटार",
      typeLabel: "सुरू असलेले काम",
      ward: "प्रभाग २ (शाळा रस्ता)",
      address: "जि. प. शाळा जोड रस्ता, ढोकी",
      timings: "प्रगती: ६५% पूर्ण",
      description: "१५ व्या वित्त आयोगांतर्गत ४२० मीटर सिमेंट काँक्रिट रस्ता व बंदिस्त गटार काम सुरू.",
      shortLabel: "काम: सीसी रस्ता",
    },
    en: {
      name: "Work Site: Ward 2 CC Road & Drain",
      typeLabel: "Ongoing Work Site",
      ward: "Ward 2 (School Road)",
      address: "ZP School Approach Road, Dhoki",
      timings: "Progress: 65% Complete",
      description: "Ongoing 420m Cement Concrete road and storm-water drain under 15th Finance Commission.",
      shortLabel: "Work: CC Road",
    },
  },
  {
    id: "work-school-wall",
    type: "work",
    svgX: 335,
    svgY: 180,
    lat: 18.2812,
    lng: 76.0518,
    color: "#16a34a",
    contact: "+91 98221 77889",
    mr: {
      name: "कामाचे ठिकाण: शाळा स्मार्ट रूम व भिंत",
      typeLabel: "सुरू असलेले काम",
      ward: "प्रभाग २ (शाळा रस्ता)",
      address: "जि. प. शाळा आवार पूर्व बाजू, ढोकी",
      timings: "प्रगती: ७५% पूर्ण",
      description: "२ डिजिटल स्मार्ट क्लासरूम व १८० मीटर संरक्षण भिंतीचे बांधकाम अंतिम टप्प्यात.",
      shortLabel: "काम: शाळा भिंत",
    },
    en: {
      name: "Work Site: School Smart Room & Wall",
      typeLabel: "Ongoing Work Site",
      ward: "Ward 2 (School Road)",
      address: "ZP School Campus East Wing, Dhoki",
      timings: "Progress: 75% Complete",
      description: "New 180m protective boundary wall and 2 smart classrooms nearing completion.",
      shortLabel: "Work: School Wall",
    },
  },
  {
    id: "work-solar",
    type: "work",
    svgX: 745,
    svgY: 235,
    lat: 18.2801,
    lng: 76.0612,
    color: "#16a34a",
    contact: "+91 98220 44556",
    mr: {
      name: "कामाचे ठिकाण: सोलर एलईडी पथदिवे टप्पा-२",
      typeLabel: "सुरू असलेले काम",
      ward: "प्रभाग ५ (रेल्वे स्टेशन परिसर)",
      address: "स्टेशन रोड व पूर्व शिवार रस्ता, ढोकी",
      timings: "प्रगती: ८०% पूर्ण",
      description: "४० स्वयंचलित सोलर एलईडी पथदिवे बसविण्याचे काम सुरू.",
      shortLabel: "काम: सोलर लाईट",
    },
    en: {
      name: "Work Site: Solar Streetlights Phase II",
      typeLabel: "Ongoing Work Site",
      ward: "Ward 5 (Station Area)",
      address: "Station Road & East Farm Link, Dhoki",
      timings: "Progress: 80% Complete",
      description: "Installation of 40 solar LED streetlight poles along Station Road and East Farm area.",
      shortLabel: "Work: Solar Lights",
    },
  },
];

// State
let currentWorkFilter = "all";
let currentWardFilter = "all";
let currentWorkSearch = "";
let currentSchemeFilter = "all";
let currentMapFilter = "all";
let selectedLocationId = "gp-bhavan";
let currentMapMode = "svg";
let leafletMapInstance = null;
let leafletMarkersLayer = null;

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.mr[key] || key;
}

// ---------------- Language Switching ----------------
function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "mr";
  localStorage.setItem(STORAGE_KEYS.lang, currentLang);
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.getElementById("langMrBtn").classList.toggle("active", currentLang === "mr");
  document.getElementById("langEnBtn").classList.toggle("active", currentLang === "en");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });

  // Update placeholders
  document.getElementById("workSearchInput").placeholder = t("workSearchPlaceholder");
  document.getElementById("cName").placeholder = t("phName");
  document.getElementById("cPhone").placeholder = t("phPhone");
  document.getElementById("cLocation").placeholder = t("phLoc");
  document.getElementById("cDescription").placeholder = t("phDesc");

  // Update SVG static text labels
  document.getElementById("svgRiverLabel").textContent = t("svgRiver");
  document.getElementById("svgNorthFarm").textContent = t("svgNorthFarm");
  document.getElementById("svgEastFarm").textContent = t("svgEastFarm");
  document.getElementById("svgWard12").textContent = t("svgWard12");
  document.getElementById("svgWard34").textContent = t("svgWard34");
  document.getElementById("svgMainRoad").textContent = t("svgMainRoad");

  renderNotices();
  renderServices();
  populateSelectOptions();
  renderWorks();
  renderSchemes();
  selectLocation(selectedLocationId);
  updateComplaintPreview();
  renderComplaintLog();
}

document.getElementById("langMrBtn").addEventListener("click", () => applyLanguage("mr"));
document.getElementById("langEnBtn").addEventListener("click", () => applyLanguage("en"));

// ---------------- Navigation ----------------
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function renderNotices() {
  const items = NOTICES_DATA[currentLang];
  document.getElementById("noticeItems").innerHTML = items
    .map((n, idx) => `<span>${n}</span>${idx < items.length - 1 ? '<span class="divider">•</span>' : ""}`)
    .join("");
}

function renderServices() {
  document.getElementById("citizenServicesList").innerHTML = SERVICES_DATA[currentLang]
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function populateSelectOptions() {
  const wardFilter = document.getElementById("workWardFilter");
  const prevWorkWard = wardFilter.value || "all";
  wardFilter.innerHTML =
    `<option value="all">${t("allWardsOption")}</option>` +
    WARDS_DATA.map((w) => `<option value="${w.value}">${w[currentLang]}</option>`).join("");
  wardFilter.value = prevWorkWard;

  const cWard = document.getElementById("cWard");
  const prevCWard = cWard.value;
  cWard.innerHTML = WARDS_DATA.map((w) => `<option value="${w[currentLang]}">${w[currentLang]}</option>`).join("");
  if (prevCWard) {
    const idx = WARDS_DATA.findIndex((w) => w.mr === prevCWard || w.en === prevCWard);
    if (idx >= 0) cWard.selectedIndex = idx;
  }

  const cCat = document.getElementById("cCategory");
  const prevCCat = cCat.value;
  cCat.innerHTML = COMPLAINT_CATEGORIES.map(
    (c) => `<option value="${c[currentLang]}" data-cat-key="${c.value}">${c[currentLang]}</option>`
  ).join("");
  if (prevCCat) {
    const idx = COMPLAINT_CATEGORIES.findIndex((c) => c.mr === prevCCat || c.en === prevCCat);
    if (idx >= 0) cCat.selectedIndex = idx;
  }

  const cPriority = document.getElementById("cPriority");
  const prevPrio = cPriority.value;
  cPriority.innerHTML = PRIORITIES.map(
    (p) => `<option value="${p[currentLang]}">${p[currentLang]}</option>`
  ).join("");
  if (prevPrio) {
    const idx = PRIORITIES.findIndex((p) => p.mr === prevPrio || p.en === prevPrio);
    if (idx >= 0) cPriority.selectedIndex = idx;
  }
}

// ---------------- Hero Stats ----------------
function updateSummaryStats() {
  document.getElementById("statOngoing").textContent = WORKS_DATA.filter((w) => w.status === "ongoing").length;
  document.getElementById("statCompleted").textContent = WORKS_DATA.filter((w) => w.status === "completed").length;
  document.getElementById("statSchemes").textContent = SCHEMES_DATA.length;
}

// ---------------- Works Section ----------------
function renderWorks() {
  const grid = document.getElementById("worksGrid");
  const query = currentWorkSearch.trim().toLowerCase();

  const filtered = WORKS_DATA.filter((work) => {
    const wText = work[currentLang];
    const matchesStatus = currentWorkFilter === "all" || work.status === currentWorkFilter;
    const matchesWard = currentWardFilter === "all" || work.ward === currentWardFilter;
    const matchesSearch =
      !query ||
      wText.title.toLowerCase().includes(query) ||
      wText.description.toLowerCase().includes(query) ||
      work.ward.toLowerCase().includes(query) ||
      wText.category.toLowerCase().includes(query);
    return matchesStatus && matchesWard && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">${t("emptyWorks")}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((work) => {
      const wText = work[currentLang];
      const wardObj = WARDS_DATA.find((w) => w.value === work.ward);
      const wardLabel = wardObj ? wardObj[currentLang] : work.ward;
      const statusLabel =
        work.status === "ongoing"
          ? t("statusOngoing")
          : work.status === "completed"
          ? t("statusCompleted")
          : t("statusPlanned");

      return `
        <article class="card work-card">
          <div>
            <div class="work-top">
              <span class="work-id">${work.id} • ${wardLabel}</span>
              <span class="status-pill status-${work.status}">${statusLabel}</span>
            </div>
            <h3>${wText.title}</h3>
            <p class="work-desc">${wText.description}</p>
          </div>

          <div class="work-meta">
            <span>${t("lblBudget")}<strong>${work.budget}</strong></span>
            <span>${t("lblSpent")}<strong>${work.spent}</strong></span>
            <span>${t("lblCategory")}<strong>${wText.category}</strong></span>
            <span>${t("lblTimeline")}<strong>${wText.timeline}</strong></span>
          </div>

          <div class="progress-wrap">
            <div class="progress-label">
              <span>${t("lblProgress")}</span>
              <span>${work.progress}%</span>
            </div>
            <div class="progress-track">
              <div
                class="progress-fill ${work.status === "completed" ? "completed" : ""}"
                style="width: ${work.progress}%"
              ></div>
            </div>
          </div>

          <div class="work-footer">
            <span>${t("lblSchemeAgency")}: ${wText.agency}</span>
            <button
              type="button"
              class="link-btn view-work-map-btn"
              data-loc-id="${work.mapLocationId}"
            >
              ${t("btnViewOnMap")}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".view-work-map-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const locId = btn.dataset.locId;
      currentMapFilter = "all";
      document.querySelectorAll("[data-map-filter]").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.mapFilter === "all");
      });
      selectLocation(locId);
      document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
    });
  });
}

document.querySelectorAll("[data-work-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-work-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentWorkFilter = btn.dataset.workFilter;
    renderWorks();
  });
});

document.getElementById("workWardFilter").addEventListener("change", (e) => {
  currentWardFilter = e.target.value;
  renderWorks();
});

document.getElementById("workSearchInput").addEventListener("input", (e) => {
  currentWorkSearch = e.target.value;
  renderWorks();
});

// ---------------- Schemes Section & Modal ----------------
const schemeModal = document.getElementById("schemeModal");
let activeModalScheme = null;

function renderSchemes() {
  const grid = document.getElementById("schemesGrid");
  const filtered = SCHEMES_DATA.filter(
    (s) => currentSchemeFilter === "all" || s.category === currentSchemeFilter
  );

  grid.innerHTML = filtered
    .map((scheme) => {
      const sText = scheme[currentLang];
      return `
        <article class="card scheme-card">
          <div>
            <div class="scheme-badges">
              <span class="badge-dept">${sText.department}</span>
              <span class="badge-cat">${sText.categoryLabel}</span>
            </div>
            <h3>${sText.name}</h3>
            <p class="scheme-benefit">${sText.benefit}</p>
            <p class="scheme-elig"><strong>${t("lblEligibility")}</strong> ${sText.eligibility}</p>
          </div>
          <div>
            <button
              type="button"
              class="btn btn-secondary btn-sm open-scheme-btn"
              data-scheme-id="${scheme.id}"
            >
              ${t("btnSchemeDetails")}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".open-scheme-btn").forEach((btn) => {
    btn.addEventListener("click", () => openSchemeModal(btn.dataset.schemeId));
  });
}

function openSchemeModal(schemeId) {
  const scheme = SCHEMES_DATA.find((s) => s.id === schemeId);
  if (!scheme) return;
  activeModalScheme = scheme;
  const sText = scheme[currentLang];

  document.getElementById("modalSchemeDept").textContent = `${sText.department} • ${sText.categoryLabel}`;
  document.getElementById("modalSchemeTitle").textContent = sText.name;
  document.getElementById("modalSchemeBenefit").textContent = sText.benefit;
  document.getElementById("modalSchemeEligibility").textContent = sText.eligibility;
  document.getElementById("modalSchemeApply").textContent = sText.howToApply;
  document.getElementById("modalSchemeDocs").innerHTML = sText.documents
    .map((doc) => `<li>${doc}</li>`)
    .join("");

  schemeModal.classList.remove("hidden");
}

function closeSchemeModal() {
  schemeModal.classList.add("hidden");
}

document.getElementById("closeModalBtn").addEventListener("click", closeSchemeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeSchemeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !schemeModal.classList.contains("hidden")) {
    closeSchemeModal();
  }
});

document.getElementById("modalAskSchemeBtn").addEventListener("click", () => {
  if (activeModalScheme) {
    const schemeOpt = COMPLAINT_CATEGORIES.find((c) => c.value === "Schemes / Certificates");
    if (schemeOpt) document.getElementById("cCategory").value = schemeOpt[currentLang];
    const schemeName = activeModalScheme[currentLang].name;
    document.getElementById("cDescription").value =
      currentLang === "mr"
        ? `मला "${schemeName}" योजनेच्या पात्रता व अर्जाबाबत माहिती हवी आहे.`
        : `I would like assistance / eligibility verification for "${schemeName}".`;
    updateComplaintPreview();
  }
  closeSchemeModal();
  document.getElementById("complaints").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-scheme-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-scheme-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSchemeFilter = btn.dataset.schemeFilter;
    renderSchemes();
  });
});

// ---------------- Interactive Village Map (Dhoki) ----------------
function getFilteredLocations() {
  if (currentMapFilter === "all") return MAP_LOCATIONS;
  return MAP_LOCATIONS.filter((loc) => loc.type === currentMapFilter);
}

function renderSvgMapPins() {
  const layer = document.getElementById("svgPinsLayer");
  const locations = getFilteredLocations();

  layer.innerHTML = locations
    .map((loc) => {
      const lText = loc[currentLang];
      const isSelected = loc.id === selectedLocationId;
      const labelWidth = Math.max(96, lText.shortLabel.length * 7 + 20);
      const labelX = loc.svgX - labelWidth / 2;
      const labelY = loc.svgY - 40;
      const glyph =
        loc.type === "panchayat"
          ? "GP"
          : loc.type === "school"
          ? "SC"
          : loc.type === "civic"
          ? "HC"
          : "WK";

      return `
        <g
          class="svg-pin ${isSelected ? "selected" : ""}"
          data-loc-id="${loc.id}"
          tabindex="0"
          role="button"
          aria-label="${lText.name}"
        >
          <circle
            class="pin-ring"
            cx="${loc.svgX}"
            cy="${loc.svgY}"
            r="${isSelected ? 21 : 17}"
            fill="${loc.color}"
            fill-opacity="0.22"
            stroke="${loc.color}"
            stroke-width="${isSelected ? 3 : 1.5}"
          />
          <circle cx="${loc.svgX}" cy="${loc.svgY}" r="12" fill="${loc.color}" stroke="#ffffff" stroke-width="2.2" />
          <text
            x="${loc.svgX}"
            y="${loc.svgY + 3.5}"
            text-anchor="middle"
            fill="#ffffff"
            font-size="9"
            font-weight="800"
          >${glyph}</text>
          <rect
            x="${labelX}"
            y="${labelY}"
            width="${labelWidth}"
            height="20"
            rx="6"
            class="pin-label-bg"
          />
          <text
            x="${loc.svgX}"
            y="${labelY + 13.5}"
            text-anchor="middle"
            class="pin-label-text"
          >${lText.shortLabel}</text>
        </g>
      `;
    })
    .join("");

  layer.querySelectorAll(".svg-pin").forEach((pin) => {
    const id = pin.dataset.locId;
    pin.addEventListener("click", () => selectLocation(id));
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectLocation(id);
      }
    });
  });
}

function renderQuickPlaces() {
  const list = document.getElementById("quickPlaceList");
  const locations = getFilteredLocations();

  list.innerHTML = locations
    .map((loc) => {
      const lText = loc[currentLang];
      return `
        <button
          type="button"
          class="quick-place-btn ${loc.id === selectedLocationId ? "active" : ""}"
          data-loc-id="${loc.id}"
        >
          <span>${lText.name}</span>
          <span class="muted-small">${lText.ward.split(" (")[0]}</span>
        </button>
      `;
    })
    .join("");

  list.querySelectorAll(".quick-place-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectLocation(btn.dataset.locId));
  });
}

function updateInspector(loc) {
  if (!loc) return;
  const lText = loc[currentLang];
  document.getElementById("locBadge").textContent = lText.typeLabel;
  document.getElementById("locTitle").textContent = lText.name;
  document.getElementById("locAddress").textContent = `${lText.ward} • ${lText.address}`;
  document.getElementById("locDesc").textContent = lText.description;

  document.getElementById("locMeta").innerHTML = `
    <div><strong>${t("locTimingsLabel")}</strong> ${lText.timings}</div>
    <div><strong>${t("locContactLabel")}</strong> ${loc.contact}</div>
    <div><strong>${t("locCoordsLabel")}</strong> ${loc.lat.toFixed(4)}° N, ${loc.lng.toFixed(4)}° E</div>
  `;

  document.getElementById(
    "locDirectionsLink"
  ).href = `https://www.google.com/maps?q=${loc.lat},${loc.lng}`;
}

function selectLocation(locId) {
  const found = MAP_LOCATIONS.find((l) => l.id === locId) || MAP_LOCATIONS[0];
  selectedLocationId = found.id;
  updateInspector(found);
  renderSvgMapPins();
  renderQuickPlaces();

  if (leafletMapInstance && currentMapMode === "leaflet") {
    leafletMapInstance.setView([found.lat, found.lng], 16, { animate: true });
    renderLeafletMarkers(true);
  }
}

function initOrRefreshLeafletMap() {
  const statusBanner = document.getElementById("leafletStatusBanner");
  if (typeof L === "undefined") {
    statusBanner.classList.remove("hidden");
    return;
  }

  if (!leafletMapInstance) {
    leafletMapInstance = L.map("leafletMap").setView([18.2786, 76.0536], 15);
    const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    });

    tileLayer.on("tileerror", () => {
      statusBanner.classList.remove("hidden");
    });

    tileLayer.addTo(leafletMapInstance);
    leafletMarkersLayer = L.layerGroup().addTo(leafletMapInstance);
  }

  setTimeout(() => {
    leafletMapInstance.invalidateSize();
    renderLeafletMarkers(false);
  }, 80);
}

function renderLeafletMarkers(openSelectedPopup) {
  if (!leafletMapInstance || !leafletMarkersLayer || typeof L === "undefined") return;
  leafletMarkersLayer.clearLayers();

  const locations = getFilteredLocations();
  locations.forEach((loc) => {
    const lText = loc[currentLang];
    const marker = L.circleMarker([loc.lat, loc.lng], {
      radius: loc.id === selectedLocationId ? 11 : 8,
      fillColor: loc.color,
      color: "#ffffff",
      weight: 2.5,
      opacity: 1,
      fillOpacity: 0.92,
    });

    marker.bindPopup(`<strong>${lText.name}</strong><br>${lText.ward}<br>${lText.timings}`);
    marker.on("click", () => selectLocation(loc.id));
    marker.addTo(leafletMarkersLayer);

    if (openSelectedPopup && loc.id === selectedLocationId) {
      marker.openPopup();
    }
  });
}

document.querySelectorAll("[data-map-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-map-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMapFilter = btn.dataset.mapFilter;

    const filtered = getFilteredLocations();
    if (filtered.length && !filtered.some((l) => l.id === selectedLocationId)) {
      selectedLocationId = filtered[0].id;
    }

    renderSvgMapPins();
    renderQuickPlaces();
    updateInspector(MAP_LOCATIONS.find((l) => l.id === selectedLocationId));
    if (currentMapMode === "leaflet") {
      renderLeafletMarkers(false);
    }
  });
});

document.getElementById("btnVillageLayoutMap").addEventListener("click", () => {
  currentMapMode = "svg";
  document.getElementById("btnVillageLayoutMap").classList.add("active");
  document.getElementById("btnLiveGeoMap").classList.remove("active");
  document.getElementById("svgMapContainer").classList.remove("hidden");
  document.getElementById("leafletMapContainer").classList.add("hidden");
});

document.getElementById("btnLiveGeoMap").addEventListener("click", () => {
  currentMapMode = "leaflet";
  document.getElementById("btnLiveGeoMap").classList.add("active");
  document.getElementById("btnVillageLayoutMap").classList.remove("active");
  document.getElementById("svgMapContainer").classList.add("hidden");
  document.getElementById("leafletMapContainer").classList.remove("hidden");
  initOrRefreshLeafletMap();
});

document.getElementById("locComplainBtn").addEventListener("click", () => {
  const loc = MAP_LOCATIONS.find((l) => l.id === selectedLocationId);
  if (loc) {
    const lText = loc[currentLang];
    document.getElementById("cLocation").value = `${lText.name} (${lText.address})`;
    const wardSelect = document.getElementById("cWard");
    const matchingOpt = Array.from(wardSelect.options).find((opt) =>
      opt.value.includes(lText.ward.split(" (")[0])
    );
    if (matchingOpt) wardSelect.value = matchingOpt.value;

    if (loc.type === "school") {
      const scCat = COMPLAINT_CATEGORIES.find((c) => c.value === "School / Anganwadi");
      if (scCat) document.getElementById("cCategory").value = scCat[currentLang];
    }
    updateComplaintPreview();
  }
  document.getElementById("complaints").scrollIntoView({ behavior: "smooth" });
});

// ---------------- Complaints Desk (WhatsApp & Email) ----------------
function loadRecipients() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.recipients) || "null");
    if (saved && saved.whatsapp && saved.email) return saved;
  } catch (_) {}
  return { whatsapp: "919876543210", email: "gp.dhoki.demo@example.com" };
}

function saveRecipients(whatsapp, email) {
  localStorage.setItem(STORAGE_KEYS.recipients, JSON.stringify({ whatsapp, email }));
}

function renderRecipientsUI() {
  const { whatsapp, email } = loadRecipients();
  document.getElementById("displayWa").textContent = `+${whatsapp.replace(/^\+/, "")}`;
  document.getElementById("displayEmail").textContent = email;
  document.getElementById("officialWaInput").value = whatsapp;
  document.getElementById("officialEmailInput").value = email;
}

document.getElementById("toggleRecipientsBtn").addEventListener("click", () => {
  document.getElementById("recipientEditBox").classList.toggle("hidden");
});

document.getElementById("saveRecipientsBtn").addEventListener("click", () => {
  const waRaw = document.getElementById("officialWaInput").value.replace(/\D/g, "");
  const emailRaw = document.getElementById("officialEmailInput").value.trim();
  if (waRaw.length < 10 || !emailRaw.includes("@")) {
    showFormError(t("errContacts"));
    return;
  }
  clearFormError();
  saveRecipients(waRaw, emailRaw);
  renderRecipientsUI();
  document.getElementById("recipientEditBox").classList.add("hidden");
  showActionFeedback(t("msgContactsSaved"));
});

function generateTicketId() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DH-2026-${rand}`;
}

let draftTicketId = generateTicketId();

function getComplaintValues() {
  return {
    ticketId: draftTicketId,
    name: document.getElementById("cName").value.trim(),
    phone: document.getElementById("cPhone").value.trim(),
    ward: document.getElementById("cWard").value,
    category: document.getElementById("cCategory").value,
    location: document.getElementById("cLocation").value.trim(),
    priority: document.getElementById("cPriority").value,
    description: document.getElementById("cDescription").value.trim(),
  };
}

function formatComplaintMessage(data) {
  if (currentLang === "mr") {
    return [
      `ढोकी ग्रामपंचायत (ता. धाराशिव) — नागरिक तक्रार`,
      `तक्रार क्र.: ${data.ticketId}`,
      `प्राधान्य: ${data.priority}`,
      `----------------------------------------`,
      `नागरिकाचे नाव: ${data.name || "[तुमचे नाव]"}`,
      `मोबाईल क्र.: ${data.phone || "[मोबाईल नंबर]"}`,
      `प्रभाग / परिसर: ${data.ward}`,
      `विषय: ${data.category}`,
      `नेमके ठिकाण: ${data.location || "नमूद नाही"}`,
      `----------------------------------------`,
      `तक्रारीचा तपशील:`,
      `${data.description || "[येथे तक्रारीचे वर्णन लिहा...]"}`,
      `----------------------------------------`,
      `ढोकी ग्रामपंचायत डिजिटल पोर्टलद्वारे पाठवले`,
    ].join("\n");
  }

  return [
    `DHOKI GRAM PANCHAYAT (DIST. DHARASHIV) — CITIZEN COMPLAINT`,
    `Ticket ID: ${data.ticketId}`,
    `Priority: ${data.priority}`,
    `----------------------------------------`,
    `Citizen Name: ${data.name || "[Your Name]"}`,
    `Mobile No.: ${data.phone || "[Your Mobile]"}`,
    `Ward / Area: ${data.ward}`,
    `Category: ${data.category}`,
    `Location/Landmark: ${data.location || "Not specified"}`,
    `----------------------------------------`,
    `Issue Description:`,
    `${data.description || "[Write issue details here...]"}`,
    `----------------------------------------`,
    `Submitted via Dhoki Gram Panchayat Digital Portal`,
  ].join("\n");
}

function updateComplaintPreview() {
  const data = getComplaintValues();
  document.getElementById("complaintPreview").textContent = formatComplaintMessage(data);
}

["cName", "cPhone", "cWard", "cCategory", "cLocation", "cPriority", "cDescription"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", updateComplaintPreview);
  el.addEventListener("change", updateComplaintPreview);
});

function showFormError(msg) {
  const errBox = document.getElementById("formError");
  errBox.textContent = msg;
  errBox.classList.remove("hidden");
}

function clearFormError() {
  const errBox = document.getElementById("formError");
  errBox.textContent = "";
  errBox.classList.add("hidden");
}

function showActionFeedback(msg) {
  const box = document.getElementById("actionFeedback");
  box.textContent = msg;
  box.classList.remove("hidden");
}

function validateComplaint(data) {
  if (!data.name) {
    showFormError(t("errName"));
    return false;
  }
  if (data.phone.replace(/\D/g, "").length < 10) {
    showFormError(t("errPhone"));
    return false;
  }
  if (data.description.length < 10) {
    showFormError(t("errDesc"));
    return false;
  }
  clearFormError();
  return true;
}

function loadComplaintLog() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.complaints) || "[]");
  } catch (_) {
    return [];
  }
}

function saveComplaintToLog(data, channel) {
  const log = loadComplaintLog();
  log.unshift({
    ticketId: data.ticketId,
    name: data.name,
    ward: data.ward,
    category: data.category,
    priority: data.priority,
    channel,
    createdAt: new Date().toLocaleString(),
  });
  localStorage.setItem(STORAGE_KEYS.complaints, JSON.stringify(log.slice(0, 15)));
  renderComplaintLog();
}

function renderComplaintLog() {
  const container = document.getElementById("complaintLogList");
  const log = loadComplaintLog();

  if (log.length === 0) {
    container.innerHTML = `<div class="muted-small">${t("noComplaintsYet")}</div>`;
    return;
  }

  container.innerHTML = log
    .map(
      (item) => `
      <div class="log-item">
        <div class="log-top">
          <span>${item.ticketId} • ${item.category}</span>
          <span class="log-channel ${item.channel === "Email" ? "email" : ""}">${item.channel}</span>
        </div>
        <div><strong>${item.name}</strong> (${item.ward}) — ${item.priority}</div>
        <div class="muted-small">${item.createdAt}</div>
      </div>
    `
    )
    .join("");
}

document.getElementById("sendWhatsappBtn").addEventListener("click", () => {
  const data = getComplaintValues();
  if (!validateComplaint(data)) return;

  const { whatsapp } = loadRecipients();
  const cleanNumber = whatsapp.replace(/\D/g, "");
  const message = formatComplaintMessage(data);
  const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  saveComplaintToLog(data, "WhatsApp");
  showActionFeedback(
    currentLang === "mr"
      ? `तक्रार क्र. ${data.ticketId} नोंदवली! +${cleanNumber} वर WhatsApp उघडत आहे...`
      : `Ticket ${data.ticketId} logged! Opening WhatsApp chat with +${cleanNumber}...`
  );
  window.open(waUrl, "_blank", "noopener,noreferrer");

  draftTicketId = generateTicketId();
  updateComplaintPreview();
});

document.getElementById("sendEmailBtn").addEventListener("click", () => {
  const data = getComplaintValues();
  if (!validateComplaint(data)) return;

  const { email } = loadRecipients();
  const subject = `[${data.ticketId}] ${data.category} - ${data.ward} (${data.priority})`;
  const body = formatComplaintMessage(data);
  const mailtoUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  saveComplaintToLog(data, "Email");
  showActionFeedback(
    currentLang === "mr"
      ? `तक्रार क्र. ${data.ticketId} नोंदवली! ${email} वर ईमेल मसुदा उघडत आहे...`
      : `Ticket ${data.ticketId} logged! Opening Email draft addressed to ${email}...`
  );
  window.location.href = mailtoUrl;

  draftTicketId = generateTicketId();
  updateComplaintPreview();
});

document.getElementById("copyComplaintBtn").addEventListener("click", async () => {
  const previewText = document.getElementById("complaintPreview").textContent;
  try {
    await navigator.clipboard.writeText(previewText);
    showActionFeedback(t("msgCopied"));
  } catch (_) {
    showActionFeedback(t("msgCopyFallback"));
  }
});

document.getElementById("clearLogBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.complaints);
  renderComplaintLog();
});

// ---------------- Initialize ----------------
updateSummaryStats();
renderRecipientsUI();
applyLanguage(currentLang);
