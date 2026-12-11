import { BilingualText } from "@/context/LanguageContext";

export type ProductCategory =
  | "All"
  | "PGR Solution"
  | "Bio-Stimulant"
  | "Soil Enhancer"
  | "Micronutrients"
  | "Foliar Nutrition";

export interface NutrifieldProduct {
  id: string;
  name: string;
  subtitle: BilingualText;
  category: Exclude<ProductCategory, "All">;
  packSize: string;
  image: string;
  crops: string[];
  stages: string[];
  dosage: BilingualText;
  composition: string[];
  benefits: BilingualText[];
  precautions: BilingualText[];
}

export const PRODUCTS: NutrifieldProduct[] = [
  {
    id: "bloomboost-pro",
    name: "Nutrifield BloomBoost Pro",
    subtitle: {
      en: "Advanced Pollination & Fruit Set Activator — Har Phool Banega Phal",
      hi: "उन्नत परागण एवं फल सेट एक्टिवेटर — हर फूल बनेगा फल",
    },
    category: "Bio-Stimulant",
    packSize: "1 Litre",
    image: "/images/products/bloomboost-pro-card.jpg",
    crops: ["Apple", "Pear", "Peach", "Plum", "Cherry"],
    stages: ["Pink Bud Stage", "Full Bloom Stage"],
    dosage: {
      en: "1 ml per 1 litre of water (Foliar Spray). Repeat after 5–7 days if required.",
      hi: "1 मिली प्रति लीटर पानी (पर्णीय छिड़काव)। आवश्यकता होने पर 5–7 दिन बाद दोहराएं।",
    },
    composition: [
      "Boron (as Boric Acid)",
      "Calcium (as Ca EDTA)",
      "Gibberellic Acid (GA3)",
      "Seaweed Extract",
      "Amino Acids (L-Proline & L-Arginine)",
      "Fulvic Acid",
    ],
    benefits: [
      { en: "Boosts pollination and enhances pollen tube growth", hi: "परागण बढ़ाता है और पराग नली की वृद्धि में मदद करता है" },
      { en: "Improves fruit set and reduces flower drop", hi: "फल सेट में सुधार करता है और फूल झड़ना कम करता है" },
      { en: "Supports orchard resilience during cool spring bloom", hi: "वसंत के ठंडे मौसम में बगीचे की सहनशक्ति बढ़ाता है" },
    ],
    precautions: [
      { en: "Shake well before use. Do not mix with strongly alkaline sprays.", hi: "उपयोग से पहले अच्छी तरह हिलाएं। क्षारीय घोल के साथ न मिलाएं।" },
      { en: "Avoid spraying in strong midday sunlight.", hi: "तेज धूप में छिड़काव न करें।" },
    ],
  },
  {
    id: "fruitmax-gold",
    name: "Nutrifield FruitMax Gold",
    subtitle: {
      en: "All-in-One PGR Solution for Fruit Size, Set & Premium Quality",
      hi: "फलों के आकार, सेट और प्रीमियम गुणवत्ता के लिए ऑल-इन-वन PGR समाधान",
    },
    category: "PGR Solution",
    packSize: "1 Litre",
    image: "/images/products/fruitmax-gold-card.jpg",
    crops: ["Apple", "Pear", "Peach", "Plum", "Apricot"],
    stages: ["Fruit Set", "Pea Stage", "Marble Stage", "15 Days Later (2nd Spray)"],
    dosage: {
      en: "1 – 1.5 ml per litre of water (Foliar Spray). Repeat after 15–20 days.",
      hi: "1 – 1.5 मिली प्रति लीटर पानी (पर्णीय छिड़काव)। 15–20 दिन बाद दोहराएं।",
    },
    composition: [
      "Gibberellic Acid (GA3) 0.030% w/v",
      "Cytokinins 0.010% w/v",
      "NAA (Plant Growth Regulator) 0.020% w/v",
      "Boron (as Boric Acid) 0.100% w/v",
      "Zinc (as Zn EDTA) 0.050% w/v",
      "Plant-Based Amino Acids 2.50% w/v",
      "Seaweed Extract 1.00% w/v",
    ],
    benefits: [
      { en: "Promotes cell division & enlargement for uniform fruit size", hi: "समान आकार के फलों के लिए कोशिका विभाजन और वृद्धि को बढ़ावा देता है" },
      { en: "Enhances natural colour, shine, firmness, and shelf life", hi: "प्राकृतिक रंग, चमक और भंडारण क्षमता में सुधार करता है" },
      { en: "Reduces pre-harvest fruit drop and improves market grade", hi: "फल झड़ना कम करता है और मंडी ग्रेड बेहतर बनाता है" },
    ],
    precautions: [
      { en: "Use only as directed. Keep out of reach of children.", hi: "निर्देशानुसार ही उपयोग करें। बच्चों की पहुंच से दूर रखें।" },
      { en: "Store in a cool, dry place away from direct heat.", hi: "ठंडी और सूखी जगह पर सुरक्षित रखें।" },
    ],
  },
  {
    id: "fruitmax-pro",
    name: "Nutrifield FruitMax Pro",
    subtitle: {
      en: "Advanced PGR + Nutrient Booster for Bigger, Better Apples",
      hi: "बड़े और बेहतर सेब के लिए उन्नत PGR + पोषक तत्व बूस्टर",
    },
    category: "PGR Solution",
    packSize: "1 Litre",
    image: "/images/products/fruitmax-pro-card.jpg",
    crops: ["Apple", "Pear", "Stone Fruits"],
    stages: ["Pink Bud", "Full Bloom", "Fruit Development"],
    dosage: {
      en: "1 – 2 ml per litre of water during critical fruit development stages.",
      hi: "फल विकास के मुख्य चरणों में 1 – 2 मिली प्रति लीटर पानी।",
    },
    composition: [
      "GA3 + NAA + Cytokinins",
      "Bio-available Amino Acids",
      "Chelated Micronutrients (Zn, B, Fe)",
      "Fulvic Enrichment",
    ],
    benefits: [
      { en: "More size, better fruit set, and lower fruit drop", hi: "बेहतर आकार, मजबूत फल सेट और कम फल झड़न" },
      { en: "Uniform fruit shape and balanced canopy nutrition", hi: "एकसमान फल आकार और संतुलित पौध पोषण" },
    ],
    precautions: [
      { en: "Consult an agronomist before tank-mixing with crop protection inputs.", hi: "अन्य घोल के साथ मिलाने से पहले कृषि विशेषज्ञ से सलाह लें।" },
    ],
  },
  {
    id: "premium-vermicompost",
    name: "Nutrifield Premium Vermicompost",
    subtitle: {
      en: "100% Organic Triple-Enriched Soil Enhancer — The Black Gold for Your Soil",
      hi: "100% जैविक ट्रिपल-समृद्ध मृदा सुधारक — आपकी मिट्टी के लिए काला सोना",
    },
    category: "Soil Enhancer",
    packSize: "50 kg Bag",
    image: "/images/products/vermicompost-card.jpg",
    crops: ["Apple Orchards", "Vegetables", "Wheat & Paddy", "Nursery Saplings"],
    stages: ["Basal Application", "Orchard Basin Dressing", "Planting Pit Mix"],
    dosage: {
      en: "Orchards: 2–5 kg per tree basin depending on tree age. Field crops: 400–600 kg/acre.",
      hi: "बगीचे: पेड़ की उम्र के अनुसार 2–5 किग्रा प्रति पेड़। खेत फसलें: 400–600 किग्रा/एकड़।",
    },
    composition: [
      "High Soil Organic Carbon (SOC) Humus",
      "Beneficial Microbial Consortia",
      "Humic & Fulvic Natural Acids",
      "Weed-Free, Moisture-Balanced Organic Matter",
    ],
    benefits: [
      { en: "Rebuilds soil organic carbon and beneficial microbes", hi: "मिट्टी में जैविक कार्बन और लाभकारी सूक्ष्मजीवों को बढ़ाता है" },
      { en: "Improves water-holding capacity and white root growth", hi: "जल धारण क्षमता और जड़ों के विकास में सुधार करता है" },
    ],
    precautions: [
      { en: "Store bags in shaded dry area; apply around active feeder root zone.", hi: "बोरियों को छायादार सूखी जगह रखें और सक्रिय जड़ क्षेत्र में डालें।" },
    ],
  },
  {
    id: "chelated-micronutrient-mix",
    name: "Nutrifield Chelated Micro-Max",
    subtitle: {
      en: "Fast-Acting EDTA Chelated Zn, B, Fe, Mg & Ca Blend for Hidden Deficiencies",
      hi: "जिंक, बोरॉन, आयरन, मैग्नीशियम और कैल्शियम की कमी के लिए तेज़ असरदार चेलेटेड मिश्रण",
    },
    category: "Micronutrients",
    packSize: "500 g / 1 kg",
    image: "/images/products/chelated-micro-max-card.jpg",
    crops: ["Apple", "Citrus", "Tomato", "Potato", "Wheat"],
    stages: ["Vegetative Flush", "Pre-Flowering", "Fruit Sizing"],
    dosage: {
      en: "1 g per litre foliar spray or soil-test matched fertigation dose.",
      hi: "1 ग्राम प्रति लीटर छिड़काव या मृदा जांच के अनुसार फर्टिगेशन।",
    },
    composition: [
      "Zinc (Zn-EDTA)",
      "Iron (Fe-EDTA)",
      "Boron (Soluble)",
      "Magnesium & Chelated Calcium",
    ],
    benefits: [
      { en: "Corrects leaf chlorosis, bitter pit risk, and micronutrient lock-up", hi: "पत्ती पीलापन और सूक्ष्म पोषक तत्वों की कमी को दूर करता है" },
      { en: "Matched directly to your Lab-to-Soil & Leaf test report", hi: "आपकी लैब-टू-सॉइल और पत्ती रिपोर्ट के अनुसार सटीक पोषण" },
    ],
    precautions: [
      { en: "Indicative recommendation — adjust based on soil/leaf lab report.", hi: "सामान्य सलाह — सटीक मात्रा के लिए मिट्टी/पत्ती जांच रिपोर्ट देखें।" },
    ],
  },
  {
    id: "residue-free-foliar",
    name: "Nutrifield Bio-Foliar Balance",
    subtitle: {
      en: "Water-Soluble Organic & Residue-Free Foliar Nutrition",
      hi: "घुलनशील जैविक एवं अवशेष-मुक्त पर्णीय पोषण",
    },
    category: "Foliar Nutrition",
    packSize: "1 kg / 1 Litre",
    image: "/images/products/bio-foliar-balance-card.jpg",
    crops: ["Apple", "Pear", "Vegetables", "Spices"],
    stages: ["Flowering", "Fruit Setting", "Grain / Fruit Filling"],
    dosage: {
      en: "2–3 g per litre of clean water during early morning or evening.",
      hi: "सुबह या शाम 2–3 ग्राम प्रति लीटर साफ पानी में छिड़काव।",
    },
    composition: [
      "Water-Soluble NPK + Seaweed Bio-actives",
      "Natural Potassium & Organic Carbon Carriers",
    ],
    benefits: [
      { en: "Supports flowering and fruit filling without harmful chemical residues", hi: "बिना हानिकारक अवशेष के फूल और फल भराव में सहायता करता है" },
      { en: "Gentle on orchard leaves and soil biology", hi: "पत्तों और मिट्टी के सूक्ष्मजीवों के लिए सुरक्षित" },
    ],
    precautions: [
      { en: "Do not exceed recommended concentration.", hi: "अनुशंसित मात्रा से अधिक उपयोग न करें।" },
    ],
  },
  {
    id: "vermi-gold",
    name: "Nutrifield Vermi Gold",
    subtitle: {
      en: "Pure Cow-Dung Vermicompost + Neem Cake + Mustard Cake + Rock Phosphate",
      hi: "शुद्ध गोबर वर्मीकम्पोस्ट + नीम खली + सरसों खली + रॉक फॉस्फेट",
    },
    category: "Soil Enhancer",
    packSize: "25 kg Bag",
    image: "/images/products/new-product-1.jpg",
    crops: ["Apple", "Pear", "Cherry", "Vegetables", "Field Crops"],
    stages: ["Basal Soil Prep", "Pre-Planting", "Post-Harvest"],
    dosage: {
      en: "Apply around active root zone or during soil preparation as per crop requirement.",
      hi: "फसल की आवश्यकता अनुसार मिट्टी की तैयारी या जड़ क्षेत्र में उपयोग करें।",
    },
    composition: [
      "Organic Carbon: Minimum 18%",
      "Total Nitrogen: Minimum 1%",
      "Total Phosphate (P2O5): Minimum 0.8%",
      "Total Potash (K2O): Minimum 0.8%",
    ],
    benefits: [
      { en: "100% organic Class-A vermicompost blend with Neem & Mustard cake", hi: "नीम व सरसों खली युक्त 100% जैविक क्लास-A वर्मीकम्पोस्ट" },
      { en: "Improves soil structure, moisture retention, and strong rooting power", hi: "मिट्टी की संरचना, नमी धारण क्षमता और जड़ विकास को बढ़ाता है" },
      { en: "Increases natural nutrient availability in the root zone", hi: "जड़ क्षेत्र में पोषक तत्वों की उपलब्धता बढ़ाता है" },
    ],
    precautions: [
      { en: "Store in a cool, dry place away from direct sunlight.", hi: "ठंडी और सूखी जगह पर स्टोर करें।" },
    ],
  },
  {
    id: "vermi-gold-plus",
    name: "Nutrifield Vermi Gold Plus",
    subtitle: {
      en: "Vermicompost Blend + Humic & Fulvic Enriched Organic Soil Nutrition",
      hi: "ह्यूमिक एवं फुल्विक समृद्ध प्रीमियम जैविक वर्मीकम्पोस्ट",
    },
    category: "Soil Enhancer",
    packSize: "25 kg Bag",
    image: "/images/products/new-product-3.jpg",
    crops: ["Apple", "Stone Fruits", "Vegetables", "Spices", "Nursery"],
    stages: ["Basal Application", "Vegetative Growth", "Soil Recovery"],
    dosage: {
      en: "Mix into topsoil or orchard basins during planting and seasonal feeding.",
      hi: "रोपाई या मौसमी पोषण के समय ऊपरी मिट्टी और थालों में मिलाएं।",
    },
    composition: [
      "Humic Acid: Minimum 2.5%",
      "Fulvic Acid: Minimum 1.0%",
      "Total Nitrogen: Minimum 1%, Phosphate & Potash: 0.8% min",
    ],
    benefits: [
      { en: "Enriched with Humic & Fulvic acids for faster nutrient uptake", hi: "तेज पोषक अवशोषण के लिए ह्यूमिक और फुल्विक एसिड से भरपूर" },
      { en: "Boosts rooting power and microbial activity in tired orchard soils", hi: "बगीचे की मिट्टी में जड़ शक्ति और सूक्ष्मजीव सक्रियता बढ़ाता है" },
    ],
    precautions: [
      { en: "Store in a cool, dry place.", hi: "ठंडी और सूखी जगह पर रखें।" },
    ],
  },
  {
    id: "super-sticker-spreader",
    name: "Nutrifield Super Sticker Spreader",
    subtitle: {
      en: "Silicone-Based Activator, Spreader & All-Purpose Spray Adjuvant",
      hi: "सिलिकॉन आधारित स्प्रेडर, स्टिकर एवं ऑल-पर्पस स्प्रे एडजुवेंट",
    },
    category: "Foliar Nutrition",
    packSize: "500 ml / 1 L / 5 Ltr",
    image: "/images/products/new-product-2.jpg",
    crops: ["Apple", "Pear", "Vegetables", "Grapes", "All Crops"],
    stages: ["With Foliar Sprays", "All Crop Stages"],
    dosage: {
      en: "Mix cleanly in spray tank water as recommended with foliar nutrition.",
      hi: "पर्णीय छिड़काव के टैंक में अनुशंसित मात्रा में मिलाएं।",
    },
    composition: [
      "Silicone-Based Activator & Growth Promoter Spreader",
      "All-Purpose Spray Adjuvant Concentrate",
    ],
    benefits: [
      { en: "Enhances droplet spreading and uniform coverage across waxy leaves", hi: "पत्तियों पर छिड़काव का एकसमान फैलाव और बेहतर पकड़ सुनिश्चित करता है" },
      { en: "Improves absorption and reduces spray wastage from rain or runoff", hi: "अवशोषण बढ़ाता है और बहाव से होने वाले नुकसान को कम करता है" },
    ],
    precautions: [
      { en: "Shake well before use and follow tank-mix order.", hi: "उपयोग से पहले अच्छी तरह हिलाएं।" },
    ],
  },
];
