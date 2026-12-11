/**
 * Text and photo paths for the Home page.
 * Used in: src/components/home/
 */
const m = "/media";

export const images = {
  hero: `${m}/2025/05/home-5.jpg`,
  heroSmall: `${m}/2020/09/diya1.jpg`,
  founder: `${m}/2026/01/swati-e1769056610346.webp`,
};

export const facts = [
  { title: "Since 2010", text: "Started in Pen by seven parents" },
  { title: "68 children", text: "12 of them live at our hostel" },
  { title: "National award", text: "Madhavrao Gore Seva Gaurav, 2024" },
  { title: "Registered trust", text: "Reg. No. F8933" },
];

export const programs = [
  { title: "Pre-primary", text: "Daily habits, play, movement and first words." },
  { title: "Primary", text: "Basic reading, numbers and social skills." },
  { title: "Pre-vocational", text: "Hand skills and routines, including NIOS study." },
  { title: "Vocational", text: "Making candles, lamps, files, bags and jewellery." },
  { title: "SWAYAM project", text: "Practice at earning and living more independently." },
];

export const therapies = [
  "Special education",
  "Speech therapy",
  "Occupational therapy",
  "Physiotherapy",
  "Computer education",
  "Free medical check-ups",
];

export const products = [
  { name: "Diyas and candles", image: `${m}/2020/09/diya1.jpg` },
  { name: "Rakhis", image: `${m}/2020/09/rakhi1.jpg` },
  { name: "Ganesh mushak", image: `${m}/2020/09/mouse1.jpg` },
  { name: "Paper and cloth bags", image: `${m}/2020/09/paper1.jpg` },
  { name: "Files and greeting cards", image: `${m}/2020/09/file1.jpg` },
];

export const giving = {
  // Set to true only after the trust confirms the amount.
  showAmount: false,
  amountText: "₹67,800 supports one child for a year.",
  ways: [
    { title: "Give once", text: "Help with a need that cannot wait." },
    { title: "Give monthly", text: "Steady support for staff and meals." },
    { title: "Sponsor a child", text: "Cover a child's learning and therapy." },
    { title: "Give materials", text: "Raw materials, kitchen supplies, learning aids." },
  ],
};

export const gallery = [
  { alt: "Annual function", image: `${m}/2020/09/annual1.jpg` },
  { alt: "Dahi Handi celebration", image: `${m}/2020/09/dahihandi1.jpg` },
  { alt: "Teachers' Day", image: `${m}/2020/09/teacher1.jpg` },
  { alt: "Life at Aai", image: `${m}/2020/09/other1.jpg` },
  { alt: "Annual function performance", image: `${m}/2020/09/annual2.jpg` },
];

export const supporters = [
  { name: "HIKAL", image: `${m}/2025/05/HIKAL.png` },
  { name: "JSW Steel", image: `${m}/2025/05/JSW-Steel-Ltd.jpg` },
  { name: "Reliance Industries", image: `${m}/2025/05/rl.png` },
  { name: "Camlin", image: `${m}/2025/05/Camlin_Kokuyo_logo.png` },
];

export const admission = [
  { title: "Call or visit us", text: "We talk about your child and what you hope for." },
  { title: "Bring the reports", text: "Civil Surgeon certificate, psychologist's report and IQ certificate." },
  { title: "Assessment", text: "Our special educator meets your child and plans their learning." },
];

export const heroSlides = [
  {
    src: `${m}/2020/09/annual5-scaled.jpg`,
    line1: "Together, We Unlock",
    line2: "Every Child's Potential",
    text: "Your gift helps children in Pen access special education, therapy and everyday care.",
    position: "object-[70%_20%] md:object-[75%_25%]",
  },
  {
    src: `${m}/2020/09/annual11-scaled.jpg`,
    line1: "Every Stage",
    line2: "Builds Confidence",
    text: "Celebrations give our children a place to perform and feel proud.",
    position: "object-[65%_20%] md:object-[75%_20%]",
  },
  {
    src: `${m}/2020/09/mouse10-scaled.jpg`,
    line1: "Small Hands,",
    line2: "Real Skills",
    text: "Making crafts helps our children learn and earn.",
    position: "object-[60%_30%] md:object-[70%_35%]",
  },
  {
    src: `${m}/2020/09/aboutus-e1744633446329.jpg`,
    line1: "A Home That",
    line2: "Cares Like Aai",
    text: "Hostel care and daily attention help children feel safe.",
    position: "object-[65%_20%] md:object-[72%_20%]",
  },
];
