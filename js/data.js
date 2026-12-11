/**
 * Suvaii / Vijai Enterprises - Catalog & Configuration
 *
 * CLIENT UPDATE GUIDE:
 * - Dry mixes, soups, podis & masalas are supplied on a kilogram (kg) basis; breads (Chappathi & Poori) are supplied in bundles; rates are quoted on enquiry.
 * - Replace `image` paths inside FOOD_PRODUCTS if the client provides custom packet photos.
 */

const BUSINESS_CONFIG = {
  brandName: "Suvaii",
  companyName: "Vijai Enterprises",
  whatsappNumber: "919080440677",
  phoneDisplay: "+91 90804 40677",
  email: "info@suvaiifoods.com",
  enquiryEmail: "enquiry@suvaiifoods.com",
  address: "192, Vanniyar Street, Padi, Chennai - 600050",
  established: "11/12/2010",
  gstin: "33BJBPS3963F1Z7",
  fssai: "22421524000376",
  udyam: "UDYAM-TN-02-0076712",
  iec: "0416905862",
  gem: "ID Updating Soon", // TODO: Replace with verified GeM Seller ID once shared by client
  supplyBasis: "Supplied in Kg Packs",
  breadSupplyBasis: "Supplied in Bundle Packs"
};

const CERTIFICATES = [
  {
    id: "cert-fssai",
    badge: "Food Safety",
    title: "FSSAI Registration",
    number: "22421524000376",
    authority: "Food Safety and Standards Authority of India",
    issued: "Active Food License",
    summary: "Hygienic manufacturing, processing, and food packaging compliance across our Chennai facility.",
    details: [
      { label: "Registration No.", value: "22421524000376" },
      { label: "Enterprise Name", value: "VIJAI ENTERPRISES" },
      { label: "Compliance Scope", value: "Food Manufacturing, Packaging & Supply" },
      { label: "Location", value: "192, Vanniyar Street, Padi, Chennai - 600050" }
    ],
    verifyUrl: "https://foscos.fssai.gov.in/"
  },
  {
    id: "cert-gst",
    badge: "Tax Compliance",
    title: "GST Registration (Form REG-06)",
    number: "33BJBPS3963F1Z7",
    authority: "Government of India — Goods & Services Tax",
    issued: "Liability: 01/07/2017 • Issued: 02/08/2018",
    summary: "Regular GST taxpayer registration supporting Pan-India B2B invoicing and delivery challans.",
    details: [
      { label: "GSTIN", value: "33BJBPS3963F1Z7" },
      { label: "Trade Name", value: "VIJAI ENTERPRISES" },
      { label: "Constitution / Type", value: "Proprietorship (Regular)" },
      { label: "Date of Liability", value: "01/07/2017" },
      { label: "Certificate Issue Date", value: "02/08/2018" }
    ],
    verifyUrl: "https://services.gst.gov.in/services/searchtp"
  },
  {
    id: "cert-udyam",
    badge: "MSME Manufacturing",
    title: "Udyam Registration Certificate",
    number: "UDYAM-TN-02-0076712",
    authority: "Ministry of MSME, Government of India",
    issued: "Est. 11/12/2010 • Udyam Reg: 20/08/2021",
    summary: "Registered Micro Manufacturing unit for spice grinding, appalam/papad production & grain milling.",
    details: [
      { label: "Udyam Reg. No.", value: "UDYAM-TN-02-0076712" },
      { label: "Enterprise Name", value: "VIJAI ENTERPRISES (Micro — Manufacturing)" },
      { label: "Incorporated", value: "11/12/2010" },
      { label: "Udyam Reg. Date", value: "20/08/2021" },
      { label: "Registered Activities", value: "Spices processing (10795), Papads & Appalam (10796), Grain milling (10614)" },
      { label: "Official Address", value: "Door No 192/N 40, Vanniyar Street, Padi, Chennai - 600050" }
    ],
    verifyUrl: "https://udyamregistration.gov.in/"
  },
  {
    id: "cert-iec",
    badge: "Global Export / Import",
    title: "Importer-Exporter Code (IEC)",
    number: "0416905862",
    authority: "DGFT — Ministry of Commerce & Industry, Govt. of India",
    issued: "Issued: 26/05/2016 • Modified: 13/05/2022",
    summary: "Licensed Importer-Exporter authorized for international food, spice, and dry-mix shipments.",
    details: [
      { label: "IEC Number", value: "0416905862" },
      { label: "Firm Name", value: "VIJAI ENTERPRISES (Proprietorship)" },
      { label: "Issue Date", value: "26/05/2016 (Last Modified: 13/05/2022)" },
      { label: "File Reference", value: "CHNIECPAMEND00003938AM23" },
      { label: "Registered Address", value: "Old No 40 New No 192, Vanniyar Street, Padi, Chennai - 600050" }
    ],
    verifyUrl: "https://dgft.gov.in/"
  },
  {
    id: "cert-gem",
    badge: "GeM Portal",
    title: "GeM Seller Registration",
    number: "ID Updating Soon",
    idPending: true,
    authority: "Government e-Marketplace (GeM), Govt. of India",
    issued: "GeM Seller ID: Updating Soon",
    summary: "Registered on GeM for institutional, industrial canteen, hotel, and bulk B2B supply across India.",
    details: [
      { label: "GeM Seller ID", value: "ID Updating Soon (Pending Client Confirmation)" },
      { label: "Registered Firm", value: "VIJAI ENTERPRISES (Proprietorship)" },
      { label: "Brand Supplied", value: "Suvaii" },
      { label: "Supply Focus", value: "Pan-India Industrial Canteens, Hotels & Institutional Buyers" },
      { label: "Registered Address", value: "192, Vanniyar Street, Padi, Chennai - 600050" }
    ],
    verifyUrl: "https://gem.gov.in/"
  }
];

const SOUP_VARIETIES = [
  {
    id: "soup-1",
    number: 1,
    name: "Mudavaatu Kizhangu Soup",
    category: "herbal",
    tier: "herbal",
    note: "Traditional South Indian rhizome broth crafted with warming pepper and spices."
  },
  {
    id: "soup-2",
    number: 2,
    name: "Murungai Keerai Soup",
    category: "herbal",
    tier: "herbal",
    note: "Wholesome drumstick leaf soup seasoned gently with cumin, garlic, and pepper."
  },
  {
    id: "soup-3",
    number: 3,
    name: "Power Soup",
    category: "herbal",
    tier: "herbal",
    note: "Signature botanical blend crafted for hearty warmth and rich traditional taste."
  },
  {
    id: "soup-4",
    number: 4,
    name: "Garlic Soup",
    category: "herbal",
    tier: "herbal",
    note: "Aromatic garlic-forward soup balanced with roasted cumin and black pepper."
  },
  {
    id: "soup-5",
    number: 5,
    name: "Aavaram Poo Soup",
    category: "herbal",
    tier: "herbal",
    note: "Fragrant traditional Senna flower infusion prepared in a light savoury broth."
  },
  {
    id: "soup-6",
    number: 6,
    name: "Mudakathan Soup",
    category: "herbal",
    tier: "herbal",
    note: "Authentic South Indian balloon vine green soup with subtle homestyle spice."
  },
  {
    id: "soup-7",
    number: 7,
    name: "Thoothuvalai Soup",
    category: "herbal",
    tier: "herbal",
    note: "Classic thoothuvalai leaf blend finished with crushed peppercorns and garlic."
  },
  {
    id: "soup-8",
    number: 8,
    name: "Vegetable Soup",
    category: "classic",
    tier: "normal",
    note: "Comforting garden vegetable medley in a light, aromatic everyday broth."
  },
  {
    id: "soup-9",
    number: 9,
    name: "Plantain Pith Soup",
    category: "herbal",
    tier: "herbal",
    note: "Smooth banana stem (vazhaithandu) soup spiced lightly for a clean finish."
  },
  {
    id: "soup-10",
    number: 10,
    name: "Keerai Soup",
    category: "classic",
    tier: "normal",
    note: "Fresh native greens soup whipped smooth with mild South Indian seasoning."
  },
  {
    id: "soup-11",
    number: 11,
    name: "Tomato Soup",
    category: "classic",
    tier: "normal",
    note: "Velvety ripe tomato soup balanced with mild sweetness and cracked pepper."
  },
  {
    id: "soup-12",
    number: 12,
    name: "Pepper Soup",
    category: "classic",
    tier: "normal",
    note: "Bold black pepper and jeera clear broth for crisp, warming comfort."
  },
  {
    id: "soup-13",
    number: 13,
    name: "Sweet Corn Soup",
    category: "classic",
    tier: "normal",
    note: "Golden sweet corn kernels simmered in a smooth, comforting classic soup."
  },
  {
    id: "soup-14",
    number: 14,
    name: "Non-Veg Soup",
    category: "special",
    tier: "normal",
    note: "Richly spiced non-vegetarian soup variety — enquire for daily fresh batch."
  },
  {
    id: "soup-15",
    number: 15,
    name: "Mushroom Soup",
    category: "classic",
    tier: "normal",
    note: "Earthy mushroom blend finished with aromatic herbs and crushed black pepper."
  },
  {
    id: "soup-16",
    number: 16,
    name: "Pirandai Soup",
    category: "herbal",
    tier: "herbal",
    note: "Traditional pirandai herbal soup prepared with roasted spices and garlic."
  }
];

const FOOD_PRODUCTS = [
  {
    id: "prod-1",
    sno: 1,
    name: "Ready-to-Eat Chappathis",
    category: "breads",
    categoryLabel: "Breads & Instant",
    image: "assets/images/prod-01-rte-chappathi.jpg",
    description: "Soft, hygienically packed ready-to-eat chappathis supplied in bundles — ideal for industrial canteens, hotels, hostels, and catering.",
    supplyNote: "Bundle Packs • Bulk Supply",
    unit: "bundle"
  },
  {
    id: "prod-2",
    sno: 2,
    name: "Ready-to-Cook Chappathi",
    category: "breads",
    categoryLabel: "Breads & Instant",
    image: "assets/images/prod-02-rtc-chappathi.jpg",
    description: "Half-cooked fresh chappathis supplied in bundle packs — puff up soft on a hot tawa in less than a minute.",
    supplyNote: "Bundle Packs • Bulk Supply",
    unit: "bundle"
  },
  {
    id: "prod-3",
    sno: 3,
    name: "Ready-to-Cook Poori",
    category: "breads",
    categoryLabel: "Breads & Instant",
    image: "assets/images/prod-03-rtc-poori.jpg",
    description: "Evenly rolled ready-to-fry pooris supplied in bundle packs that puff golden and crisp for hotels, canteens, and catering.",
    supplyNote: "Bundle Packs • Bulk Supply",
    unit: "bundle"
  },
  {
    id: "prod-4",
    sno: 4,
    name: "Appalams (Pappads)",
    category: "crispy",
    categoryLabel: "Appalam & Vadagam",
    image: "assets/images/prod-04-appalam.jpg",
    description: "Crispy, traditional South Indian appalams crafted for everyday meals and festive feasts.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-5",
    sno: 5,
    name: "Rice Vadagam",
    category: "crispy",
    categoryLabel: "Appalam & Vadagam",
    image: "assets/images/prod-05-rice-vadagam.jpg",
    description: "Sun-dried crunchy rice vadagam that fries light and airy as a classic meal accompaniment.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-6",
    sno: 6,
    name: "Varutha Sambar Podi",
    category: "masalas",
    categoryLabel: "Masalas & Podis",
    image: "assets/images/prod-06-sambar-podi.jpg",
    description: "Slow-roasted aromatic lentils and whole spices ground for authentic Chennai-style sambar.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-7",
    sno: 7,
    name: "Kollu Rasam Powder",
    category: "masalas",
    categoryLabel: "Masalas & Podis",
    image: "assets/images/prod-07-kollu-rasam.jpg",
    description: "Traditional horse gram rasam blend balanced with black pepper, cumin, and curry aroma.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-15",
    sno: 8,
    name: "Instant Magic Powder",
    category: "masalas",
    categoryLabel: "Masalas & Podis",
    image: "assets/images/prod-magic-powder.jpg",
    description: "Versatile all-purpose South Indian seasoning masala blend for quick stir-fries, curries, and snacks.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-8",
    sno: 9,
    name: "Instant Vadakari",
    category: "breads",
    categoryLabel: "Breads & Instant",
    image: "assets/images/prod-08-vadakari.jpg",
    description: "Homestyle Chennai vadakari mix ready quickly — pairs perfectly with idli, dosa, or chapathi.",
    supplyNote: "Kg Packs • Pan-India"
  },
  {
    id: "prod-9",
    sno: 10,
    name: "Chicken 65 Masala",
    category: "masalas",
    categoryLabel: "Masalas & Podis",
    image: "assets/images/prod-09-chicken-65.jpg",
    description: "Crispy, bold spice coating mix crafted for restaurant-style Chicken 65 at home or events.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-10",
    sno: 11,
    name: "Gobi 65 Masala",
    category: "masalas",
    categoryLabel: "Masalas & Podis",
    image: "assets/images/masala-gobi65.jpg",
    description: "Crispy Gobi 65 cauliflower coating blend — just add ginger-garlic paste for golden crunch.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-11",
    sno: 12,
    name: "Bajji Bonda Masala",
    category: "masalas",
    categoryLabel: "Masalas & Podis",
    image: "assets/images/prod-11-bajji-bonda.jpg",
    description: "Light, crispy batter mix formulated for golden evening bajjis and bondas without excess oil.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-12",
    sno: 13,
    name: "Instant Soup Powder",
    category: "wellness",
    categoryLabel: "Soups & Millets",
    image: "assets/images/prod-12-instant-soup.jpg",
    description: "Quick-mix Suvaii soup powders across classic and herbal flavours — ready in hot water.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-13",
    sno: 14,
    name: "Organic Soup Powder",
    category: "wellness",
    categoryLabel: "Soups & Millets",
    image: "assets/images/prod-13-organic-soup.jpg",
    description: "Natural, minimally processed herbal & botanical soup blends focused on pure ingredients.",
    supplyNote: "Kg Packs • Export Ready"
  },
  {
    id: "prod-14",
    sno: 15,
    name: "Millet Biscuits",
    category: "wellness",
    categoryLabel: "Soups & Millets",
    image: "assets/images/millet-biscuits.jpg",
    description: "Crunchy, wholesome baked millet biscuits ideal for tea-time snacking and kids' tiffin.",
    supplyNote: "Kg Packs • Export Ready"
  }
];
