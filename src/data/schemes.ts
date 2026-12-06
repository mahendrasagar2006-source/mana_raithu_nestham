import type { SchemeItem } from "@/types/content";

export const schemes: SchemeItem[] = [
  {
    id: "scheme-pm-kisan",
    title: { en: "PM-KISAN", te: "పీఎం-కిసాన్" },
    description: {
      en: "Income support for eligible farmer families across India, paid in three instalments every year.",
      te: "భారతదేశం అంతటా అర్హులైన రైతు కుటుంబాలకు సంవత్సరానికి మూడు విడతలుగా చెల్లించే ఆదాయ మద్దతు.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "Small and marginal farmer families with cultivable land, subject to the scheme's exclusion criteria.",
      te: "పంట భూమి ఉన్న చిన్న మరియు సన్నకారు రైతు కుటుంబాలు, పథకం మినహాయింపు నిబంధనలకు లోబడి.",
    },
    benefits: {
      en: "Direct income support transferred to the bank account, with beneficiary status available online.",
      te: "బ్యాంక్ ఖాతాకు నేరుగా ఆదాయ మద్దతు బదిలీ, లబ్ధిదారు స్థితి ఆన్‌లైన్‌లో అందుబాటులో.",
    },
    applicationUrl: "https://pmkisan.gov.in",
    status: "published",
  },
  {
    id: "scheme-rythu-bandhu",
    title: { en: "Rythu Bandhu", te: "రైతు బంధు" },
    description: {
      en: "Telangana's investment support scheme that helps farmers meet input costs for each cropping season.",
      te: "ప్రతి పంట సీజన్‌కు ఇన్‌పుట్ ఖర్చులను భరించడంలో రైతులకు సహాయపడే తెలంగాణ పెట్టుబడి మద్దతు పథకం.",
    },
    department: { en: "Government of Telangana", te: "తెలంగాణ ప్రభుత్వం" },
    eligibility: {
      en: "Farmers with agricultural land in Telangana, as per the state's land records.",
      te: "రాష్ట్ర భూమి రికార్డుల ప్రకారం తెలంగాణలో వ్యవసాయ భూమి ఉన్న రైతులు.",
    },
    benefits: {
      en: "Per-acre investment support credited before the season to help purchase seeds, fertilizer and other inputs.",
      te: "సీజన్‌కు ముందు ఎకరాకు పెట్టుబడి మద్దతు, విత్తనాలు, ఎరువులు మరియు ఇతర ఇన్‌పుట్‌ల కొనుగోలుకు సహాయం.",
    },
    applicationUrl: "https://www.myscheme.gov.in/schemes/rythu-bandhu",
    status: "published",
  },
  {
    id: "scheme-ysr-rythu-bharosa",
    title: { en: "YSR Rythu Bharosa", te: "వైఎస్ఆర్ రైతు భరోసా" },
    description: {
      en: "Andhra Pradesh's farmer support programme providing seasonal investment assistance to eligible families.",
      te: "అర్హులైన కుటుంబాలకు సీజనల్ పెట్టుబడి సహాయం అందించే ఆంధ్రప్రదేశ్ రైతు మద్దతు కార్యక్రమం.",
    },
    department: { en: "Government of Andhra Pradesh", te: "ఆంధ్రప్రదేశ్ ప్రభుత్వం" },
    eligibility: {
      en: "Eligible farmer families in Andhra Pradesh as per state guidelines and land records.",
      te: "రాష్ట్ర మార్గదర్శకాలు మరియు భూమి రికార్డుల ప్రకారం ఆంధ్రప్రదేశ్‌లోని అర్హులైన రైతు కుటుంబాలు.",
    },
    benefits: {
      en: "Seasonal financial support to help farmers invest in cultivation and reduce dependence on informal credit.",
      te: "సాగులో పెట్టుబడి పెట్టడానికి మరియు అనధికారిక రుణాలపై ఆధారపడటం తగ్గించడానికి సీజనల్ ఆర్థిక మద్దతు.",
    },
    applicationUrl: "https://www.myscheme.gov.in/schemes/ysr-rythu-bharosa",
    status: "published",
  },
  {
    id: "scheme-pmfby",
    title: {
      en: "Pradhan Mantri Fasal Bima Yojana",
      te: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన",
    },
    description: {
      en: "Crop insurance scheme that protects farmers against yield losses from natural risks and pests.",
      te: "ప్రకృతి ప్రమాదాలు మరియు చీడపీడల వల్ల దిగుబడి నష్టాల నుండి రైతులను రక్షించే పంట బీమా పథకం.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "Farmers growing notified crops in notified areas, including tenant and sharecropper farmers as per rules.",
      te: "నోటిఫై చేసిన ప్రాంతాల్లో నోటిఫై చేసిన పంటలు సాగు చేసే రైతులు, నిబంధనల ప్రకారం కౌలు రైతులు కూడా.",
    },
    benefits: {
      en: "Financial protection against crop loss, with low farmer premium and claims settled through the scheme process.",
      te: "పంట నష్టానికి ఆర్థిక రక్షణ, తక్కువ రైతు ప్రీమియం మరియు పథకం ప్రక్రియ ద్వారా పరిహారం.",
    },
    applicationUrl: "https://pmfby.gov.in",
    status: "published",
  },
  {
    id: "scheme-kcc",
    title: { en: "Kisan Credit Card", te: "కిసాన్ క్రెడిట్ కార్డ్" },
    description: {
      en: "Short-term credit facility for farmers to meet cultivation, post-harvest and household needs.",
      te: "సాగు, పంట తర్వాత మరియు కుటుంబ అవసరాల కోసం రైతులకు స్వల్పకాలిక రుణ సౌకర్యం.",
    },
    department: {
      en: "Department of Financial Services",
      te: "ఆర్థిక సేవల శాఖ",
    },
    eligibility: {
      en: "Farmers, tenant farmers, oral lessees and self-help groups engaged in agriculture, as per bank norms.",
      te: "బ్యాంక్ నిబంధనల ప్రకారం వ్యవసాయంలో ఉన్న రైతులు, కౌలు రైతులు మరియు స్వయం సహాయక సంఘాలు.",
    },
    benefits: {
      en: "Flexible credit with competitive interest, and interest subvention for timely repayment.",
      te: "పోటీపడే వడ్డీతో అనువైన రుణం, సకాలంలో తిరిగి చెల్లించినందుకు వడ్డీ రాయితీ.",
    },
    applicationUrl: "https://www.myscheme.gov.in/schemes/kcc",
    status: "published",
  },
  {
    id: "scheme-soil-health-card",
    title: { en: "Soil Health Card Scheme", te: "నేల ఆరోగ్య కార్డు పథకం" },
    description: {
      en: "Provides farmers with soil nutrient status and crop-specific fertilizer recommendations.",
      te: "రైతులకు నేల పోషక స్థితి మరియు పంటకు తగిన ఎరువుల సిఫార్సులను అందిస్తుంది.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "All farmers with agricultural land can request soil testing through the state agriculture department.",
      te: "వ్యవసాయ భూమి ఉన్న రైతులందరూ రాష్ట్ర వ్యవసాయ శాఖ ద్వారా నేల పరీక్ష కోసం దరఖాస్తు చేసుకోవచ్చు.",
    },
    benefits: {
      en: "Balanced fertilizer use, lower input costs and improved soil health over time.",
      te: "సమతుల్య ఎరువుల వాడకం, తగ్గిన ఇన్‌పుట్ ఖర్చులు మరియు కాలక్రమేణా మెరుగైన నేల ఆరోగ్యం.",
    },
    applicationUrl: "https://soilhealth.dac.gov.in",
    status: "published",
  },
  {
    id: "scheme-smam",
    title: {
      en: "Sub-Mission on Agricultural Mechanization",
      te: "వ్యవసాయ యాంత్రీకరణ ఉప మిషన్",
    },
    description: {
      en: "Support for farm machinery, custom hiring centres and equipment access for small farmers.",
      te: "చిన్న రైతులకు వ్యవసాయ యంత్రాలు, కస్టమ్ హైరింగ్ కేంద్రాలు మరియు పరికరాల ప్రవేశానికి మద్దతు.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "Farmers and custom hiring entrepreneurs, with priority support for small and marginal farmers.",
      te: "రైతులు మరియు కస్టమ్ హైరింగ్ వ్యవస్థాపకులు, చిన్న మరియు సన్నకారు రైతులకు ప్రాధాన్యత మద్దతు.",
    },
    benefits: {
      en: "Subsidy support for machinery and better access to equipment without owning it.",
      te: "యంత్రాలకు సబ్సిడీ మద్దతు మరియు యంత్రాన్ని కొనకుండానే ఉపయోగించే అవకాశం.",
    },
    applicationUrl: "https://agrimachinery.nic.in",
    status: "published",
  },
  {
    id: "scheme-enam",
    title: { en: "e-NAM", te: "ఇ-నామ్" },
    description: {
      en: "National Agriculture Market that connects mandis online so farmers can reach more buyers.",
      te: "రైతులు ఎక్కువ మంది కొనుగోలుదారులను చేరుకోగలిగేలా మండీలను ఆన్‌లైన్‌లో అనుసంధానించే జాతీయ వ్యవసాయ మార్కెట్.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "Farmers registered with participating mandis and APMCs.",
      te: "పాల్గొనే మండీలు మరియు APMCలలో నమోదైన రైతులు.",
    },
    benefits: {
      en: "Online price discovery, transparent transactions and access to buyers beyond the local mandi.",
      te: "ఆన్‌లైన్ ధరల నిర్ణయం, పారదర్శక లావాదేవీలు మరియు స్థానిక మండీకి బయటి కొనుగోలుదారులకు ప్రవేశం.",
    },
    applicationUrl: "https://enam.gov.in/web/",
    status: "published",
  },
  {
    id: "scheme-pmksy",
    title: {
      en: "Pradhan Mantri Krishi Sinchayee Yojana",
      te: "ప్రధాన మంత్రి కృషి సించాయి యోజన",
    },
    description: {
      en: "Irrigation programme working to provide water to every field and improve on-farm water use efficiency.",
      te: "ప్రతి పొలానికి నీరు అందించడం మరియు పొలంలో నీటి వినియోగ సామర్థ్యాన్ని మెరుగుపరచడం లక్ష్యంగా పనిచేసే నీటిపారుదల కార్యక్రమం.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "Farmers with agricultural land, with support for micro-irrigation and water-saving equipment as per state norms.",
      te: "వ్యవసాయ భూమి ఉన్న రైతులు, రాష్ట్ర నిబంధనల ప్రకారం సూక్ష్మ నీటిపారుదల మరియు నీరు ఆదా చేసే పరికరాలకు మద్దతు.",
    },
    benefits: {
      en: "Subsidy for drip and sprinkler irrigation, better water use efficiency and support for drought-prone areas.",
      te: "బిందు మరియు తుంపర నీటిపారుదలకు సబ్సిడీ, మెరుగైన నీటి వినియోగ సామర్థ్యం మరియు ఎండ ప్రాంతాలకు మద్దతు.",
    },
    applicationUrl: "https://pmksy.gov.in",
    status: "published",
  },
  {
    id: "scheme-agri-infra-fund",
    title: {
      en: "Agriculture Infrastructure Fund",
      te: "వ్యవసాయ మౌలిక సదుపాయాల నిధి",
    },
    description: {
      en: "Financing facility for post-harvest management infrastructure and community farming assets.",
      te: "పంట తర్వాత నిర్వహణ మౌలిక సదుపాయాలు మరియు సామూహిక వ్యవసాయ ఆస్తుల కోసం ఆర్థిక సౌకర్యం.",
    },
    department: {
      en: "Ministry of Agriculture & Farmers Welfare",
      te: "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ",
    },
    eligibility: {
      en: "Farmers, farmer producer organisations, cooperatives, agri-entrepreneurs and startups as per scheme norms.",
      te: "పథకం నిబంధనల ప్రకారం రైతులు, రైతు ఉత్పత్తిదారుల సంఘాలు, సహకార సంఘాలు, వ్యవసాయ వ్యవస్థాపకులు మరియు స్టార్టప్‌లు.",
    },
    benefits: {
      en: "Medium to long-term debt financing with interest subvention and credit guarantee support.",
      te: "వడ్డీ రాయితీ మరియు రుణ హామీ మద్దతుతో మధ్య నుండి దీర్ఘకాలిక రుణ ఆర్థిక సహాయం.",
    },
    applicationUrl: "https://agriinfra.dac.gov.in",
    status: "published",
  },
];
