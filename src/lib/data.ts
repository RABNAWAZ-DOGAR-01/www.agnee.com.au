export const BRAND = {
  name: "Agnee Funeral Services",
  director: "Jainesh Jogia",
  directorTitle: "Funeral Director & JP",
  phone: "0466 132 000",
  phoneHref: "tel:0466132000",
  location: "Sydney Wide",
  email: "info@agnee.com.au",
};

export type Community = {
  name: string;
  icon:
    | "om"
    | "lotus"
    | "khanda"
    | "jain"
    | "gujarati"
    | "northIndian"
    | "southIndian"
    | "tamil"
    | "sriLankan"
    | "nepali";
  blurb: string;
};

export const communities: Community[] = [
  { name: "Fiji Indians", icon: "lotus", blurb: "Traditional rites honoured with deep cultural understanding." },
  { name: "Hindus", icon: "om", blurb: "Full Hindu cremation rites, pundit arrangements and rituals." },
  { name: "Sikhs", icon: "khanda", blurb: "Ardas and Sikh funeral traditions conducted with dignity." },
  { name: "Jains", icon: "jain", blurb: "Jain customs and non-violence principles carefully observed." },
  { name: "Gujaratis", icon: "gujarati", blurb: "Community-focused ceremonies rooted in Gujarati tradition." },
  { name: "North Indians", icon: "northIndian", blurb: "Rituals from Punjab, UP, Rajasthan and beyond." },
  { name: "South Indians", icon: "southIndian", blurb: "Telugu, Kannada and Malayali funeral customs respected." },
  { name: "Tamils", icon: "tamil", blurb: "Tamil Hindu and Sri Lankan Tamil traditions honoured." },
  { name: "Sri Lankans", icon: "sriLankan", blurb: "Sri Lankan Tamil and Sinhalese ceremonies arranged with care." },
  { name: "Nepali", icon: "nepali", blurb: "Nepali Hindu rites and mourning customs supported fully." },
];

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: "Dressing at Our Premises",
    description: "Your loved one is respectfully dressed in traditional attire at our own facility, never outsourced.",
  },
  {
    title: "Funeral Day Organisation",
    description: "Complete coordination of the funeral day — venue, transport, timing and every detail managed.",
  },
  {
    title: "Flowers & Memorial Cards",
    description: "Beautiful floral arrangements and personalised memorial cards prepared with care.",
  },
  {
    title: "Pundit Arrangement",
    description: "We liaise directly with pundits and priests to arrange authentic religious ceremonies.",
  },
  {
    title: "Cremation Witness Ceremony",
    description: "Family and friends are guided through the witness ceremony in accordance with tradition.",
  },
  {
    title: "Ashes & Death Certificates",
    description: "Full assistance obtaining ashes and official death certificates without unnecessary delay.",
  },
  {
    title: "Same-Day Ashes Guarantee",
    description: "Ashes returned to the family on the same day as the cremation — at no extra charge.",
  },
  {
    title: "Repatriation Services",
    description: "Coordinating the return of loved ones or their ashes to India, Fiji and worldwide.",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "We Bring Your Loved One to Our Facility",
    description:
      "Available 24/7, we collect your loved one with care and transport them directly to our own premises.",
  },
  {
    step: "02",
    title: "Legal Documentation",
    description:
      "We handle all required legal paperwork, medical certificates and coronial requirements on your behalf.",
  },
  {
    step: "03",
    title: "Family Meeting at Residence",
    description:
      "Jainesh personally visits your home to understand your wishes and guide you through every decision.",
  },
  {
    step: "04",
    title: "Ceremony Planning",
    description:
      "Pundits, venues, flowers, dressing and rituals are arranged in line with your community's traditions.",
  },
  {
    step: "05",
    title: "Cremation & Ashes Return",
    description:
      "The cremation and witness ceremony proceed as planned, with ashes returned the very same day.",
  },
];

export const stats = [
  { value: 24, suffix: "/7", label: "Available Anytime" },
  { value: 100, suffix: "%", label: "Sydney Wide Service" },
  { value: 10, suffix: "+", label: "Communities Served" },
  { value: 100, suffix: "%", label: "Personalised Service" },
];

export type Testimonial = {
  name: string;
  date: string;
  rating: number;
  text: string;
};

/**
 * PLACEHOLDER testimonials — no real review text was supplied.
 * Swap these for the actual Google/Facebook reviews before launch.
 */
export const testimonials: Testimonial[] = [
  { name: "Priya S.", date: "March 2026", rating: 5, text: "Jainesh and his team looked after my father's funeral with so much respect for our Hindu traditions. Every detail was handled with warmth during the hardest week of our lives." },
  { name: "Ravindra K.", date: "February 2026", rating: 5, text: "Same day ashes as promised, and the pundit arrangements were seamless. Agnee made an impossible day feel manageable." },
  { name: "Anjali P.", date: "January 2026", rating: 5, text: "As a Fiji Indian family, we worried no one would understand our customs. Jainesh knew exactly what to do and treated my mother like his own family." },
  { name: "Harpreet S.", date: "January 2026", rating: 5, text: "The Ardas was conducted beautifully and the team was patient with our large extended family. Truly compassionate service." },
  { name: "Meera J.", date: "December 2025", rating: 5, text: "Jain rituals were followed precisely and respectfully. We are forever grateful for the dignity given to my grandmother." },
  { name: "Suresh N.", date: "December 2025", rating: 5, text: "24/7 availability meant they answered at 2am when we needed them most. Cannot recommend Agnee enough." },
  { name: "Lakshmi T.", date: "November 2025", rating: 5, text: "Tamil traditions were honoured perfectly. The cremation witness ceremony gave our family real closure." },
  { name: "Dinesh R.", date: "November 2025", rating: 5, text: "Repatriation of my uncle's ashes back to India was organised without a single hitch. True professionals." },
  { name: "Kavita M.", date: "October 2025", rating: 5, text: "From the first phone call, Jainesh was calm, kind and completely in control of every detail." },
  { name: "Anand V.", date: "October 2025", rating: 5, text: "Gujarati rites, flowers, memorial cards — everything was exactly as our family wanted." },
  { name: "Nirmala D.", date: "September 2025", rating: 5, text: "Sri Lankan Tamil customs are rarely understood by mainstream funeral homes. Agnee got it completely right." },
  { name: "Vikram A.", date: "September 2025", rating: 5, text: "The dressing was done at their own premises with such dignity for my father. Thank you Jainesh." },
  { name: "Sunita B.", date: "August 2025", rating: 5, text: "Death certificates and ashes were ready faster than we expected, with zero extra charges." },
  { name: "Rajesh P.", date: "August 2025", rating: 5, text: "A North Indian funeral done exactly to tradition. Jainesh visited our home personally to plan everything." },
  { name: "Geeta S.", date: "July 2025", rating: 5, text: "South Indian rituals, priest arrangement, everything handled with genuine care and patience." },
  { name: "Amit K.", date: "July 2025", rating: 5, text: "Nepali Hindu customs were followed with real understanding. We felt truly supported." },
  { name: "Devika R.", date: "June 2025", rating: 5, text: "Jainesh is a JP and it shows — everything legal was handled swiftly and correctly." },
  { name: "Manoj T.", date: "June 2025", rating: 5, text: "Our Sikh community trusts Agnee completely. The Khanda and rituals were treated with utmost respect." },
  { name: "Pooja L.", date: "May 2025", rating: 5, text: "The memorial cards and flowers were beautiful and arranged within a day. So grateful." },
  { name: "Ashok G.", date: "May 2025", rating: 5, text: "Fiji Indian family, Sydney based — Agnee understood our exact needs without us explaining twice." },
  { name: "Rekha N.", date: "April 2025", rating: 5, text: "24/7 support meant someone always picked up the phone. Incredible reassurance during grief." },
  { name: "Sanjay M.", date: "April 2025", rating: 5, text: "The cremation witness ceremony was conducted with such warmth for our whole extended family." },
  { name: "Usha K.", date: "March 2025", rating: 5, text: "Repatriation to Fiji was arranged quickly and with full transparency on every step." },
  { name: "Vijay D.", date: "March 2025", rating: 5, text: "Jainesh treated my mother's funeral like it was his own family member. Truly compassionate." },
  { name: "Chitra R.", date: "February 2025", rating: 5, text: "Tamil Hindu rites and pundit arrangement were flawless. Highly recommend Agnee to any Indian family." },
  { name: "Deepak S.", date: "February 2025", rating: 5, text: "Same day ashes guarantee delivered exactly as promised — huge relief for our family." },
  { name: "Kiran V.", date: "January 2025", rating: 5, text: "Jain funeral customs, non-violence principles, all respected fully. Thank you Agnee team." },
  { name: "Radha P.", date: "January 2025", rating: 5, text: "Sydney wide service — they came to our home in the outer suburbs without hesitation." },
  { name: "Baldev S.", date: "December 2024", rating: 5, text: "Sikh Ardas performed beautifully. Jainesh's personal attention made all the difference." },
  { name: "Nalini J.", date: "December 2024", rating: 5, text: "Death certificate and paperwork handled so quickly, we could focus on grieving as a family." },
  { name: "Om Prakash", date: "November 2024", rating: 5, text: "A truly personalised service from the first phone call to the final ashes ceremony." },
  { name: "Farida H.", date: "November 2024", rating: 5, text: "Gujarati rituals down to the smallest detail, exactly as our elders wanted." },
];
