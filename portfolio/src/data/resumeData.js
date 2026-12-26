export const profile = {
  name: 'Ashvini Kumar Gautam',
  role: 'AI & Generative AI Engineer',
  location: 'Sonbhadra, Uttar Pradesh, India',
  email: 'ashvini1275@gmail.com',
  phone: '+91-7897622597',
  linkedin: 'https://www.linkedin.com/in/ashvini-kumar-gautam-867525307/',
  github: 'https://github.com/ashvinikumargautam',
  portfolio: 'https://ashvinikumargautam.vercel.app/',
  summary:
    'Computer Science undergraduate focused on AI Engineering and Generative AI, with hands-on experience building retrieval-augmented applications, AI chatbots, and full-stack software. Skilled in Python, LangChain, LLM APIs, vector search, FastAPI, and React, with practical experience in document processing, semantic retrieval, backend development, and AI application workflows.',
}

export const highlights = [
  { value: '~200 ms', label: 'RAG retrieval latency' },
  { value: '45%', label: 'Higher accuracy (Medical RAG)' },
  { value: '70%', label: 'Less misinformation' },
  { value: 'Top 5%', label: 'Department ranking (CSE)' },
]

export const skillGroups = [
  {
    label: 'Programming',
    items: ['Python', 'SQL', 'Java', 'C++', 'JavaScript'],
  },
  {
    label: 'Generative AI & Agentic AI',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'Mem0',
      'Hugging Face',
      'Prompt Engineering',
      'OpenAI API',
      'Groq API',
      'AI Agents',
    ],
  },
  {
    label: 'Machine Learning & NLP',
    items: [
      'Scikit-learn',
      'TensorFlow',
      'Keras',
      'NLTK',
      'Machine Learning',
      'Deep Learning',
    ],
  },
  {
    label: 'Databases & Retrieval',
    items: [
      'MongoDB',
      'Neo4j',
      'FAISS',
      'Pinecone',
      'Qdrant',
      'Vector Search',
      'Embeddings',
      'PostgreSQL',
    ],
  },
  {
    label: 'Backend & Web',
    items: [
      'FastAPI',
      'Flask',
      'REST APIs',
      'React',
      'TypeScript',
      'HTML',
      'CSS',
      'Web APIs',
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
      'Jupyter Notebook',
      'Google Colab',
      'Git',
      'GitHub',
      'Cloudflare Pages',
      'Render',
      'Docker',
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
      'Built DocPulse, a browser-based PDF compression tool using client-side Web APIs.',
      'Implemented local file processing, eliminating the need for server-side uploads in the core compression workflow.',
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
    title: 'Ashvi AI — Full-Stack AI Assistant',
    period: 'Ongoing',
    stack: ['React', 'FastAPI', 'OpenAI API', 'MongoDB', 'Mem0', 'Neo4j'],
    metrics: ['Persistent Memory', 'Graph Analysis', 'JWT Auth'],
    points: [
      'Developing a full-stack AI assistant using React, FastAPI, and OpenAI APIs for LLM-powered conversations.',
      'Implemented MongoDB-backed user management, JWT authentication, email verification, and protected REST APIs.',
      'Integrated Mem0 for persistent memory and Neo4j for graph-based project relationships, codebase analysis, and dependency impact analysis.',
    ],
    links: [
      // TODO: Add your Live Demo and GitHub repo URLs when ready
    ],
  },
  {
    title: 'Medical Chatbot — Generative AI RAG',
    period: 'Sep 2025 – Nov 2025',
    stack: ['Python', 'LangChain', 'Groq API', 'FAISS', 'Flask'],
    metrics: ['45% Higher Accuracy', '70% Less Misinformation', '~300 ms Latency'],
    points: [
      'Developed a medical information chatbot using a RAG pipeline, document chunking, indexing, backend services, and safety-oriented response protocols.',
      'Reported 45% higher accuracy, 70% less misinformation, and approximately 300 ms latency in project evaluation.',
    ],
    links: [
      // TODO: Add your Live Demo and GitHub repo URLs when ready
    ],
  },
  {
    title: 'RAG-Based AI Teaching Assistant',
    period: 'Mar 2025 – Apr 2025',
    stack: ['Python', 'LangChain', 'FAISS', 'Embeddings', 'Vector Search'],
    metrics: ['~200 ms Retrieval', '40% Higher Relevance', '60% Fewer Hallucinations'],
    points: [
      'Engineered a document-grounded RAG workflow with document ingestion, text chunking, embeddings, LangChain, FAISS, and Top-K similarity retrieval.',
      'Optimized retrieval to approximately 200 ms and reported 40% higher answer relevance and 60% fewer hallucinations in project testing.',
    ],
    links: [
      // TODO: Add your Live Demo and GitHub repo URLs when ready
    ],
  },
  {
    title: 'WiSense — Wi-Fi Human Movement Sensing Platform',
    period: 'Full-Stack ML',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Scikit-learn', 'PostgreSQL'],
    metrics: ['WebSocket Live Feed', 'JWT Auth', 'Docker Compose'],
    points: [
      'Built a full-stack platform to detect human movement from Wi-Fi Channel State Information (CSI), with a FastAPI + WebSocket backend and a React/TypeScript dashboard for real-time visualization.',
      'Implemented JWT-based authentication, an auto-trained Scikit-learn model to classify movement states (no movement / movement / walking) from simulated and ESP32-based CSI signals, and PostgreSQL (via SQLAlchemy) for persistence.',
      'Containerized the app with Docker Compose for one-command setup across backend, frontend, and database.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://wisense-frontend.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/ashvinikumargautam/WiSense' },
    ],
  },
  {
    title: 'theDoc Pulse — Client-Side Document Tools',
    period: 'Cloudflare Pages',
    stack: ['HTML', 'CSS', 'JavaScript', 'Web APIs', 'WASM', 'Flask'],
    metrics: ['14+ Tools', 'Zero Server Uploads'],
    points: [
      'Architected and deployed 14+ document manipulation tools using an AI-first workflow, cutting development lifecycle by 60%; deployed on Cloudflare Pages for global edge performance and Render for backend.',
      'Implemented zero-server architecture using WebAssembly (WASM), PDF-lib, and PDF.js — ensuring 100% client-side processing and zero data privacy risk.',
    ],
    links: [
      // TODO: Add your Live Demo URL when ready
    ],
  },
  {
    title: 'Housing Prices Prediction (Kaggle Competition)',
    period: 'ML Regression',
    stack: ['Python', 'Scikit-learn', 'Pandas'],
    metrics: ['Feature Engineering', 'Model Validation'],
    points: [
      'Built a machine learning model to predict house prices using feature engineering and regression techniques on real-world housing data.',
      'Handled missing values, categorical encoding, and data preprocessing to improve model performance.',
      'Trained and evaluated multiple models to optimize prediction accuracy on validation data.',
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
    name: '3rd Position — Internal Smart India Hackathon (SIH) 2025',
    detail: 'Team "Bridge Builders" (Problem ID 25017), Rajkiya Engineering College Sonbhadra',
    year: '2025',
  },
]
