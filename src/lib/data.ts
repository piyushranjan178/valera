export type Inventory = {
  id: string;
  name: string;
  kind: "residence" | "plot";
  location: string;
  city: "Noida" | "Gurugram" | "Jewar" | "Vrindavan" | "Haryana" | "Haridwar" | "Goa";
  theme: string;
  tagline: string;
  config: string;
  sizeLabel: string;
  price: number; // INR, indicative
  priceLabel: string;
  developer: string;
  rera: string;
  possession: string;
  paymentPlan: string;
  image: string;
  imageCaption: string;
  lat: number;
  lng: number;
  baseCagr: number; // % indicative
  rentalYield: number; // % indicative
  amenities: string[];
  note: string;
};

export const INVENTORY: Inventory[] = [
  {
    id: "trump-tower",
    theme: "Noida · Luxury Residences",
    name: "Trump Tower Residence",
    kind: "residence",
    location: "Noida Expressway, Noida",
    city: "Noida",
    tagline: "A private island in the sky, above the noise, above the crowd.",
    config: "4 BHK residence",
    sizeLabel: "~5,000 sq ft, high ceiling",
    price: 192500000,
    priceLabel: "₹19.25 Cr indicative",
    developer: "M3M India with Tribeca Developers",
    rera: "UPRERAPRJ794824/10/2025",
    possession: "July 2030",
    paymentPlan: "30% booking · 20% superstructure · 50% possession",
    // Twin dark-glass towers at dusk — matched to a sky residence, house-graded.
    image:
      "https://www.m3mhome.in/img/Banner/b3.webp",
    imageCaption: "Twin towers at dusk · artistic impression",
    lat: 28.545,
    lng: 77.325,
    baseCagr: 11,
    rentalYield: 3.2,
    amenities: ["Private club", "Concierge", "Sky lounge", "Spa & pool", "Valet"],
    note: "Authorised channel partner inventory. PLC, club, parking, GST and other charges to be confirmed at booking.",
  },
  {
    id: "prateek-canary",
    theme: "Noida · Luxury Residences",
    name: "Prateek Canary Residence",
    kind: "residence",
    location: "Noida",
    city: "Noida",
    tagline: "Quiet luxury for families who collect addresses, not apartments.",
    config: "4 BHK & 4+1 BHK residences",
    sizeLabel: "Sizes confirmed on enquiry",
    price: 95000000,
    priceLabel: "₹19,000 / sq ft indicative",
    developer: "Prateek Group",
    rera: "UPRERAPRJ591510",
    possession: "As per developer schedule",
    paymentPlan: "Developer-linked plan, confirmed on enquiry",
    // Residential towers with deep-green balconies — matched, house-graded.
    image:
      "https://prateekgroup.com/wp-content/uploads/2026/05/Prateek-Canary-%E2%80%93-Sector-150-Noida-2.webp",
    imageCaption: "Residences over greens · artistic impression",
    lat: 28.425,
    lng: 77.455,
    baseCagr: 10,
    rentalYield: 3.5,
    amenities: ["Clubhouse", "Greens", "Pool", "Kids' world", "Work lounge"],
    note: "Indicative total shown for ROI modelling; exact unit size and total confirmed before booking.",
  },
  {
    id: "rwa-144-plot",
    theme: "Noida · Land & Plots",
    name: "RWA Sector 144 Plot",
    kind: "plot",
    location: "Sector 144, Noida",
    city: "Noida",
    tagline: "Corner ground on a 12 m road — build the house your name deserves.",
    config: "Residential plot, corner",
    sizeLabel: "140 sq m (~167 sq yd), 12 m road",
    price: 42000000,
    priceLabel: "₹4.2 Cr indicative",
    developer: "RWA plotted development",
    rera: "Verify at booking",
    possession: "Ready / as per allotment",
    paymentPlan: "Confirmed on enquiry",
    // Green plotted land, rows running to the horizon — matched, house-graded.
    image:
      "https://venlakh.com/wp-content/uploads/2026/08/venlakh-why-us-aerial-property-background.png",
    imageCaption: "Green plotted land · representative view",
    lat: 28.435,
    lng: 77.445,
    baseCagr: 12,
    rentalYield: 0,
    amenities: ["Corner plot", "12 m road", "Gated RWA", "Near expressway"],
    note: "₹3,00,000 / sq m indicative. Title and allotment documents verified with you before any commitment.",
  },
  {
    id: "rwa-145-plot",
    theme: "Noida · Land & Plots",
    name: "RWA Sector 145 Plot",
    kind: "plot",
    location: "Sector 145, Noida",
    city: "Noida",
    tagline: "Land first. Everything else in life is built on it.",
    config: "Residential plot",
    sizeLabel: "100 sq m (~120 sq yd)",
    price: 30000000,
    priceLabel: "₹3.0 Cr indicative",
    developer: "RWA plotted development",
    rera: "Verify at booking",
    possession: "Ready / as per allotment",
    paymentPlan: "Confirmed on enquiry",
    // Aerial green land rolling to the horizon — matched, house-graded.
    image:
      "https://www.newgenhomes.in/wp-content/uploads/2026/03/sr-gardenia-master-plan-hduda-approved-layout-gokul-road-hubli.webp",
    imageCaption: "Land from above · representative view",
    lat: 28.438,
    lng: 77.438,
    baseCagr: 12,
    rentalYield: 0,
    amenities: ["Gated RWA", "Near expressway", "Green surroundings"],
    note: "₹3,00,000 / sq m indicative. Title and allotment documents verified with you before any commitment.",
  },
  /* ---- Partner inventory (WhatsApp partners, Dec 2026) — indicative, verify before booking ---- */
  {
    id: "vrindavan-villas", theme: "Vrindavan", name: "Vrindavan Villas — Subh Labh",
    kind: "residence", location: "Vrindavan, Mathura", city: "Vrindavan",
    tagline: "A small villa in Braj — devotion outside, family inside.",
    config: "Simplex & duplex villas (raw / semi / fully furnished)", sizeLabel: "75 sq yd plot (675 sq ft, 22'6\" × 30')",
    price: 3932000, priceLabel: "₹39.32–70.34 L indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per developer schedule", paymentPlan: "20% booking · balance as per plan",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop",
    imageCaption: "Villa living · representative view", lat: 27.565, lng: 77.659, baseCagr: 9, rentalYield: 4,
    amenities: ["Simplex from ₹39.32 L", "Duplex from ₹54.18 L", "Furnishing options", "Braj location"],
    note: "Partner inventory, prices indicative: simplex raw ₹39.32L / semi ₹43.68L / furnished ₹48.05L; duplex raw ₹54.18L / semi ₹62.26L / furnished ₹70.34L. Verify availability, approvals and total cost before booking.",
  },
  {
    id: "rk-vrindavan-ashram-2", theme: "Vrindavan · Land & Plots", name: "Radha Krishna Vrindavan Ashram — Phase II",
    kind: "plot", location: "Devi Attas, Sadar, Vrindavan", city: "Vrindavan",
    tagline: "Ground in Braj, where every lane remembers a name.",
    config: "Residential plot", sizeLabel: "100 sq yd (900 sq ft)",
    price: 2749900, priceLabel: "₹27,49,900 indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "20% booking (₹5,49,980) · 12 instalments",
    image: "https://www.tusktravel.com/img/india/vrindavan-tt01.webp",
    imageCaption: "Vrindavan at dusk · representative view", lat: 27.57, lng: 77.65, baseCagr: 10, rentalYield: 0,
    amenities: ["12 instalments", "Development ₹1,00,000 extra", "Maintenance deposit ₹50,000 at registry"],
    note: "Partner inventory, indicative. Plot + development + deposit ₹28,99,900. Location charges may apply. Verify title, approvals and availability before booking.",
  },
  {
    id: "rk-vrindavan-ashram-3", theme: "Vrindavan · Land & Plots", name: "Radha Krishna Vrindavan Ashram — Phase III",
    kind: "plot", location: "Devi Attas, Sadar, Vrindavan", city: "Vrindavan",
    tagline: "The next phase of the same Braj ground.",
    config: "Residential plot", sizeLabel: "100 sq yd (900 sq ft)",
    price: 2449900, priceLabel: "₹24,49,900 indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "20% booking (₹4,89,980) · 12 instalments",
    image: "https://venlakh.com/wp-content/uploads/2026/08/venlakh-why-us-aerial-property-background.png",
    imageCaption: "Plotted land · representative view", lat: 27.57, lng: 77.65, baseCagr: 10, rentalYield: 0,
    amenities: ["12 instalments", "Development ₹1,00,000 extra", "Maintenance deposit ₹50,000 at registry"],
    note: "Partner inventory, indicative. Confirm day-30/60 payment amounts in writing (sheet shows a ₹40,000 difference vs 10% each). Verify before booking.",
  },
  {
    id: "rk-brij-bhumi-2", theme: "Vrindavan · Land & Plots", name: "Radha Krishna Brij Bhumi — Phase II",
    kind: "plot", location: "Nari, Chata, Mathura", city: "Vrindavan",
    tagline: "Brij soil, held patiently, grows in meaning.",
    config: "Residential plot", sizeLabel: "100 sq yd (900 sq ft)",
    price: 1599900, priceLabel: "₹15,99,900 indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "20% booking (₹3,19,980) · 12 instalments",
    image: "https://www.newgenhomes.in/wp-content/uploads/2026/03/sr-gardenia-master-plan-hduda-approved-layout-gokul-road-hubli.webp",
    imageCaption: "Land from above · representative view", lat: 27.72, lng: 77.55, baseCagr: 10, rentalYield: 0,
    amenities: ["12 instalments", "Development ₹1,00,000 extra", "Maintenance deposit ₹50,000 at registry"],
    note: "Partner inventory, indicative. Plot + development + deposit ₹17,49,900. Verify title, approvals and availability before booking.",
  },
  {
    id: "rk-brij-bhumi-3", theme: "Vrindavan · Land & Plots", name: "Radha Krishna Brij Bhumi — Phase III",
    kind: "plot", location: "Nari, Chata, Mathura", city: "Vrindavan",
    tagline: "An early door into Brij, before the crowd arrives.",
    config: "Residential plot", sizeLabel: "100 sq yd (900 sq ft)",
    price: 1299900, priceLabel: "₹12,99,900 indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "20% booking (₹2,59,980) · 12 instalments",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1400&auto=format&fit=crop",
    imageCaption: "Golden land · representative view", lat: 27.72, lng: 77.55, baseCagr: 10, rentalYield: 0,
    amenities: ["12 instalments", "Development ₹1,00,000 extra", "Maintenance deposit ₹50,000 at registry"],
    note: "Partner inventory, indicative. Plot + development + deposit ₹14,49,900. Verify title, approvals and availability before booking.",
  },
  {
    id: "rk-puram", theme: "Vrindavan · Land & Plots", name: "Radha Krishna Puram — Phase II",
    kind: "plot", location: "Semari, Chata, Mathura (NH-2)", city: "Vrindavan",
    tagline: "On the highway to Braj, ground for the next hundred years.",
    config: "Residential plot", sizeLabel: "100 sq yd (900 sq ft)",
    price: 1900000, priceLabel: "₹19,00,000 indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "20% booking (₹3,80,000) · 12 instalments",
    image: "https://venlakh.com/wp-content/uploads/2026/08/venlakh-why-us-aerial-property-background.png",
    imageCaption: "Plotted land · representative view", lat: 27.7, lng: 77.56, baseCagr: 10, rentalYield: 0,
    amenities: ["NH-2 frontage area", "12 instalments", "Development ₹1,00,000 extra"],
    note: "Partner inventory, indicative. Plot + development + deposit ₹20,50,000. Verify title, approvals and availability before booking.",
  },
  {
    id: "rk-vihar", theme: "Vrindavan · Land & Plots", name: "Radha Krishna Vihar",
    kind: "plot", location: "Semari, Chata, Mathura (NH-2)", city: "Vrindavan",
    tagline: "A vihar of your own, on the road to Vrindavan.",
    config: "Residential plot", sizeLabel: "100 sq yd (900 sq ft)",
    price: 2050000, priceLabel: "₹20,50,000 indicative",
    developer: "Subh Labh Group (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "20% booking (₹4,10,000) · 12 instalments",
    image: "https://www.tusktravel.com/img/india/vrindavan-tt01.webp",
    imageCaption: "Vrindavan at dusk · representative view", lat: 27.7, lng: 77.56, baseCagr: 10, rentalYield: 0,
    amenities: ["NH-2 frontage area", "12 instalments", "Development ₹1,00,000 extra"],
    note: "Partner inventory, indicative. Plot + development + deposit ₹22,00,000. Verify title, approvals and availability before booking.",
  },
  {
    id: "gaur-techzone", theme: "Noida · Luxury Residences", name: "Gaur Techzone IV Residences",
    kind: "residence", location: "Greater Noida West", city: "Noida",
    tagline: "Room to grow, in the west of the new city.",
    config: "3 & 4 BHK residences", sizeLabel: "Sizes confirmed on enquiry",
    price: 22000000, priceLabel: "From ₹2.20 Cr indicative · ₹7,999/sq ft",
    developer: "Gaur Group (partner inventory)", rera: "Verify before booking",
    possession: "As per developer schedule", paymentPlan: "30:70 plan (partner-shared)",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1400&auto=format&fit=crop",
    imageCaption: "Residential towers · representative view", lat: 28.6, lng: 77.42, baseCagr: 9, rentalYield: 3.4,
    amenities: ["30:70 payment plan", "3 & 4 BHK", "Greater Noida West"],
    note: "Partner inventory, indicative ₹7,999/sq ft, from ₹2.20 Cr. Verify unit, RERA, charges and availability before booking.",
  },
  {
    id: "soul-arankriti", theme: "Land & Plots", name: "Soul Arankriti — Barwala Land",
    kind: "plot", location: "Barwala, Haryana", city: "Haryana",
    tagline: "Sixteen acres of quiet, twenty-eight doors only.",
    config: "Large land parcel / plotted units", sizeLabel: "2,420 sq yd unit · 16 acres, 28 units",
    price: 50800000, priceLabel: "₹5.08 Cr indicative · ₹21,000/sq yd",
    developer: "Soul Arankriti (partner inventory)", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "Confirmed on enquiry",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1400&auto=format&fit=crop",
    imageCaption: "Golden land · representative view", lat: 30.6, lng: 76.9, baseCagr: 10, rentalYield: 0,
    amenities: ["16 acres", "Only 28 units", "Large-format land"],
    note: "Partner inventory, indicative ₹21,000/sq yd. Verify title, land use, approvals and availability before booking.",
  },
  {
    id: "hari-lok-vatika", theme: "Land & Plots", name: "Hari Lok Vatika — Haridwar Plots",
    kind: "plot", location: "Near Patanjali, Haridwar", city: "Haridwar",
    tagline: "Ground near the Ganga, for mornings that begin with prayer.",
    config: "Residential plots", sizeLabel: "Sizes confirmed on enquiry",
    price: 0, priceLabel: "Price on enquiry",
    developer: "Partner inventory", rera: "Verify before booking",
    possession: "As per allotment", paymentPlan: "Confirmed on enquiry",
    image: "https://www.sharandev.com/src/assets/images/blog_kumbh_haridwar_dawn_1795764109401.jpg",
    imageCaption: "Haridwar ghat at dawn · representative view", lat: 29.95, lng: 78.16, baseCagr: 9, rentalYield: 0,
    amenities: ["Near Patanjali", "Ganga city", "Plot options on enquiry"],
    note: "Partner inventory. Price shared on enquiry; verify title, approvals and availability before booking.",
  },
  {
    id: "miros-goa", theme: "Luxury Residences", name: "Miros by House of Abhinandan Lodha — Goa",
    kind: "residence", location: "Goa", city: "Goa",
    tagline: "Palms, sea air, and a house that slows time down.",
    config: "Luxury residence", sizeLabel: "Configuration confirmed on enquiry",
    price: 54000000, priceLabel: "₹5.40 Cr indicative",
    developer: "House of Abhinandan Lodha (partner inventory)", rera: "Verify before booking",
    possession: "As per developer schedule", paymentPlan: "Confirmed on enquiry",
    image: "https://premiumsquarefeet.com/wp-content/uploads/2022/12/BW001-1.jpg",
    imageCaption: "Goa villa among palms · representative view", lat: 15.55, lng: 73.75, baseCagr: 10, rentalYield: 5,
    amenities: ["Goa luxury", "Holiday-home potential", "Rental outlook"],
    note: "Partner inventory, indicative ₹5.40 Cr. Verify configuration, RERA, charges and availability before booking.",
  },

];

export const BANKS = [
  { name: "SBI", rate: 8.5, tag: "Lowest rate, PSU trust" },
  { name: "HDFC Bank", rate: 8.7, tag: "Fast processing" },
  { name: "ICICI Bank", rate: 8.75, tag: "Digital-first" },
  { name: "Axis Bank", rate: 8.8, tag: "Flexible tenure" },
  { name: "Kotak", rate: 8.85, tag: "Relationship pricing" },
];

export const inr = (n: number) => {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs >= 1e7) return `${n < 0 ? "-" : ""}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${n < 0 ? "-" : ""}₹${(abs / 1e5).toFixed(1)} L`;
  return `${n < 0 ? "-" : ""}₹${Math.round(abs).toLocaleString("en-IN")}`;
};

export const emi = (principal: number, annualRatePct: number, years: number) => {
  const r = annualRatePct / 1200;
  const n = years * 12;
  if (principal <= 0 || n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
};
