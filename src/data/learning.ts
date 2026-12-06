import type { LearningItem } from "@/types/content";

export const learning: LearningItem[] = [
  {
    id: "learn-paddy-guide",
    title: {
      en: "Season-wise paddy cultivation guide",
      te: "సీజన్ వారీగా వరి సాగు మార్గదర్శకం",
    },
    description: {
      en: "Land preparation, seed selection, nursery management, transplanting and water management for a healthy paddy crop.",
      te: "ఆరోగ్యకరమైన వరి పంట కోసం భూమి తయారీ, విత్తన ఎంపిక, నారు నిర్వహణ, నాట్లు మరియు నీటి నిర్వహణ.",
    },
    contentType: "guide",
    cropCategory: { en: "Paddy", te: "వరి" },
    status: "published",
  },
  {
    id: "learn-cotton-pest",
    title: {
      en: "Cotton pest management: scouting and thresholds",
      te: "పత్తి చీడపీడల నిర్వహణ: పరిశీలన మరియు పరిమితులు",
    },
    description: {
      en: "How to scout cotton fields, identify common pests and decide when spraying is actually necessary.",
      te: "పత్తి పొలాలను ఎలా పరిశీలించాలి, సాధారణ చీడపీడలను ఎలా గుర్తించాలి మరియు పిచికారీ వాస్తవంగా ఎప్పుడు అవసరమో తెలుసుకోండి.",
    },
    contentType: "article",
    cropCategory: { en: "Cotton", te: "పత్తి" },
    status: "published",
  },
  {
    id: "learn-soil-testing",
    title: {
      en: "Soil testing and balanced fertilizer use",
      te: "నేల పరీక్ష మరియు సమతుల్య ఎరువుల వాడకం",
    },
    description: {
      en: "Understand soil health card results and convert them into a practical fertilizer plan for your crop.",
      te: "నేల ఆరోగ్య కార్డు ఫలితాలను అర్థం చేసుకోండి మరియు మీ పంటకు ఆచరణాత్మక ఎరువుల ప్రణాళికగా మార్చుకోండి.",
    },
    contentType: "guide",
    cropCategory: { en: "Soil", te: "నేల" },
    status: "published",
  },
  {
    id: "learn-drip-basics",
    title: {
      en: "Drip irrigation basics for dryland crops",
      te: "ఎండ ప్రాంత పంటలకు బిందు సేద్యం ప్రాథమికాలు",
    },
    description: {
      en: "System components, maintenance, fertigation and water-saving practices for groundnut, chilli and vegetables.",
      te: "వేరుశనగ, మిర్చి మరియు కూరగాయల కోసం వ్యవస్థ భాగాలు, నిర్వహణ, ఎరువుల మిశ్రమం మరియు నీటి ఆదా పద్ధతులు.",
    },
    contentType: "guide",
    cropCategory: { en: "Irrigation", te: "నీటిపారుదల" },
    status: "published",
  },
  {
    id: "learn-jeevamrutam",
    title: {
      en: "Preparing Jeevamrutam at home",
      te: "ఇంట్లో జీవామృతం తయారీ",
    },
    description: {
      en: "A step-by-step natural input recipe using local materials, with safety notes and application guidance.",
      te: "స్థానిక పదార్థాలతో దశలవారీ సహజ ఇన్‌పుట్ తయారీ, భద్రతా సూచనలు మరియు వినియోగ మార్గదర్శకత్వంతో.",
    },
    contentType: "guide",
    cropCategory: { en: "Organic", te: "సేంద్రీయ" },
    status: "published",
  },
  {
    id: "learn-millets",
    title: {
      en: "Why millets deserve a place in your crop plan",
      te: "మీ పంట ప్రణాళికలో చిరుధాన్యాలకు స్థానం ఎందుకు?",
    },
    description: {
      en: "Low-water crops, market opportunities and simple agronomy for farmers thinking beyond paddy.",
      te: "వరి దాటి ఆలోచించే రైతులకు తక్కువ నీరు అవసరమయ్యే పంటలు, మార్కెట్ అవకాశాలు మరియు సులభ వ్యవసాయ పద్ధతులు.",
    },
    contentType: "article",
    cropCategory: { en: "Millets", te: "చిరుధాన్యాలు" },
    status: "published",
  },
  {
    id: "learn-storage",
    title: {
      en: "Safe storage of harvested grain",
      te: "కోసిన ధాన్యం సురక్షిత నిల్వ",
    },
    description: {
      en: "Reduce post-harvest losses with proper drying, moisture checks, storage bags and pest prevention.",
      te: "సరైన ఎండబెట్టడం, తేమ పరీక్షలు, నిల్వ సంచులు మరియు చీడపీడల నివారణతో పంట తర్వాత నష్టాలను తగ్గించండి.",
    },
    contentType: "article",
    cropCategory: { en: "Storage", te: "నిల్వ" },
    status: "published",
  },
];
