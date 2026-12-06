import type { WebsiteItem } from "@/types/content";

export const websites: WebsiteItem[] = [
  {
    id: "web-ai-crop-prediction",
    title: { en: "AI Crop Prediction", te: "AI పంట సూచన" },
    description: {
      en: "AI-powered tool that predicts suitable crops and helps farmers plan cultivation with data-driven recommendations.",
      te: "తగిన పంటలను సూచించే మరియు డేటా ఆధారిత సిఫార్సులతో సాగును ప్రణాళిక చేయడంలో రైతులకు సహాయపడే AI సాధనం.",
    },
    category: { en: "AI & crops", te: "AI & పంటలు" },
    officialUrl: "https://mana-raithu-ml-19ct-589u2jsqo-mahendras-projects-af2aaf37.vercel.app/",
    status: "published",
  },
  {
    id: "web-agmarknet",
    title: { en: "Agmarknet", te: "అగ్మార్క్‌నెట్" },
    description: {
      en: "Official agricultural marketing portal with daily commodity prices from mandis across India.",
      te: "భారతదేశం అంతటా మండీల నుండి రోజువారీ వస్తువుల ధరలతో అధికారిక వ్యవసాయ మార్కెటింగ్ పోర్టల్.",
    },
    category: { en: "Market", te: "మార్కెట్" },
    officialUrl: "https://agmarknet.gov.in",
    status: "published",
  },
  {
    id: "web-kisan-suvidha",
    title: { en: "Kisan Suvidha", te: "కిసాన్ సువిధ" },
    description: {
      en: "Official farmer portal for weather, market prices, plant protection, soil health and government scheme information.",
      te: "వాతావరణం, మార్కెట్ ధరలు, మొక్కల రక్షణ, నేల ఆరోగ్యం మరియు ప్రభుత్వ పథకాల సమాచారం కోసం అధికారిక రైతు పోర్టల్.",
    },
    category: { en: "Information", te: "సమాచారం" },
    officialUrl: "https://kisansuvidha.gov.in/",
    status: "published",
  },
  {
    id: "web-imd",
    title: { en: "India Meteorological Department", te: "భారత వాతావరణ శాఖ" },
    description: {
      en: "Weather forecasts, rainfall updates and agromet advisories from the Government of India.",
      te: "భారత ప్రభుత్వం నుండి వాతావరణ సూచనలు, వర్షపాత అప్‌డేట్లు మరియు వ్యవసాయ వాతావరణ సలహాలు.",
    },
    category: { en: "Weather", te: "వాతావరణం" },
    officialUrl: "https://mausam.imd.gov.in",
    status: "published",
  },
  {
    id: "web-icar",
    title: { en: "ICAR", te: "ICAR" },
    description: {
      en: "Indian Council of Agricultural Research: crop technologies, varieties and scientific advisories.",
      te: "భారతీయ వ్యవసాయ పరిశోధన మండలి: పంట సాంకేతికతలు, రకాలు మరియు శాస్త్రీయ సలహాలు.",
    },
    category: { en: "Research", te: "పరిశోధన" },
    officialUrl: "https://icar.org.in",
    status: "published",
  },
  {
    id: "web-telangana-agri",
    title: { en: "Telangana Agriculture Department", te: "తెలంగాణ వ్యవసాయ శాఖ" },
    description: {
      en: "State agriculture department services, schemes, notifications and district-level contacts.",
      te: "రాష్ట్ర వ్యవసాయ శాఖ సేవలు, పథకాలు, నోటిఫికేషన్లు మరియు జిల్లా స్థాయి సంప్రదింపు వివరాలు.",
    },
    category: { en: "Government", te: "ప్రభుత్వం" },
    officialUrl: "https://agri.telangana.gov.in",
    status: "published",
  },
  {
    id: "web-ap-agri",
    title: { en: "Andhra Pradesh Agriculture Department", te: "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ" },
    description: {
      en: "Department of Agriculture, Andhra Pradesh: schemes, crop advisories and farmer services.",
      te: "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ: పథకాలు, పంట సలహాలు మరియు రైతు సేవలు.",
    },
    category: { en: "Government", te: "ప్రభుత్వం" },
    officialUrl: "https://agri.ap.gov.in",
    status: "published",
  },
  {
    id: "web-soil-health",
    title: { en: "Soil Health Card", te: "నేల ఆరోగ్య కార్డు" },
    description: {
      en: "Check soil health card status and learn about balanced fertilizer recommendations.",
      te: "నేల ఆరోగ్య కార్డు స్థితిని తెలుసుకోండి మరియు సమతుల్య ఎరువుల సిఫార్సుల గురించి తెలుసుకోండి.",
    },
    category: { en: "Soil health", te: "నేల ఆరోగ్యం" },
    officialUrl: "https://soilhealth.dac.gov.in",
    status: "published",
  },
  {
    id: "web-enam",
    title: { en: "eNAM Portal", te: "ఇ-నామ్ పోర్టల్" },
    description: {
      en: "National Agriculture Market: online trading, mandi information and commodity price discovery.",
      te: "జాతీయ వ్యవసాయ మార్కెట్: ఆన్‌లైన్ వర్తకం, మండీ సమాచారం మరియు వస్తువుల ధరల నిర్ణయం.",
    },
    category: { en: "Market", te: "మార్కెట్" },
    officialUrl: "https://www.enam.gov.in",
    status: "published",
  },
  {
    id: "web-myscheme",
    title: { en: "myScheme", te: "మైస్కీమ్" },
    description: {
      en: "Find central and state government schemes you may be eligible for, with application details.",
      te: "మీరు అర్హులు కావచ్చిన కేంద్ర మరియు రాష్ట్ర ప్రభుత్వ పథకాలను దరఖాస్తు వివరాలతో కనుగొనండి.",
    },
    category: { en: "Schemes", te: "పథకాలు" },
    officialUrl: "https://www.myscheme.gov.in",
    status: "published",
  },
];
