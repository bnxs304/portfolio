export const profile = {
  name: 'Bianca Miller',
  role: 'Graduate software engineer',
  title: 'Full-stack developer',
  location: 'Birmingham, UK',
  email: 'millerbianca304@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bmillerdev',
  github: 'https://github.com/bnxs304',
  site: 'https://bmiller.live',
  cv: '/Bianca-Miller-CV.pdf',
  availability: 'Open to graduate software engineering roles',
  intro:
    'Final-year Software Engineering student who designs and builds live web products, from the interface through to data, authentication, and payments.',
  summary:
    'I design and build complete products: public interfaces, admin tools, data, authentication, and the rules that keep a system honest. Two of those products are live. I am looking for a graduate software engineering role where I can keep shipping careful, usable software.',
}

export const education = [
  {
    title: 'BSc (Hons) Software Engineering',
    place: 'Coventry University',
    detail: 'Expected 2027. Final-year project: consent-driven digital identity, using selective disclosure so a person releases only the attributes they have approved.',
  },
  {
    title: 'Aeronautical Engineering L3 BTEC National Extended Diploma',
    place: 'Solihull College & University Centre',
    detail: 'MMM, 2021.',
  },
  {
    title: 'GCSEs including English and Maths',
    place: 'Central Academy Birmingham',
    detail: 'Seven GCSEs at grades 7–4 or A–C.',
  },
]

export const teamwork = {
  title: 'Smart front-door system',
  role: 'Team member, face identification',
  lead: 'On an integrative university team project we built a smart front-door system. I implemented face identification, so access depended on a reliable check of the person at the door.',
  points: [
    'The team cycled through project roles as the work moved, so planning, build, and review stayed shared.',
    'Changing roles meant picking up another person’s thread, explaining my own work, and keeping the door flow consistent.',
    'Face identification had to fit the rest of the system: a clear check, a clear result, and a door that only opened for the right person.',
  ],
}

export const timeline = [
  { year: '2021', title: 'BTEC completed', text: 'Finished Aeronautical Engineering at Solihull College.' },
  { year: '2024', title: 'Started building in public', text: 'Opened GitHub and began shipping web projects, including AniArchive.' },
  { year: '2025', title: 'Desktop product work', text: 'Designed a photo booth kiosk covering guest capture and operator tools.' },
  { year: '2026', title: 'Live products and security work', text: 'Launched Fan X Charms and AniArchive, and built a tested secure marketplace prototype.' },
  { year: '2027', title: 'Graduate', text: 'Completing Software Engineering at Coventry University and applying for graduate roles.' },
]

export const universeBodies = [
  {
    id: 'fan-x-charms',
    label: 'Fan X Charms',
    short: 'Fan X Charms',
    href: '/work/fan-x-charms',
    summary: 'Live merchandise shop with checkout, admin tools, and order tracking.',
    color: '#e8c27a',
    size: 0.72,
    orbit: 3.15,
    speed: 0.16,
    phase: 0.35,
    ring: true,
    kind: 'work',
  },
  {
    id: 'aniarchive',
    label: 'AniArchive',
    short: 'AniArchive',
    href: '/work/aniarchive',
    summary: 'Live UK events platform with city pages and guest journeys.',
    color: '#9ad7ff',
    size: 0.64,
    orbit: 4.15,
    speed: 0.13,
    phase: 2.35,
    ring: true,
    kind: 'work',
  },
  {
    id: 'secure-marketplace',
    label: 'Amazing Bargain Central',
    short: 'Bargain Central',
    href: '/work/secure-marketplace',
    summary: 'Secure marketplace prototype with tested access control.',
    color: '#d7a0ff',
    size: 0.58,
    orbit: 5.1,
    speed: 0.11,
    phase: 4.2,
    kind: 'work',
  },
  {
    id: 'work',
    label: 'Work',
    short: 'Work',
    href: '/work',
    summary: 'All case studies, live demos, and supporting projects.',
    color: '#f0d7a2',
    size: 0.4,
    orbit: 6.35,
    speed: 0.07,
    phase: 0.15,
    kind: 'site',
  },
  {
    id: 'recruiter',
    label: 'Recruiter',
    short: 'Recruiter',
    href: '/recruiter',
    summary: 'A conventional profile with CV, education, GitHub, and contact details.',
    color: '#f4efe6',
    size: 0.4,
    orbit: 6.35,
    speed: 0.07,
    phase: 1.4,
    kind: 'site',
  },
  {
    id: 'about',
    label: 'About',
    short: 'About',
    href: '/about',
    summary: 'Education, teamwork, timeline, and how the work gets made.',
    color: '#8fd3c8',
    size: 0.36,
    orbit: 6.35,
    speed: 0.07,
    phase: 2.65,
    kind: 'site',
  },
  {
    id: 'contact',
    label: 'Contact',
    short: 'Contact',
    href: '/contact',
    summary: 'Connect form, CV, LinkedIn, and GitHub.',
    color: '#ffb38a',
    size: 0.36,
    orbit: 6.35,
    speed: 0.07,
    phase: 3.9,
    kind: 'site',
  },
  {
    id: 'stack',
    label: 'Stack',
    short: 'Stack',
    href: '/stack',
    summary: 'Throw blocks. Try the moving pad.',
    color: '#7ef0ff',
    size: 0.38,
    orbit: 6.35,
    speed: 0.07,
    phase: 5.15,
    kind: 'site',
  },
]

export const githubRepos = [
  {
    name: 'fanxcharms',
    url: 'https://github.com/bnxs304/fanxcharms',
    summary: 'Live merchandise shop with admin tools and Stripe checkout.',
  },
  {
    name: 'AniArchive',
    url: 'https://github.com/bnxs304/AniArchive',
    summary: 'Live UK events site for anime and gaming markets.',
  },
]

export const projects = [
  {
    slug: 'fan-x-charms',
    title: 'Fan X Charms',
    kicker: 'Live e-commerce',
    year: '2026',
    featured: true,
    flagship: true,
    summary:
      'A live merchandise shop with catalogue, cart, Stripe checkout, order tracking, and an authenticated admin area.',
    stack: ['React', 'Vite', 'Firebase', 'Express', 'Stripe'],
    concepts: ['Authentication', 'Payments', 'Admin tools', 'E-commerce'],
    live: 'https://www.fanxcharms.com',
    repo: 'https://github.com/bnxs304/fanxcharms',
    cover: '/projects/fanxcharms/home.png',
    gallery: [
      { src: '/projects/fanxcharms/home.png', alt: 'Fan X Charms home page' },
      { src: '/projects/fanxcharms/shop.png', alt: 'Fan X Charms shop catalogue' },
    ],
    role: 'Designer and full-stack developer',
    problem:
      'A merchandise shop needs more than a product grid. Customers have to browse, pay, and later check an order. The owner needs a safe way to add products, change stock, and review orders without editing code.',
    built: [
      'Public shop with home, catalogue, product pages, cart, checkout, order tracking, and policy pages.',
      'Admin area behind Firebase sign-in for products, stock, image uploads, and orders.',
      'Express API for Stripe Checkout, shipping zones, address checks, orders, and confirmation email.',
    ],
    decision:
      'Payment stays on the server. The Stripe secret key never ships to the browser. Firestore rules allow public product reads, while writes stay limited to authenticated users.',
    result:
      'The shop is live on its own domain. Visitors can browse current products, and the same codebase supports day-to-day listing and order work.',
    architecture: [
      { label: 'Shopper', detail: 'React storefront for catalogue, cart, checkout, and order tracking' },
      { label: 'Catalogue', detail: 'Firestore products, with a local fallback if the database is empty' },
      { label: 'Admin', detail: 'Firebase Auth, then product, stock, image, and order tools' },
      { label: 'Payments', detail: 'Express API creates Stripe Checkout sessions and stores orders' },
    ],
    testing: [
      'Checked the live shop path: browse, product, cart, checkout, and order tracking.',
      'Checked admin sign-in, listing changes, stock, and image upload.',
      'Firestore rules keep product writes and order reads behind authentication.',
      'An automated test suite is still to add for cart, checkout, and admin rules.',
    ],
    log: [
      {
        q: 'Why this architecture?',
        a: 'The public shop can be a React app, but payment secrets cannot. Express sits in front of Stripe so the browser never holds the secret key. Firebase covers catalogue, auth, and image storage without a custom database server.',
      },
      {
        q: 'Why this database?',
        a: 'Firestore fitted a small live shop: hosted documents, simple product reads, and rules that separate public catalogue access from admin writes. Storage handles product images.',
      },
      {
        q: 'What alternatives did I consider?',
        a: 'A static product file was enough while the catalogue was small, and the shop still falls back to that file if Firestore is empty. Hosted Stripe Checkout was chosen over building a custom card form.',
      },
      {
        q: 'What was the hardest technical problem?',
        a: 'Keeping checkout trustworthy. Price, shipping, and payment confirmation have to be decided on the server, then written as an order the admin can later review.',
      },
      {
        q: 'How did I test the application?',
        a: 'I tested the live customer journey and the admin listing flow, including sign-in, stock, and uploads. The next quality step is automated tests around cart totals, checkout, and Firestore rules.',
      },
      {
        q: 'What would I change for 10,000 users?',
        a: 'I would confirm payment with Stripe webhooks, lock stock at checkout, add monitoring, and put the storefront behind a CDN. Admin writes would stay authenticated, with tighter role checks than a single signed-in owner.',
      },
    ],
  },
  {
    slug: 'aniarchive',
    title: 'AniArchive',
    kicker: 'Live events platform',
    year: '2026',
    featured: true,
    flagship: true,
    summary:
      'A live UK events site for anime and gaming markets, with city pages, guest journeys, and admin analytics.',
    stack: ['React', 'Material UI', 'Firebase', 'Vite'],
    concepts: ['Product design', 'Routing', 'Analytics', 'Content structure'],
    live: 'https://www.theaniarchive.com',
    repo: 'https://github.com/bnxs304/AniArchive',
    cover: '/projects/aniarchive/home.png',
    gallery: [
      { src: '/projects/aniarchive/home.png', alt: 'AniArchive landing page' },
      { src: '/projects/aniarchive/warwick.png', alt: 'AniArchive Warwick event artwork' },
    ],
    role: 'Designer and full-stack developer',
    problem:
      'An events brand running markets across UK cities needs one public home, plus a way for each event to present its own details. Visitors need to see what is coming up and how to take part.',
    built: [
      'Landing page that groups events into upcoming, happening now, and past.',
      'City and event pages, plus vendor, volunteer, guest, FAQ, and map journeys.',
      'Protected admin analytics, production metadata, and a public domain.',
    ],
    decision:
      'One codebase serves both the national landing page and city event pages. Subdomain-aware routing lets an event feel local, while the main site remains the place to discover everything.',
    result:
      'AniArchive is live and listing real events. It shows product thinking as well as front-end craft: content structure, navigation, and a public site that has to stay understandable as the list grows.',
    architecture: [
      { label: 'Visitor', detail: 'React app for national discovery and city event pages' },
      { label: 'Routing', detail: 'One codebase, with subdomain or local port selecting the city' },
      { label: 'Content', detail: 'Structured event data, maps, FAQs, and guest journeys' },
      { label: 'Admin', detail: 'Firebase Auth protecting analytics and operational views' },
    ],
    testing: [
      'Checked public journeys for upcoming events, city pages, maps, and guest information.',
      'Admin analytics sits behind a protected route and Firebase sign-in.',
      'The project includes linting, image optimisation, and production SEO setup.',
      'Automated end-to-end tests are still to add as the event list grows.',
    ],
    log: [
      {
        q: 'Why this architecture?',
        a: 'One React codebase can serve the national site and every city event. Separate sites per city would drift. Subdomain-aware routing keeps a local event feeling local without splitting the product.',
      },
      {
        q: 'Why this database?',
        a: 'Firebase Auth and Firestore support admin access and operational data such as RSVPs and analytics, while much of the public event content stays in structured application data that is easy to publish.',
      },
      {
        q: 'What alternatives did I consider?',
        a: 'A separate site for each city, or path-only routing with no local subdomain. The chosen model keeps one deployable app and still lets a city have its own address.',
      },
      {
        q: 'What was the hardest technical problem?',
        a: 'Keeping discovery clear as the event list grew, while still giving each city its own pages, maps, and guest journeys.',
      },
      {
        q: 'How did I test the application?',
        a: 'I checked public event journeys, city routing, maps, and the protected admin view. Lint, image optimisation, and SEO setup support the production site. End-to-end tests are the next addition.',
      },
      {
        q: 'What would I change for 10,000 users?',
        a: 'I would cache event data, keep serving optimised images, aggregate analytics, and add automated checks for routing and admin access before each release.',
      },
    ],
  },
  {
    slug: 'secure-marketplace',
    title: 'Amazing Bargain Central',
    kicker: 'Secure marketplace',
    year: '2026',
    featured: true,
    flagship: true,
    summary:
      'A Flask marketplace built around access control, safer uploads, server-side prices, and tested security controls.',
    stack: ['Python', 'Flask', 'SQLite', 'pytest', 'OWASP ZAP'],
    concepts: ['Access control', 'Security testing', 'Sessions', 'Safe uploads'],
    cover: '/projects/security/product.png',
    coverFit: 'contain',
    gallery: [
      { src: '/projects/security/catalogue.png', alt: 'Marketplace catalogue' },
      { src: '/projects/security/product.png', alt: 'Product page with a purchaser review' },
      { src: '/projects/security/audit.png', alt: 'Administrator audit log' },
      { src: '/projects/security/forbidden.png', alt: 'Customer refused an admin page' },
      { src: '/projects/security/flows.png', alt: 'Trust boundary diagram for checkout, reviews, and uploads' },
    ],
    role: 'Designer, developer, and tester',
    problem:
      'A marketplace for customers, sellers, and administrators has to stop one seller editing another seller’s listings, keep customers out of admin pages, and prevent the browser from changing a sale price.',
    built: [
      'Role-based Flask app with Argon2id password hashes, server-side sessions, and CSRF checks.',
      'Ownership rules, purchaser-only reviews, database prices, and re-encoded image uploads.',
      'Audit records and limited analytics, tested with pytest, Bandit, pip-audit, and OWASP ZAP.',
    ],
    decision:
      'The browser is treated as untrusted. Price, role, and review permission are decided on the server and in the database.',
    result:
      'The prototype shows that security controls can be designed, implemented, tested, and explained. It remains a local academic system with synthetic data.',
    architecture: [
      { label: 'Browser', detail: 'Untrusted. Forms, prices, and roles can be changed by the user' },
      { label: 'Flask', detail: 'Checks session, CSRF token, input, and permission before changing data' },
      { label: 'SQLite', detail: 'Stores hashes, ownership, orders, and the sale price used at checkout' },
      { label: 'Uploads', detail: 'Images are re-encoded and stored outside the public folder' },
    ],
    testing: [
      'pytest covered ownership, CSRF, uploads, posted prices, and purchaser-only reviews.',
      'Bandit, pip-audit, and OWASP ZAP were used, then findings were fixed and retested.',
      'A customer is refused the admin page. Another seller cannot edit a listing.',
      'The prototype is local, uses synthetic data, and is not a public production service.',
    ],
    log: [
      {
        q: 'Why this architecture?',
        a: 'A single Flask app made the trust boundaries visible: browser, server, database, and image store. Every sensitive decision happens after the request reaches Flask.',
      },
      {
        q: 'Why this database?',
        a: 'SQLite suited a local academic prototype with relational data: users, roles, listings, orders, reviews, sessions, and audit rows. Foreign keys and parameterised queries keep those relationships explicit.',
      },
      {
        q: 'What alternatives did I consider?',
        a: 'Roles in a signed cookie or JWT were rejected in favour of random server-side sessions. The database stores only a hash of the cookie, so a login can be revoked.',
      },
      {
        q: 'What was the hardest technical problem?',
        a: 'Access control across three roles. A seller must not edit another seller’s listing, a customer must not reach admin pages, and a review must belong to a completed purchase.',
      },
      {
        q: 'How did I test the application?',
        a: 'pytest used a temporary database for ownership, CSRF, uploads, prices, and reviews. Bandit, pip-audit, and OWASP ZAP then scanned the code and running site. Header and dependency findings were fixed and retested.',
      },
      {
        q: 'What would I change for 10,000 users?',
        a: 'This prototype is not ready for that load. A real deployment would need HTTPS, a production WSGI server, a server database, encrypted storage, password reset, and restricted host access.',
      },
    ],
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    kicker: 'Interactive portfolio',
    year: '2026',
    featured: true,
    flagship: false,
    summary:
      'A graduate portfolio with a recruiter path, case studies, a 3D discovery map, and a Stack mini game.',
    stack: ['React', 'Vite', 'JavaScript', 'CSS', 'Three.js'],
    concepts: ['3D graphics', 'Physics', 'Information design', 'Product design'],
    live: 'https://bmiller.live',
    repo: 'https://github.com/bnxs304/portfolio',
    cover: '/projects/portfolio/home.png',
    gallery: [
      { src: '/projects/portfolio/home.png', alt: 'Portfolio home page with the discovery map' },
      { src: '/projects/portfolio/recruiter.png', alt: 'Recruiter profile with CV, education, and skills' },
      { src: '/projects/portfolio/stack.png', alt: 'Stack the tech mini game with skill blocks' },
    ],
    role: 'Designer and developer',
    problem:
      'A recruiter needs a fast path to the CV, live work, and contact details. The same site also has to show how the work is built, including interaction, layout, and more advanced pieces such as a discovery map and a mini game.',
    built: [
      'Recruiter profile, case studies, about, contact form, and a conventional header path through the site.',
      'A 3D discovery map on the home hero and universe page, with labelled work on inner orbits and site paths outside.',
      'Stack the tech: grab, drag, and throw skill blocks, then keep the tower standing on a steady or moving pad.',
    ],
    decision:
      'The recruiter path stays usable without exploring the map or the game. The discovery map and Stack sit beside that path, so the advanced interaction is available without hiding the hiring information.',
    result:
      'The site presents the graduate profile, live products, and case studies, and it also shows front-end work beyond static pages: lazy-loaded 3D, labelled navigation, and a physics stacking game.',
    note: 'This case study describes the site you are using. The public site is at bmiller.live.',
    architecture: [
      { label: 'Recruiter path', detail: 'Profile, CV, GitHub, LinkedIn, education, and the connect form' },
      { label: 'Case studies', detail: 'Project data, galleries, architecture notes, and decision logs' },
      { label: 'Discovery map', detail: 'Lazy-loaded Three.js scene with labelled work and site orbits' },
      { label: 'Stack', detail: 'Skill blocks with unique sizes, throw physics, wobble, and a moving pad' },
    ],
    testing: [
      'Unit tests cover project data, skill icons, universe destinations, and Stack physics.',
      'The recruiter path, work pages, contact form, map, and Stack were checked in the browser.',
      'Reduced motion and keyboard access were kept for the map and the stacking game.',
      'The public site is served at bmiller.live.',
    ],
    log: [
      {
        q: 'Why this architecture?',
        a: 'The site is a React and Vite app with route-level pages. Recruiter information stays in ordinary HTML. The 3D map is loaded only when a page needs it, so the hiring path does not wait on the universe scene.',
      },
      {
        q: 'Why this data store?',
        a: 'Profile, projects, and decision logs live in local site data. That keeps the portfolio readable without a database, and the same records feed the work pages, recruiter profile, constellation, and discovery map.',
      },
      {
        q: 'What alternatives did I consider?',
        a: 'A single long page would have been quicker to scan, but separate recruiter, work, and case-study routes keep each visit shorter. A static planet list was rejected in favour of a labelled 3D map with inner work orbits and outer site orbits.',
      },
      {
        q: 'What was the hardest technical problem?',
        a: 'Making the discovery map and Stack feel physical without breaking the recruiter path. The map needs labels, hover, and drag. Stack needs grab, throw, unique block sizes, centre-of-mass wobble, and a tower that can fall.',
      },
      {
        q: 'How did I test the application?',
        a: 'I ran the data and physics tests, built the production bundle, and checked the recruiter path, case studies, contact form, discovery map, and Stack in the browser, including a phone layout.',
      },
      {
        q: 'What would I change for 10,000 users?',
        a: 'The built site is already on a CDN at bmiller.live, with a sitemap. Next I would add analytics, keep the 3D bundle lazy, and add automated browser checks for the recruiter path, contact form, and Stack.',
      },
    ],
  },
  {
    slug: 'photo-booth',
    title: 'Photo booth kiosk',
    kicker: 'Desktop application',
    year: '2025',
    featured: true,
    flagship: false,
    summary:
      'A self-service Electron kiosk covering packages, capture, effects, sharing, and an operator dashboard.',
    stack: ['Electron', 'React', 'Node.js', 'Express'],
    concepts: ['Desktop apps', 'Media capture', 'Kiosk flows', 'Operator tools'],
    cover: '/projects/photobooth/logo.png',
    coverFit: 'contain',
    gallery: [
      { src: '/projects/photobooth/logo.png', alt: 'Photo booth application mark' },
    ],
    role: 'Designer and developer',
    problem:
      'Event photo booths have two users at once. Guests want a simple path from package to print or share. Staff need a separate view for packages, prices, effects, and sessions.',
    built: [
      'Guest flow for packages, checkout, effects, photo and GIF capture, and results with QR sharing.',
      'Admin tools for dashboard, packages, services, add-ons, effects, sales, and settings.',
      'Service structure for camera, session, media, payment, printer, and monitoring.',
    ],
    decision:
      'The guest journey and the operator tools are separate interfaces on the same application. Packages are data the admin can manage, so the offer can change without rewriting capture.',
    result:
      'The project shows desktop full-stack work beyond a website. It is a working prototype, and hardware printing still needs full event testing.',
    note: 'This is a working prototype. Hardware printing and some service integrations still need full event testing.',
    architecture: [
      { label: 'Guest UI', detail: 'React screens for packages, capture, effects, and results' },
      { label: 'Electron', detail: 'Desktop shell with IPC between the interface and local services' },
      { label: 'Services', detail: 'Camera, session, media, payment, printer, and monitoring modules' },
      { label: 'Operator', detail: 'Separate admin tools for packages, prices, effects, and sessions' },
    ],
    testing: [
      'The guest and admin screens were built as separate journeys.',
      'Hardware printing and live camera capture still need event testing.',
      'The current status is a partial prototype, with service integration still in progress.',
    ],
    log: [
      {
        q: 'Why this architecture?',
        a: 'A kiosk needs local camera, printer, and session control, so Electron and local services fit better than a website alone. React still provides the guest and admin interfaces.',
      },
      {
        q: 'Why this data store?',
        a: 'Packages, effects, and settings are local configuration the operator can change. That keeps an event machine usable without depending on a remote catalogue.',
      },
      {
        q: 'What alternatives did I consider?',
        a: 'A browser-only booth would be easier to host, but it would not own the printer, local session, or kiosk hardware in the same way.',
      },
      {
        q: 'What was the hardest technical problem?',
        a: 'Separating the guest journey from operator tools while sharing the same session, package, and media services.',
      },
      {
        q: 'How did I test the application?',
        a: 'I built and reviewed the guest and admin flows. Full event testing with camera and printer hardware is still outstanding, and some services remain only partly integrated.',
      },
      {
        q: 'What would I change for 10,000 users?',
        a: 'An event fleet would need reliable device setup, print-queue recovery, remote monitoring, and a clear offline path if the network drops during a session.',
      },
    ],
  },
  {
    slug: 'airport-kiosk',
    title: 'Airport passenger kiosk',
    kicker: 'UX design',
    year: '2026',
    featured: false,
    flagship: false,
    summary:
      'An accessible portrait prototype that helps a connecting passenger recover from a gate change.',
    stack: ['HTML', 'CSS', 'JavaScript', 'User testing'],
    concepts: ['Accessibility', 'Information design'],
    cover: '/projects/kiosk/flight.png',
    gallery: [
      { src: '/projects/kiosk/welcome.png', alt: 'Kiosk welcome screen' },
      { src: '/projects/kiosk/flight.png', alt: 'Updated gate Z67' },
      { src: '/projects/kiosk/security.png', alt: 'Security and liquids guidance' },
      { src: '/projects/kiosk/map.png', alt: 'Map and route to the new gate' },
    ],
    role: 'UX designer and prototyper',
    problem:
      'A first-time visitor travelling with a child can miss a gate change, misread signs, and lose time at security. The kiosk has to make the next action obvious.',
    built: [
      'Storyboard, paper prototype, and a clickable high-fidelity kiosk.',
      'Flight, security, map, alerts, and accessibility screens.',
      'Changes after testing, including a single current gate and clearer liquids guidance.',
    ],
    decision:
      'After the gate-change notice is dismissed, the flight card shows only the new gate. Large text enlarges the current screen and keeps navigation in place.',
    result:
      'The prototype supports a timed connecting journey and shows how research, testing, and interface decisions fit together.',
  },
  {
    slug: 'transport-data',
    title: 'US transport data',
    kicker: 'Data science',
    year: '2026',
    featured: false,
    flagship: false,
    summary:
      'A Python pipeline that analyses US travel data with Dask, pandas, charts, and a simple regression model.',
    stack: ['Python', 'Dask', 'pandas', 'scikit-learn'],
    concepts: ['Data pipelines', 'Parallel processing', 'Visualisation'],
    cover: '/projects/data/timing.png',
    gallery: [
      { src: '/projects/data/timing.png', alt: 'Serial versus parallel pipeline timings' },
      { src: '/projects/data/regression.png', alt: 'Travel frequency regression chart' },
    ],
    role: 'Analyst and developer',
    problem:
      'The coursework asked for a full data pipeline on large US transportation files, including parallel processing and a clear comparison of runtime.',
    built: [
      'Ingestion and analysis with Dask and pandas.',
      'Charts for weekly patterns, distance profiles, and travel frequency.',
      'Serial, 10-worker, and 20-worker timing comparison.',
    ],
    decision:
      'Parallel work helped on this pipeline, and the timings were measured rather than assumed. Ten workers finished faster than twenty on the test machine.',
    result:
      'The project is supporting evidence for data-curious graduate roles, alongside the main full-stack work.',
  },
]

export const featuredProjects = projects.filter((project) => project.featured)
export const flagshipProjects = projects.filter((project) => project.flagship)
export const supportingProjects = projects.filter((project) => !project.featured)

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export const extraSkills = ['C/C++', 'Django', 'Vercel', 'PHP']

export const skillNodes = [
  ...new Set([...projects.flatMap((project) => project.stack), ...extraSkills]),
].map((label) => ({
  id: slugify(label),
  label,
  kind: 'skill',
  projects: projects.filter((project) => project.stack.includes(label)).map((project) => project.slug),
}))

export const conceptNodes = [...new Set(projects.flatMap((project) => project.concepts))].map(
  (label) => ({
    id: slugify(label),
    label,
    kind: 'concept',
    projects: projects
      .filter((project) => project.concepts.includes(label))
      .map((project) => project.slug),
  }),
)

export function getConstellationNode(id) {
  return [...skillNodes, ...conceptNodes].find((node) => node.id === id)
}
