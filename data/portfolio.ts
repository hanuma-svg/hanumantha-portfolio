export type ProjectVisualKind =
  | { type: 'image'; src: string; alt: string }
  | { type: 'diagram'; variant: 'mini-nl2sql' };

export interface FeaturedProject {
  id: string;
  name: string;
  tagline: string;
  status: string;
  problem: string;
  built: string;
  decisions: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  note?: string;
  visual: ProjectVisualKind;
}

export interface SecondaryProject {
  id: string;
  name: string;
  status: string;
  summary: string;
  implementationNotes: string;
  technicalDetails?: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: { src: string; alt: string };
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export const profile = {
  name: 'Hanumantha L.',
  headline: 'Full-Stack Developer | Backend & AI Engineering',
  availability: 'Open to internship opportunities',
  location: 'Bengaluru, India',
  intro:
    'Third-year Computer Science student at PES University building full-stack web applications, database-backed APIs, and applied AI prototypes.',
  about: [
    'I am a third-year B.Tech Computer Science and Engineering student at PES University, Electronic City Campus, Bengaluru (graduating 2028).',
    'My work focuses on full-stack web development, backend engineering, relational database design, and AI-powered application workflows. I enjoy turning messy problem statements into working software with clear data models and predictable behavior.',
    'Across recent projects, I have worked on PostgreSQL row-level security and transactional seat locking, constrained NL-to-SQL query generation, realtime map-backed applications, and automated unit and browser testing.',
  ],
  education: {
    institution: 'PES University',
    campus: 'Electronic City Campus, Bengaluru',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2024 – 2028',
    standing: 'Third-year undergraduate',
  },
  links: {
    github: 'https://github.com/hanuma-svg',
    linkedin: 'https://www.linkedin.com/in/hanumantha-l-2ba762333/',
    email: 'hanumanthayash180@gmail.com',
    portfolio: 'https://hanumantha-portfolio.vercel.app',
  },
};

/**
 * Only technologies verified in the inspected source repositories are listed.
 */
export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Streamlit'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'Next.js Route Handlers', 'REST APIs'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'Supabase', 'Prisma ORM', 'pgvector', 'SQLite'],
  },
  {
    category: 'Tools & Technologies',
    items: [
      'Git',
      'GitHub',
      'API Integration',
      'Authentication (Supabase Auth, Auth.js, JWT)',
      'Database Design & RLS',
      'Testing (Vitest, Playwright, pytest)',
      'Zod',
      'SQLGlot',
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'sneakerdrop',
    name: 'SneakerDrop',
    tagline: 'Full-stack sneaker catalogue & release waitlist desk',
    status: 'Working Application',
    problem:
      'Limited release catalogues need request-time product state, duplicate-safe waitlist signups, and an authenticated admin workspace that prevents accidental loss of subscriber records.',
    built:
      'A full-stack Next.js and Supabase application featuring a public catalogue, dynamic product detail pages, product-specific waitlist submissions, and a protected /admin CRUD workspace.',
    decisions: [
      'Enforced server-side admin verification via requireAdmin() against Supabase Auth and an admin_users role table backed by PostgreSQL Row Level Security (RLS).',
      'Backed waitlist signups with a submit_waitlist PostgreSQL RPC, normalized lowercase email validation via Zod, a unique (product_id, email) constraint, and ON DELETE RESTRICT foreign keys.',
      'Rendered public catalogue and product routes dynamically against Supabase at request time rather than static mock arrays.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Zod',
      'Framer Motion',
    ],
    githubUrl: 'https://github.com/hanuma-svg/SneakerDrop',
    liveUrl: 'https://sneakerdrop-pi.vercel.app/',
    visual: {
      type: 'image',
      src: '/projects/sneakerdrop.png',
      alt: 'SneakerDrop web application homepage showing featured sneaker releases',
    },
  },
  {
    id: 'ridersaib-lite',
    name: 'RiderSaib Lite',
    tagline: 'Hyperlocal delivery rider & dark-store operations prototype',
    status: 'Experimental Prototype',
    problem:
      'Delivery riders lose earnings during uncompensated restaurant pickup waits and lack cross-app payout comparisons, while dark-store managers need to fill surge shift slots quickly within a zone.',
    built:
      'A dual-portal Next.js App Router prototype with rider views (/rider, /rider/timer, /rider/orders, /rider/shifts) and a dark-store dispatch console (/store), backed by Supabase PostgreSQL, Realtime channels, and Leaflet zone maps.',
    decisions: [
      'Built Zod-validated Next.js Route Handlers with signed httpOnly JWT cookie sessions (jose) and a 9-table PostgreSQL schema (zones, users, restaurants, stores, zone_reports, wait_logs, orders_log, shift_requests, shift_responses).',
      'Wired Supabase Realtime postgres_changes subscriptions on zone_reports, shift_requests, and shift_responses alongside an OpenStreetMap Leaflet map (ZonePulseMap) color-coding trailing 60-minute wait averages (<10m, 10–19m, 20+m).',
      'Implemented Vitest-tested domain functions for effective ₹/min order ranking (payout / (3 min/km + wait)), weekly unpaid wait-loss calculation, rider pool ranking by rating/tenure, and shift fill KPIs.',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Zod',
      'Leaflet',
      'jose',
      'Vitest',
    ],
    githubUrl: 'https://github.com/hanuma-svg/ridersaib-lite',
    liveUrl: 'https://ridersaib-lite.vercel.app/',
    note: 'Experimental demo: uses mock OTP login (1234, no SMS gateway), disabled RLS in 0001_init.sql, seeded Bengaluru data (3 zones, 25 kitchens, 60 riders), and scripts/simulate.ts rather than live Swiggy/Zomato/Zepto/Blinkit/Rapido APIs.',
    visual: {
      type: 'image',
      src: '/projects/ridersaib.png',
      alt: 'RiderSaib Lite landing interface showing Rider app and Dark-Store console entry points',
    },
  },
  {
    id: 'autoflow',
    name: 'AutoFlow',
    tagline: 'Automotive loan EMI calculator prototype',
    status: 'Frontend Prototype',
    problem:
      'Vehicle buyers comparing loan terms need instant visibility into monthly EMI, interest burden, and edge cases like zero-interest offers or 100% down payments.',
    built:
      'A responsive, accessible vehicle EMI and total cost calculator built with Next.js, React, and TypeScript with synchronized numeric inputs and range sliders.',
    decisions: [
      'Isolated pure reducing-balance math in calculateLoan(), explicitly handling 0% interest rates, full down payments, and finite-number bounds.',
      'Added Zod validation to reject invalid ranges and down payments exceeding vehicle price, surfacing accessible status and alert messages.',
      'Verified calculation logic and responsive UI with Vitest unit/component tests and Playwright E2E smoke tests across 360px to 1440px viewports.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zod', 'Vitest', 'Playwright'],
    githubUrl: 'https://github.com/hanuma-svg/AutoFlow',
    liveUrl: 'https://auto-flow-sigma.vercel.app/',
    visual: {
      type: 'image',
      src: '/projects/autoflow.png',
      alt: 'AutoFlow automotive loan EMI calculator hero and overview',
    },
  },
  {
    id: 'mini-nl2sql',
    name: 'mini-nl2sql',
    tagline: 'Constrained deterministic natural-language-to-SQL prototype',
    status: 'Constrained Prototype',
    problem:
      'Free-form LLM SQL generators can invent columns or produce silently inconsistent queries on structured reporting tables.',
    built:
      'A Python prototype with a Streamlit interface and CLI that parses supported English questions into structured intents, builds SQLite queries via SQLGlot, and outputs an execution audit trail.',
    decisions: [
      'Replaced LLM generation in the query path with a rule-based intent parser supporting three explicit patterns and raising ParseError on unsupported questions.',
      'Constructed SQL through SQLGlot AST nodes rather than string interpolation, enforcing whitelists for tables (orders), metrics (count_orders, sum_amount, avg_amount), and filter columns (customer_id).',
      'Added a 100-run pytest determinism check confirming identical input intents always emit a single canonical SQL string.',
    ],
    stack: ['Python', 'SQLGlot', 'SQLite', 'Streamlit', 'pytest'],
    githubUrl: 'https://github.com/hanuma-svg/mini-nl2sql',
    liveUrl: 'https://mini-nl2sql.streamlit.app/',
    note: 'Intentionally scoped to 3 query patterns and a single SQLite table to prioritize determinism over open-ended NL parsing.',
    visual: {
      type: 'diagram',
      variant: 'mini-nl2sql',
    },
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    id: 'packet-logger-pox',
    name: 'Packet Logger POX',
    status: 'Academic Project + Browser Demo',
    summary:
      'Python POX SDN controller module (pack.py) that listens to OpenFlow PacketIn events, logs Ethernet/IPv4/TCP/UDP/ICMP headers, and forwards traffic using a MAC-to-port learning switch table.',
    implementationNotes:
      'Paired with a React/Vite browser simulation visualizing the controller pipeline without requiring a live Mininet or Open vSwitch runtime.',
    stack: ['Python', 'POX SDN', 'OpenFlow', 'React'],
    githubUrl: 'https://github.com/hanuma-svg/packet-logger-pox',
    liveUrl: 'https://packetflow-k2yekyzq.manus.space',
  },
  {
    id: 'clubmatch',
    name: 'ClubMatch',
    status: 'Full-Stack Academic Project',
    summary:
      'Role-based college club and event management platform for PES University EC Campus featuring Student, Club Coordinator, and Admin portals.',
    implementationNotes:
      '15-table normalized PostgreSQL schema (3NF) with Prisma ORM, Auth.js RBAC, and Vitest verification.',
    technicalDetails: [
      'Transactional event registration using SELECT ... FOR UPDATE row-level locks for capacity and duplicate-registration checks.',
      'Dual discovery via PostgreSQL keyword filtering and pgvector 768-d HNSW cosine search with relational overlap fallback.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'pgvector',
      'Prisma ORM',
      'Auth.js',
      'Vitest',
    ],
    githubUrl: 'https://github.com/hanuma-svg/CLUB_MATCH',
  },
  {
    id: 'railway-ticket-booking-system',
    name: 'Railway Reservation System',
    status: 'Academic C++ CLI',
    summary:
      'Menu-driven C++17 console application supporting train search by route, Sleeper/AC/General seat checks, berth-preference booking, unique PNR generation, and flat-file persistence.',
    implementationNotes:
      'Includes an academic SRS/test plan and GitHub Actions C++ build workflow; uses simulated payment mode recording and local text storage.',
    stack: ['C++17', 'File I/O', 'GitHub Actions'],
    githubUrl: 'https://github.com/hanuma-svg/railway-ticket-booking-system',
  },
];
