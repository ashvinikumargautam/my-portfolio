export const profile = {
  name: 'Ashvini Kumar Gautam',
  role: 'AI & Generative AI Engineer',
  location: 'Sonbhadra, Uttar Pradesh, India',
  email: 'ashvini1275@gmail.com',
  phone: '+91-7897622597',
  linkedin: 'https://www.linkedin.com/in/ashvini-kumar-gautam-867525307/',
  github: 'https://github.com/ashvinikumargautam',
  agensi: 'https://www.agensi.io/creators/ashvini-kumar-gautam',
  portfolio: 'https://my-portfolio-eight-taupe-56.vercel.app',
  summary:
    'Computer Science undergraduate focused on AI Engineering, Agentic AI, and Generative AI — shipping live full-stack RAG applications, voice-enabled AI agents, and published agent skills. Experienced in Python, FastAPI, React, LangChain, LangGraph, Gemini/OpenAI/Groq APIs, vector search (Pinecone, FAISS, Qdrant), Neo4j graph memory, and cloud deployment on Vercel and Render.',
}

export const highlights = [
  { value: '4 Live', label: 'Deployed AI web apps' },
  { value: '~200 ms', label: 'RAG retrieval latency' },
  { value: '45%', label: 'Higher accuracy (Medibot)' },
  { value: 'Top 5%', label: 'Department ranking (CSE)' },
]

export const skillGroups = [
  {
    label: 'Programming',
    items: ['Python', 'SQL', 'Java', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    label: 'Generative AI & Agentic AI',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'LangGraph',
      'AI Agents',
      'Voice Agents',
      'Mem0',
      'OpenAI API',
      'Gemini API',
      'Groq (Llama 3)',
      'Ollama',
      'Whisper',
      'Hugging Face',
      'Prompt Engineering',
    ],
  },
  {
    label: 'Machine Learning & NLP',
    items: [
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Sentence-Transformers',
      'NLTK',
      'Machine Learning',
      'Deep Learning',
      'Time Series Analysis',
    ],
  },
  {
    label: 'Databases & Retrieval',
    items: [
      'MongoDB',
      'PostgreSQL',
      'Neo4j',
      'Pinecone',
      'FAISS',
      'Qdrant',
      'Vector Search',
      'BM25',
      'Embeddings',
    ],
  },
  {
    label: 'Backend & Web',
    items: [
      'FastAPI',
      'Flask',
      'REST APIs',
      'WebSockets',
      'JWT Auth',
      'React',
      'Vite',
      'HTML',
      'CSS',
      'Web APIs',
      'WASM',
    ],
  },
  {
    label: 'Data & Tools',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Docker',
      'Gunicorn',
      'Git',
      'GitHub',
      'Vercel',
      'Render',
      'Cloudflare Pages',
    ],
  },
]

export const experience = [
  {
    role: 'Web Development Lead',
    org: 'Google Developer Groups (GDG) on Campus, REC Sonbhadra',
    period: 'Sep 2025 – Present',
    points: [
      'Led web development initiatives and contributed to technical activities within the GDG on Campus community.',
      'Built DocPulse, a browser-based document utility platform (14+ tools including PDF compression) using HTML, CSS, JavaScript, Web APIs, WebAssembly (WASM), PDF-lib, and PDF.js.',
      'Implemented 100% client-side file processing, eliminating server-side uploads in the core compression workflow.',
    ],
  },
  {
    role: 'Web Development Volunteer',
    org: 'Security & Privacy in Cyber World (SPCW)',
    period: 'Live Portal',
    points: [
      'Developed and deployed the official SPCW Certificate Distribution Portal on Netlify to automate credential issuance for course participants.',
      'Streamlined digital verification and downloads via a responsive UI, eliminating manual processing overhead for organizers.',
    ],
  },
]

export const projects = [
  {
    title: 'Ashvi AI — Voice-Enabled Agentic AI Platform',
    period: 'Ongoing',
    live: true,
    stack: ['React', 'Vite', 'FastAPI', 'OpenAI API', 'MongoDB', 'Mem0', 'Neo4j'],
    metrics: ['Planner/Executor Agent', 'Token Analytics', '1-Click Demo Login'],
    points: [
      'Built and deployed a voice-enabled AI agent with a planner/executor architecture, tool use, long-term memory (Mem0), and OpenAI token usage analytics — React + Vite on Vercel and FastAPI on Render.',
      'Implemented MongoDB-backed user management, JWT auth, HTTPS email verification (Resend/Brevo), and a 1-click Demo Login so visitors can test immediately without signup.',
      'Integrated Neo4j Aura dependency impact graphs with graceful service fallback and hosted security guardrails.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://ashvi-ai.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ashvinikumargautam/Ashvi-AI' },
    ],
  },
  {
    title: 'LectureLens — RAG-Based AI Teaching Assistant',
    period: 'Mar 2025 – Dec 2026',
    live: true,
    stack: ['Python', 'FastAPI', 'Gemini API', 'Whisper', 'Ollama', 'BM25', 'RAG'],
    metrics: ['HH:MM:SS Citations', 'Zero-DB LocalStorage', 'Published Agent Skill'],
    points: [
      'Built and shipped a zero-database lecture Q&A web app (Light/Dark editorial UI) supporting video/audio uploads (Whisper + ffmpeg or Gemini multimodal transcription), Markdown exports, and BYO Gemini API key.',
      'Engineered dual retrieval combining Gemini semantic embeddings (gemini-embedding-001) with a pure-Python BM25 fallback for 512 MB free-tier servers, plus inline clickable HH:MM:SS transcript citations.',
      'Also published as a reusable Agent Skill on Agensi.io for Claude Code, Cursor, Codex CLI, and Gemini CLI.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://rag-based-ai-teaching-assistant-nji0.onrender.com/' },
      { label: 'GitHub', href: 'https://github.com/ashvinikumargautam/RAG-based-AI-teaching-assistant' },
      { label: 'Agent Skill', href: 'https://www.agensi.io/creators/ashvini-kumar-gautam' },
    ],
  },
  {
    title: 'WiSense — Wi-Fi Human Movement Sensing Platform',
    period: 'Full-Stack ML',
    live: true,
    stack: ['Python', 'FastAPI', 'WebSockets', 'React', 'TypeScript', 'Scikit-learn', 'PostgreSQL', 'Docker'],
    metrics: ['Real-Time WebSockets', 'JWT Auth', 'Docker Compose'],
    points: [
      'Built and deployed a full-stack platform detecting human movement from Wi-Fi Channel State Information (CSI) with a FastAPI + WebSocket backend and React/TypeScript real-time dashboard.',
      'Implemented JWT authentication, an auto-trained Scikit-learn classifier (no movement / movement / walking), PostgreSQL persistence (SQLAlchemy), and Docker Compose orchestration.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://wisense-frontend.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ashvinikumargautam/WiSense' },
    ],
  },
  {
    title: 'Medibot — Medical Chatbot (RAG Pipeline)',
    period: 'Sep 2025 – Nov 2025',
    live: true,
    stack: ['Python', 'LangChain', 'Groq (Llama 3)', 'Pinecone', 'Sentence-Transformers', 'Flask', 'Gunicorn'],
    metrics: ['45% Higher Accuracy', '70% Less Misinformation', '~300 ms Latency'],
    points: [
      'Developed a medical information chatbot using LangChain, Groq Llama 3 8B, HuggingFace sentence-transformer embeddings, Pinecone vector database, and safety-oriented prompting.',
      'Deployed live on Render with Flask + Gunicorn, achieving 45% higher accuracy, 70% less misinformation, and ~300 ms latency in project evaluation.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://medibot-nbn2.onrender.com/' },
      { label: 'GitHub', href: 'https://github.com/ashvinikumargautam/Medibot' },
    ],
  },
  {
    title: 'theDoc Pulse — Client-Side Document Tools',
    period: 'GDG Project',
    live: false,
    stack: ['HTML', 'CSS', 'JavaScript', 'Web APIs', 'WASM', 'PDF-lib', 'PDF.js'],
    metrics: ['14+ Tools', '100% Client-Side'],
    points: [
      'Architected 14+ browser-based document manipulation tools (including PDF compression, merging, and editing) deployed on Cloudflare Pages for global edge performance.',
      'Implemented zero-server architecture using WebAssembly (WASM), PDF-lib, and PDF.js — ensuring 100% client-side processing and zero upload privacy risk.',
    ],
    links: [],
  },
  {
    title: 'Housing Prices Prediction (Kaggle Competition)',
    period: 'ML Regression',
    live: false,
    stack: ['Python', 'Scikit-learn', 'Pandas'],
    metrics: ['Feature Engineering', 'Model Validation'],
    points: [
      'Built a machine learning regression pipeline handling missing values, categorical encoding, and feature engineering on real-world housing data.',
      'Trained, tuned, and evaluated multiple models to optimize validation accuracy for Kaggle submissions.',
    ],
    links: [],
  },
]

export const education = {
  degree: 'B.Tech in Computer Science & Engineering',
  period: '2023 – 2027',
  school: 'Rajkiya Engineering College, Sonbhadra, Uttar Pradesh',
  score: 'CGPA: 7.6',
  highlight: 'Top 5% of Department',
  coursework: [
    'Machine Learning',
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Statistics & Probability',
    'Artificial Intelligence',
  ],
}

export const training = [
  {
    program: 'GCI World 2026 — Data Science & AI Program',
    org: 'Matsuo-Iwasawa Lab, The University of Tokyo',
    period: 'Sep 2026 – Dec 2026',
    link: {
      label: 'GitHub',
      href: 'https://github.com/ashvinikumargautam/gci-world-2026',
    },
    points: [
      'Completed hands-on coursework covering Python (NumPy, Pandas, Matplotlib), SQL, Supervised & Unsupervised Learning, Feature Engineering, Model Evaluation, and Time Series Analysis.',
      'Delivered the Final Assignment and participated in the course machine learning competition.',
    ],
  },
]

export const certifications = [
  {
    name: 'Google Gen AI Study Jams',
    detail: 'Completed Cloud Skills Foundation and Generative AI tracks',
    issuer: 'GDG on Campus REC Sonbhadra',
    year: 'Oct 2024',
  },
  {
    name: 'The Ultimate Job Ready Data Science Course',
    issuer: 'CodeWithHarry',
    year: 'Feb 2026',
  },
  {
    name: 'Machine Learning Specialization',
    issuer: 'Kaggle',
    year: '2026',
  },
]

export const achievements = [
  {
    name: 'Published AI Agent Skill — LectureLens (Video Lecture Q&A)',
    detail: 'Creator on Agensi.io — reusable timestamp-grounded lecture Q&A skill compatible with Claude Code, Cursor, Codex CLI, and Gemini CLI',
    year: '2026',
    link: {
      label: 'View on Agensi.io',
      href: 'https://www.agensi.io/creators/ashvini-kumar-gautam',
    },
  },
  {
    name: '3rd Position — Internal Smart India Hackathon (SIH) 2025',
    detail: 'Team "Bridge Builders" (Problem ID 25017), Rajkiya Engineering College Sonbhadra',
    year: '2025',
  },
]
