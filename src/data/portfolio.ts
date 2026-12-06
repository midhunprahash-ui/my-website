import semanticSpikeArticle from "../content/articles/semantic-spike-language-framework.md?raw";

export const publicationAuthors =
  "Midhun Prahash SR, Rhea Alphonsa Jose, and Sam. V. George";

export const contactEmail = "midhunprahashh@gmail.com";
export const resumeHref = "/midhun-prahash-resume-aiml.pdf";
export const resumeFilename = "midhun-prahash-resume-aiml.pdf";

export const publicationDetails = {
  year: "2026",
  venue: "IEEE ICITIIT",
  kind: "Conference paper",
  title:
    "Enhancing Transformer-Based Hidden Suicidal Intention Detection with Sequential Modeling and Psycholinguistic Feature Fusion.",
  authors: publicationAuthors,
  summary:
    "Exploring hidden suicidal intent in text through transformer-based language modeling, sequential modeling, and psycholinguistic features.",
  href: "https://ieeexplore.ieee.org/abstract/document/11499725",
  scholarHref: "https://scholar.google.com/citations?user=Gg4KbxIAAAAJ&hl=en",
  bibtex: `@inproceedings{prahash2026enhancing,
  title={Enhancing Transformer-Based Hidden Suicidal Intention Detection with Sequential Modeling and Psycholinguistic Feature Fusion},
  author={Prahash SR, Midhun and Jose, Rhea Alphonsa and George, Sam V.},
  booktitle={2026 International Conference on Innovative Trends in Information Technology (ICITIIT)},
  year={2026},
  organization={IEEE}
}`,
};

export const patentDetails = {
  applicationNumber: "202541076262",
  type: "Patent application",
  focus: "Adaptive learning · AI in education",
  title:
    "Intelligent Agent for Personalized & Inclusive Learning Support System for Adaptive Learning with Agentic Strategies.",
  summary:
    "Personalized and inclusive learning support using agentic strategies to adapt the learning experience.",
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export type ProjectCategory = "retrieval" | "ml" | "speech-vision";

export type Project = {
  id: string;
  name: string;
  type: string;
  category: ProjectCategory;
  stack: string;
  description: string;
  href?: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  skills: string[];
};

export const experiences: Experience[] = [
  {
    id: "IIITK",
    company: "MINDS Research Lab, IIIT Kottayam",
    role: "Research Intern",
    period: "Jun 2026 - Present",
    bullets: [
      "Researching encoder-based transformers for detecting hidden suicidal intent in social media text, integrating sequential modeling and psycholinguistic features.",
    ],
  },
  {
    id: "cospin",
    company: "Cospin",
    role: "AI Engineering Intern",
    period: "Jan 2026 - Mar 2026",
    bullets: [
      "Built Python and FastAPI voice microservices for real-time speech ingestion, LLM orchestration, transcript persistence, and audio delivery.",
      "Engineered streaming ASR and TTS workflows with Google Speech-to-Text v2, Google Cloud Text-to-Speech, WebSockets, containers, and low-latency inference.",
    ],
  },
  {
    id: "lightcast",
    company: "Lightcast",
    role: "AI/ML Intern",
    period: "Sep 2025 - Jan 2026",
    bullets: [
      "Built a GraphRAG hybrid search and skill normalization pipeline for unstructured job descriptions and standardized taxonomy IDs.",
      "Designed Neo4j knowledge graphs with aliases, category relationships, vector indexes, Gemini 2.5 Flash workflows, and all-mpnet-base-v2 embeddings.",
      "Implemented exact match, alias resolution, semantic similarity, hierarchical context search, and threshold tuning to reduce hallucinations and improve precision.",
    ],
  },
  {
    id: "orion",
    company: "Orion Governance",
    role: "Machine Learning Intern",
    period: "Jun 2025 - Jul 2025",
    bullets: [
      "Developed a fuzzy string matching Random Forest classifier in Scikit-learn and Pandas with 89% accuracy for unauthorized username detection.",
    ],
  },
];

export const earlierProjects: Project[] = [
  {
    id: "hairline-ai",
    name: "Hairline AI",
    type: "Computer vision",
    category: "speech-vision",
    stack: "YOLOv8 / MediaPipe / OpenCV / SQL",
    description:
      "Facial analysis combining segmentation and landmark detection to measure and store facial proportions.",
  },
  {
    id: "studentai",
    name: "StudentAI",
    type: "RAG Learning Assistant",
    category: "retrieval",
    stack: "Python / FAISS / Sentence Transformers / OpenAI / OCR",
    description:
      "End-to-end educational RAG pipeline with OCR ingestion, semantic chunking, dense retrieval, source-grounded explanations, and question generation.",
  },
  {
    id: "uniguide",
    name: "UniGuide",
    type: "Production RAG System",
    category: "retrieval",
    stack: "FastAPI / PostgreSQL / Supabase / pgvector / JWT / RLS",
    description:
      "Multi-tenant institutional knowledge backend with vector search, full-text search, BM25, reranking, semantic caching, org-scoped controls, and streaming responses.",
  },
  {
    id: "username-matcher",
    name: "Username Matcher",
    type: "ML Security Application",
    category: "ml",
    stack: "Python / Scikit-learn / Pandas / Django / Fuzzy Matching",
    description:
      "Unauthorized username detection workflow using fuzzy string matching and a Random Forest model, integrated into a Django web application.",
  },
  {
    id: "review-analyzer",
    name: "Review Analyzer",
    type: "Sentiment Analysis",
    category: "ml",
    stack: "Selenium / NLTK / VADER / TextBlob / Matplotlib / Seaborn",
    description:
      "Automated scraping, sentiment classification, and visual summaries for product reviews across positive, negative, and neutral distributions.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Python", "SQL", "Java"],
  },
  {
    id: "ml",
    label: "Machine Learning",
    skills: [
      "Classification",
      "Feature Engineering",
      "Model Evaluation",
      "Threshold Tuning",
      "Scikit-learn",
      "PyTorch",
      "Computer Vision",
      "Transformers",
      "BERT",
    ],
  },
  {
    id: "llm",
    label: "NLP + LLM Systems",
    skills: [
      "RAG",
      "GraphRAG",
      "Semantic Search",
      "Hybrid Search",
      "Embeddings",
      "Reranking",
      "OpenAI API",
      "Google Gemini",
      "Prompt Engineering",
      "ASR / TTS",
    ],
  },
  {
    id: "infra",
    label: "Data Infrastructure",
    skills: [
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "pgvector",
      "FAISS",
      "Neo4j",
      "WebSockets",
      "SSE",
      "Docker",
      "Linux",
    ],
  },
];

export const contactLinks = [
  {
    label: "GitHub",
    href: "https://github.com/midhunprahash-ui",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/midhunprahash/",
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=Gg4KbxIAAAAJ&hl=en",
  },
  {
    label: "Email",
    href: `mailto:${contactEmail}`,
  },
];

export const projects: Project[] = [
  {
    id: "paperflow",
    name: "Paperflow",
    type: "Document intelligence",
    category: "retrieval",
    stack: "TypeScript / Python / Azure / Supabase",
    description:
      "A research reader that turns PDFs into navigable sections, tables, and figures while keeping the original source close at hand.",
    href: "https://github.com/midhunprahash-ui/paperflow",
  },
  {
    id: "cypher",
    name: "CYPHER",
    type: "Applied machine learning",
    category: "ml",
    stack: "Python / FastAPI / LightGBM / React",
    description:
      "Fraud-risk scoring from transaction and identity signals, with model comparisons and explanations in an analyst-facing interface.",
    href: "https://github.com/midhunprahash-ui/credit-card-fraud-detection",
  },
  {
    id: "studentai",
    name: "StudentAI",
    type: "AI for education",
    category: "retrieval",
    stack: "Python / FAISS / Sentence Transformers / Gemini",
    description:
      "An OCR-to-vector learning assistant that turns educational texts into evidence-backed explanations and targeted assessments.",
    href: "https://github.com/midhunprahash-ui/student.ai",
  },
  {
    id: "uniguide",
    name: "UniChat",
    type: "Retrieval systems",
    category: "retrieval",
    stack: "FastAPI / pgvector / LlamaIndex / Supabase",
    description:
      "A multi-tenant institutional knowledge assistant with semantic caching, row-level security, and streamed, citation-grounded answers.",
    href: "https://github.com/midhunprahash-ui/unichat-backend",
  },
  {
    id: "proof-shield",
    name: "Proof Shield",
    type: "Evidence workflows",
    category: "ml",
    stack: "OCR / Document verification / AI drafting",
    description:
      "A chargeback assistant that checks payment and delivery evidence, drafts cited responses, and keeps human approval in the process.",
    href: "https://github.com/midhunprahash-ui/proof-shield",
  },
  {
    id: "indic-tts",
    name: "Indic TTS",
    type: "Speech systems",
    category: "speech-vision",
    stack: "Python / Speech synthesis / Model evaluation",
    description:
      "A comparison workspace for Tamil, English, and Tanglish speech models, with side-by-side playback and latency tracking.",
    href: "https://github.com/midhunprahash-ui/indic-tts",
  },
];

export const articles = [
  {
    slug: "semantic-spike-language-framework",
    title:
      "Direct Semantic Spike Representations for Neuromorphic Language Processing",
    description:
      "A research framework for replacing pretrained dense embeddings with emergent spike-based language representations.",
    date: "2026-06-09",
    topic: "Neuromorphic NLP",
    readTime: "Research framework",
    content: semanticSpikeArticle,
  },
];

export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Publications", href: "/publications" },
  { label: "Patents", href: "/patents" },
  { label: "Articles", href: "/articles" },
] as const;

export async function downloadResumePdf(): Promise<void> {
  const response = await fetch(resumeHref);
  if (!response.ok) {
    throw new Error(`Unable to fetch résumé (${response.status})`);
  }
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = resumeFilename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

export async function copyTextToClipboard(text: string): Promise<void> {
  if (!navigator.clipboard?.writeText) {
    throw new Error("Clipboard API unavailable in this context");
  }
  await navigator.clipboard.writeText(text);
}
