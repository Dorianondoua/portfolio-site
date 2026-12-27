/* ──────────────────────────────────────────────
   Central FR/EN translation dictionary.
   `en` defines the shape; `fr` must match it.
   Only human-readable copy lives here — icons,
   colors, hrefs and tech-name lists stay in the
   components.
─────────────────────────────────────────────── */

const en = {
  nav: {
    links: {
      about: "About",
      stack: "Stack",
      workflow: "Workflow",
      projects: "Projects",
      services: "Services",
      contact: "Contact",
    },
    cta: "Hire Me",
  },

  hero: {
    badge: "Available for freelance missions",
    role: "Full-Stack Developer — React, Next.js & Spring Boot",
    tagline:
      "I build modern, fast, and premium web applications. From React frontend to Spring Boot backend, with a UI that converts.",
    ctaProjects: "View my projects",
    ctaContact: "Contact me",
    scroll: "Scroll",
    stats: [
      { value: "5+", label: "Projects delivered" },
      { value: "React", label: "/ Next.js" },
      { value: "Spring Boot", label: "Backend" },
      { value: "API", label: "JWT-secured" },
    ],
  },

  about: {
    eyebrow: "About",
    heading: "Developer passionate about interfaces that make a difference.",
    p1: "I'm **Dorian Ondoua**, a full-stack developer specializing in building modern web applications with React, Next.js, and Spring Boot.",
    p2: "My strength? Combining **premium UI** that captures attention with a **robust backend architecture**. Every project I deliver is designed to perform, scale, and impress.",
    p3: "Passionate about SaaS, medical dashboards, and business applications, I always aim for that balance between beautiful and functional.",
    available: "Available for new projects",
    highlights: [
      {
        title: "Premium UI",
        desc: "Interfaces that captivate and convert, inspired by the best Awwwards standards.",
      },
      {
        title: "Full-Stack",
        desc: "From React components to the Spring Boot API, I manage the entire application stack.",
      },
      {
        title: "SaaS & Dashboards",
        desc: "Business dashboards, subscriptions, multi-tenant management — my domain of expertise.",
      },
      {
        title: "Secure APIs",
        desc: "JWT authentication, roles, permissions — security built in from the ground up.",
      },
    ],
  },

  stack: {
    eyebrow: "Technical Stack",
    heading: "Tools I Master",
    // aligned by index with the categories array in the component
    categories: ["Frontend", "Backend", "Database", "Tools"],
  },

  services: {
    eyebrow: "Services",
    heading: "What I can build for you",
    intro: "Each service is designed to deliver maximum value, quickly and cleanly.",
    cta: "Let's talk about your project",
    items: [
      {
        title: "Web Development",
        desc: "Modern, performant, SEO-optimized websites and web apps. From premium landing pages to complex projects.",
        features: ["React / Next.js", "Responsive & mobile-first", "Optimized performance", "Technical SEO"],
      },
      {
        title: "SaaS Development",
        desc: "Full dashboards, multi-role authentication, subscriptions, team management. Turnkey business applications.",
        features: ["Advanced dashboard", "JWT Auth / roles", "Secure REST API", "Multi-tenant ready"],
      },
      {
        title: "UI/UX Integration",
        desc: "Figma mockup to pixel-perfect interfaces with Framer Motion animations. Awwwards-level quality.",
        features: ["Pixel-perfect Figma", "Advanced animations", "Design system", "Framer Motion"],
      },
      {
        title: "Backend & APIs",
        desc: "Robust REST APIs with Spring Boot, database management, JWT security, Swagger documentation.",
        features: ["Spring Boot / Java", "PostgreSQL / MySQL", "JWT Authentication", "Documented API"],
      },
    ],
  },

  workflow: {
    eyebrow: "Workflow",
    heading: "My Development Process",
    intro: "A streamlined workflow combining strategy, design, engineering and long-term support.",
    stepsTitle: "Development Steps",
    toolsTitle: "Tools I Use",
    steps: [
      {
        title: "Discovery & Strategy",
        desc: "Understanding your business goals, defining project scope, and aligning expectations to establish a clear roadmap.",
      },
      {
        title: "Design & Prototyping",
        desc: "Creating wireframes, user journeys, and high-fidelity UI mockups that ensure an intuitive, conversion-focused experience.",
      },
      {
        title: "Development & Testing",
        desc: "Building scalable solutions with modern technologies and performing thorough QA testing to guarantee stability.",
      },
      {
        title: "Launch & Support",
        desc: "Deploying the project, monitoring performance, and providing continuous updates and improvements post-launch.",
      },
    ],
    // aligned by index with toolGroups in the component
    toolGroupLabels: ["Frontend", "Backend", "Database & Tools"],
    deliverEyebrow: "What I Deliver",
    deliverIntro: "Results-driven solutions tailored to your specific needs.",
    deliverables: [
      {
        title: "Web Development",
        desc: "Performant, SEO-optimized websites built with modern development practices.",
        features: ["SEO optimized", "High PageSpeed score", "Responsive design", "Secure & fast", "Scalable architecture"],
      },
      {
        title: "UI/UX Design",
        desc: "User-centered design that improves usability, engagement, and conversions.",
        features: ["Wireframes", "Prototypes", "User journeys", "Design systems", "Usability improvements"],
      },
      {
        title: "SaaS Development",
        desc: "End-to-end SaaS product development, from concept to a fully functional platform.",
        features: ["User authentication", "Admin dashboards", "API integrations", "Real-time features", "Cloud deployment"],
      },
    ],
    ctaEyebrow: "Ready to start?",
    ctaHeading: "Ready to transform your business?",
    ctaText:
      "Claim your free 30-minute strategy call and discover how my proven approach can help you outperform competitors and generate measurable growth.",
    ctaButton: "Book your free strategy call",
    ctaNote: "Limited availability · No obligation · 100% confidential",
  },

  projects: {
    eyebrow: "Projects",
    heading: "What I've built",
    intro:
      'Click "View case study" on any project to explore the full process — from problem to production.',
    ui: {
      caseStudy: "Case Study",
      overview: "Overview",
      challenge: "The Challenge",
      goals: "Project Goals",
      process: "Process",
      results: "Results",
      techStack: "Tech Stack",
      visitWebsite: "Visit website",
      viewGithub: "View on GitHub",
      viewCaseStudy: "View case study",
      interested: "Interested in a project like this?",
      startProject: "Start your project →",
      closeAria: "Close case study",
      frontendOnly: "Frontend only · no business logic",
    },
    items: {
      healthcare: {
        label: "Healthcare",
        tagline: "Take back control of your health.",
        description:
          "HealthSOD brings your consultations, lab results, and doctors together in a single app. A full-stack platform (React + Spring Boot) deployed in production — 10K+ patients, 500+ doctors.",
        metrics: ["Live in production", "10K+ patients", "500+ doctors"],
        overview:
          "HealthSOD is a connected health platform that centralizes consultations, medical analyses, and doctor appointments into a single intuitive application. Built solo from architecture to deployment, it is now live in production with thousands of active users.",
        challenge:
          "Patients in Cameroon and across Africa struggle to manage their health data — appointments scattered, lab results lost, no direct connection with their doctors. HealthSOD was built to unify everything in one place, with real-time data, a clean UX, and bulletproof security.",
        goals: [
          "Build an intuitive health app for patients, doctors and admins",
          "Centralize appointments, symptoms and medical history",
          "Implement real-time health data tracking (BPM, steps, sleep)",
          "Secure all medical data with JWT multi-role authentication",
          "Achieve a 4.9★ app rating through premium UX design",
          "Deploy to production and scale to 10 000+ active users",
        ],
        process: [
          {
            title: "Product Architecture",
            desc: "Defined 3 user roles (patient, doctor, admin), data models and API contracts. Designed the PostgreSQL schema optimized for medical records at scale.",
          },
          {
            title: "UI/UX Design",
            desc: "Designed a clean, consumer-grade health interface — intuitive dashboards, appointment cards, symptom charts — prioritizing clarity over complexity.",
          },
          {
            title: "Frontend — React + Tailwind",
            desc: "Built the full interface with React and Tailwind. Protected routes, real-time health data widgets, appointment scheduling, and animated dashboards.",
          },
          {
            title: "Backend API — Spring Boot",
            desc: "Developed a secure REST API with Spring Boot. Complete CRUD for patients, appointments and records, JWT middleware, and Spring Security for role-based access.",
          },
          {
            title: "Authentication & Security",
            desc: "JWT multi-role auth with Spring Security. Complete data isolation between patients, doctors and admins. Zero critical vulnerabilities in production.",
          },
          {
            title: "Production Deployment",
            desc: "Deployed on Vercel (frontend) with optimized PostgreSQL backend. SSL, CORS, and environment-based secrets configured. Stable with 10K+ active users.",
          },
        ],
        results: [
          "Live in production at healthsod.vercel.app",
          "10 000+ patients and 500+ doctors onboarded",
          "4.9★ rating on App Store",
          "Delivered solo in 4 weeks from concept to production",
          "Zero critical security incidents since launch",
        ],
      },
      sira: {
        label: "Magazine",
        tagline: "Digital impact magazine for Africa",
        description:
          "A premium editorial platform built with Next.js 14, Framer Motion, and a custom CMS — designed to amplify humanitarian projects and social entrepreneurs across Africa.",
        metrics: ["6 weeks", "Solo dev", "CMS dashboard"],
        overview:
          "SIRA Magazine is a premium editorial platform that amplifies the voices of humanitarian projects, social entrepreneurs, and high-impact initiatives across Africa. Built with Next.js 14 and an Awwwards-level design system, it combines magazine-quality storytelling with modern web performance.",
        challenge:
          "High-impact projects in Africa remain invisible — buried in generalist platforms that don't tell their stories properly. SIRA needed a platform that felt as premium as the stories it tells, with a CMS simple enough for non-technical editors, and performance good enough to reach readers on slow connections.",
        goals: [
          "Design an Awwwards-level editorial interface that commands attention",
          "Build a CMS dashboard for non-technical editors",
          "Achieve Lighthouse 95+ performance score",
          "Implement advanced scroll animations that enhance storytelling",
          "Create a fully responsive design optimized for mobile readers",
          "Build a scalable content architecture for future growth",
        ],
        process: [
          {
            title: "Editorial Concept",
            desc: "Defined the content architecture, section hierarchy, and narrative flow. Researched premium magazine sites and created a moodboard aligned with African visual identity.",
          },
          {
            title: "Design System",
            desc: "Created a complete design system in Figma — typography scale, color tokens, component library, and editorial grid. Inspired by NYT, The Atlantic, and Awwwards winners.",
          },
          {
            title: "Frontend — Next.js + TypeScript",
            desc: "Built with Next.js 14 App Router, TypeScript, and Tailwind. Implemented SSG for performance, dynamic routing for articles, and custom image optimization.",
          },
          {
            title: "Animation System",
            desc: "Designed a comprehensive animation system with Framer Motion — scroll-triggered reveals, parallax layers, stagger effects, and smooth page transitions.",
          },
          {
            title: "CMS & Content",
            desc: "Built a lightweight CMS dashboard allowing editors to publish articles, manage categories, upload media, and preview content in real time — no coding required.",
          },
          {
            title: "SEO & Deployment",
            desc: "Optimized for technical SEO with structured data, Open Graph, and SSR. Deployed on Vercel with edge caching. Achieved 95+ Lighthouse across all categories.",
          },
        ],
        results: [
          "Awwwards-level design quality validated by the community",
          "Lighthouse 95+ across Performance, SEO, and Accessibility",
          "Advanced animations that genuinely enhance storytelling",
          "CMS enabling non-technical editors to publish independently",
          "Delivered in 6 weeks as a solo full-stack developer",
        ],
        testimonial: {
          text: "The platform exceeded our expectations. The design is stunning, the performance is incredible, and the CMS is so intuitive our editors adopted it immediately. Dorian handled everything from architecture to deployment with flawless precision.",
          author: "SIRA Magazine Editorial Team",
        },
      },
      wealthflow: {
        label: "Fintech",
        tagline: "Your money, finally under control.",
        description:
          "WealthFlow brings your income, expenses, and savings goals together in a crystal-clear dashboard. A full-stack personal budget web app — transaction tracking, monthly budgets, charts, and CSV export.",
        metrics: ["Live in production", "Budgets & goals", "CSV export"],
        overview:
          "WealthFlow is a full-stack personal finance application that brings income, expenses, and savings goals together in a crystal-clear dashboard. It lets users track every transaction by category, set monthly budgets, define savings goals, and visualize where every euro goes — without spreadsheets or hassle.",
        challenge:
          "Most people lose track of their money across scattered spreadsheets and banking apps that never tell the full story. WealthFlow was built to unify income, expenses, and savings into a single clear view — with real-time charts, category budgets, overspend alerts, and goal tracking that actually motivate better financial habits.",
        goals: [
          "Centralize income, expenses and savings goals in one dashboard",
          "Track transactions by category with clear visual breakdowns",
          "Set monthly category budgets with overspend alerts",
          "Define savings goals and track their progress over time",
          "Surface insights through bar, donut and balance-evolution charts",
          "Let users export their full financial data to CSV",
        ],
        process: [
          {
            title: "Product Architecture",
            desc: "Modeled transactions, categories, budgets, savings goals and notifications. Designed the data schema around monthly aggregation for fast budget and balance computations.",
          },
          {
            title: "UI/UX Design",
            desc: "Designed a crystal-clear finance dashboard — income vs expenses, category breakdowns, and goal progress — prioritizing legibility so users instantly see where every euro goes.",
          },
          {
            title: "Data Visualization",
            desc: "Built bar charts (income vs expenses), a donut chart for category distribution, and a balance-evolution line chart — turning raw transactions into actionable insight.",
          },
          {
            title: "Budgets & Goals Engine",
            desc: "Implemented monthly category budgets with overspend detection, and savings goals with live progress tracking — the core logic that drives the app's value.",
          },
          {
            title: "Notifications & Export",
            desc: "Added in-app notifications (budget exceeded, goal reached) and a one-click CSV export so users keep full ownership of their financial data.",
          },
          {
            title: "Production Deployment",
            desc: "Deployed on Vercel with environment-based secrets, SSL and optimized builds. Stable and live for daily personal-finance tracking.",
          },
        ],
        results: [
          "Live in production at controle-money.vercel.app",
          "Unified dashboard for income, expenses and savings goals",
          "Monthly budgets with real-time overspend alerts",
          "Bar, donut and balance-evolution charts for instant insight",
          "Savings-goal tracking and one-click CSV export",
        ],
      },
      siccam: {
        label: "Agri-export",
        tagline: "Cameroon's finest produce, delivered on schedule.",
        description:
          "A premium website for SICCAM SARL, a Cameroonian agricultural exporter of cocoa, coffee, soybeans, and Penja white pepper. It highlights traceability, lot quality control, and exports from Douala and Kribi.",
        metrics: ["4 export sectors", "15 ports served", "Reply within 24h"],
        overview:
          "SICCAM SARL is a corporate showcase website for a Cameroonian agricultural exporter. It presents cocoa, coffee, soybeans, and Penja white pepper, alongside the company's quality standards, logistics process, and quotation request flow.",
        challenge:
          "The platform had to communicate the reliability of an export partner through direct sourcing, lot traceability, documented quality control, and logistics coordination to international destinations.",
        goals: [
          "Present the agricultural export offer with a clear, premium visual identity",
          "Highlight the origins and specifications of the four product sectors",
          "Make the end-to-end process—from producer to vessel—easy to understand",
          "Build confidence through traceability, certificates, and quality controls",
          "Showcase export destinations, transit times, and available Incoterms",
          "Make it simple for buyers to request a quote and product samples",
        ],
        process: [
          { title: "Content strategy", desc: "Structured the site around activities, products, expertise, export process, destinations, and quote requests." },
          { title: "Visual direction", desc: "Created an agricultural identity using natural tones, product imagery, and confident typography." },
          { title: "Product catalogue", desc: "Designed clear product sections with origin and quality specifications for each export sector." },
          { title: "Traceability journey", desc: "Made the six stages—from producers to shipment—clear and easy to follow." },
          { title: "Conversion flow", desc: "Integrated calls to action and a quotation form for products, volumes, and destinations." },
          { title: "Deployment", desc: "Published the responsive website on Vercel for fast access across desktop and mobile." },
        ],
        results: [
          "Live at siccam-sarl.vercel.app",
          "Four agricultural export sectors clearly presented",
          "Six-step traceability and logistics process",
          "Export capabilities covering 15 ports from Douala and Kribi",
          "Quote request flow designed around a 24-hour response commitment",
        ],
      },
      cream: {
        label: "Creative showcase",
        tagline: "A playful, immersive ice cream experience.",
        description:
          "Cream is a visual frontend concept for an artisanal ice cream brand. It showcases an engaging interface, smooth interactions, and a strong visual identity without business logic or a backend.",
        metrics: ["Frontend only", "Responsive design", "Interactive UI"],
        overview:
          "Projet Cream is a polished frontend showcase built around a fictional artisanal ice cream brand. The work focuses on visual storytelling, product presentation, and a refined browsing experience.",
        challenge:
          "Create a memorable e-commerce-inspired experience through interface design and motion alone, while keeping the project intentionally free of business logic, data persistence, payments, and backend services.",
        goals: [
          "Create a distinctive and appetizing visual identity",
          "Build a responsive browsing experience across screen sizes",
          "Use motion and interaction to make product discovery engaging",
          "Present flavours, portions, and calls to action clearly",
          "Demonstrate frontend craftsmanship without a backend",
        ],
        process: [
          { title: "Visual direction", desc: "Established the cheerful palette, rounded shapes, bold typography, and product-led composition." },
          { title: "Interface design", desc: "Designed the navigation, hero, flavour cards, controls, and calls to action as one cohesive experience." },
          { title: "Responsive frontend", desc: "Built a fluid interface that adapts the composition and interactions for desktop and mobile." },
          { title: "Interaction polish", desc: "Added transitions and micro-interactions to make exploration feel smooth and playful." },
        ],
        results: [
          "Live frontend demonstration at cream-projet.vercel.app",
          "Responsive, product-focused visual experience",
          "No backend, payment flow, or business logic included",
        ],
      },
      pullsod: {
        label: "E-commerce",
        tagline: "Confidence, wrapped in warmth.",
        description:
          "Jacket Masters is a fashion e-commerce storefront for a puffer jacket brand, with a filterable catalogue, product pages with size and colour selection, a shopping bag, and a wishlist.",
        metrics: ["12-piece catalogue", "5 categories", "4 colourways"],
        overview:
          "Jacket Masters is an online store for a puffer jacket brand that treats outerwear as a style statement. The storefront presents a 12-piece collection of cropped puffers, long coats, hooded puffers, vests, and accessories in four colourways, built for style-conscious shoppers across Europe.",
        challenge:
          "The store had to feel as premium as a fashion label while staying easy to shop: let customers browse by category or colour, show technical details such as fill power, materials, and weight, and lead them from discovery to the bag with as little friction as possible.",
        goals: [
          "Create a fashion-forward visual identity around the brand promise",
          "Organise the catalogue by category and colourway with shareable filters",
          "Present product details, sizes, and technical specs clearly",
          "Build a smooth shopping flow with bag and wishlist",
          "Build trust with reviews, fast shipping, and free returns",
        ],
        process: [
          { title: "Brand direction", desc: "Defined the visual tone, typography, and editorial photography layout around the tagline \"Confidence, wrapped in warmth.\"" },
          { title: "Catalogue architecture", desc: "Structured 12 products into five categories with slug-based product pages and query-parameter filters by category and colour." },
          { title: "Product experience", desc: "Designed product pages with colour and size selection, pricing and discounts, and specs such as 650 fill-power down and recycled nylon." },
          { title: "Shopping flow", desc: "Built the shopping bag, wishlist, and newsletter signup to support the path from discovery to purchase." },
          { title: "Performance & deployment", desc: "Used Next.js image optimisation for fast-loading product visuals and deployed the store on Vercel." },
        ],
        results: [
          "Live on pullsod.vercel.app",
          "12-piece collection in five categories and four colourways",
          "Category and colour filtering with shareable URLs",
          "Bag, wishlist, and reviews built into the shopping experience",
        ],
      },
      watche3: {
        label: "Product showcase",
        tagline: "Luxury meets precision.",
        description:
          "Watch Pro E-3 is a premium landing page for an analogue watch brand, with a bold typographic hero, a video gallery, a catalogue of four watch series, and an offers newsletter.",
        metrics: ["4 watch series", "Video gallery", "Responsive design"],
        overview:
          "Watch Pro E-3 is a single-page showcase for a fictional analogue watch line. It combines oversized typography, product renders, and editorial photography to present the Precision, Elegance, Explorer, and Fusion series.",
        challenge:
          "Convey the craftsmanship and precision of a luxury timepiece on screen alone: an impactful first impression, a clear presentation of each series and its specs, and a smooth scroll-driven experience, all without a backend.",
        goals: [
          "Create a bold, premium visual identity around the product",
          "Make the hero memorable with large typography and a floating product render",
          "Present the four watch series and their specs (sapphire crystal, 41–43 mm cases)",
          "Showcase the collection through a video gallery and lifestyle imagery",
          "Drive engagement with catalogue, order, and newsletter calls to action",
        ],
        process: [
          { title: "Art direction", desc: "Defined a high-contrast black, white, and signature orange palette with an oversized geometric display typeface." },
          { title: "Hero & storytelling", desc: "Built a hero around the \"Pro E-3\" wordmark and product render, followed by a scroll-led narrative across gallery, products, and collection." },
          { title: "Gallery & catalogue", desc: "Designed a video gallery with themed thumbnails and a product carousel for the four series." },
          { title: "Responsive frontend", desc: "Built the page with Next.js and optimised WebP images, adapting the layout for desktop and mobile." },
          { title: "Deployment", desc: "Deployed the site on Vercel for fast global delivery." },
        ],
        results: [
          "Live on watch-e3.vercel.app",
          "Four watch series presented in a product carousel",
          "Video gallery and editorial \"Timeless collection\" section",
          "Frontend-only showcase: no backend, payment flow, or business logic",
        ],
      },
      duophone: {
        label: "3D product concept",
        tagline: "Opens like a book. Closes like an iPhone.",
        description:
          "iPhone Duo is an interactive landing page concept for a foldable iPhone, with a draggable 3D device that unfolds on scroll, GSAP-driven storytelling across 12 chapters, tech specs, pricing, and an FAQ.",
        metrics: ["Interactive 3D model", "12 scroll chapters", "Motion-safe mode"],
        overview:
          "iPhone Duo is an unofficial design concept: an Apple-style product page for an imagined book-style foldable iPhone. I rebuilt it in Next.js from Sergei Chyrkov's original concept and tutorial, combining a real-time Three.js device, scroll-linked GSAP animation, and a product video rendered with Remotion.",
        challenge:
          "Recreate the polish of a flagship product launch in the browser: a 3D phone that rotates and unfolds smoothly as you scroll, a long narrative page that stays fluid on every device, and animations that respect users who prefer reduced motion.",
        goals: [
          "Make the fold the hero, with a 3D device you can drag to rotate and scroll to unfold",
          "Tell the product story in 12 chapters, from display and design to cameras, chip, and battery",
          "Keep scroll-driven animation smooth while a WebGL scene is running",
          "Add a full tech specs table, pricing with availability, and an FAQ",
          "Respect accessibility with a motion toggle and a skip-to-content link",
        ],
        process: [
          { title: "3D scene", desc: "Set up the foldable device in Three.js with drag-to-rotate controls and a fold animation bound to scroll progress." },
          { title: "Scroll storytelling", desc: "Choreographed the 12 chapters with GSAP ScrollTrigger: reveals, pinned sections, and the unfold sequence." },
          { title: "Product video", desc: "Produced the \"In motion\" product film in code with Remotion, so it stays consistent with the page's art direction." },
          { title: "Content & accessibility", desc: "Built the specs, pricing, timeline, and FAQ sections, plus a motion toggle and a skip link." },
          { title: "Deployment", desc: "Optimised WebP assets and deployed the site on Vercel." },
        ],
        results: [
          "Live on duo-phone-sod.vercel.app",
          "Real-time 3D device that rotates and unfolds as you scroll",
          "Long-form product page with specs, pricing, and FAQ",
          "Unofficial concept, not affiliated with Apple; original design by Sergei Chyrkov",
        ],
      },
    },
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let's work together",
    intro: "Available for freelance missions, SaaS projects, or any interesting collaboration.",
    bookTitle: "Book a Call",
    bookDesc: "30 min — let's discuss your project",
    availableTitle: "Available now",
    availableDesc: "Reply within 24h · Based in Cameroon · Remote work available",
    whatsappValue: "Discuss your project",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "your@email.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Your project in a few words",
      messageLabel: "Message",
      messagePlaceholder: "Describe your project, your needs, your budget...",
      sending: "Sending...",
      send: "Send message",
      success: "Message sent! I'll get back to you within 24h.",
      error: "Something went wrong. Please try again or contact me directly.",
      projectTypeLabel: "What kind of project?",
      projectTypes: ["SaaS", "Showcase website", "E-commerce", "Dashboard", "API / Backend", "Other"],
    },
  },

  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with React · TypeScript · Tailwind · Framer Motion",
    backToTop: "Back to top",
  },

  fx: {
    cursorView: "View",
    whatsapp: "Chat on WhatsApp",
    loading: "Loading",
  },
};

export type Dict = typeof en;

const fr: Dict = {
  nav: {
    links: {
      about: "À propos",
      stack: "Stack",
      workflow: "Méthode",
      projects: "Projets",
      services: "Services",
      contact: "Contact",
    },
    cta: "Recrutez-moi",
  },

  hero: {
    badge: "Disponible pour des missions freelance",
    role: "Développeur Full-Stack — React, Next.js & Spring Boot",
    tagline:
      "Je conçois des applications web modernes, rapides et premium. Du frontend React au backend Spring Boot, avec une UI qui convertit.",
    ctaProjects: "Voir mes projets",
    ctaContact: "Me contacter",
    scroll: "Défiler",
    stats: [
      { value: "5+", label: "Projets livrés" },
      { value: "React", label: "/ Next.js" },
      { value: "Spring Boot", label: "Backend" },
      { value: "API", label: "Sécurisée JWT" },
    ],
  },

  about: {
    eyebrow: "À propos",
    heading: "Développeur passionné par les interfaces qui font la différence.",
    p1: "Je suis **Dorian Ondoua**, développeur full-stack spécialisé dans la création d'applications web modernes avec React, Next.js et Spring Boot.",
    p2: "Ma force ? Combiner une **UI premium** qui capte l'attention avec une **architecture backend robuste**. Chaque projet que je livre est conçu pour performer, monter en charge et impressionner.",
    p3: "Passionné par le SaaS, les dashboards médicaux et les applications métier, je vise toujours cet équilibre entre le beau et le fonctionnel.",
    available: "Disponible pour de nouveaux projets",
    highlights: [
      {
        title: "UI premium",
        desc: "Des interfaces qui captivent et convertissent, inspirées des meilleurs standards Awwwards.",
      },
      {
        title: "Full-Stack",
        desc: "Des composants React à l'API Spring Boot, je gère toute la stack applicative.",
      },
      {
        title: "SaaS & Dashboards",
        desc: "Dashboards métier, abonnements, gestion multi-tenant — mon domaine d'expertise.",
      },
      {
        title: "API sécurisées",
        desc: "Authentification JWT, rôles, permissions — la sécurité intégrée dès le départ.",
      },
    ],
  },

  stack: {
    eyebrow: "Stack technique",
    heading: "Les outils que je maîtrise",
    categories: ["Frontend", "Backend", "Base de données", "Outils"],
  },

  services: {
    eyebrow: "Services",
    heading: "Ce que je peux construire pour vous",
    intro: "Chaque service est pensé pour offrir un maximum de valeur, rapidement et proprement.",
    cta: "Parlons de votre projet",
    items: [
      {
        title: "Développement Web",
        desc: "Sites et applications web modernes, performants et optimisés SEO. De la landing page premium aux projets complexes.",
        features: ["React / Next.js", "Responsive & mobile-first", "Performance optimisée", "SEO technique"],
      },
      {
        title: "Développement SaaS",
        desc: "Dashboards complets, authentification multi-rôles, abonnements, gestion d'équipe. Applications métier clé en main.",
        features: ["Dashboard avancé", "Auth JWT / rôles", "API REST sécurisée", "Prêt pour le multi-tenant"],
      },
      {
        title: "Intégration UI/UX",
        desc: "De la maquette Figma aux interfaces pixel-perfect avec animations Framer Motion. Qualité niveau Awwwards.",
        features: ["Figma pixel-perfect", "Animations avancées", "Design system", "Framer Motion"],
      },
      {
        title: "Backend & API",
        desc: "API REST robustes avec Spring Boot, gestion de base de données, sécurité JWT, documentation Swagger.",
        features: ["Spring Boot / Java", "PostgreSQL / MySQL", "Authentification JWT", "API documentée"],
      },
    ],
  },

  workflow: {
    eyebrow: "Méthode",
    heading: "Mon processus de développement",
    intro: "Un workflow fluide qui combine stratégie, design, ingénierie et accompagnement sur le long terme.",
    stepsTitle: "Étapes de développement",
    toolsTitle: "Les outils que j'utilise",
    steps: [
      {
        title: "Découverte & Stratégie",
        desc: "Comprendre vos objectifs métier, définir le périmètre du projet et aligner les attentes pour établir une feuille de route claire.",
      },
      {
        title: "Design & Prototypage",
        desc: "Création de wireframes, de parcours utilisateurs et de maquettes UI haute fidélité garantissant une expérience intuitive et orientée conversion.",
      },
      {
        title: "Développement & Tests",
        desc: "Construction de solutions évolutives avec des technologies modernes et tests QA approfondis pour garantir la stabilité.",
      },
      {
        title: "Lancement & Support",
        desc: "Déploiement du projet, suivi des performances et mises à jour et améliorations continues après le lancement.",
      },
    ],
    toolGroupLabels: ["Frontend", "Backend", "Base de données & Outils"],
    deliverEyebrow: "Ce que je livre",
    deliverIntro: "Des solutions orientées résultats, adaptées à vos besoins spécifiques.",
    deliverables: [
      {
        title: "Développement Web",
        desc: "Des sites performants et optimisés SEO, construits avec des pratiques de développement modernes.",
        features: ["Optimisé SEO", "Score PageSpeed élevé", "Design responsive", "Sécurisé & rapide", "Architecture évolutive"],
      },
      {
        title: "Design UI/UX",
        desc: "Un design centré utilisateur qui améliore l'ergonomie, l'engagement et les conversions.",
        features: ["Wireframes", "Prototypes", "Parcours utilisateurs", "Design systems", "Améliorations d'ergonomie"],
      },
      {
        title: "Développement SaaS",
        desc: "Développement de produit SaaS de bout en bout, du concept à une plateforme pleinement fonctionnelle.",
        features: ["Authentification utilisateur", "Dashboards admin", "Intégrations API", "Fonctionnalités temps réel", "Déploiement cloud"],
      },
    ],
    ctaEyebrow: "Prêt à démarrer ?",
    ctaHeading: "Prêt à transformer votre activité ?",
    ctaText:
      "Réservez votre appel stratégique gratuit de 30 minutes et découvrez comment mon approche éprouvée peut vous aider à surpasser vos concurrents et générer une croissance mesurable.",
    ctaButton: "Réserver mon appel stratégique gratuit",
    ctaNote: "Disponibilités limitées · Sans engagement · 100% confidentiel",
  },

  projects: {
    eyebrow: "Projets",
    heading: "Ce que j'ai construit",
    intro:
      'Cliquez sur « Voir l\'étude de cas » sur un projet pour explorer tout le processus — du problème à la production.',
    ui: {
      caseStudy: "Étude de cas",
      overview: "Aperçu",
      challenge: "Le défi",
      goals: "Objectifs du projet",
      process: "Processus",
      results: "Résultats",
      techStack: "Stack technique",
      visitWebsite: "Visiter le site",
      viewGithub: "Voir sur GitHub",
      viewCaseStudy: "Voir l'étude de cas",
      interested: "Intéressé par un projet de ce type ?",
      startProject: "Démarrer votre projet →",
      closeAria: "Fermer l'étude de cas",
      frontendOnly: "Frontend uniquement · sans logique métier",
    },
    items: {
      healthcare: {
        label: "Santé",
        tagline: "Reprenez le contrôle de votre santé.",
        description:
          "HealthSOD rassemble vos consultations, analyses et médecins dans une seule application. Plateforme full-stack (React + Spring Boot) déployée en production — 10K+ patients, 500+ médecins.",
        metrics: ["En production", "10K+ patients", "500+ médecins"],
        overview:
          "HealthSOD est une plateforme de santé connectée qui centralise les consultations, les analyses médicales et les rendez-vous médecins dans une seule application intuitive. Conçue en solo de l'architecture au déploiement, elle est aujourd'hui en production avec des milliers d'utilisateurs actifs.",
        challenge:
          "Les patients au Cameroun et à travers l'Afrique peinent à gérer leurs données de santé — rendez-vous éparpillés, résultats d'analyses perdus, aucun lien direct avec leurs médecins. HealthSOD a été conçu pour tout réunir au même endroit, avec des données en temps réel, une UX épurée et une sécurité à toute épreuve.",
        goals: [
          "Construire une application de santé intuitive pour patients, médecins et admins",
          "Centraliser les rendez-vous, symptômes et antécédents médicaux",
          "Mettre en place un suivi des données de santé en temps réel (BPM, pas, sommeil)",
          "Sécuriser toutes les données médicales avec une authentification JWT multi-rôles",
          "Atteindre une note de 4,9★ grâce à un design UX premium",
          "Déployer en production et passer à l'échelle de 10 000+ utilisateurs actifs",
        ],
        process: [
          {
            title: "Architecture produit",
            desc: "Définition de 3 rôles utilisateurs (patient, médecin, admin), des modèles de données et des contrats d'API. Conception du schéma PostgreSQL optimisé pour les dossiers médicaux à grande échelle.",
          },
          {
            title: "Design UI/UX",
            desc: "Conception d'une interface de santé claire et grand public — dashboards intuitifs, cartes de rendez-vous, graphiques de symptômes — en privilégiant la clarté à la complexité.",
          },
          {
            title: "Frontend — React + Tailwind",
            desc: "Construction de toute l'interface avec React et Tailwind. Routes protégées, widgets de données de santé en temps réel, prise de rendez-vous et dashboards animés.",
          },
          {
            title: "API Backend — Spring Boot",
            desc: "Développement d'une API REST sécurisée avec Spring Boot. CRUD complet pour les patients, rendez-vous et dossiers, middleware JWT et Spring Security pour l'accès basé sur les rôles.",
          },
          {
            title: "Authentification & Sécurité",
            desc: "Auth JWT multi-rôles avec Spring Security. Isolation totale des données entre patients, médecins et admins. Zéro vulnérabilité critique en production.",
          },
          {
            title: "Déploiement en production",
            desc: "Déployé sur Vercel (frontend) avec un backend PostgreSQL optimisé. SSL, CORS et secrets par environnement configurés. Stable avec 10K+ utilisateurs actifs.",
          },
        ],
        results: [
          "En production sur healthsod.vercel.app",
          "10 000+ patients et 500+ médecins intégrés",
          "Note de 4,9★ sur l'App Store",
          "Livré en solo en 4 semaines, du concept à la production",
          "Zéro incident de sécurité critique depuis le lancement",
        ],
      },
      sira: {
        label: "Magazine",
        tagline: "Magazine digital d'impact pour l'Afrique",
        description:
          "Une plateforme éditoriale premium construite avec Next.js 14, Framer Motion et un CMS sur mesure — conçue pour amplifier les projets humanitaires et les entrepreneurs sociaux à travers l'Afrique.",
        metrics: ["6 semaines", "Dev solo", "Dashboard CMS"],
        overview:
          "SIRA Magazine est une plateforme éditoriale premium qui amplifie la voix des projets humanitaires, des entrepreneurs sociaux et des initiatives à fort impact à travers l'Afrique. Construite avec Next.js 14 et un design system de niveau Awwwards, elle allie une narration de qualité magazine à des performances web modernes.",
        challenge:
          "Les projets à fort impact en Afrique restent invisibles — noyés dans des plateformes généralistes qui ne racontent pas correctement leurs histoires. SIRA avait besoin d'une plateforme aussi premium que les histoires qu'elle raconte, avec un CMS assez simple pour des éditeurs non techniques et des performances suffisantes pour atteindre les lecteurs sur connexions lentes.",
        goals: [
          "Concevoir une interface éditoriale de niveau Awwwards qui capte l'attention",
          "Construire un dashboard CMS pour des éditeurs non techniques",
          "Atteindre un score de performance Lighthouse de 95+",
          "Mettre en place des animations au scroll avancées qui enrichissent la narration",
          "Créer un design entièrement responsive optimisé pour les lecteurs mobiles",
          "Construire une architecture de contenu évolutive pour la croissance future",
        ],
        process: [
          {
            title: "Concept éditorial",
            desc: "Définition de l'architecture de contenu, de la hiérarchie des sections et du fil narratif. Recherche sur les sites de magazines premium et création d'un moodboard aligné sur l'identité visuelle africaine.",
          },
          {
            title: "Design system",
            desc: "Création d'un design system complet sur Figma — échelle typographique, tokens de couleur, bibliothèque de composants et grille éditoriale. Inspiré du NYT, de The Atlantic et des lauréats Awwwards.",
          },
          {
            title: "Frontend — Next.js + TypeScript",
            desc: "Construction avec Next.js 14 App Router, TypeScript et Tailwind. SSG pour la performance, routing dynamique pour les articles et optimisation d'images sur mesure.",
          },
          {
            title: "Système d'animation",
            desc: "Conception d'un système d'animation complet avec Framer Motion — révélations au scroll, couches de parallaxe, effets de stagger et transitions de page fluides.",
          },
          {
            title: "CMS & Contenu",
            desc: "Construction d'un dashboard CMS léger permettant aux éditeurs de publier des articles, gérer les catégories, téléverser des médias et prévisualiser le contenu en temps réel — sans aucune ligne de code.",
          },
          {
            title: "SEO & Déploiement",
            desc: "Optimisation pour le SEO technique avec données structurées, Open Graph et SSR. Déployé sur Vercel avec edge caching. Score Lighthouse de 95+ dans toutes les catégories.",
          },
        ],
        results: [
          "Qualité de design niveau Awwwards validée par la communauté",
          "Lighthouse 95+ en Performance, SEO et Accessibilité",
          "Des animations avancées qui enrichissent réellement la narration",
          "Un CMS permettant aux éditeurs non techniques de publier en autonomie",
          "Livré en 6 semaines en tant que développeur full-stack solo",
        ],
        testimonial: {
          text: "La plateforme a dépassé nos attentes. Le design est superbe, les performances sont incroyables et le CMS est si intuitif que nos éditeurs l'ont adopté immédiatement. Dorian a tout géré, de l'architecture au déploiement, avec une précision irréprochable.",
          author: "Équipe éditoriale de SIRA Magazine",
        },
      },
      wealthflow: {
        label: "Fintech",
        tagline: "Votre argent, enfin sous contrôle.",
        description:
          "WealthFlow réunit vos revenus, dépenses et objectifs d'épargne dans un dashboard limpide. Application web full-stack de gestion de budget personnel — suivi des transactions, budgets mensuels, graphiques et export CSV.",
        metrics: ["En production", "Budgets & objectifs", "Export CSV"],
        overview:
          "WealthFlow est une application full-stack de finances personnelles qui réunit revenus, dépenses et objectifs d'épargne dans un dashboard d'une clarté limpide. Elle permet de suivre chaque transaction par catégorie, de définir des budgets mensuels, de fixer des objectifs d'épargne et de visualiser où part chaque euro — sans tableur ni prise de tête.",
        challenge:
          "La plupart des gens perdent le fil de leur argent entre des tableurs éparpillés et des applis bancaires qui ne racontent jamais toute l'histoire. WealthFlow a été conçu pour unifier revenus, dépenses et épargne dans une vue claire — avec des graphiques en temps réel, des budgets par catégorie, des alertes de dépassement et un suivi d'objectifs qui motivent réellement de meilleures habitudes financières.",
        goals: [
          "Centraliser revenus, dépenses et objectifs d'épargne dans un seul dashboard",
          "Suivre les transactions par catégorie avec des répartitions visuelles claires",
          "Définir des budgets mensuels par catégorie avec alertes de dépassement",
          "Fixer des objectifs d'épargne et suivre leur progression dans le temps",
          "Faire ressortir des insights via des graphiques en barres, donut et évolution du solde",
          "Permettre aux utilisateurs d'exporter toutes leurs données financières en CSV",
        ],
        process: [
          {
            title: "Architecture produit",
            desc: "Modélisation des transactions, catégories, budgets, objectifs d'épargne et notifications. Conception du schéma de données autour de l'agrégation mensuelle pour des calculs de budget et de solde rapides.",
          },
          {
            title: "Design UI/UX",
            desc: "Conception d'un dashboard financier d'une clarté limpide — revenus vs dépenses, répartitions par catégorie et progression des objectifs — en privilégiant la lisibilité pour voir instantanément où part chaque euro.",
          },
          {
            title: "Visualisation de données",
            desc: "Construction de graphiques en barres (revenus vs dépenses), d'un donut pour la répartition par catégorie et d'une courbe d'évolution du solde — transformant les transactions brutes en insights actionnables.",
          },
          {
            title: "Moteur de budgets & objectifs",
            desc: "Mise en place de budgets mensuels par catégorie avec détection de dépassement, et d'objectifs d'épargne avec suivi de progression en direct — la logique au cœur de la valeur de l'app.",
          },
          {
            title: "Notifications & Export",
            desc: "Ajout de notifications in-app (budget dépassé, objectif atteint) et d'un export CSV en un clic pour que les utilisateurs gardent la pleine maîtrise de leurs données financières.",
          },
          {
            title: "Déploiement en production",
            desc: "Déployé sur Vercel avec secrets par environnement, SSL et builds optimisés. Stable et en ligne pour le suivi quotidien des finances personnelles.",
          },
        ],
        results: [
          "En production sur controle-money.vercel.app",
          "Dashboard unifié pour revenus, dépenses et objectifs d'épargne",
          "Budgets mensuels avec alertes de dépassement en temps réel",
          "Graphiques en barres, donut et évolution du solde pour un aperçu instantané",
          "Suivi des objectifs d'épargne et export CSV en un clic",
        ],
      },
      cream: {
        label: "Vitrine créative",
        tagline: "Une expérience glacée ludique et immersive.",
        description:
          "Cream est un concept frontend visuel pour une marque de glaces artisanales. Il met en avant une interface engageante, des interactions fluides et une identité forte, sans logique métier ni backend.",
        metrics: ["Frontend uniquement", "Design responsive", "Interface interactive"],
        overview:
          "Projet Cream est une vitrine frontend soignée autour d'une marque fictive de glaces artisanales. Le projet se concentre sur le storytelling visuel, la présentation des produits et une navigation travaillée.",
        challenge:
          "Créer une expérience inspirée de l'e-commerce, mémorable grâce au design et au mouvement, tout en gardant volontairement le projet sans logique métier, persistance de données, paiement ou service backend.",
        goals: [
          "Créer une identité visuelle distinctive et gourmande",
          "Construire une expérience responsive sur tous les écrans",
          "Utiliser le mouvement et l'interaction pour rendre la découverte attractive",
          "Présenter clairement les parfums, formats et appels à l'action",
          "Démontrer le savoir-faire frontend sans backend",
        ],
        process: [
          { title: "Direction artistique", desc: "Définition de la palette joyeuse, des formes arrondies, de la typographie expressive et d'une composition centrée sur le produit." },
          { title: "Conception de l'interface", desc: "Design de la navigation, du hero, des cartes parfums, des contrôles et des appels à l'action dans une expérience cohérente." },
          { title: "Frontend responsive", desc: "Construction d'une interface fluide dont la composition et les interactions s'adaptent au desktop comme au mobile." },
          { title: "Finitions d'interaction", desc: "Ajout de transitions et micro-interactions pour une exploration douce et ludique." },
        ],
        results: [
          "Démonstration frontend en ligne sur cream-projet.vercel.app",
          "Expérience visuelle responsive centrée sur les produits",
          "Aucun backend, paiement ou logique métier inclus",
        ],
      },
      pullsod: {
        label: "E-commerce",
        tagline: "La confiance, enveloppée de chaleur.",
        description:
          "Jacket Masters est une boutique e-commerce mode pour une marque de doudounes, avec un catalogue filtrable, des fiches produit avec choix de taille et de coloris, un panier et une liste de souhaits.",
        metrics: ["Catalogue de 12 pièces", "5 catégories", "4 coloris"],
        overview:
          "Jacket Masters est la boutique en ligne d'une marque de doudounes qui fait du vêtement d'hiver une pièce de style. Le site présente une collection de 12 pièces (doudounes courtes, manteaux longs, doudounes à capuche, gilets et accessoires) en quatre coloris, pensée pour une clientèle européenne attentive au style.",
        challenge:
          "La boutique devait dégager l'image premium d'une marque de mode tout en restant simple à utiliser : navigation par catégorie ou par coloris, mise en avant des détails techniques (pouvoir gonflant, matières, poids) et un parcours fluide de la découverte jusqu'au panier.",
        goals: [
          "Créer une identité visuelle mode autour de la promesse de la marque",
          "Organiser le catalogue par catégorie et coloris avec des filtres partageables",
          "Présenter clairement les détails produit, les tailles et les caractéristiques techniques",
          "Construire un parcours d'achat fluide avec panier et liste de souhaits",
          "Renforcer la confiance avec les avis, la livraison rapide et les retours gratuits",
        ],
        process: [
          { title: "Direction de marque", desc: "Définition du ton visuel, de la typographie et d'une mise en page éditoriale autour du slogan « Confidence, wrapped in warmth »." },
          { title: "Architecture du catalogue", desc: "Organisation de 12 produits en cinq catégories, avec des fiches produit par slug et des filtres par catégorie et coloris dans l'URL." },
          { title: "Expérience produit", desc: "Conception des fiches produit avec choix du coloris et de la taille, prix et remises, et caractéristiques comme le duvet 650 cuin et le nylon recyclé." },
          { title: "Parcours d'achat", desc: "Mise en place du panier, de la liste de souhaits et de l'inscription à la newsletter pour accompagner la découverte jusqu'à l'achat." },
          { title: "Performance et mise en ligne", desc: "Optimisation des visuels produit avec Next.js Image et déploiement de la boutique sur Vercel." },
        ],
        results: [
          "En ligne sur pullsod.vercel.app",
          "Collection de 12 pièces en cinq catégories et quatre coloris",
          "Filtres par catégorie et coloris avec URL partageables",
          "Panier, liste de souhaits et avis intégrés à l'expérience d'achat",
        ],
      },
      siccam: {
        label: "Agro-export",
        tagline: "Le meilleur du terroir camerounais, livré dans les délais.",
        description:
          "Un site vitrine premium pour SICCAM SARL, exportateur agricole camerounais de cacao, café, soja grain et poivre blanc de Penja. Il met en avant la traçabilité, le contrôle qualité par lot et les expéditions depuis Douala et Kribi.",
        metrics: ["4 filières exportées", "15 ports desservis", "Réponse sous 24 h"],
        overview:
          "SICCAM SARL est un site vitrine corporate conçu pour un exportateur agricole camerounais. Il présente le cacao, le café, le soja grain et le poivre blanc de Penja, ainsi que les exigences qualité, le processus logistique et le parcours de demande de devis.",
        challenge:
          "Le site devait exprimer la fiabilité d'un partenaire export : achat direct auprès de producteurs identifiés, traçabilité par lot, contrôle qualité documenté et coordination logistique jusqu'aux destinations internationales.",
        goals: [
          "Présenter l'offre d'export agricole dans une identité visuelle claire et premium",
          "Mettre en valeur les origines et les spécifications des quatre filières produits",
          "Rendre le processus complet — du producteur au navire — facile à comprendre",
          "Renforcer la confiance avec la traçabilité, les certificats et les contrôles qualité",
          "Présenter les destinations, délais de transit et Incoterms disponibles",
          "Faciliter les demandes de devis et d'échantillons pour les acheteurs",
        ],
        process: [
          { title: "Stratégie de contenu", desc: "Structuration du site autour des activités, produits, savoir-faire, procédé d'export, destinations et devis." },
          { title: "Direction artistique", desc: "Création d'un univers agricole fondé sur des tonalités naturelles, des visuels produits et une typographie affirmée." },
          { title: "Catalogue produits", desc: "Conception de sections lisibles avec les origines et spécifications qualité de chaque filière." },
          { title: "Parcours de traçabilité", desc: "Mise en récit des six étapes, des producteurs identifiés jusqu'à l'embarquement." },
          { title: "Parcours de conversion", desc: "Intégration d'appels à l'action et d'un formulaire de devis pour les produits, volumes et destinations." },
          { title: "Mise en ligne", desc: "Déploiement du site responsive sur Vercel pour une expérience rapide sur ordinateur comme sur mobile." },
        ],
        results: [
          "En ligne sur siccam-sarl.vercel.app",
          "Quatre filières d'export agricole clairement présentées",
          "Un procédé de traçabilité et de logistique en six étapes",
          "Des capacités d'export vers 15 ports depuis Douala et Kribi",
          "Un parcours de demande de devis conçu autour d'une réponse sous 24 h",
        ],
      },
      watche3: {
        label: "Vitrine produit",
        tagline: "Le luxe rencontre la précision.",
        description:
          "Watch Pro E-3 est une landing page premium pour une marque de montres analogiques, avec un hero typographique percutant, une galerie vidéo, un catalogue de quatre séries et une newsletter d'offres.",
        metrics: ["4 séries de montres", "Galerie vidéo", "Design responsive"],
        overview:
          "Watch Pro E-3 est un site vitrine one-page pour une gamme fictive de montres analogiques. Il associe une typographie surdimensionnée, des rendus produit et une photographie éditoriale pour présenter les séries Precision, Elegance, Explorer et Fusion.",
        challenge:
          "Transmettre le savoir-faire et la précision d'une montre de luxe uniquement à l'écran : une première impression forte, une présentation claire de chaque série et de ses caractéristiques, et une expérience de défilement fluide, le tout sans backend.",
        goals: [
          "Créer une identité visuelle forte et premium autour du produit",
          "Rendre le hero mémorable grâce à une typographie XXL et un rendu produit flottant",
          "Présenter les quatre séries et leurs caractéristiques (verre saphir, boîtiers 41–43 mm)",
          "Mettre en valeur la collection via une galerie vidéo et des visuels lifestyle",
          "Favoriser l'engagement avec des appels à l'action catalogue, commande et newsletter",
        ],
        process: [
          { title: "Direction artistique", desc: "Définition d'une palette contrastée noir, blanc et orange signature, avec une typographie géométrique surdimensionnée." },
          { title: "Hero et narration", desc: "Construction d'un hero autour du logotype « Pro E-3 » et du rendu produit, suivi d'un récit au défilement : galerie, produits, collection." },
          { title: "Galerie et catalogue", desc: "Conception d'une galerie vidéo avec vignettes thématiques et d'un carrousel produit pour les quatre séries." },
          { title: "Frontend responsive", desc: "Développement avec Next.js et des images WebP optimisées, avec une mise en page adaptée ordinateur et mobile." },
          { title: "Mise en ligne", desc: "Déploiement du site sur Vercel pour une diffusion rapide." },
        ],
        results: [
          "En ligne sur watch-e3.vercel.app",
          "Quatre séries de montres présentées dans un carrousel produit",
          "Galerie vidéo et section éditoriale « Timeless collection »",
          "Vitrine 100 % frontend : sans backend, paiement ni logique métier",
        ],
      },
      duophone: {
        label: "Concept produit 3D",
        tagline: "S'ouvre comme un livre. Se ferme comme un iPhone.",
        description:
          "iPhone Duo est un concept de landing page interactive pour un iPhone pliable, avec un appareil 3D manipulable qui se déplie au défilement, une narration animée avec GSAP en 12 chapitres, une fiche technique, les prix et une FAQ.",
        metrics: ["Modèle 3D interactif", "12 chapitres au défilement", "Mode mouvement réduit"],
        overview:
          "iPhone Duo est un concept de design non officiel : une page produit dans l'esprit d'Apple pour un iPhone pliable imaginaire, au format livre. Je l'ai reconstruite en Next.js d'après le concept et le tutoriel originaux de Sergei Chyrkov, en associant un appareil Three.js en temps réel, des animations GSAP liées au défilement et une vidéo produit générée avec Remotion.",
        challenge:
          "Retrouver dans le navigateur la finition d'un lancement de produit phare : un téléphone 3D qui pivote et se déplie avec fluidité au défilement, une longue page narrative qui reste fluide sur tous les appareils, et des animations qui respectent les utilisateurs préférant réduire les mouvements.",
        goals: [
          "Faire du pliage la star, avec un appareil 3D à faire pivoter à la souris et à déplier au défilement",
          "Raconter le produit en 12 chapitres, de l'écran et du design aux caméras, à la puce et à la batterie",
          "Garder des animations au défilement fluides pendant qu'une scène WebGL tourne",
          "Ajouter une fiche technique complète, les prix avec la disponibilité et une FAQ",
          "Soigner l'accessibilité avec un interrupteur d'animations et un lien d'accès direct au contenu",
        ],
        process: [
          { title: "Scène 3D", desc: "Mise en place de l'appareil pliable dans Three.js, avec rotation au glisser et animation de pliage liée à la progression du défilement." },
          { title: "Narration au défilement", desc: "Chorégraphie des 12 chapitres avec GSAP ScrollTrigger : apparitions, sections épinglées et séquence de dépliage." },
          { title: "Vidéo produit", desc: "Réalisation en code du film « In motion » avec Remotion, dans la même direction artistique que la page." },
          { title: "Contenu et accessibilité", desc: "Développement des sections fiche technique, prix, calendrier et FAQ, avec un interrupteur d'animations et un lien d'évitement." },
          { title: "Mise en ligne", desc: "Optimisation des visuels en WebP et déploiement du site sur Vercel." },
        ],
        results: [
          "En ligne sur duo-phone-sod.vercel.app",
          "Appareil 3D en temps réel qui pivote et se déplie au défilement",
          "Page produit longue avec fiche technique, prix et FAQ",
          "Concept non officiel, sans lien avec Apple ; design original de Sergei Chyrkov",
        ],
      },
    },
  },

  contact: {
    eyebrow: "Contact",
    heading: "Travaillons ensemble",
    intro: "Disponible pour des missions freelance, des projets SaaS ou toute collaboration intéressante.",
    bookTitle: "Réserver un appel",
    bookDesc: "30 min — discutons de votre projet",
    availableTitle: "Disponible maintenant",
    availableDesc: "Réponse sous 24h · Basé au Cameroun · Travail à distance possible",
    whatsappValue: "Discutons de votre projet",
    form: {
      nameLabel: "Nom",
      namePlaceholder: "Votre nom",
      emailLabel: "Email",
      emailPlaceholder: "votre@email.com",
      subjectLabel: "Sujet",
      subjectPlaceholder: "Votre projet en quelques mots",
      messageLabel: "Message",
      messagePlaceholder: "Décrivez votre projet, vos besoins, votre budget...",
      sending: "Envoi...",
      send: "Envoyer le message",
      success: "Message envoyé ! Je vous réponds sous 24h.",
      error: "Une erreur est survenue. Réessayez ou contactez-moi directement.",
      projectTypeLabel: "Quel type de projet ?",
      projectTypes: ["SaaS", "Site vitrine", "E-commerce", "Dashboard", "API / Backend", "Autre"],
    },
  },

  footer: {
    rights: "Tous droits réservés.",
    builtWith: "Conçu avec React · TypeScript · Tailwind · Framer Motion",
    backToTop: "Haut de page",
  },

  fx: {
    cursorView: "Voir",
    whatsapp: "Discuter sur WhatsApp",
    loading: "Chargement",
  },
};

export const translations: Record<"en" | "fr", Dict> = { en, fr };
