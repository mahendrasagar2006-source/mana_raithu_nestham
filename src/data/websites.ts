import type { WebsiteItem } from "@/types/content";

export const websites: WebsiteItem[] = [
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
    id: "web-ai-crop-prediction",
    title: { en: "AI Crop Prediction", te: "AI పంట సూచన" },
    description: {
      en: "AI-powered tool that predicts suitable crops and helps farmers plan cultivation with data-driven recommendations.",
      te: "తగిన పంటలను సూచించే మరియు డేటా ఆధారిత సిఫార్సులతో సాగును ప్రణాళిక చేయడంలో రైతులకు సహాయపడే AI సాధనం.",
    },
    category: { en: "AI & crops", te: "AI & పంటలు" },
    officialUrl:
      "https://mana-raithu-ml-19ct-589u2jsqo-mahendras-projects-af2aaf37.vercel.app/",
    status: "published",
  },
  {
    id: "web-ap-agri",
    title: {
      en: "Andhra Pradesh Agriculture Department",
      te: "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ",
    },
    description: {
      en: "Department of Agriculture, Andhra Pradesh: schemes, crop advisories and farmer services.",
      te: "ఆంధ్రప్రదేశ్ వ్యవసాయ శాఖ: పథకాలు, పంట సలహాలు మరియు రైతు సేవలు.",
    },
    category: { en: "Government", te: "ప్రభుత్వం" },
    officialUrl: "https://agriculture.ap.gov.in/",
    status: "published",
  },
  {
    id: "web-telangana-agri",
    title: {
      en: "Telangana Agriculture Department",
      te: "తెలంగాణ వ్యవసాయ శాఖ",
    },
    description: {
      en: "State agriculture department services, schemes, notifications and district-level contacts.",
      te: "రాష్ట్ర వ్యవసాయ శాఖ సేవలు, పథకాలు, నోటిఫికేషన్లు మరియు జిల్లా స్థాయి సంప్రదింపు వివరాలు.",
    },
    category: { en: "Government", te: "ప్రభుత్వం" },
    officialUrl: "https://agri.telangana.gov.in",
    status: "published",
  },
  {
    id: "web-telangana-farmer-registry",
    title: {
      en: "Telangana Farmer Registry",
      te: "తెలంగాణ రైతు రిజిస్ట్రీ",
    },
    description: {
      en: "Check your enrolment status in the Telangana Farmer Registry.",
      te: "తెలంగాణ రైతు రిజిస్ట్రీలో మీ నమోదు స్థితిని తనిఖీ చేయండి.",
    },
    category: { en: "Farmer services", te: "రైతు సేవలు" },
    officialUrl:
      "https://tlfr.agristack.gov.in/farmer-registry-tl/#/checkEnrolmentStatus",
    status: "published",
  },
];
