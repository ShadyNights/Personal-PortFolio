export const profile = {
  name: "Kashif Ansari",
  shortName: "Kashif",
  role: "AI Systems Engineer",
  descriptor: "LLM pipelines · Secure infrastructure · Full-stack systems",
  location: "Nagpur, Maharashtra, India",
  email: "kashifansari1750@gmail.com",
  phone: "+91 8830558678",
  github: "https://github.com/ShadyNights",
  linkedin: "https://linkedin.com/in/kashifansari18",
  headline:
    "I engineer intelligent systems where AI, security, and software architecture converge.",
  summary:
    "From transformer-based threat detection and feedback-driven LLM pipelines to zero-trust authentication and production-oriented backend systems, I work across the stack to turn complex engineering problems into useful software.",
  availability: "Open to engineering opportunities and meaningful collaborations",
};

export const skillGroups = [
  {
    id: "ai",
    number: "01",
    title: "AI & Machine Learning",
    short: "Models, inference, and applied intelligence",
    description:
      "Designing applied AI workflows that connect model capabilities to real product and operational requirements — with evaluation, explainability, and deterministic controls around the model.",
    skills: ["Python", "PyTorch", "BERT", "XGBoost", "NLP", "Generative AI", "LLM integration", "Model inference pipelines", "Feature engineering"],
    evidence: ["AI-powered email phishing detection", "LittleHeart AI Care", "Self-improving LLM pipeline"],
  },
  {
    id: "systems",
    number: "02",
    title: "Intelligent Systems",
    short: "LLM orchestration and controlled automation",
    description:
      "Building systems around language models: orchestration, feedback loops, evaluation, data curation, and safety boundaries that keep critical decisions outside unconstrained model autonomy.",
    skills: ["LangChain", "LLM pipelines", "Feedback-driven workflows", "AI evaluation", "Deterministic controls", "Inference orchestration"],
    evidence: ["Self-improving LLM pipeline", "LittleHeart AI Care", "DevXTools"],
  },
  {
    id: "security",
    number: "03",
    title: "Cybersecurity Engineering",
    short: "Identity, cryptography, and defensive design",
    description:
      "Applying security controls across application architecture: authentication, cryptographic storage, secure API design, vulnerability analysis, adversarial preprocessing, and threat-aware engineering.",
    skills: ["Zero-trust design", "JWT RS256", "AES-256 / AES-256-GCM", "SHA-3", "Argon2id", "Secure API design", "Vulnerability analysis", "Threat modeling", "OSINT"],
    evidence: ["Graphical Password Authentication", "Email Phishing Detection", "DevXTools"],
  },
  {
    id: "backend",
    number: "04",
    title: "Backend & Systems Architecture",
    short: "APIs, async workloads, and modular systems",
    description:
      "Engineering backend foundations that are secure, observable, and maintainable — from API boundaries and asynchronous request handling to data consistency, caching, and distributed coordination.",
    skills: ["FastAPI", "Flask", "REST API design", "Async systems", "Modular architecture", "Microservices concepts", "Serverless computing", "Redis", "Distributed locks"],
    evidence: ["DevXTools", "Graphical Password Authentication", "LittleHeart AI Care"],
  },
  {
    id: "fullstack",
    number: "05",
    title: "Full-Stack Engineering",
    short: "Product interfaces and end-to-end delivery",
    description:
      "Taking systems from a product surface through application logic and persistence, with a focus on coherent interfaces, type-safe contracts, and practical end-to-end delivery.",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS", "API integration"],
    evidence: ["DevXTools", "Graphical Password Authentication", "This portfolio"],
  },
  {
    id: "data",
    number: "06",
    title: "Data & Infrastructure",
    short: "Persistence, caching, and delivery pipelines",
    description:
      "Working with relational data, cache layers, developer tooling, and deployment workflows to support reliable applications and repeatable engineering practices.",
    skills: ["SQL", "PostgreSQL", "Supabase", "Neon", "Redis", "IndexedDB", "Docker", "Git", "GitHub", "CI/CD", "Deployment pipelines"],
    evidence: ["DevXTools", "Self-improving LLM pipeline", "Graphical Password Authentication"],
  },
] as const;

export type ProjectMetric = { value: string; label: string; context?: string };
export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  oneLiner: string;
  overview: string;
  stack: string[];
  live?: string;
  repo?: string;
  featured: boolean;
  accent: string;
  metrics: ProjectMetric[];
  problem: string;
  approach: string[];
  architecture: string[];
  security: string[];
  outcomes: string[];
  caveat: string;
};

export const projects: Project[] = [
  {
    slug: "email-phishing-detection",
    index: "01",
    title: "AI-Powered Email Phishing Detection",
    category: "AI / CYBERSECURITY",
    oneLiner: "Transformer-based threat detection designed around analyst workflows.",
    overview:
      "A BERT-based phishing detection pipeline combining classification with explainability signals and adversarial preprocessing. The system was designed to make email risk easier to inspect rather than returning an unexplained label alone.",
    stack: ["Python", "BERT", "PyTorch", "FastAPI", "NLP"],
    live: "https://email-phishing-detection-using-nlp.netlify.app",
    repo: "https://github.com/ShadyNights/Email-Phishing-Detection-using-NLP-and-Transformer-Models",
    featured: true,
    accent: "mint",
    metrics: [
      { value: "97.17%", label: "Accuracy", context: "Reported project evaluation" },
      { value: "96.58%", label: "Precision", context: "Reported project evaluation" },
      { value: "96.70%", label: "Recall", context: "Reported project evaluation" },
      { value: "2.49%", label: "False-positive rate", context: "Reported project evaluation" },
    ],
    problem:
      "Phishing detection needs to do more than classify an email. Analysts need signals that help explain why a message appears suspicious and fit into an operational security workflow.",
    approach: [
      "Built a fine-tuned BERT pipeline using a dataset described in the résumé as 100,000+ emails from Enron and custom sources.",
      "Connected model inference to an asynchronous FastAPI service.",
      "Added URL anomaly detection, urgency scoring, and entity extraction as explainability signals.",
      "Designed adversarial preprocessing to make input handling more robust.",
    ],
    architecture: ["Email input", "Adversarial preprocessing", "BERT inference", "Explainability signals", "Risk output / analyst workflow"],
    security: ["Adversarial input preprocessing", "URL anomaly signals", "Risk indicators designed for human review"],
    outcomes: ["97.17% reported accuracy", "96.58% reported precision", "96.70% reported recall", "2.49% reported false-positive rate"],
    caveat:
      "Metrics are reproduced from the supplied résumé. Add the exact train/test split, dataset composition, baseline comparisons, and evaluation script before treating these figures as independently reproducible benchmarks.",
  },
  {
    slug: "devxtools",
    index: "02",
    title: "DevXTools — Modular Developer SaaS",
    category: "BACKEND / FULL-STACK",
    oneLiner: "A modular developer platform with security, caching, and operational observability built in.",
    overview:
      "A production-deployed modular monolith spanning seven system modules and more than 70 APIs. The platform combines a Next.js interface with a FastAPI backend, relational data, Redis-backed controls, and a security-focused application architecture.",
    stack: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Supabase"],
    live: "https://devxtools.vercel.app",
    repo: "https://github.com/ShadyNights/DevXtools",
    featured: true,
    accent: "blue",
    metrics: [
      { value: "7", label: "System modules" },
      { value: "70+", label: "APIs" },
      { value: "12", label: "Database tables" },
      { value: "35%", label: "Latency reduction", context: "Reported after Redis caching" },
    ],
    problem:
      "A multi-tool developer platform needs coherent module boundaries and shared infrastructure without turning every feature into a separate service too early.",
    approach: [
      "Architected a modular monolith with seven system modules and a 12-table schema.",
      "Implemented more than 70 API endpoints across the modules.",
      "Added Redis caching, rate limiting, distributed locks, and correlation-ID observability.",
      "Integrated an idempotent Razorpay webhook workflow for financial consistency.",
    ],
    architecture: ["Next.js product interface", "FastAPI application modules", "PostgreSQL / Supabase with RLS", "Redis cache and coordination", "Observability and payment webhook handling"],
    security: ["JWT RS256", "AES-256-GCM encrypted vault", "Row-Level Security", "Redis rate limiting", "Idempotent webhook handling"],
    outcomes: ["35% reported response-latency reduction after Redis caching", "1,200+ requests/day under synthetic load testing", "Seven modules and 70+ APIs"],
    caveat:
      "The request volume is described in the résumé as synthetic load testing, not independently verified public production traffic. Keep benchmark scripts and test configuration available for review.",
  },
  {
    slug: "graphical-password-authentication",
    index: "03",
    title: "Graphical Password Authentication",
    category: "CYBERSECURITY / IDENTITY",
    oneLiner: "A passwordless authentication concept built around encrypted graphical challenges and replay resistance.",
    overview:
      "A zero-trust-oriented graphical authentication system combining a React TypeScript frontend with a FastAPI backend, PostgreSQL, and Redis. The credential pipeline uses SHA-3 and Argon2id, with encrypted coordinate handling and rotating sessions.",
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis"],
    live: "https://graphical-password-authentication-seven.vercel.app",
    repo: "https://github.com/ShadyNights/Graphical-Password-Authentication",
    featured: true,
    accent: "violet",
    metrics: [
      { value: "~82-bit", label: "Reported entropy" },
      { value: "<50ms", label: "Reported auth latency" },
      { value: "5,000+ / sec", label: "Synthetic brute-force attempt rate" },
      { value: "0", label: "Breaches in stated test" },
    ],
    problem:
      "Graphical authentication introduces risks around coordinate exposure, replay, credential storage, and session lifecycle. The design needs to protect both the secret and the challenge-response flow.",
    approach: [
      "Designed a graphical challenge flow with replay-resistant TTL challenges.",
      "Used a SHA-3 and Argon2id credential pipeline.",
      "Encrypted graphical coordinates with AES-256-GCM.",
      "Implemented JWT session rotation and device binding.",
    ],
    architecture: ["React / TypeScript client", "Challenge generation and TTL", "FastAPI authentication service", "Credential verification", "JWT session rotation and device binding"],
    security: ["AES-256-GCM coordinate encryption", "SHA-3 + Argon2id credential pipeline", "Replay-resistant TTL challenges", "JWT rotation", "Device binding"],
    outcomes: ["Approximately 82-bit entropy as reported", "Under 50 ms reported authentication latency", "Synthetic brute-force testing at 5,000+ attempts/second with zero breaches in the stated test"],
    caveat:
      "Security claims require a documented threat model, entropy derivation, test harness, and independent assessment. The stated brute-force result is a project test result, not a proof of security.",
  },
  {
    slug: "littleheart-ai-care",
    index: "04",
    title: "LittleHeart AI Care",
    category: "CLINICAL AI / SAFETY",
    oneLiner: "A fail-safe clinical decision-support prototype with deterministic controls ahead of generative AI.",
    overview:
      "A maternal-health-oriented triage support system designed around a deterministic rules → XGBoost → sandboxed NLP hierarchy. The model is intentionally constrained: the LLM is used for translation-only tasks and is not the authority for diagnostic decisions.",
    stack: ["FastAPI", "XGBoost", "LangChain", "PostgreSQL"],
    live: "https://littleheart-ai-shady-nights.streamlit.app",
    repo: "https://github.com/ShadyNights/LittleHeart-Ai",
    featured: true,
    accent: "rose",
    metrics: [
      { value: "<110ms", label: "Reported API response" },
      { value: "100+", label: "Concurrent requests", context: "Reported test condition" },
      { value: "<200ms", label: "WebSocket alert latency", context: "Reported project result" },
    ],
    problem:
      "Clinical decision support needs predictable control boundaries. A generative model must not be allowed to invent or independently determine high-stakes diagnostic outcomes.",
    approach: [
      "Structured the decision pathway as deterministic rules first, XGBoost second, and sandboxed NLP last.",
      "Restricted the LLM component to translation-only behavior.",
      "Added WebSocket delivery for critical alerts.",
      "Applied application security controls including AES-256, TLS 1.3, JWT, and Row-Level Security.",
    ],
    architecture: ["Input and deterministic rules", "XGBoost prediction layer", "Restricted translation-only NLP", "FastAPI service", "WebSocket critical alerts"],
    security: ["AES-256 encryption", "TLS 1.3", "JWT authentication", "PostgreSQL Row-Level Security", "LLM autonomy restricted by design"],
    outcomes: ["Under 110 ms reported API response under 100+ concurrent requests", "Under 200 ms reported critical-alert latency"],
    caveat:
      "This is a portfolio project, not a clinically validated medical device. Do not present it as a substitute for medical professionals, clinical validation, regulatory clearance, or real-world patient care.",
  },
  {
    slug: "self-improving-llm-pipeline",
    index: "05",
    title: "Self-Improving LLM System",
    category: "LLM / DATA PIPELINES",
    oneLiner: "A feedback-driven LLM lifecycle connecting inference quality to data curation and retraining orchestration.",
    overview:
      "A closed-loop LLM pipeline designed to use response feedback as an input to quality evaluation, data curation, and retraining orchestration. PostgreSQL triggers coordinate the improvement workflow rather than treating inference as a one-off operation.",
    stack: ["LLaMA 3.1", "LangChain", "PostgreSQL", "Python"],
    live: "https://traveler-llm-shady-nights.streamlit.app",
    repo: "https://github.com/ShadyNights/ai-travel-planner",
    featured: true,
    accent: "amber",
    metrics: [
      { value: "70% → 85%", label: "Response quality", context: "Reported across 100+ sample batches" },
      { value: "3.0 → 4.5", label: "User rating", context: "Reported project result" },
      { value: "90%", label: "Fewer low-quality outputs", context: "Reported project result" },
    ],
    problem:
      "An LLM product can keep generating weak responses unless user feedback is connected to a repeatable quality-improvement loop.",
    approach: [
      "Built a feedback-driven inference workflow using LLaMA 3.1 and LangChain.",
      "Used PostgreSQL trigger-based orchestration to coordinate retraining-related tasks.",
      "Connected inference, evaluation, data curation, and retraining triggers into a closed loop.",
    ],
    architecture: ["Prompt and inference", "Feedback capture", "Quality evaluation", "Data curation", "PostgreSQL trigger-based orchestration"],
    security: ["Separate evaluation and inference responsibilities", "Keep retraining orchestration explicit and inspectable", "Validate feedback quality before using it as training input"],
    outcomes: ["Response quality reported from 70% to 85%", "User rating reported from 3.0 to 4.5", "90% reduction in low-quality outputs across 100+ sample batches"],
    caveat:
      "Quality and rating figures are reported in the résumé. Publish scoring rubrics, sample selection, evaluation prompts, and the baseline comparison to make the result independently interpretable.",
  },
];

export const experience = [
  {
    period: "2024 — PRESENT",
    role: "Independent Systems & AI Engineer",
    organization: "Self-initiated engineering work",
    details: [
      "Architected and deployed five production-grade systems across AI inference, cybersecurity, and backend engineering.",
      "Managed end-to-end system design, security architecture, and CI/CD deployment pipelines for live applications.",
      "Applied zero-trust authentication, AES-256-GCM encryption, LLM safety override layers, threat modeling, and vulnerability analysis across authentication, NLP, and clinical AI systems.",
    ],
  },
];

export const education = [
  { period: "2024 — 2028", qualification: "B.Tech — Computer Science Engineering (Cybersecurity)", institution: "G.H. Raisoni College of Engineering, Nagpur" },
  { period: "2024", qualification: "HSC — Science (PCMB + IT)", institution: "TES's Bhusawal Arts, Science & Nahata Commerce College" },
  { period: "2022", qualification: "SSC — CBSE", institution: "Dr. Ulhas Patil English Medium School, Bhusawal" },
];

export const certifications = [
  "Introduction to Cybersecurity — Cisco Networking Academy",
  "Cybersecurity IAM Developer Simulation — Tata Consultancy Services",
  "Cyber Virtual Experience Program (Log Analysis, Breach Investigation, Web Security Assessment) — Deloitte Australia",
  "GenAI-Powered Data Analytics Program — Tata Group",
  "Cybersecurity Awareness & Phishing Simulation — Mastercard",
  "Cybersecurity & Generative AI in Security — IBM SkillsBuild",
];

export const achievements = [
  { title: "2nd Place", event: "IDEA 3 Hackathon 2025", detail: "Led a team and built an AI-powered system under competitive conditions." },
  { title: "Top 3 Winner", event: "HTTPS Finder Challenge — AI Odyssey 2025", detail: "Recognized in a cybersecurity-focused challenge." },
  { title: "Top 10 Finalist", event: "AI Odyssey Hackathon 2025", detail: "Finalist in the AI Odyssey hackathon." },
  { title: "Event Lead & Speaker", event: "GenXCyber", detail: "Delivered a technical session on Generative AI, Agentic AI, and Cybersecurity, covering threat modeling, prompt engineering, and SOC-level workflows." },
  { title: "Event Lead & Organizer", event: "INNOVEX AI Hackathon", detail: "Designed an AI-first evaluation framework with structured judging, multi-stage selection, and high-concurrency operational handling." },
  { title: "Technical Lead", event: "E-Cell", detail: "Led technical initiatives and system design across student-driven engineering projects." },
  { title: "Member", event: "IEEE Computational Intelligence Society (IEEE CIS)", detail: "Active contributor to AI-focused initiatives and cybersecurity programs." },
];

export const principles = [
  { number: "01", title: "Security is an architectural decision", text: "Identity, data protection, and threat boundaries belong in the design — not as a final checklist." },
  { number: "02", title: "AI needs defined operating limits", text: "Model capability is useful only when evaluation, deterministic controls, and human responsibility are explicit." },
  { number: "03", title: "Systems should be observable", text: "Good engineering makes behavior traceable through meaningful logs, correlation, tests, and measurable outcomes." },
  { number: "04", title: "Build for the real constraint", text: "Latency, reliability, data integrity, and maintainability matter as much as a successful demo." },
];
