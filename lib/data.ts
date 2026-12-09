export const WA = "https://wa.me/6285190227692";
export const waText = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;

export const NAV = [
  { id: "offerings", label: "Offerings" },
  { id: "therapies", label: "Therapies" },
  { id: "vaidya", label: "Vaidya" },
  { id: "packages", label: "Retreats" },
  { id: "gallery", label: "Glimpses" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
];

export const PILLARS = [
  {
    title: "Ayurveda",
    text: "Doctor-led consultations and authentic therapies tailored to your constitution.",
    img: "/img/shirodhara.webp",
  },
  {
    title: "Yoga",
    text: "Daily yoga and meditation for balance, strength and clarity.",
    img: "/img/yoga.webp",
  },
  {
    title: "Wellness",
    text: "Holistic programmes for detox, rejuvenation and lasting wellbeing.",
    img: "/img/tea.webp",
  },
];

export const THERAPIES = [
  { name: "Abhyanga", text: "Four-hand warm oil massage", img: "/img/g01.webp" },
  { name: "Shirodhara", text: "Warm oil forehead therapy", img: "/img/g03.webp" },
  { name: "Pottali", text: "Herbal poultice massage", img: "/img/g14.webp" },
  { name: "Udvarthana", text: "Dry herbal powder rub", img: "/img/g04.webp" },
  { name: "Swedana", text: "Herbal steam bath", img: "/img/g13.webp" },
  { name: "Kati Vasti", text: "Lower back oil therapy", img: "/img/g08.webp" },
  { name: "Nasya", text: "Herbal nasal cleansing", img: "/img/g06.webp" },
];

export const PACKAGES = [
  {
    nights: "3 nights, 4 days",
    name: "Introductory Ayurvedic Retreat",
    text: "A gentle first reset for guests new to Ayurvedic care.",
    idr: 28000000,
    img: "/img/g05.webp",
  },
  {
    nights: "7 nights, 8 days",
    name: "Classical Ayurvedic Retreat",
    text: "Full detox, deep tissue therapies and guided restoration.",
    idr: 38000000,
    img: "/img/g07.webp",
    popular: true,
  },
  {
    nights: "14 nights, 15 days",
    name: "Deep Renewal Ayurvedic Retreat",
    text: "The full classical programme for transformational change.",
    idr: 75000000,
    img: "/img/g15.webp",
  },
];

export const CURRENCIES = ["IDR", "USD", "AUD", "GBP"] as const;
export type Currency = (typeof CURRENCIES)[number];
// Matches the original site's "IDR 28,000,000 (approx USD 1,550)" rate.
const USD_PER_IDR = 1550 / 28000000;
export function price(idr: number, c: Currency) {
  if (c === "IDR") return `IDR ${idr.toLocaleString("en-US")}`;
  const usd = idr * USD_PER_IDR;
  const v = c === "USD" ? usd : c === "AUD" ? usd * 1.53 : usd * 0.79;
  const sym = c === "USD" ? "US$" : c === "AUD" ? "A$" : "£";
  return `≈ ${sym}${(Math.round(v / 10) * 10).toLocaleString("en-US")}`;
}

export const GALLERY = ["01", "05", "07", "09", "10", "11", "12", "13", "15", "04", "06", "08", "14", "03"].map(
  (n) => `/img/g${n}.webp`
);

export const REVIEWS = [
  {
    title: "I came back home to my body",
    text: "I took the 15-day program, and it was beyond my expectations. I felt seen, I felt helped, I felt safe.",
    name: "Steffi",
  },
  {
    title: "This sort of luxury I've never had in my life",
    text: "My first Shirodhara gave me such a deep sleep. My only request: don't change a thing.",
    name: "Ms. Wadhera",
  },
  {
    title: "I had time to listen to my mind and my body",
    text: "The team made me feel so welcome, like part of the family. I discovered my dosha type.",
    name: "Joe",
  },
  {
    title: "One of the most rewarding experiences we have ever had",
    text: "Every meal was crafted around our constitutions. We are already planning a longer stay.",
    name: "Tom & Elizabeth",
  },
  {
    title: "A complete escape into a jungle paradise",
    text: "Some of the most delicious meals of my life. I couldn't remember the last time I felt this balanced.",
    name: "Norina",
  },
  {
    title: "I'm feeling better than I have for many years",
    text: "The treatment and advice I received have had a lasting effect. I've kept up the habits.",
    name: "Meredith Harper",
  },
];

export const FAQS = [
  {
    q: "What is an Ayurveda wellness retreat?",
    a: "A personalised stay combining consultations, therapies, mindful practice and nutrition, guided by our resident Vaidya.",
  },
  {
    q: "Where is Yara Wellness?",
    a: "In Buwit, Tabanan, Bali: a quiet setting away from busy routines.",
  },
  {
    q: "Which programmes are available?",
    a: "3-night Introductory, 7-night Classical and 14-night Deep Renewal retreats.",
  },
  {
    q: "What is included?",
    a: "Consultations, prescribed therapies, herbal preparations, yoga, meditation and Ayurvedic meals.",
  },
  {
    q: "Are treatments customised?",
    a: "Yes. Your constitution and health history shape every therapy, meal and practice.",
  },
  {
    q: "What food is served?",
    a: "Fresh, plant-based Ayurvedic meals from local ingredients, tailored to you.",
  },
];
