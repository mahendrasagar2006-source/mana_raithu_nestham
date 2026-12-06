import type { EventItem } from "@/types/content";

export const events: EventItem[] = [
  // 1–5: Local events with details only (no external official page)
  {
    id: "evt-awareness-dec",
    title: {
      en: "Farmer Awareness Program",
      te: "రైతు అవగాహన కార్యక్రమం",
    },
    description: {
      en: "Modern farming techniques, government schemes and an open question-and-answer session with agriculture officers.",
      te: "ఆధునిక వ్యవసాయ పద్ధతులు, ప్రభుత్వ పథకాలు మరియు వ్యవసాయ అధికారులతో బహిరంగ ప్రశ్నోత్తరాల సమావేశం.",
    },
    eventDate: "2026-12-15T10:00:00+05:30",
    location: "Community Hall, Rajoli",
    district: "Jogulamba Gadwal",
    state: "Telangana",
    status: "published",
  },
  {
    id: "evt-organic-dec",
    title: {
      en: "Organic Farming Training",
      te: "సేంద్రీయ వ్యవసాయ శిక్షణ",
    },
    description: {
      en: "Hands-on training on natural inputs, composting, mulching and soil health for small and marginal farmers.",
      te: "చిన్న మరియు సన్నకారు రైతుల కోసం సహజ ఎరువులు, కంపోస్ట్ తయారీ, మల్చింగ్ మరియు నేల ఆరోగ్యంపై ప్రత్యక్ష శిక్షణ.",
    },
    eventDate: "2026-12-20T09:30:00+05:30",
    location: "Krishi Vigyan Kendra, Guntur",
    district: "Guntur",
    state: "Andhra Pradesh",
    status: "published",
  },
  {
    id: "evt-kisan-mela",
    title: {
      en: "Kisan Mela & Agri Exhibition",
      te: "కిసాన్ మేళా & వ్యవసాయ ప్రదర్శన",
    },
    description: {
      en: "Seed varieties, farm machinery, live demonstrations and direct interaction with agri-input companies and experts.",
      te: "విత్తన రకాలు, వ్యవసాయ యంత్రాలు, ప్రత్యక్ష ప్రదర్శనలు మరియు వ్యవసాయ ఇన్‌పుట్ కంపెనీలు, నిపుణులతో నేరుగా సంభాషణ.",
    },
    eventDate: "2027-01-08T09:00:00+05:30",
    location: "PJTSAU Campus, Rajendranagar",
    district: "Rangareddy",
    state: "Telangana",
    status: "published",
  },
  {
    id: "evt-soil-camp",
    title: {
      en: "Soil Health Camp",
      te: "నేల ఆరోగ్య శిబిరం",
    },
    description: {
      en: "Free soil testing and crop-specific fertilizer advice. Farmers can bring soil samples from their fields.",
      te: "ఉచిత నేల పరీక్ష మరియు పంటకు తగిన ఎరువుల సలహా. రైతులు తమ పొలాల నుండి నేల నమూనాలు తీసుకురావచ్చు.",
    },
    eventDate: "2027-01-18T10:00:00+05:30",
    location: "Agricultural Research Station, Karimnagar",
    district: "Karimnagar",
    state: "Telangana",
    status: "published",
  },
  {
    id: "evt-drip-feb",
    title: {
      en: "Drip Irrigation Workshop",
      te: "బిందు సేద్యం కార్యశాల",
    },
    description: {
      en: "Practical workshop on drip system design, subsidy application and water-saving techniques for dryland crops.",
      te: "బిందు వ్యవస్థ రూపకల్పన, సబ్సిడీ దరఖాస్తు మరియు ఎండ ప్రాంత పంటలకు నీరు ఆదా చేసే పద్ధతులపై ఆచరణాత్మక కార్యశాల.",
    },
    eventDate: "2027-02-02T10:00:00+05:30",
    location: "Agri Polytechnic, Anantapur",
    district: "Anantapur",
    state: "Andhra Pradesh",
    status: "published",
  },

  // 6–10: Events with an official webpage and a registration link
  {
    id: "evt-visakha-organic-mela-2026",
    title: {
      en: "Visakha Organic Mela 2026",
      te: "విశాఖ ఆర్గానిక్ మేళా 2026",
    },
    description: {
      en: "Four-day organic and natural farming festival with 200+ farmer stalls, workshops on terrace gardening, composting and organic cooking, plus farmer and agripreneur conclaves.",
      te: "200+ రైతు స్టాళ్లు, టెర్రేస్ గార్డెనింగ్, కంపోస్టింగ్ మరియు ఆర్గానిక్ వంటపై కార్యశాలలు, రైతు మరియు వ్యవసాయ పారిశ్రామికవేత్తల సదస్సులతో నాలుగు రోజుల ఆర్గానిక్ మరియు సహజ వ్యవసాయ ఉత్సవం.",
    },
    eventDate: "2026-12-25T09:00:00+05:30",
    endDate: "2026-12-28T19:30:00+05:30",
    location: "Visakhapatnam",
    district: "Visakhapatnam",
    state: "Andhra Pradesh",
    officialUrl: "https://organicmela.org/",
    registrationUrl: "https://organicmela.org/stall-booking/",
    status: "published",
  },
  {
    id: "evt-rb-agrishow-2027",
    title: {
      en: "RB Agrishow 2027",
      te: "ఆర్‌బీ అగ్రిషో 2027",
    },
    description: {
      en: "Rythubadi Agrishow 2027 brings farmers, agricultural companies, innovators and experts together to showcase modern farming technologies, improved seeds, agricultural equipment and advanced cultivation methods.",
      te: "రైతులు, వ్యవసాయ కంపెనీలు, ఆవిష్కర్తలు మరియు నిపుణులను ఒకే వేదికపైకి తీసుకువచ్చి ఆధునిక వ్యవసాయ సాంకేతికతలు, మెరుగైన విత్తనాలు, వ్యవసాయ యంత్రాలు మరియు ఆధునిక సాగు పద్ధతులను ప్రదర్శించే రైతుబడి అగ్రిషో 2027.",
    },
    eventDate: "2027-02-03T10:00:00+05:30",
    endDate: "2027-02-07T18:00:00+05:30",
    location: "Hyderabad, Telangana",
    district: "Hyderabad",
    state: "Telangana",
    officialUrl: "https://theexpoco.com/hyderabad/rb-agrishow-2027",
    registrationUrl: "https://theexpoco.com/hyderabad/rb-agrishow-2027",
    status: "published",
  },
  {
    id: "evt-aquaex-lucknow-2027",
    title: {
      en: "Aquaex Lucknow 2027",
      te: "అక్వాఎక్స్ లక్నో 2027",
    },
    description: {
      en: "Aquaculture and fisheries expo for fish farmers, with 200+ exhibitors, the Aqua Economic Forum, product launches and free trade visitor registration.",
      te: "మత్స్య రైతుల కోసం 200+ ప్రదర్శకులు, ఆక్వా ఎకనామిక్ ఫోరం, ఉత్పత్తి ప్రారంభోత్సవాలు మరియు ఉచిత ట్రేడ్ విజిటర్ నమోదుతో జలచర సాగు మరియు మత్స్య ప్రదర్శన.",
    },
    eventDate: "2027-02-23T10:00:00+05:30",
    endDate: "2027-02-24T18:00:00+05:30",
    location: "Indira Gandhi Pratishthan (IGP), Lucknow",
    district: "Lucknow",
    state: "Uttar Pradesh",
    officialUrl: "https://aquaex.in/",
    registrationUrl: "https://aquaex.in/visit",
    status: "published",
  },
  {
    id: "evt-agri-intex-2027",
    title: {
      en: "Agri Intex 2027",
      te: "అగ్రి ఇంటెక్స్ 2027",
    },
    description: {
      en: "India's prime agricultural trade fair showcasing farm machinery, horticulture, dairy, poultry and food processing technologies with live demonstrations.",
      te: "ప్రత్యక్ష ప్రదర్శనలతో వ్యవసాయ యంత్రాలు, ఉద్యానవనం, డైరీ, పౌల్ట్రీ మరియు ఆహార ప్రాసెసింగ్ సాంకేతికతలను ప్రదర్శించే భారతదేశ ప్రముఖ వ్యవసాయ వాణిజ్య ప్రదర్శన.",
    },
    eventDate: "2027-07-09T09:00:00+05:30",
    endDate: "2027-07-13T18:00:00+05:30",
    location: "CODISSIA Trade Fair Complex, Coimbatore",
    district: "Coimbatore",
    state: "Tamil Nadu",
    officialUrl: "https://agriintex.codissia.com/",
    registrationUrl: "https://www.exhibitors.codissia.com/",
    status: "published",
  },
  {
    id: "evt-agritech-india-2027",
    title: {
      en: "AgriTech India 2027",
      te: "అగ్రిటెక్ ఇండియా 2027",
    },
    description: {
      en: "International exhibition on agriculture, farm machinery, dairy, poultry, cold-chain and agri processing, with free visitor registration and live machinery demos.",
      te: "వ్యవసాయం, వ్యవసాయ యంత్రాలు, డైరీ, పౌల్ట్రీ, కోల్డ్-చెయిన్ మరియు వ్యవసాయ ప్రాసెసింగ్‌పై అంతర్జాతీయ ప్రదర్శన, ఉచిత విజిటర్ నమోదు మరియు ప్రత్యక్ష యంత్ర ప్రదర్శనలతో.",
    },
    eventDate: "2027-08-20T09:00:00+05:30",
    endDate: "2027-08-22T18:00:00+05:30",
    location: "KTPO Exhibition Centre, Whitefield, Bangalore",
    district: "Bengaluru Urban",
    state: "Karnataka",
    officialUrl: "https://agritechindia.com/",
    registrationUrl: "https://agritechindia.com/register/",
    status: "published",
  },
];
