import type { AppItem } from "@/types/content";

export const apps: AppItem[] = [
  {
    id: "app-rythuvaaradhi",
    title: { en: "RythuVaaradhi", te: "రైతు వారధి" },
    description: {
      en: "Mandi prices, weather, marketplace, farm services and community support for farmers — available in English, Hindi, Telugu, Tamil, Kannada and Malayalam.",
      te: "మండీ ధరలు, వాతావరణం, మార్కెట్‌ప్లేస్, వ్యవసాయ సేవలు మరియు రైతు సమాజ మద్దతు — ఇంగ్లీష్, హిందీ, తెలుగు, తమిళం, కన్నడ మరియు మలయాళం భాషల్లో అందుబాటులో.",
    },
    category: { en: "Market, weather & community", te: "మార్కెట్, వాతావరణం & సమాజం" },
    platform: "Android & iOS",
    officialUrl: "https://rythuvaaradhi.in/",
    status: "published",
  },
  {
    id: "app-plantix",
    title: { en: "Plantix", te: "ప్లాంటిక్స్" },
    description: {
      en: "Take a photo of an affected crop and get instant pest and disease diagnosis with treatment suggestions.",
      te: "ప్రభావిత పంట ఫోటో తీయండి మరియు చీడపీడలు, వ్యాధుల తక్షణ నిర్ధారణతో పాటు చికిత్స సూచనలు పొందండి.",
    },
    category: { en: "Crop health", te: "పంట ఆరోగ్యం" },
    platform: "Android & iOS",
    officialUrl: "https://plantix.net",
    downloadUrl:
      "https://play.google.com/store/apps/details?id=com.peat.GartenBank&hl=en&utm_medium=web_farmer&utm_source=plantix_web&referrer=utm_medium%3Dweb_farmer%26utm_source%3Dplantix_web",
    status: "published",
  },
  {
    id: "app-damini",
    title: { en: "Damini: Lightning Alert", te: "దామిని: పిడుగుల హెచ్చరిక" },
    description: {
      en: "Developed by IITM-Pune, this app tracks lightning activity across India and alerts you when strikes are within 20 km and 40 km of your location, with safety precautions.",
      te: "IITM-పుణే అభివృద్ధి చేసిన ఈ యాప్ భారతదేశం అంతటా పిడుగుల కార్యకలాపాలను ట్రాక్ చేస్తుంది మరియు మీ స్థానానికి 20 కి.మీ మరియు 40 కి.మీ పరిధిలో పిడుగులు పడినప్పుడు భద్రతా జాగ్రత్తలతో హెచ్చరిస్తుంది.",
    },
    category: { en: "Weather & safety", te: "వాతావరణం & భద్రత" },
    platform: "Android",
    officialUrl: "https://www.tropmet.res.in",
    downloadUrl:
      "https://play.google.com/store/apps/details?id=com.lightening.app.damini&hl=en_IN",
    status: "published",
  },
  {
    id: "app-kisan-suvidha",
    title: { en: "Kisan Suvidha", te: "కిసాన్ సువిధ" },
    description: {
      en: "One app for weather, market prices, plant protection, soil health and government scheme information.",
      te: "వాతావరణం, మార్కెట్ ధరలు, మొక్కల రక్షణ, నేల ఆరోగ్యం మరియు ప్రభుత్వ పథకాల సమాచారం కోసం ఒకే యాప్.",
    },
    category: { en: "Information", te: "సమాచారం" },
    platform: "Android",
    officialUrl: "https://kisansuvidha.gov.in",
    status: "published",
  },
  {
    id: "app-pm-kisan",
    title: { en: "PM-KISAN", te: "పీఎం-కిసాన్" },
    description: {
      en: "Check beneficiary status, installment details and update your PM-KISAN registration information.",
      te: "లబ్ధిదారు స్థితి, విడత వివరాలు తెలుసుకోండి మరియు మీ పీఎం-కిసాన్ నమోదు సమాచారాన్ని అప్‌డేట్ చేయండి.",
    },
    category: { en: "Scheme", te: "పథకం" },
    platform: "Android",
    officialUrl: "https://pmkisan.gov.in",
    status: "published",
  },
  {
    id: "app-enam",
    title: { en: "eNAM", te: "ఇ-నామ్" },
    description: {
      en: "Trade agricultural produce online through regulated mandis and check live commodity prices.",
      te: "నియంత్రిత మండీల ద్వారా వ్యవసాయ ఉత్పత్తులను ఆన్‌లైన్‌లో వర్తకం చేయండి మరియు ప్రత్యక్ష ధరలు తెలుసుకోండి.",
    },
    category: { en: "Market", te: "మార్కెట్" },
    platform: "Android",
    officialUrl: "https://www.enam.gov.in",
    status: "published",
  },
  {
    id: "app-agrimarket",
    title: { en: "AgriMarket", te: "అగ్రిమార్కెట్" },
    description: {
      en: "Daily mandi prices for crops across India, with nearby market comparisons for better selling decisions.",
      te: "భారతదేశం అంతటా పంటల రోజువారీ మండీ ధరలు, మంచి అమ్మకం నిర్ణయాల కోసం సమీప మార్కెట్ పోలికలు.",
    },
    category: { en: "Market", te: "మార్కెట్" },
    platform: "Android",
    officialUrl: "https://agrimarket.gov.in",
    status: "published",
  },
  {
    id: "app-dehaat",
    title: { en: "DeHaat", te: "దేహాత్" },
    description: {
      en: "Farm advisory, quality inputs and market access for small farmers, with support in local languages.",
      te: "చిన్న రైతులకు వ్యవసాయ సలహా, నాణ్యమైన ఇన్‌పుట్‌లు మరియు మార్కెట్ అవకాశాలు, స్థానిక భాషల్లో మద్దతు.",
    },
    category: { en: "Market & advisory", te: "మార్కెట్ & సలహా" },
    platform: "Android",
    officialUrl: "https://dehaat.com",
    status: "published",
  },
  {
    id: "app-meghdoot",
    title: { en: "Meghdoot", te: "మేఘదూత్" },
    description: {
      en: "Agrometeorological advisories from IMD for your block, including rainfall and crop-specific alerts.",
      te: "మీ బ్లాక్ కోసం IMD నుండి వ్యవసాయ వాతావరణ సలహాలు, వర్షపాతం మరియు పంట ప్రత్యేక హెచ్చరికలతో.",
    },
    category: { en: "Weather", te: "వాతావరణం" },
    platform: "Android",
    officialUrl: "https://mausam.imd.gov.in",
    status: "published",
  },
  {
    id: "app-bhuvan",
    title: { en: "Bhuvan", te: "భువన్" },
    description: {
      en: "ISRO's geo-portal for land use, water resources, groundwater prospects and village-level maps.",
      te: "భూ వినియోగం, నీటి వనరులు, భూగర్భ జల అవకాశాలు మరియు గ్రామ స్థాయి మ్యాప్‌ల కోసం ISRO జియో-పోర్టల్.",
    },
    category: { en: "Maps & land", te: "మ్యాప్‌లు & భూమి" },
    platform: "Android",
    officialUrl: "https://bhuvan.nrsc.gov.in",
    status: "published",
  },
];
