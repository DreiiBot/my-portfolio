// Everything the site says, in one place.

export const person = {
  name: 'Eleandre Sales',
  first: 'Eleandre',
  last: 'Sales',
  role: 'Software developer',
  email: 'anonymousgenius1999@gmail.com',
  location: 'Based in the Philippines',
  intro: 'I build business systems and software that connect, automate, and scale.',
  statement: 'Point of sale, procurement, invoicing and AI, built for small businesses and wired together',
  scope: 'For retail, hospitality, sports facilities, connectivity and education.',
  about: 'I’m a software developer in the Philippines who turns business processes into systems',
  focusLine: 'Systems that work as hard for a business as the people who run it',
  links: [
    { label: 'GitHub', href: 'https://github.com/DreiiBot' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eleandre-sales-902194334' },
  ],
}

// Two paragraphs of the bio, used in About.
export const approach =
  'Rather than simply building features, I focus on understanding how a system should work as a whole — from its user experience and business workflows to its backend architecture and integrations. That’s how a POS turned into an ecosystem: inventory, procurement, invoicing, loyalty, booking, connectivity and AI, all designed to work together.'

export const curiosity =
  'I’m constantly exploring new technologies and improving my skills, with a particular interest in software architecture, AI, automation, and solutions tailored to the businesses and people who use them.'

// What I work on, each tied to the systems where it shows up.
export const areas = [
  { title: 'Full-stack web development', body: 'Platforms like POSIBLI, VISTAY and Picklebook, from the database to the screens people use every day.' },
  { title: 'Mobile apps', body: 'SynapseGo, built with Expo and React Native, with a custom Kotlin module that keeps WiFi sessions alive; POSIBLI Kiosk on Android through Capacitor.' },
  { title: 'Business management systems', body: 'Point of sale, inventory, procurement, fulfilment, invoicing, accounting, reservations and facility management.' },
  { title: 'Multi-tenant SaaS architecture', body: 'Tenant isolation, role- and employee-level permissions, and stores that trade with each other across tenants.' },
  { title: 'Backend architecture and APIs', body: 'Separate backend services, REST APIs, idempotent requests and signed webhooks for other systems to build on.' },
  { title: 'AI and knowledge retrieval', body: 'Knowledge retrieval with pgvector and Pinecone in YuAskMe, an AI agent that acts inside POSIBLI and VISTAY, optional AI summaries in Tally Room, and computer-vision experiments in NeuroNest.' },
  { title: 'Hardware and third-party integrations', body: 'Door access, WiFi gateways, receipt printers and cash drawers, and network cameras, plus Loyverse, PayMongo, GCash and QRPh.' },
  { title: 'Automation and infrastructure', body: 'Linux servers, Nginx, Apache and PM2, captive-portal routing, job queues, n8n email workflows, and webhook delivery with retries.' },
]

// Three pieces of shipped engineering. Experiments are kept apart in `exploring`.
export const shipped = [
  {
    title: 'A procurement workflow inside POSIBLI',
    need: 'Buying stock means approvals, supplier quotes, deliveries and supplier invoices that have to agree with each other and with inventory.',
    built: 'InventoNet, POSIBLI’s procurement module: twelve steps from requisition to three-way match and returns, shipped in seven development phases.',
    detail: 'Runs as its own backend service. Suppliers that are POSIBLI stores quote, accept purchase orders and invoice from their own accounts.',
    link: 'inventonet',
  },
  {
    title: 'A public Accounts Receivable API',
    need: 'Other systems, like VISTAY, needed to issue and track invoices without rebuilding invoicing themselves.',
    built: 'An external API over POSIBLI’s invoicing and receivables, with events sent back as webhooks.',
    detail: 'Client credentials and 15-minute tokens, scopes, store limits, idempotency keys, stable error codes, and HMAC-SHA256-signed webhooks with up to 8 retries and a dead-letter queue.',
    link: 'invoicing',
  },
  {
    title: 'Software that drives physical hardware',
    need: 'A booking or a payment only helps if the door, the WiFi and the till know about it.',
    built: 'Picklebook door access on Dahua and DoLynk, Orange Portal’s captive-portal WiFi on Ruijie/Reyee gateways, and receipt printers and cash drawers for POSIBLI Kiosk.',
    detail: 'A paid booking enrols the player and issues a door QR, and the door reports back when it opens; WiFiDog auth endpoints and redirection; an Electron bridge for ESC/POS printers.',
    link: 'picklebook',
  },
]

export const exploring = [
  { text: 'NeuroNest’s plate recognition on Nx Witness, explored for RPRPrime vehicle analytics and shown in a DICT Region 12 demonstration', link: 'neuronest' },
  { text: 'OTA and channel-manager integration for VISTAY', link: 'vistay' },
  { text: 'Bluetooth beacons for proximity loyalty and warehouse tracking in POSIBLI', link: 'posibli' },
  { text: 'An iOS release of SynapseGo and a customer mobile app for YuAskMe', link: 'synapsego' },
]

export interface Part {
  title: string
  body?: string
  items?: string[]
}

export interface System {
  id: string
  name: string
  kind: string
  summary: string
  lead?: string
  parts: Part[]
  steps?: { title: string; list: string[] } // only for content that really is a sequence
  tech: string[]
  status?: string // for work that is exploratory rather than in everyday use
  planned?: string
  exploring?: string
}

export interface Family {
  name: string
  blurb: string
  systems: System[]
}

export const families: Family[] = [
  {
    name: 'POSIBLI platform',
    blurb: 'The platform most of my work lives in',
    systems: [
      {
        id: 'posibli',
        name: 'POSIBLI',
        kind: 'Multi-tenant business platform',
        summary: 'A multi-tenant retail and business platform for small and medium businesses in the Philippines, from checkout to the books.',
        lead: 'Point of sale, inventory, loyalty, procurement, fulfilment, invoicing and accounting as connected modules. The backend runs as nine services on MongoDB, with an optional PostgreSQL mirror for inventory.',
        parts: [
          { title: 'Point of sale', body: 'Multi-store checkout, variants, refunds by line and quantity, held tickets, fulfil-later orders, cash shifts with X/Z reports, and senior citizen and PWD discounts with VAT exemption.' },
          { title: 'Inventory', body: 'An inventory ledger with counts, adjustments and transfer orders across warehouses and locations, weighted-average costing, bills of materials, production runs and bundles. Forecasts flag stockout risk and suggest reorder quantities.' },
          { title: 'Fulfilment and job orders', body: 'Pick, pack and dispatch with bin scanning and package labels. Job orders cost materials, labour and overhead, and show the profit when a job completes.' },
          { title: 'Accounting', body: 'A posting engine turns sales, refunds, cost of goods, adjustments, receivables and payables into double-entry journal entries, with a ledger, bank reconciliation, P&L, balance sheet, cash flow and trial balance.' },
          { title: 'Loyalty and promotions', body: 'Points, campaigns, birthday rewards and redemption, plus vouchers and promotions.' },
          { title: 'Integrations', body: 'Products and inventory sync with Loyverse in both directions, with sales and refunds pushed to it. A public API with event webhooks, PayMongo online payments, and integration clients with their own keys and permissions.' },
          { title: 'Access and administration', body: 'About 300 permission keys with role- and employee-level overrides, MFA, audit logs, and a platform admin for accounts, business units, plans and themes.' },
        ],
        tech: ['TypeScript', 'Express', 'React', 'MongoDB', 'PostgreSQL', 'Prisma', 'BullMQ', 'Loyverse', 'PayMongo', 'Vitest'],
        planned: 'Bluetooth beacons for customer proximity and warehouse asset tracking, and full lot and serial tracking.',
      },
      {
        id: 'inventonet',
        name: 'InventoNet',
        kind: 'Procurement module of POSIBLI',
        summary: 'POSIBLI’s procurement module, from requisition to three-way match. My most extensive build.',
        lead: 'A purchase moves through twelve steps, each with its own approvals, records and checks. I shipped the module in seven development phases; it runs as its own backend service inside POSIBLI.',
        steps: {
          title: 'The twelve steps of a purchase',
          list: ['Requisition', 'Approval', 'RFQ', 'Supplier quotes', 'Evaluate and award', 'Purchase order', 'PO authorization', 'Receiving', 'Supplier invoice', 'Verification', 'Three-way match', 'Returns and credits'],
        },
        parts: [
          { title: 'Approvals and budgets', body: 'Amount-, role- and department-based approval rules. Department and category budgets with commitment tracking, checked at requisition submission and again at PO authorization.' },
          { title: 'Receiving that reflects reality', body: 'Partial receipts; rejected, damaged and missing quantities; batch, serial and expiry tracking; over-receipt tolerance; posting straight into inventory valuation.' },
          { title: 'Suppliers who are also customers', body: 'A supplier that is itself a POSIBLI store quotes, accepts POs, marks them dispatched and submits invoices from its own account, with cross-tenant store linking.' },
          { title: 'Supplier performance', items: ['On-time delivery, quality, responsiveness', 'Composite supplier score', 'Missing metrics handled independently — never counted as zero'] },
          { title: 'Analytics', items: ['Dashboard with KPI tiles', 'Budget summary and exceptions', 'Spend trends', '19 reports with shared filters: 17 for procurement and 2 for accounts payable'] },
          { title: 'Accounts payable', body: 'Supplier payments are recorded with their journal entries. InventoNet records payments; it doesn’t process them.' },
        ],
        tech: ['TypeScript', 'Own backend service', 'Cross-tenant linking', 'Permission keys'],
      },
      {
        id: 'invoicing',
        name: 'Invoicing and receivables',
        kind: 'Invoicing / AR',
        summary: 'Invoices, proformas, credit notes, customer credits and refunds, with totals calculated on the server.',
        lead: 'I also designed an external API so other systems can issue and track invoices. VISTAY issues every proforma, deposit and final invoice through it.',
        steps: {
          title: 'How another system connects',
          list: ['Client ID and secret', '15-minute access token', 'Scoped to stores and locations', 'Idempotent request', 'HMAC-signed webhook', 'Up to 8 retries with backoff', 'Dead-letter'],
        },
        parts: [
          { title: 'Events it sends', items: ['Invoice issued, partially paid, paid', 'Cancelled, voided, credited, refunded', 'Credit note issued', 'Payment completed or reversed', 'Refund completed'] },
        ],
        tech: ['REST APIs', 'Idempotency', 'HMAC-SHA256', 'Webhooks'],
      },
      {
        id: 'kiosk',
        name: 'POSIBLI Kiosk',
        kind: 'Point-of-sale app',
        summary: 'The checkout app, running in a browser, as an installable web app and on Android.',
        parts: [
          { title: 'Checkout', body: 'Barcode scanners, voice search through a separate speech service, held tickets, refunds, invoice payments, loyalty and shift reports.' },
          { title: 'Works offline', body: 'Sales queue up while the connection is down and sync on their own when it returns.' },
          { title: 'Printers and cash drawers', body: 'An Electron bridge drives ESC/POS receipt printers and opens the cash drawer.' },
          { title: 'Made for each store', body: 'Per-tenant themes applied at runtime, compact and large-touch phone layouts, and keyboard shortcuts for fast counters.' },
        ],
        tech: ['TypeScript', 'Vite', 'PWA', 'Capacitor', 'Electron', 'ESC/POS', 'Vitest'],
      },
    ],
  },
  {
    name: 'SynapseGo and connected services',
    blurb: 'One app for connected services',
    systems: [
      {
        id: 'synapsego',
        name: 'SynapseGo',
        kind: 'Super app',
        summary: 'One mobile app for WiFi hotspots, Prepaid Fibr, court booking, Open Play, bills and resort stays, behind one Google sign-in.',
        parts: [
          { title: 'Services', body: 'WiFi sessions on Orange hotspots, Prepaid Fibr plans, Picklebook courts and Open Play, Pay Bills, and VISTAY resort stays. The Services screen can be customized and is saved to the account.' },
          { title: 'WiFi without vouchers', body: 'On Android the app scans nearby hotspots with live signal strength, sells a timed session and signs into the captive-portal gateway itself, through a custom Kotlin module and foreground service.' },
          { title: 'Sign-in and security', body: 'Google Sign-In through Firebase, with a verified ID token on every device-auth route. A 6-digit account PIN hashed with Argon2id survives reinstalls; Face ID or fingerprint unlock keeps its secret in the device keystore; lockouts double up to 30 minutes; trusted devices can be revoked.' },
          { title: 'Picklebook in the app', body: 'Court booking through Picklebook’s public API with prices set by the server, a court pass with a check-in QR, a live Open Play queue that takes over the screen when you’re called, and facility, club and global leaderboards.' },
          { title: 'Payments', body: 'GCash and QR Ph through PayMongo in every service, with the app polling until a payment settles.' },
        ],
        tech: ['Expo', 'React Native', 'TypeScript', 'Kotlin', 'Firebase', 'Argon2', 'PayMongo', 'Express', 'MongoDB'],
        planned: 'An iOS release (so far it has had a development build), Prepaid Fibr top-up history, and a stored alert history.',
      },
      {
        id: 'picklebook',
        name: 'Picklebook',
        kind: 'Sports facilities',
        summary: 'Pickleball court booking, Open Play, tournaments and club management for facilities in the Philippines.',
        parts: [
          { title: 'Court booking', body: 'Availability, quotes, recurring and block bookings, and day/night and per-court pricing. An unpaid booking only holds the court for ten minutes, then lets it go.' },
          { title: 'Payments', body: 'GCash and QR Ph through PayMongo with signed webhooks; staff can mark cash and bank-transfer payments as paid.' },
          { title: 'Open Play engine', body: 'Sessions by skill level with capacity, check-in and a waiting list, plus a rotation engine — Challenge Court, Mixer and random — that assigns courts and balances games and rest. Team-vs-team sessions, and outside hosts can run their own paid sessions.' },
          { title: 'Tournaments', body: 'Single and double elimination and round-robin brackets, team leagues, paid entry, court calling, and a public page with live standings.' },
          { title: 'Live scoring', body: 'A link lets an umpire score one court from their phone. The venue TV shows every court and reads scores aloud the way a referee calls them. Open Play results feed facility, club and global leaderboards with achievements.' },
          { title: 'Check-in and door access', body: 'QR check-in at the front desk. With Dahua and DoLynk access control, a paid booking enrols the player and issues a door QR, and the door reports back when it opens.' },
          { title: 'Make it your club', body: 'Colours, logo, background and type, with ten ready-made palettes and a live contrast check. Owner, admin and staff roles, and an installable web app.' },
          { title: 'Security audit', body: 'A full-stack audit of authentication, JWT, RBAC, tenant isolation, payments and public APIs, fixed from critical to low and backed by Vitest and Supertest suites and Playwright end-to-end tests.' },
        ],
        tech: ['React', 'TypeScript', 'Vite', 'Express', 'Prisma', 'PostgreSQL', 'Socket.IO', 'PayMongo', 'Dahua', 'DoLynk', 'Vitest', 'Supertest', 'Playwright'],
      },
      {
        id: 'orange-portal',
        name: 'Orange Portal',
        kind: 'Connectivity',
        summary: 'Voucher WiFi and prepaid internet: pay with GCash, QR Ph or card, then connect.',
        parts: [
          { title: 'Vouchers', body: '1-, 7-, 15- and 30-day access packages that vary by location, paid with GCash, QR Ph or card, with per-voucher rate limits and fair-use throttling.' },
          { title: 'Hotspot network', body: 'A replacement for traditional Piso WiFi, built on Ruijie/Reyee gateways and access points with a WiFiDog captive portal, auth endpoints and redirection.' },
          { title: 'Prepaid Fibr', body: 'Bite-based consumption (₱1 = 1 bite) alongside subscription, unlimited and time-based packages.' },
          { title: 'For ISPs and hotspot operators', body: 'A dashboard for voucher sales, sessions, devices, peak hours and bandwidth across any number of hotspots.' },
          { title: 'Infrastructure', body: 'Domain migration, Nginx, Apache virtual hosts, server configuration, portal deployment and captive-portal routing.' },
        ],
        tech: ['Ruijie / Reyee', 'WiFiDog', 'PayMongo', 'GCash', 'QRPh', 'Nginx', 'Apache'],
      },
    ],
  },
  {
    name: 'AI and computer vision',
    blurb: 'Conversational AI and computer vision',
    systems: [
      {
        id: 'yuaskme',
        name: 'YuAskMe',
        kind: 'Conversational AI',
        summary: 'An AI assistant that answers customers from each business’s own knowledge, on Facebook Messenger and the business’s website.',
        parts: [
          { title: 'Grounded answers', body: 'Each business’s knowledge is chunked and indexed in PostgreSQL (pgvector) and Pinecone. Chunk-based retrieval runs in shadow mode next to full-knowledge answers, so its coverage can be compared before it takes over.' },
          { title: 'Channels', body: 'Facebook Messenger with staff takeover, and an embeddable website widget with five themes.' },
          { title: 'Conversations', body: 'Intent detection, replies in the customer’s own language, and handoff to a person when it’s needed.' },
          { title: 'Hospitality', body: 'Room bookings, changes and cancellations in chat, guest sessions that work as a digital concierge, and the playbooks behind VISTAY’s self-service front desk.' },
          { title: 'Knowledge quality', body: 'Entries scored from 0 to 100 for completeness and clarity, with AI-suggested rewrites.' },
          { title: 'Engagement', body: 'Broadcasts, landing pages, forms, and badges whose rewards sync to POSIBLI.' },
          { title: 'Developer platform', body: 'An MCP server with OAuth, an AI API with keys, signed webhooks, external context sync, and an agent runtime that can act inside host apps like POSIBLI and VISTAY.' },
          { title: 'Usage analytics', body: 'Tokens, cost, latency and sources, by model and by business.' },
        ],
        tech: ['Node.js', 'Socket.IO', 'Django REST', 'PostgreSQL', 'pgvector', 'Pinecone', 'OpenAI', 'MongoDB', 'Redis', 'Celery', 'React'],
        planned: 'A customer mobile app.',
      },
      {
        id: 'neuronest',
        name: 'NeuroNest',
        kind: 'Computer vision, exploratory',
        summary: 'License-plate recognition and vehicle analytics on Nx Witness.',
        steps: {
          title: 'From camera to plate',
          list: ['Network cameras', 'Nx Witness and Nx SDK', 'YOLOv8 detection (ONNX)', 'Plate OCR (ONNX)', 'Vehicle and plate association'],
        },
        parts: [
          { title: 'In the field', body: 'Explored for RPRPrime vehicle analytics in Tacurong, Sultan Kudarat, and an Nx Witness / DICT Region 12 demonstration.' },
        ],
        tech: ['YOLOv8', 'ONNX', 'OCR', 'Nx Witness', 'Nx SDK'],
        status: 'Exploratory work and a field demonstration, not a product in everyday use.',
      },
    ],
  },
  {
    name: 'Industry platforms',
    blurb: 'Built for specific industries',
    systems: [
      {
        id: 'vistay',
        name: 'VISTAY',
        kind: 'Hospitality',
        summary: 'Resort and hotel reservations, a public booking marketplace and a self-service front desk, with every invoice issued by POSIBLI.',
        lead: 'Guests search live availability and send a request that the resort confirms; a resort can also switch on pay-first booking through POSIBLI. Behind that, staff run bookings, rooms, venues and housekeeping, with YuAskMe as their assistant.',
        parts: [
          { title: 'Reservations', body: 'Room bookings and live availability, extensions, inclusive and exclusive modes, seasonal and weekend pricing, add-ons, package deals, room moves, no-show handling, and an edit log on every booking.' },
          { title: 'Resort operations', body: 'Amenities, event places with weekly opening hours, pool occupancy monitoring, multi-unit room types, housekeeping boards with tasks assigned to staff, and guest requests routed to housekeeping, maintenance or the front desk.' },
          { title: 'Guests', body: 'A public marketplace with destination search, guest accounts, “find my booking”, booking pages with house rules, and emails for confirmation, pre-arrival and checkout.' },
          { title: 'Folios and invoicing', body: 'VISTAY builds folios and statements; every proforma, deposit and final invoice is issued through POSIBLI’s invoicing.' },
          { title: 'YuAskMe inside', body: 'Guest chat for each booking; a staff assistant with 29 actions, including drafting a reservation from plain language for staff to save; and a self-service front-desk kiosk that finds bookings, verifies guests, assigns rooms, issues invoices and checks guests in.' },
          { title: 'Partners', body: 'A partner API with API keys and webhooks, and real-time notifications with web push.' },
        ],
        tech: ['Node.js', 'Express', 'MongoDB', 'Socket.IO', 'React', 'TypeScript', 'PWA', 'Playwright', 'POSIBLI invoicing', 'YuAskMe'],
        planned: 'OTA and channel-manager integration.',
      },
      {
        id: 'tally-room',
        name: 'Tally Room',
        kind: 'Education / surveys',
        summary: 'Surveys and mobile student ballots with pooled cross-section analytics.',
        parts: [
          { title: 'Groups and pooling', body: 'One study can span several class sections: responses pool by question text and type, with pooled and per-section results and lagging sections flagged.' },
          { title: 'Student ballot', body: 'Mobile-first and sign-in free — one question per screen, identity collected last, student-ID and email validation, deadline and closed-survey handling.' },
          { title: 'Analytics and AI', body: 'Response summaries, search and pagination, with optional OpenAI summaries. Everything else works without an API key.' },
          { title: 'Data maintenance', body: 'A question-ID repair utility that re-matches disconnected answers, validates mappings and backs up data, with dry-run and explicit apply modes.' },
        ],
        tech: ['REST API', 'OpenAI (optional)'],
      },
    ],
  },
]

export const systemCount = families.reduce((n, f) => n + f.systems.length, 0)

// The case studies, ordered so each one leads into the next. `role` describes my part using only
// what the system descriptions above already say.
export interface Feature {
  id: string
  capabilities: string[]
  role: string
  link: string // how it connects to the next case study
}

export const featured: Feature[] = [
  {
    id: 'posibli',
    capabilities: [
      'A checkout app that runs in a browser, as an installable web app and on Android, and keeps selling offline',
      'Inventory across warehouses with weighted-average costing, bills of materials and reorder forecasts',
      'Procurement, fulfilment, invoicing and double-entry accounting as modules that share the same data',
      'Two-way Loyverse sync, a public API with webhooks, and PayMongo online payments',
    ],
    role: 'I built the platform and the integrations between its modules, including about 300 permission keys with role- and employee-level overrides.',
    link: 'Its invoicing is reused by VISTAY.',
  },
  {
    id: 'vistay',
    capabilities: [
      'A public marketplace where guests search live availability and send a booking request',
      'Room bookings, extensions, package deals, housekeeping boards, pool occupancy and venue hours',
      'Every proforma, deposit and final invoice issued through POSIBLI’s invoicing',
      'A self-service front desk run by YuAskMe: find the booking, verify the guest, assign a room, check in',
    ],
    role: 'I built the reservation and resort operations and connected them to POSIBLI invoicing and YuAskMe instead of rebuilding either.',
    link: 'Its guest chat runs on YuAskMe.',
  },
  {
    id: 'yuaskme',
    capabilities: [
      'Answers grounded in each business’s knowledge, indexed with pgvector and Pinecone',
      'Facebook Messenger with staff takeover, and an embeddable website widget',
      'Room bookings in chat, guest concierge sessions, and the playbooks behind VISTAY’s front desk',
      'An MCP server, an AI API, signed webhooks, and an agent that can act inside POSIBLI and VISTAY',
    ],
    role: 'I built the retrieval-grounded chat and the agent runtime that lets it work inside POSIBLI and VISTAY.',
    link: '',
  },
  {
    id: 'picklebook',
    capabilities: [
      'Court booking with GCash and QR Ph; an unpaid booking only holds the court for ten minutes',
      'An Open Play rotation engine: Challenge Court, Mixer and random rotation with game and rest balancing',
      'Tournaments with brackets and team leagues, live umpire scoring and scores read aloud on the venue TV',
      'QR check-in, with Dahua and DoLynk door access that opens for paid bookings',
    ],
    role: 'I built the platform, then audited it like an attacker: authentication, JWT, RBAC, tenant isolation, payments and public APIs, backed by Vitest and Supertest regression suites.',
    link: 'It is one of the services inside SynapseGo.',
  },
  {
    id: 'synapsego',
    capabilities: [
      'WiFi sessions on Orange hotspots, Prepaid Fibr, Picklebook courts and Open Play, Pay Bills and VISTAY stays',
      'On Android, the app finds nearby hotspots and signs into the captive portal itself',
      'Google sign-in, an Argon2id-hashed account PIN, and Face ID or fingerprint unlock per device',
      'GCash and QR Ph payments through PayMongo in every service, confirmed in the app as they settle',
    ],
    role: 'I built the mobile app with Expo and React Native, its Kotlin WiFi module, and its PIN and biometric security.',
    link: '',
  },
]

// "What I do": how the systems relate, with the names linking into the archive.
export const ecosystem = [
  {
    title: 'A platform at the center',
    body: [
      ['POSIBLI', 'posibli'],
      ' runs point of sale, inventory, loyalty and ',
      ['invoicing', 'invoicing'],
      ' for small and medium businesses, with ',
      ['InventoNet', 'inventonet'],
      ' handling procurement inside it.',
    ],
  },
  {
    title: 'Platforms for specific industries',
    body: [
      ['VISTAY', 'vistay'],
      ' for resorts and hotels, ',
      ['Picklebook', 'picklebook'],
      ' for sports facilities and ',
      ['Tally Room', 'tally-room'],
      ' for schools. VISTAY’s folios run on POSIBLI invoicing.',
    ],
  },
  {
    title: 'Mobile, connectivity and AI',
    body: [
      ['SynapseGo', 'synapsego'],
      ' brings Picklebook, ',
      ['Orange Portal', 'orange-portal'],
      ' WiFi, bills and resort stays into one app. ',
      ['YuAskMe', 'yuaskme'],
      ' answers customers from each business’s own knowledge and runs VISTAY’s front desk, and ',
      ['NeuroNest', 'neuronest'],
      ' explores plate recognition.',
    ],
  },
] as { title: string; body: (string | [string, string])[] }[]

export const tools = [
  { group: 'Backend and data', items: ['Node.js', 'Express', 'TypeScript', 'Django REST', 'Socket.IO', 'PostgreSQL', 'MongoDB', 'Prisma', 'Redis', 'BullMQ'] },
  { group: 'Frontend and mobile', items: ['React', 'TypeScript', 'Vite', 'Tailwind', 'PWAs', 'React Native', 'Expo', 'Kotlin', 'Capacitor', 'Electron'] },
  { group: 'AI and computer vision', items: ['RAG', 'pgvector', 'Pinecone', 'OpenAI', 'MCP', 'Whisper', 'YOLOv8', 'ONNX', 'OCR'] },
  { group: 'Infrastructure and DevOps', items: ['Linux', 'Nginx', 'Apache', 'PM2', 'Celery', 'n8n', 'Captive-portal routing'] },
  { group: 'Integrations', items: ['Loyverse', 'PayMongo', 'GCash', 'QRPh', 'Firebase', 'Dahua', 'DoLynk', 'Nx Witness', 'Ruijie / Reyee'] },
  { group: 'Security and testing', items: ['JWT', 'RBAC', 'Tenant isolation', 'Argon2', 'Webhook signatures', 'Idempotency', 'Vitest', 'Supertest', 'Playwright'] },
]
