export const site = {
  name: "GitaWise",
  tagline: "Learn. Rise. Transform.",
  description:
    "GitaWise Inc. is a non-profit organization registered in Georgia, USA, teaching values from the Bhagavad-gita through weekly classes for kids, teens, and adults.",
  registrationUrl: "https://forms.gle/Nznco3KqnNWtuKn89",
  socials: {
    instagram: "https://www.instagram.com/gitawiselearnrise/",
    youtube: "https://www.youtube.com/@GitaWise",
    facebook: "https://www.facebook.com/GitaWise",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

const chapterTitles = [
  "Observing the Armies on the Battlefield of Kuruksetra",
  "Contents of the Gita Summarized",
  "Karma-yoga",
  "Transcendental Knowledge",
  "Karma-yoga — Action in Krishna Consciousness",
  "Dhyana-yoga",
  "Knowledge of the Absolute",
  "Attaining the Supreme",
  "The Most Confidential Knowledge",
  "The Opulence of the Absolute",
  "The Universal Form",
  "Devotional Service",
  "Nature, the Enjoyer and Consciousness",
  "The Three Modes of Material Nature",
  "The Yoga of the Supreme Person",
  "The Divine and Demoniac Natures",
  "The Divisions of Faith",
  "Conclusion — The Perfection of Renunciation",
];

export const chapters = chapterTitles.map((title, i) => ({
  number: i + 1,
  slug: `chapter-${i + 1}`,
  title,
}));

export const bhajans = [
  { slug: "invocation-prayer", label: "Invocation Prayer" },
  { slug: "sikshastakam", label: "Sikshastakam" },
  { slug: "yasomati-nandana", label: "Yasomati Nandana" },
  { slug: "nanda-nandanastakam", label: "Nanda Nandanastakam" },
  {
    slug: "jaya-radhe-jaya-krsna-jaya-vrndavana",
    label: "Jaya Radhe Jaya Krsna Jaya Vrndavana",
  },
  { slug: "caurashtakam", label: "Caurashtakam" },
  { slug: "damodarastakam", label: "Damodarastakam" },
  { slug: "kesava-madhava", label: "Kesava Madhava" },
  { slug: "jaya-govida-jaya-gopal", label: "Jaya Govinda Jaya Gopal" },
  { slug: "raghupathi-ragava", label: "Raghupathi Ragava" },
];

export const events = [
  {
    year: "2026",
    href: "/special-events/2026-events",
    items: [
      {
        slug: "teen-moms-connect",
        label: "Teen Moms Connect",
        href: "/special-events/2026-events/teen-moms-connect",
      },
    ],
  },
  {
    year: "2025",
    href: "/special-events/2025-events",
    items: [
      {
        slug: "2025-high-school-success-session",
        label: "High School Success Session",
        href: "/special-events/2025-events/2025-high-school-success-session",
      },
      {
        slug: "gitawise-t-shirt-drawing-contest",
        label: "T-Shirt Drawing Contest",
        href: "/special-events/2025-events/gitawise-t-shirt-drawing-contest",
      },
    ],
  },
  {
    year: "2024",
    href: "/special-events/2024-events",
    items: [
      {
        slug: "2024-ram-bhajans-live-concert",
        label: "Ram Bhajan's Live Concert",
        href: "/special-events/2024-events/2024-ram-bhajans-live-concert",
      },
      {
        slug: "2024-picnic",
        label: "Summer Picnic",
        href: "/special-events/2024-events/2024-picnic",
      },
      {
        slug: "2024-annual-day",
        label: "Annual Day",
        href: "/special-events/2024-events/2024-annual-day",
      },
      {
        slug: "2024-damodara-delights",
        label: "Damodara Delights",
        href: "/special-events/2024-events/2024-damodara-delights",
      },
      {
        slug: "2024-gita-jayanthi-celebrations",
        label: "Gita Jayanthi Celebrations",
        href: "/special-events/2024-events/2024-gita-jayanthi-celebrations",
      },
    ],
  },
];

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/our-team",
    children: [
      { label: "Our Team", href: "/our-team" },
      { label: "Impact", href: "/impact" },
      { label: "Spiritual Tidbits", href: "/spiritual-tidbits" },
    ],
  },
  {
    label: "Learn",
    href: "/bhagavad-gita-recitation",
    children: [
      { label: "Bhagavad-Gita Recitation", href: "/bhagavad-gita-recitation" },
      {
        label: "108 Important Verses",
        href: "/bhagavad-gita-recitation/108-important-bg-verses",
      },
      { label: "Vaishnava Bhajans", href: "/vaishnava-bhajans" },
      { label: "Books", href: "/books" },
      { label: "Art in Krishna Consciousness", href: "/art-in-krishna-conscious" },
    ],
  },
  {
    label: "Classes",
    href: "/student-services/2026-27",
    children: [
      { label: "Student Services 2026–27", href: "/student-services/2026-27" },
      { label: "Class Timings", href: "/student-services/2026-27/class-timings" },
      { label: "Registration", href: "/student-services/2026-27/registration" },
      { label: "Calendar", href: "/student-services/2026-27/calendar" },
      {
        label: "Adults Class Timings",
        href: "/gitawise-services/adults-class-timings",
      },
      {
        label: "Janmashtami 2025 Quiz",
        href: "/student-services/2026-27/janmashtami-2025-quiz",
      },
    ],
  },
  {
    label: "Events",
    href: "/special-events",
    children: [
      { label: "All Events", href: "/special-events" },
      ...events.map((y) => ({ label: `${y.year} Events`, href: y.href })),
    ],
  },
  { label: "Impact", href: "/impact" },
];
