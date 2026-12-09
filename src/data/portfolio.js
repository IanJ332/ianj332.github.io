/* Change this file to get your personal Portfolio */

const emoji = (string) => string;

const splashScreen = {
  enabled: false,
  duration: 2000
};

// Summary And Greeting Section
const illustration = {
  animated: true
};

const greeting = {
  username: "Ian Jiang",
  fullLegalName: "Jisheng Jiang",
  title: "Software Engineer",
  subTitle: emoji(
    "Building **data-intensive backend systems, distributed services, and production AI infrastructure** with an emphasis on performance, reliability, and end-to-end product ownership."
  ),
  resumeLink: "https://drive.google.com/file/d/1LWvYgkYbMujArbqPk4KPg-zBK91V5-uk/view?usp=sharing",
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/IanJ332",
  linkedin: "https://www.linkedin.com/in/jisheng-jiang/",
  gmail: "jiangjs03@gmail.com",
  medium: "https://medium.com/@jiangjs03",
  agenticSkillsRepo: "https://github.com/sickn33/agentic-awesome-skills",
  display: true
};

// Enhanced Tech Stack & Skill Vault
const skillsSection = {
  title: "Technical Skills",
  subTitle: "ENGINEERING PROFICIENCY & ARCHITECTURAL STACK",
  introText: "",
  softwareSkills: [
    {
      category: "Backend & Distributed Systems",
      skills: [
        { name: "Java" },
        { name: "Spring Boot" },
        { name: "Python" },
        { name: "FastAPI" },
        { name: "GraphQL" },
        { name: "REST APIs" },
        { name: "PostgreSQL / PL/pgSQL" },
        { name: "Redis" },
        { name: "Cassandra" },
        { name: "Supabase" },
        { name: "Composite Keyset Pagination" },
        { name: "Concurrency Control" },
        { name: "Caching" },
        { name: "Query Optimization" }
      ]
    },
    {
      category: "ML & AI Infrastructure",
      skills: [
        { name: "PyTorch" },
        { name: "ONNX Runtime" },
        { name: "Transformers" },
        { name: "RAG" },
        { name: "Milvus" },
        { name: "FAISS" },
        { name: "NVIDIA Triton" },
        { name: "HAProxy" },
        { name: "Model Routing" },
        { name: "Persistent Context" },
        { name: "Multi-Agent Systems" },
        { name: "Multimodal Inference" }
      ]
    },
    {
      category: "Full Stack & Product",
      skills: [
        { name: "TypeScript / JavaScript" },
        { name: "React" },
        { name: "Flutter" },
        { name: "Dart" },
        { name: "Kotlin" },
        { name: "WebSockets" },
        { name: "Node.js" },
        { name: "Android MVVM" },
        { name: "API Integration" },
        { name: "Product Instrumentation" }
      ]
    },
    {
      category: "Cloud, Data & Reliability",
      skills: [
        { name: "AWS EKS" },
        { name: "Kubernetes" },
        { name: "Docker" },
        { name: "GCP" },
        { name: "Jenkins" },
        { name: "GitHub Actions" },
        { name: "CI/CD" },
        { name: "PostgreSQL RLS" },
        { name: "Neo4j" },
        { name: "MongoDB" },
        { name: "BigQuery" },
        { name: "Databricks" },
        { name: "E2E Testing" },
        { name: "Concurrency Testing" },
        { name: "Stress Testing" }
      ]
    }
  ],
  display: true
};

// Education Section
//
// ── ENTRY TEMPLATE ──────────────────────────────────────────────────────────
//   {
//     schoolName: "University",
//     logo: "/assets/images/xLOGO.png",
//     subHeader: "Degree",            // no parenthetical abbreviations
//     duration: "Mon YYYY - Mon YYYY" // or "Expected Graduation: Mon YYYY"
//     location: "City, ST",           // place only, same rule as experience
//     descBullets: ["GPA / honours / focus areas"]
//   }
// ────────────────────────────────────────────────────────────────────────────
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "University of Illinois Urbana-Champaign",
      logo: "/assets/images/uiucLOGO.png",
      subHeader: "Master of Computer Science",
      duration: "Expected Graduation: Dec 2026",
      location: "Urbana-Champaign, IL",
      descBullets: [
        "**GPA: 3.8 / 4.0**",
        "Researcher, AI Alignment Lab @ Illinois",
        "Graduate Research Assistant, Alawini Lab @ Illinois",
        "Research interests spanning distributed systems, AI infrastructure, multi-agent reasoning, and AI-assisted education"
      ]
    },
    {
      schoolName: "San José State University",
      logo: "/assets/images/sjsuLOGO.png",
      subHeader: "B.S. in Computer Science",
      duration: "2021 – 2025",
      location: "San Jose, CA",
      descBullets: [
        "**GPA: 3.7 / 4.0**",
        "Cum Laude",
        "Dean's Scholar, Computer Science Department"
      ]
    }
  ]
};

// Work Experience Section
//
// ── ENTRY TEMPLATE ──────────────────────────────────────────────────────────
// Card layout is fixed. Keep every entry filling the same slots, in this order:
//
//   {
//     role: "Job Title",                 // rendered as the card heading
//     company: "Organisation",           // rendered under the role as "@ Company"
//     companylogo: "/assets/images/x.png", // falls back to me.png if unavailable
//     location: "City, ST",              // TOP-RIGHT, prefixed with a pin icon.
//                                        // Place ONLY. Use "Remote" / "Remote · Open Source"
//                                        // when there is no office. Never put a role,
//                                        // sponsor or team name here.
//     date: "Mon YYYY - Mon YYYY",       // TOP-LEFT pill. Ongoing roles: "Mon YYYY - Present"
//                                        // or "Since Mon YYYY". Dates only — no role text.
//     url: "https://...",                // optional; turns "@ Company" into a link
//     descBullets: [                     // 2-4 bullets, impact-first, **bold** for
//       "**Verb phrase** ... metric.",   // key terms and metrics (only ** is parsed;
//     ]                                  // backticks and other markdown render literally)
//   }
// ────────────────────────────────────────────────────────────────────────────
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Software Engineer Intern",
      company: "The Paddock",
      companylogo: "/assets/images/paddockLOGO.png",
      location: "San Jose, CA",
      date: "May 2026 – Present",
      url: "https://apps.apple.com/us/app/thepaddock/id6757203697",
      descBullets: [
        "**Owned an end-to-end multi-vehicle platform expansion** across backward-compatible PostgreSQL schema evolution, motorcycle-specific NHTSA ingestion, type-aware backend/RPC paths, leaderboard logic, TypeScript integrations, and Flutter product workflows.",
        "**Reduced average leaderboard RPC latency from ~2.1 s to 6–11 ms** across ~2,100 functional, concurrency, and stress tests through denormalization, index-backed query pruning, and data-path redesign.",
        "Engineered **concurrency-safe social-graph pagination** across Flutter/Dart and PostgreSQL/PL/pgSQL RPCs using composite keyset cursors, CTEs, partial indexes, and deterministic relationship ordering to prevent duplicate or skipped records during concurrent mutations.",
        "Re-architected follower/following metrics from client-side row materialization to **database-side exact aggregation**, reducing network egress by **99.7%** while validating authorization, state isolation, and data integrity through RLS-aware multi-user integration testing."
      ]
    },
    {
      role: "Graduate Research Assistant",
      company: "University of Illinois Urbana-Champaign — Alawini Lab",
      companylogo: "/assets/images/uiucLOGO.png",
      location: "Champaign, IL",
      date: "Aug 2026 – Present",
      descBullets: [
        "**Productionized InstructKG-backed educational AI systems** across Canvas, PairLearn, and [Illinois Chat](https://chat.illinois.edu/), integrating research artifacts into real course environments without modifying or claiming ownership of the upstream InstructKG research pipeline.",
        "Built **cross-platform LTI integrations** that propagate authenticated user, course, section, and enrollment context into course-specific AI assistants and route students into the appropriate learning environment.",
        "Developed a dual-store feedback architecture using **PostgreSQL** for interaction capture and **Neo4j-backed knowledge graphs** for concept-level processing, supporting personalized student feedback and instructor-facing conceptual-gap analytics.",
        "Owned engineering support for the deployment layer through **CI/CD, unit testing, integration validation, and edge/corner-case testing**."
      ]
    },
    {
      role: "Co-founder / Software & AI Infrastructure Engineer",
      company: "VideoTutor.ai",
      companylogo: "/assets/images/videotutorLOGO.png",
      location: "San Jose, CA",
      date: "Jan 2024 – Oct 2025",
      url: "https://videotutor.io/en",
      descBullets: [
        "Built production **stateful LLM infrastructure** using Milvus/FAISS retrieval, persistent context, model/query routing, and token-aware orchestration for a product that reached **30K+ global DAU** by approximately Aug 2025.",
        "Reduced model/API costs by **30%** through query routing and context reuse across the shared CollegeBot → VideoTutor backend infrastructure.",
        "Designed retrieval and context-management workflows that controlled context growth and semantic drift, with **Databricks-to-FAISS index refreshes scheduled during lower-traffic periods**.",
        "Continued core infrastructure work through Aug 2025 before transitioning primarily into founder/handoff responsibilities through Oct 2025."
      ]
    },
    {
      role: "Co-founder / Software & AI Infrastructure Engineer",
      company: "CollegeBot.ai",
      companylogo: "/assets/images/collegebotLOGO.avif",
      location: "San Jose, CA",
      date: "Jan 2024 – Aug 2024",
      url: "https://collegebot.ai/",
      descBullets: [
        "Built Python-based AI backend infrastructure for a **Kimi.ai-supported education product reaching 10K+ DAU**, spanning Milvus vector retrieval, persistent persona memory, task decomposition, function calling, and token-aware context management.",
        "Reduced observed end-to-end product latency from approximately **3–5 seconds to just over 1 second** by eliminating unnecessary retrieval/cache work and moving automatic telemetry collection off the blocking user-response path.",
        "Developed **non-blocking application instrumentation** that preserved backend telemetry while preventing logging and analytics work from delaying user-visible output.",
        "Built retrieval and orchestration foundations later carried forward into the VideoTutor product line."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "Tripalink",
      companylogo: "/assets/images/Tripalink.png",
      location: "Los Angeles, CA",
      date: "Jun 2023 – Aug 2023",
      descBullets: [
        "**Designed and shipped a GraphQL rental-funnel instrumentation feature** inside an existing Java/Spring Boot microservice environment on AWS EKS/Kubernetes, persisting stage-level application events in PostgreSQL and reducing Data Science analysis turnaround by **~80%**.",
        "Owned delivery from Data Science requirements and implementation planning through GraphQL schema/resolvers, service and persistence logic, frontend API-contract integration, testing, and production rollout.",
        "Wrote **Python migration/backfill scripts** to move historically manual records into the new automated data-collection workflow.",
        "Optimized backend analytics retrieval paths through **Redis caching and PostgreSQL indexing**, improving team-measured retrieval performance by **25%**; validated releases using Jenkins CI/CD, Maven, Postman E2E/regression testing, and multi-day stress testing."
      ]
    },
    {
      role: "Researcher",
      company: "AI Alignment Lab @ Illinois",
      companylogo: "/assets/images/uiucLOGO.png",
      location: "Urbana-Champaign, IL",
      date: "Jan 2026 – Present",
      url: "https://aialignmentillinois.org/",
      descBullets: [
        "Continued research on **majority-error failure modes in Multi-Agent Debate**, where multiple agents can converge on the same incorrect reasoning and defeat simple majority voting.",
        "Led a small research group exploring **role-specialized agents, critic-guided debate, confidence-aware scoring, and iterative revision** for more reliable multi-agent reasoning.",
        "Extended earlier work on a targeted **225-question GSM8K majority-error benchmark**, improving targeted reasoning accuracy by **>40%** with critic-guided revision and confidence-aware orchestration."
      ]
    },
    {
      role: "Core Open-Source Contributor",
      company: "Agentic Awesome Skills",
      companylogo: "/assets/images/me.png",
      location: "Remote · Open Source",
      date: "Jun 2025 – Present",
      url: "https://github.com/sickn33/agentic-awesome-skills",
      descBullets: [
        "Built **Node.js, TypeScript, and Python developer tooling** for reusable AI-coding-assistant skills, including selective installation, metadata/catalog validation, and contributor workflows.",
        "Automated previously manual contributor-validation work through **quality/duplication checks, risk/hazard tagging, and GitHub Actions-based validation workflows**.",
        "Contributed backend-domain guidance covering **Cassandra/DynamoDB access patterns, partitioning, hot-partition concerns, single-table design, and denormalization**.",
        "Participated in early core-contributor design work while preserving the distinction between personally implemented tooling and the maintainer-owned final repository release/deployment process."
      ]
    },
    {
      role: "Software Engineer / Frontend Volunteer",
      company: "The Rabbit Haven",
      companylogo: "/assets/images/therabbithavenLOGO.png",
      location: "Santa Cruz, CA",
      date: "Nov 2022 – May 2025",
      descBullets: [
        "Built and maintained **React.js responsive frontend workflows** for a nonprofit rabbit-adoption organization.",
        "Modernized adoption workflows through digital forms and frontend improvements that reduced manual administrative friction and improved maintainability.",
        "Contributed long-term product/frontend engineering support for volunteer-facing and adoption-related web experiences."
      ]
    }
  ]
};

// Featured Projects & Research Showcase
//
// ── FEATURED ENTRY TEMPLATE (featuredProjects[] — large cards) ───────────────
//   {
//     projectName: "Name: Descriptive Subtitle",
//     id: "project-anchor",                // optional shareable link
//     image: "/assets/images/xLOGO.png",   // defaults to me.png when unbranded
//     subtitle: "Domain · Affiliation · Mon YYYY - Mon YYYY", // line under title;
//                                          // the only place dates are shown here
//     eventLink: { name: "Event name", url: "https://..." }, // optional
//     featuredSummary: "One paragraph. **Bold** the architecture and the result.",
//     descBullets: [ ... ],                // rendered beneath the summary
//     stack: ["Tag", "Tag"],               // rendered as chips
//     footerLink: [{ name: "View GitHub Repo", url: "https://..." }] // optional
//   }
//
// ── COMPACT ENTRY TEMPLATE (otherProjects[] — grid cards) ───────────────────
//   {
//     projectName: "Name",
//     image: "/assets/images/xLOGO.png",   // not rendered today; kept for parity
//     description: "Two or three sentences. **Bold** emphasis is supported.",
//     stack: ["Primary tag first"],        // only stack[0] is displayed
//     footerLink: [{ name: "View GitHub Repo", url: "https://..." }]
//   }
//
// Array order = page order; newest / most significant first.
// ────────────────────────────────────────────────────────────────────────────
const bigProjects = {
  title: "Selected Works & Agentic Projects",
  subtitle: "SOFTWARE ENGINEERING & AI RESEARCH",
  featuredProjects: [
    {
      id: "memo",
      projectName: "Memo — Protecting AI Agents from Dangerous Memories",
      image: "/assets/images/uiucLOGO.png",
      subtitle: "Research Prototype · Sep 2026 – Dec 2026",
      eventLink: {
        name: "Open-Source AI Security Hackathon · NDSS SafeOSE ’27",
        url: "https://safe-ose.github.io/hackathons.html"
      },
      featuredSummary: "AI agents remember information to help them work. But when memories are outdated or manipulated, an agent could expose sensitive data or act without permission. **Memo adds a security layer that checks what agents remember and what they are allowed to do.**",
      descBullets: [
        "Studied open-source memory systems including **Mem0, Hindsight, OpenViking, and Honcho** to understand how agent memory and permissions can fall out of sync.",
        "Built and evaluated safeguards against **manipulated memories, unauthorized actions, and sensitive data exposure**."
      ],
      stack: ["AI Agent Security", "Python", "SQLite", "NLIP"],
      footerLink: [
        {
          name: "Read Research Report",
          url: "https://github.com/IanJ332/Memo/blob/v4.0.0/paper/v4/MEMO_V4_Full_Research_Report.pdf"
        },
        {
          name: "View GitHub Repo",
          url: "https://github.com/IanJ332/Memo"
        }
      ]
    },
    {
      projectName: "GrayPulse: Robust Control-Plane Mitigation of Gray Failures in Distributed Inference",
      image: "/assets/images/uiucLOGO.png",
      subtitle: "First Author · Working Paper · Jan 2026 – Present",
      featuredSummary: "Built a **distributed inference reliability testbed** using NVIDIA Triton and HAProxy to study gray failures—partial backend degradation that contaminates latency and goodput while nodes remain reachable.",
      descBullets: [
        "Implemented controlled fault injection, request-level telemetry, backend assignment tracking, and **P50/P95/P99, success-rate, and goodput analysis** across distributed inference workloads.",
        "Reproduced a verified **167.687 ms P99 over 268,320 successful MobileBERT/SST-2 requests**, matching the working paper's 167.69 ms reference value through deterministic telemetry processing.",
        "Built reproducibility infrastructure around raw/derived artifact classification, provenance cleanup, checksums, deterministic reproduction scripts, and metric-definition validation."
      ],
      stack: ["Distributed Systems", "NVIDIA Triton", "HAProxy", "Python", "Fault Injection", "Tail Latency", "Telemetry"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/IanJ332/cs525_advanced_distributed_systems"
        }
      ]
    },
    {
      projectName: "Lite-MSA-Stream",
      image: "/assets/images/me.png",
      subtitle: "Real-Time Multimodal Inference · Aug 2025 – Dec 2025",
      featuredSummary: "Built a **CPU-only real-time multimodal inference pipeline** using asynchronous FastAPI/WebSocket ingestion, parallel processing, and optimized speech/text model serving.",
      descBullets: [
        "Combined VAD, ASR, HuBERT/Wav2Vec2 acoustic features, DistilRoBERTa-based text inference, and multimodal fusion using asynchronous producer/consumer queues.",
        "Achieved **<300 ms model input-to-output latency under stress testing** with approximately **85% held-out accuracy** on CPU-only inference.",
        "Supported alternative ASR deployment paths using **SenseVoiceSmall/FunASR and Faster-Whisper**, including CPU-oriented quantized deployment."
      ],
      stack: ["Python", "FastAPI", "WebSockets", "ONNX Runtime", "PyTorch", "ASR", "Multimodal ML"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/IanJ332/Lite-MSA-Stream"
        }
      ]
    },
    {
      projectName: "GeoPlant Fusion: Multimodal Species Prediction",
      image: "/assets/images/uiucLOGO.png",
      subtitle: "GeoAI Research · Dec 2025 – Jun 2026",
      featuredSummary: "Built a multimodal geospatial learning system over approximately **90K presence-absence surveys, 5M presence-only observations, and 11,255 plant species**.",
      descBullets: [
        "Fused Sentinel imagery, Landsat time series, bioclimatic signals, environmental features, and geographic metadata using modality-specific encoders, learned gating, and cross-modal attention.",
        "Achieved **0.22306 Sample-F1** compared with the **0.16490 official single-modality Landsat baseline**.",
        "Used **5-fold grid-based spatial validation** to reduce local spatial leakage and evaluated the limitations of incorporating much larger but lower-quality presence-only supervision."
      ],
      stack: ["PyTorch", "Multimodal Learning", "DINOv3", "ConvNeXt", "Cross-Modal Attention", "GeoAI"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/MaojieXu/CS598_GEOAI"
        }
      ]
    },
    {
      projectName: "BakeWise",
      image: "/assets/images/bake wise.png",
      subtitle: "Full-Stack AI / IoT System · Aug 2025 – Dec 2025",
      featuredSummary: "Built an Android/Kotlin and FastAPI system for **sensor-driven fermentation tracking, backward scheduling, and Gemini-assisted baking analysis**.",
      descBullets: [
        "Integrated real-time user/sensor context into Gemini-based analysis while separating model generation from downstream application actions.",
        "Designed a **sandboxed model-output validation layer** so AI-generated responses were checked before they could trigger application state changes.",
        "Created AI-assisted development guardrails that constrained Copilot-generated changes to explicit feature scopes and kept generated code synchronized with the active repository and teammate work."
      ],
      stack: ["Kotlin", "Android MVVM", "FastAPI", "Gemini API", "AI Guardrails", "IoT"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/IanJ332/BakeWise"
        }
      ]
    },
    {
      projectName: "Agentic Awesome Skills",
      image: "/assets/images/me.png",
      subtitle: "Core Open-Source Contributor · Developer Tooling",
      featuredSummary: "Contributed developer tooling and automated validation infrastructure for a large open-source ecosystem of reusable AI-coding-assistant skills.",
      descBullets: [
        "Built selective-install and contributor-validation tooling across **Node.js, TypeScript, and Python**.",
        "Automated metadata/catalog validation, content-quality checks, **risk/hazard tagging**, and GitHub Actions workflows.",
        "Authored backend and NoSQL guidance covering Cassandra/DynamoDB data modeling and distributed storage tradeoffs."
      ],
      stack: ["TypeScript", "Node.js", "Python", "GitHub Actions", "Developer Tooling", "Open Source"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/sickn33/agentic-awesome-skills"
        }
      ]
    }
  ],
  otherProjects: [
    {
      projectName: "Airbnb Market Intelligence Engine",
      image: "/assets/images/me.png",
      description: "Built a Python data pipeline over approximately **1.4 GB / 20M+ rows** across four U.S. markets using MongoDB for operational access and BigQuery for analytical workloads. Added a natural-language analytical routing layer using NVIDIA NIM / Llama 3.1 8B to select between MongoDB aggregation and BigQuery SQL paths.",
      stack: ["Data Engineering"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/IanJ332/CS498_FINAL_PRO"
        }
      ]
    },
    {
      projectName: "Sign Language Sentence Recognition",
      image: "/assets/images/how2signlogo.png",
      description: "Built TensorFlow/Keras sign-language recognition models on **How2Sign**, progressing from keypoint-LSTM baselines to MobileNetV2 + CNN-LSTM transfer learning with Optuna/Bayesian hyperparameter optimization; recorded **98.4% test-set aggregate accuracy**.",
      stack: ["Deep Learning"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/IanJ332/Sign_language_translator"
        }
      ]
    },
    {
      projectName: "MAD: Majority Error Debate",
      image: "/assets/images/uiucLOGO.png",
      description: "Studied failure modes where multiple LLM agents converge on the same incorrect reasoning. Built role-specialized agents, critic-guided debate, confidence-aware scoring, and iterative revision over a targeted **225-question GSM8K majority-error benchmark**.",
      stack: ["Multi-Agent Systems"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/nilgeoutim/CS546_MajorityErrorDebate"
        },
        {
          name: "Read Paper PDF",
          url: "https://github.com/nilgeoutim/CS546_MajorityErrorDebate/blob/main/CS546_GP.pdf"
        }
      ]
    },
    {
      projectName: "Liquidity: Distributed Banking System",
      image: "/assets/images/me.png",
      description: "Built backend components for a **Cassandra-backed distributed banking simulation**, using pessimistic locking and concurrency control around balance-changing operations to preserve consistency during concurrent financial transactions.",
      stack: ["Distributed Systems"],
      footerLink: [
        {
          name: "View GitHub Repo",
          url: "https://github.com/ehcaw/Liquidity"
        }
      ]
    },
    {
      projectName: "Helper Bob",
      image: "/assets/images/helperbobLOGO.svg",
      description: "Fine-tuned a **LLaMA-3-8B** code-oriented model using LoRA, low-bit quantization, and SFTTrainer, with model artifacts published through Hugging Face.",
      stack: ["LLM Fine-Tuning"],
      footerLink: [
        {
          name: "Open HuggingFace Model",
          url: "https://huggingface.co/Ian332/Helper_Bob"
        }
      ]
    }
  ],
  display: true
};

// Blogs Section
const blogSection = {
  title: "Blogs & Technical Writing",
  subtitle: "In-depth research on AI reasoning, hardware optimization, and model architectures.",
  displayMediumBlogs: true,
  blogs: [
    {
      url: "https://medium.com/@jiangjs03/the-quest-for-true-ai-reasoning-data-driven-approaches-and-extreme-hardware-optimization-1797a4b0bf47",
      title: "The Quest for True AI Reasoning: Data-Driven Approaches and Extreme Hardware Optimization",
      description:
        "Exploring current LLM reasoning limitations, the role of data-driven multi-agent protocols, and how hardware optimization unlocks next-generation AI reasoning capabilities."
    }
  ],
  display: true
};

const contactInfo = {
  title: emoji("Get in Touch ☎️"),
  subtitle: "Open to **backend systems, full-stack/product engineering, ML infrastructure, AI infrastructure, and applied research opportunities**.",
  email_address: "jiangjs03@gmail.com"
};

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  workExperiences,
  bigProjects,
  blogSection,
  contactInfo
};
