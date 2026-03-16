export interface ServiceDetail {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  gradient: string;
  heroDesc: string;
  features: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  deliverables: string[];
  cta: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "Build for the modern web",
    icon: "🌐",
    gradient: "linear-gradient(135deg, #00c6ff, #0072ff)",
    heroDesc:
      "We craft modern, responsive websites and web applications using cutting-edge frameworks like React, Next.js, and Node.js — designed for performance, scalability, and beautiful user experiences.",
    features: [
      {
        title: "Custom Web Applications",
        desc: "Bespoke web apps tailored to your business logic, built with modern frameworks for speed and reliability.",
      },
      {
        title: "E-Commerce Platforms",
        desc: "High-converting online stores with seamless checkout, inventory management, and payment integration.",
      },
      {
        title: "Progressive Web Apps",
        desc: "App-like experiences that work offline, load instantly, and engage users across every device.",
      },
      {
        title: "CMS & Dashboard Solutions",
        desc: "Content management systems and admin dashboards that empower your team to manage data effortlessly.",
      },
    ],
    process: [
      { step: "01", title: "Discovery", desc: "We learn your goals, audience, and technical requirements." },
      { step: "02", title: "Architecture", desc: "We design the system architecture and choose the right stack." },
      { step: "03", title: "Development", desc: "Agile sprints with weekly demos — you see progress constantly." },
      { step: "04", title: "Launch & Support", desc: "We deploy, monitor, and provide ongoing maintenance." },
    ],
    deliverables: [
      "Fully responsive website or web application",
      "SEO-optimised page structure",
      "Performance benchmarks (90+ Lighthouse score)",
      "Analytics integration",
      "Post-launch support & documentation",
    ],
    cta: "Let's build something extraordinary",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "Native experiences, cross-platform reach",
    icon: "📱",
    gradient: "linear-gradient(135deg, #7c3aed, #00c6ff)",
    heroDesc:
      "We build native and cross-platform mobile applications using React Native, Flutter, and Swift/Kotlin — delivering exceptional user experiences on iOS and Android.",
    features: [
      {
        title: "iOS & Android Apps",
        desc: "Beautifully crafted native applications that leverage the full power of each platform.",
      },
      {
        title: "Cross-Platform Development",
        desc: "Write once, deploy everywhere — using React Native or Flutter for maximum efficiency.",
      },
      {
        title: "App Store Optimisation",
        desc: "Strategic ASO to improve your app's visibility, downloads, and retention metrics.",
      },
      {
        title: "Backend & API Integration",
        desc: "Robust server-side infrastructure, real-time sync, and third-party API integrations.",
      },
    ],
    process: [
      { step: "01", title: "Research", desc: "User research, competitor analysis, and feature prioritisation." },
      { step: "02", title: "UX/UI Design", desc: "Wireframes, prototypes, and polished visual designs." },
      { step: "03", title: "Agile Development", desc: "Iterative development with TestFlight/beta builds." },
      { step: "04", title: "App Store Launch", desc: "We handle submission, review, and post-launch monitoring." },
    ],
    deliverables: [
      "iOS and/or Android application",
      "App Store & Play Store listings",
      "Push notification infrastructure",
      "Analytics & crash reporting",
      "90-day post-launch support",
    ],
    cta: "Launch your mobile vision",
  },
  {
    slug: "seo",
    title: "SEO",
    tagline: "Dominate search, drive organic growth",
    icon: "🔍",
    gradient: "linear-gradient(135deg, #34d399, #f59e0b)",
    heroDesc:
      "Data-driven search engine optimisation strategies that put your business in front of the right audience. We combine technical SEO, content strategy, and link building for sustainable growth.",
    features: [
      {
        title: "Technical SEO Audit",
        desc: "Deep crawl analysis covering indexability, core web vitals, structured data, and site architecture.",
      },
      {
        title: "Content Strategy",
        desc: "Keyword research, topic clustering, and editorial calendars that drive authority and traffic.",
      },
      {
        title: "Link Building",
        desc: "White-hat outreach campaigns and digital PR to build genuine, high-authority backlinks.",
      },
      {
        title: "Local & International SEO",
        desc: "Geo-targeted strategies for local pack rankings or multi-language global expansion.",
      },
    ],
    process: [
      { step: "01", title: "Audit", desc: "Comprehensive technical and content audit of your site." },
      { step: "02", title: "Strategy", desc: "Data-backed roadmap targeting your highest-impact opportunities." },
      { step: "03", title: "Execute", desc: "On-page fixes, content creation, and outreach campaigns." },
      { step: "04", title: "Report & Iterate", desc: "Monthly reporting with transparent metrics and continuous improvement." },
    ],
    deliverables: [
      "Full SEO audit report",
      "Keyword & competitor analysis",
      "Monthly traffic & ranking reports",
      "Content briefs & optimisations",
      "Quarterly strategy review",
    ],
    cta: "Grow your organic presence",
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    tagline: "Intelligent systems, exponential efficiency",
    icon: "🤖",
    gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
    heroDesc:
      "Harness the power of machine learning and AI engineering to automate complex workflows, extract insights from data, and build intelligent products that learn and adapt.",
    features: [
      {
        title: "Custom AI/ML Models",
        desc: "Bespoke machine learning models trained on your data for classification, prediction, and NLP tasks.",
      },
      {
        title: "Process Automation",
        desc: "RPA and intelligent automation to eliminate repetitive tasks and reduce operational costs.",
      },
      {
        title: "Chatbots & Virtual Agents",
        desc: "Conversational AI that handles customer queries, bookings, and support 24/7.",
      },
      {
        title: "Data Pipeline Engineering",
        desc: "End-to-end data pipelines that collect, transform, and serve data for real-time decision making.",
      },
    ],
    process: [
      { step: "01", title: "Assessment", desc: "Identify high-value automation opportunities in your workflows." },
      { step: "02", title: "Data Strategy", desc: "Prepare, clean, and structure your data for AI readiness." },
      { step: "03", title: "Build & Train", desc: "Develop models, fine-tune performance, and integrate into your systems." },
      { step: "04", title: "Deploy & Monitor", desc: "Production deployment with continuous monitoring and retraining." },
    ],
    deliverables: [
      "AI/ML model with documented accuracy metrics",
      "API endpoints for integration",
      "Monitoring dashboard",
      "Retraining pipeline",
      "Knowledge transfer & documentation",
    ],
    cta: "Automate smarter with AI",
  },
  {
    slug: "marketing",
    title: "Marketing",
    tagline: "Amplify your brand, accelerate growth",
    icon: "📈",
    gradient: "linear-gradient(135deg, #ef4444, #7c3aed)",
    heroDesc:
      "Strategic marketing campaigns across digital channels — from social media and PPC to email marketing and brand strategy — designed to generate leads and build lasting customer relationships.",
    features: [
      {
        title: "Social Media Marketing",
        desc: "Platform-specific strategies for Instagram, LinkedIn, TikTok, and X that build engaged communities.",
      },
      {
        title: "PPC & Paid Advertising",
        desc: "High-ROI Google Ads, Meta Ads, and programmatic campaigns with granular targeting.",
      },
      {
        title: "Email & CRM Automation",
        desc: "Lifecycle email sequences, lead nurturing workflows, and CRM integration for conversion.",
      },
      {
        title: "Brand Identity & Design",
        desc: "Visual identity systems, brand guidelines, and creative assets that make your brand unforgettable.",
      },
    ],
    process: [
      { step: "01", title: "Brand Audit", desc: "Analyse your current positioning, audience, and competitors." },
      { step: "02", title: "Campaign Strategy", desc: "Define channels, messaging, and KPIs for maximum impact." },
      { step: "03", title: "Creative Execution", desc: "Design, copy, and launch across chosen channels." },
      { step: "04", title: "Optimise & Scale", desc: "A/B testing, retargeting, and scaling what works." },
    ],
    deliverables: [
      "Marketing strategy document",
      "Campaign creative assets",
      "Monthly performance dashboard",
      "A/B test results & insights",
      "Quarterly strategy refinement",
    ],
    cta: "Ignite your marketing engine",
  },
  {
    slug: "business-strategy",
    title: "Business Strategy",
    tagline: "Technology-aligned transformation",
    icon: "💡",
    gradient: "linear-gradient(135deg, #7c3aed, #f59e0b)",
    heroDesc:
      "Transformative consulting that bridges the gap between technology and business objectives. We help organisations navigate digital transformation, optimise operations, and unlock new revenue streams.",
    features: [
      {
        title: "Digital Transformation",
        desc: "End-to-end roadmaps for modernising legacy systems, processes, and customer experiences.",
      },
      {
        title: "Product Strategy",
        desc: "From ideation to go-to-market — product discovery, validation, and positioning.",
      },
      {
        title: "Operational Excellence",
        desc: "Process redesign, workflow optimisation, and KPI frameworks for measurable improvement.",
      },
      {
        title: "Technology Advisory",
        desc: "Stack evaluation, build-vs-buy analysis, and vendor selection tailored to your goals.",
      },
    ],
    process: [
      { step: "01", title: "Stakeholder Interviews", desc: "Understand your vision, challenges, and success criteria." },
      { step: "02", title: "Analysis & Benchmarking", desc: "Market research, competitive analysis, and gap assessment." },
      { step: "03", title: "Strategy Development", desc: "Actionable roadmap with priorities, timelines, and ownership." },
      { step: "04", title: "Execution Support", desc: "Hands-on advisory through implementation with regular check-ins." },
    ],
    deliverables: [
      "Strategic roadmap document",
      "Competitive landscape analysis",
      "Financial impact projections",
      "Implementation timeline",
      "Ongoing advisory sessions",
    ],
    cta: "Transform your business",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
