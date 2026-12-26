export type Inventory = {
  id: string;
  name: string;
  kind: "residence" | "plot";
  location: string;
  city: "Noida" | "Gurugram" | "Jewar";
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
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1600&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1600&auto=format&fit=crop",
    imageCaption: "Land from above · representative view",
    lat: 28.438,
    lng: 77.438,
    baseCagr: 12,
    rentalYield: 0,
    amenities: ["Gated RWA", "Near expressway", "Green surroundings"],
    note: "₹3,00,000 / sq m indicative. Title and allotment documents verified with you before any commitment.",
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
