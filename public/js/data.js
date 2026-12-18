export const CLINIC_CONFIG = {
  name: "Aura Dental Studio",
  tagline: "Pain-Free Modern Dentistry",
  address: "100 Feet Road, Indiranagar, Bengaluru 560038",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "+919876543210",
  whatsappNumber: "919876543210", // Country code + number, no '+' or spaces (for wa.me)
  currency: "₹",
  locale: "en-IN",
  hours: "Mon–Sat: 9:30 AM – 8:00 PM",
  emergencyNote: "Same-day emergency slots available",
  googleRating: "4.9",
  reviewCount: "420+",
  mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
};

export const TREATMENTS = [
  {
    id: "scaling-polishing",
    name: "Ultrasonic Scaling & Polishing",
    tag: "Preventive",
    shortDesc:
      "Gentle plaque & stain removal with airflow polishing for healthier gums.",
    minPrice: 1200,
    maxPrice: 2000,
    duration: "35 mins",
    popular: true,
  },
  {
    id: "teeth-whitening",
    name: "Laser Teeth Whitening",
    tag: "Cosmetic",
    shortDesc:
      "In-clinic sensitivity-safe whitening up to 4 shades brighter in one visit.",
    minPrice: 6000,
    maxPrice: 10000,
    duration: "45 mins",
    popular: true,
  },
  {
    id: "root-canal",
    name: "Painless Root Canal (RCT)",
    tag: "Restorative",
    shortDesc:
      "Single-sitting rotary endodontics under digital X-ray guidance.",
    minPrice: 4500,
    maxPrice: 8500,
    duration: "60 mins",
    popular: false,
  },
  {
    id: "clear-aligners",
    name: "Clear Aligners",
    tag: "Most Popular",
    shortDesc:
      "Removable invisible braces planned with a 3D intraoral smile scan.",
    minPrice: 45000,
    maxPrice: 95000,
    duration: "6–14 months",
    popular: true,
  },
  {
    id: "dental-implant",
    name: "Single Tooth Implant",
    tag: "Restorative",
    shortDesc: "Biocompatible titanium implant with custom zirconia crown.",
    minPrice: 25000,
    maxPrice: 42000,
    duration: "2 visits",
    popular: false,
  },
  {
    id: "smile-makeover",
    name: "Digital Smile Makeover",
    tag: "Cosmetic",
    shortDesc:
      "Porcelain veneers & composite bonding tailored to your facial symmetry.",
    minPrice: 18000,
    maxPrice: 35000,
    duration: "2–3 visits",
    popular: false,
  },
];

export const ESTIMATOR_ADDONS = [
  { id: "xray", label: "Digital OPG / X-Ray Scan", price: 600 },
  { id: "emergency", label: "Priority Same-Day Pain Relief Slot", price: 500 },
];

export const TIME_SLOTS = {
  morning: ["10:00 AM", "11:00 AM", "12:00 PM"],
  afternoon: ["02:30 PM", "03:30 PM", "04:30 PM"],
  evening: ["05:30 PM", "06:30 PM", "07:15 PM"],
};

export const DOCTORS = [
  {
    name: "Dr. Meera Deshmukh",
    role: "Lead Cosmetic Dentist & Founder",
    credentials: "BDS, MDS (Prosthodontics) • 12+ Years Exp.",
    highlights: [
      "3,500+ Smile Restorations",
      "Digital 3D Scanning",
      "Class-B Autoclave Sterilization",
    ],
    bio: "Specializes in minimally invasive veneers, full-mouth rehabilitation, and anxiety-free dental care.",
  },
  {
    name: "Dr. Rohan Kulkarni",
    role: "Endodontist & Implantologist",
    credentials: "BDS, MDS (Endodontics) • 9+ Years Exp.",
    highlights: [
      "Microscopic Single-Sitting RCT",
      "Guided Implants",
      "Same-Day Pain Relief",
    ],
    bio: "Focused on painless root canals and precision tooth replacements using rotary endodontics.",
  },
];

export const REVIEWS = [
  {
    name: "Ananya Iyer",
    treatment: "Painless Root Canal",
    rating: 5,
    quote:
      "Booked my evening slot on WhatsApp in under a minute. Dr. Rohan finished my root canal with zero pain and explained every step on the X-ray.",
  },
  {
    name: "Siddharth Verma",
    treatment: "Laser Teeth Whitening",
    rating: 5,
    quote:
      "Super clean clinic, punctual appointments, and no surprise billing—the final bill matched the estimate I checked on their site.",
  },
  {
    name: "Priya Menon",
    treatment: "Clear Aligners",
    rating: 5,
    quote:
      "Loved seeing my 3D smile preview on day one. Five months in and the progress is already obvious without metal braces.",
  },
];

export function formatCurrency(amount) {
  return `${CLINIC_CONFIG.currency}${Number(amount).toLocaleString(CLINIC_CONFIG.locale)}`;
}
