import {
  COLLEGESWIPE_APP_STORE_URL,
  COLLEGESWIPE_INSTAGRAM_URL,
  COLLEGESWIPE_PROMO_POSTER_SRC,
  COLLEGESWIPE_PROMO_REEL_URL,
  COLLEGESWIPE_PROMO_VIDEO_SRC,
  COLLEGESWIPE_WALKTHROUGH_POSTER_SRC,
  COLLEGESWIPE_WALKTHROUGH_VIDEO_SRC,
  COLLEGESWIPE_WEBSITE_URL,
  KINETICAUTH_DEMO_URL,
  KINETICAUTH_DEVPOST_URL,
  KINETICAUTH_GITHUB_URL,
} from './links'

/**
 * Project case-study content.
 * Status values help distinguish live / shipped / in-progress / planned work.
 */

export const collegeswipe = {
  id: 'collegeswipe',
  title: 'CollegeSwipe',
  eyebrow: 'Flagship product',
  role: 'Co-Founder & Software Engineer',
  period: 'Oct 2025 – Present',
  status: 'Live on the iOS App Store',
  oneLiner:
    'A swipe-based college and scholarship discovery app that helps students build a clearer reach / target / safety list.',
  problem:
    'College search is fragmented across rankings sites, spreadsheets, Reddit threads, and counselor packets. Students—especially first-generation applicants—struggle to turn raw school data into a practical list that reflects fit, cost, and admissions reality.',
  solution:
    'CollegeSwipe packages college discovery as a mobile product: students set a short academic profile, swipe through personalized school cards, filter by fit signals, save and compare schools, explore scholarships, and leave with a usable application list.',
  stack: [
    'React Native',
    'Expo',
    'TypeScript',
    'Supabase',
    'PostgreSQL',
    'ChatGPT API (data prep)',
    'App Store Connect / Xcode',
  ],
  metrics: [
    { label: 'Users', value: '1,000+' },
    { label: 'Colleges in product data', value: '1,020+' },
    { label: 'Scholarships surfaced', value: '10,000+' },
    { label: 'Platform', value: 'iOS' },
  ],
  functionality: [
    'Profile intake for major, GPA, location, and academic context',
    'Swipe-based discovery with acceptance, tuition, size, and culture tags',
    'Reach / target / safety labeling personalized to the student profile',
    'Saved list building, comparison, and deadline-oriented workflow support',
    'Scholarship discovery adjacent to college search',
    'HBCU and culturally relevant institution highlighting',
  ],
  architectureNotes: [
    'Mobile client built with React Native and Expo for cross-device iPhone UI iteration.',
    'Backend and auth on Supabase with PostgreSQL as the system of record.',
    'Public education datasets were cleaned and normalized into application-ready college records (launch materials describe refining a 300,000+ record public dataset into 1,000+ universities).',
    'Filtering and search tuned for interactive swipe performance rather than static directory browsing.',
    'Shipped through Xcode and App Store Connect as a production consumer app.',
  ],
  challenges: [
    {
      title: 'Data normalization at product quality',
      text: 'Raw public education records are inconsistent. We used AI-assisted extraction and careful schema design so cards could show comparable tuition, size, and admissions fields without manual one-off edits for every school.',
    },
    {
      title: 'Fit signals without false precision',
      text: 'Students need reach / target / safety guidance, but overconfident predictions hurt trust. The product emphasizes transparent profile-based labeling and explorable filters rather than a black-box “guaranteed admit” claim.',
    },
    {
      title: 'Shipping constraints',
      text: 'Moving from prototype to App Store required device-class UI polish, auth/data reliability, and App Store Connect submission discipline under real release pressure.',
    },
  ],
  contributions: {
    diego: [
      'Co-founded the product and shipped the iOS application with Tristan Colombel.',
      'Implemented core mobile product surfaces in React Native / Expo and integrated Supabase-backed data flows.',
      'Contributed to relational schema design, query work, and production data modeling for college records.',
      'Owned student-facing validation and outreach, including HCPSS college fairs, counselor sessions, and parent/student workshops.',
    ],
    collaborator: [
      'Tristan Colombel (co-founder): partnered on product design, dataset refinement, backend/schema work, and App Store launch.',
    ],
    note: 'Exact line-by-line ownership of every module was collaborative. The bullets above reflect Diego’s public role and focus areas; refine after an internal contribution audit if needed.',
  },
  impact: [
    'Public iOS launch with ongoing student adoption (1,000+ users reported publicly).',
    'Used directly in high-school outreach settings so students could build lists during fairs and workshops.',
    'Demonstrates full-stack product ownership: mobile UX, data systems, release engineering, and customer discovery.',
  ],
  links: [
    { label: 'App Store', href: COLLEGESWIPE_APP_STORE_URL, primary: true },
    { label: 'Website', href: COLLEGESWIPE_WEBSITE_URL },
    { label: 'Instagram', href: COLLEGESWIPE_INSTAGRAM_URL },
    { label: 'Promo reel', href: COLLEGESWIPE_PROMO_REEL_URL },
  ],
  images: [
    {
      src: '/projects/collegeswipe/marketing-hero.png',
      alt: 'CollegeSwipe marketing site hero with iPhone swipe card mockup',
    },
    {
      src: '/projects/collegeswipe/feature-phones.png',
      alt: 'CollegeSwipe feature mockups for swipe, matches, list building, and cost prediction',
    },
    {
      src: '/projects/collegeswipe/phone-swipe.jpg',
      alt: 'Close-up of CollegeSwipe swipe card UI',
    },
    {
      src: '/projects/collegeswipe/app-store.png',
      alt: 'CollegeSwipe listing on the Apple App Store',
    },
  ],
  promoVideo: {
    src: COLLEGESWIPE_PROMO_VIDEO_SRC,
    poster: COLLEGESWIPE_PROMO_POSTER_SRC,
    title: 'CollegeSwipe promo — Diego speaking',
    caption: 'Short product promo recorded for CollegeSwipe social channels.',
    externalUrl: COLLEGESWIPE_PROMO_REEL_URL,
  },
  walkthroughVideo: {
    src: COLLEGESWIPE_WALKTHROUGH_VIDEO_SRC,
    poster: COLLEGESWIPE_WALKTHROUGH_POSTER_SRC,
    title: 'Technical walkthrough',
    caption:
      'Two- to three-minute engineering walkthrough covering product flow, architecture, a nonconfidential code excerpt, and a challenge I solved.',
  },
}

export const projectCaseStudies = [
  {
    id: 'collegeswipe-scholars',
    title: 'CollegeSwipe Scholars',
    role: 'Founder / Full-stack engineer',
    status: 'In progress',
    oneLiner:
      'An enterprise scholarship management direction for organizations that need multi-tenant admin workflows beyond the consumer swipe app.',
    problem:
      'Scholarship programs often juggle spreadsheets, email threads, and disconnected portals for applicants, reviewers, and administrators.',
    solution:
      'A web platform direction built around organization workspaces, role-aware interfaces, scholarship matching, and application tracking on a Supabase-backed multi-tenant model.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row Level Security'],
    contributions: [
      'Architecting multi-tenant organization boundaries and role-based access patterns (student, administrator, organization).',
      'Designing scholarship matching and application-tracking flows intended to sit alongside CollegeSwipe’s consumer discovery experience.',
    ],
    implemented: [
      'Supabase-oriented multi-tenant data model planning with RLS as the authorization boundary',
      'Role concepts for student, administrator, and organization operators',
      'Scholarship matching and application tracking product requirements',
    ],
    planned: [
      'Broader production rollout and polished operator analytics',
      'Deeper counselor/organization collaboration features',
      'Expanded integrations beyond the initial tenant workflows',
    ],
    challenges: [
      'Multi-tenant authorization has to be correct by default—RLS and role checks matter more than UI polish.',
      'Scholarship matching quality depends on clean eligibility data and clear admin tooling.',
    ],
    links: [],
    images: [],
    needsFromDiego: [
      'Confirm which Scholars features are already implemented in production vs. prototype.',
      'Provide authorized screenshots of admin / student / organization interfaces.',
      'Add a public or private demo URL if shareable.',
    ],
  },
  {
    id: 'kineticauth',
    title: 'KineticAuth — BisonHacks Ticketmaster Track',
    role: 'Teammate · gyroscope / UI lead',
    status: 'Hackathon winner',
    oneLiner:
      'A risk-adaptive, motion-driven human verification layer for high-demand ticket queues—1st place in Ticketmaster’s Secure the Queue challenge.',
    problem:
      'High-demand ticket drops pit fans against bots. Traditional CAPTCHAs add friction for real users and still fail against sophisticated automation.',
    solution:
      'KineticAuth verifies physical presence with device motion: a lightweight tilt check for most users, with a shake-to-beat step-up only when risk signals rise. Motion is processed locally and discarded.',
    stack: ['Device gyroscope & accelerometer', 'JavaScript / TypeScript', 'Web demo', 'DigitalOcean'],
    contributions: [
      'Led gyroscope-oriented interaction work and UI enhancements.',
      'Helped distribute tasks across the team during the 24-hour BisonHacks build.',
    ],
    implementation: [
      'Baseline tilt verification measuring orientation stability, smoothness, and timing',
      'Adaptive escalation into a rhythmic shake-to-beat challenge when motion looks inconsistent',
      'Privacy-minded local motion processing without biometric identity storage',
    ],
    outcomes: [
      'Winner — Ticketmaster Challenge: Secure the Queue (BisonHacks 2026)',
      'Winner — Best Use of DigitalOcean (BisonHacks 2026)',
      'Public demo and GitHub repository available',
    ],
    links: [
      { label: 'Live demo', href: KINETICAUTH_DEMO_URL },
      { label: 'GitHub', href: KINETICAUTH_GITHUB_URL },
      { label: 'Devpost', href: KINETICAUTH_DEVPOST_URL },
    ],
    images: [
      {
        src: '/projects/kineticauth/demo-hero.png',
        alt: 'KineticAuth TicketFlow demo landing page',
      },
    ],
  },
  {
    id: 'optical-comms',
    title: 'Optical Communication Demo',
    role: 'Engineering mentee / technical mentor context (IEEE)',
    status: 'Hardware demonstration',
    oneLiner:
      'Hands-on free-space optical communication work exploring laser-based audio transmission, modulation concepts, and circuit signal paths.',
    problem:
      'Students often meet communications theory as equations before they ever see photons carry information across a bench.',
    solution:
      'A laser-based audio communication demonstration using pulse-width modulation concepts, circuit design, and free-space optical transmission to make signal integrity tangible.',
    stack: ['Laser TX/RX', 'PWM concepts', 'Analog/digital circuit design', 'Signal transmission'],
    contributions: [
      'Engaged with hardware communication demos while supporting IEEE Howard technical mentoring and community projects.',
      'Practiced connecting circuit behavior to communications ideas such as modulation and noisy free-space links.',
    ],
    implementation: [
      'Laser-based audio link as a free-space optical teaching system',
      'Pulse-width modulation as the bridge between electrical drive and optical output',
      'Bench-level focus on transmission path, detection, and recoverable audio',
    ],
    outcomes: [
      'Strengthened hardware intuition alongside software product work',
      'Useful mentoring artifact for explaining communications and circuits to peers',
    ],
    links: [],
    images: [],
    needsFromDiego: [
      'Confirm exact project title, course/lab vs. IEEE mentoring framing, and collaborators.',
      'Provide authorized hardware photographs or a simple measured diagram.',
      'Clarify what was personally designed/built versus observed/supported.',
    ],
  },
  {
    id: 'wayframe',
    title: 'Wayframe Digital',
    role: 'Custom software / entrepreneurship',
    status: 'Client delivery',
    oneLiner:
      'Client-facing software work including Parent Academy mobile applications and product delivery for education-oriented stakeholders.',
    problem:
      'Education organizations need mobile experiences that parents and students will actually use—not generic brochure sites.',
    solution:
      'Custom development and delivery through Wayframe Digital, including Parent Academy mobile application work and iterative client collaboration.',
    stack: ['Mobile application development', 'Client product delivery'],
    contributions: [
      'Built and delivered client-facing mobile product work under Wayframe Digital.',
      'Practiced scoped delivery: requirements, implementation, and stakeholder communication.',
    ],
    implementation: [
      'Parent Academy mobile application development',
      'Client-facing iteration and handoff practices',
    ],
    outcomes: [
      'Experience shipping software for a real education client context',
    ],
    links: [],
    images: [],
    needsFromDiego: [
      'Confirm company/site URL if public.',
      'Share only authorized Parent Academy screenshots or redacted UI.',
      'Clarify stack (React Native vs. other) and your exact ownership.',
    ],
  },
]

export const projectIndex = [
  {
    id: 'collegeswipe',
    title: 'CollegeSwipe',
    blurb: 'Shipped iOS college discovery product with 1,000+ users.',
    href: '#collegeswipe',
    badge: 'Flagship',
  },
  {
    id: 'collegeswipe-scholars',
    title: 'CollegeSwipe Scholars',
    blurb: 'Multi-tenant scholarship operations platform direction.',
    href: '#collegeswipe-scholars',
    badge: 'In progress',
  },
  {
    id: 'kineticauth',
    title: 'KineticAuth',
    blurb: 'Gyroscope CAPTCHA winner at BisonHacks × Ticketmaster.',
    href: '#kineticauth',
    badge: 'Winner',
  },
  {
    id: 'optical-comms',
    title: 'Optical Communication',
    blurb: 'Laser audio link · PWM · hardware mentoring context.',
    href: '#optical-comms',
    badge: 'Hardware',
  },
  {
    id: 'wayframe',
    title: 'Wayframe Digital',
    blurb: 'Client mobile delivery including Parent Academy apps.',
    href: '#wayframe',
    badge: 'Client work',
  },
]
