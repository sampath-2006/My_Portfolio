import { Project, Skill, Experience, Achievement, Certification, BlogPost, NavLink, Contest } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contests", href: "#contests" },
  { label: "Achievements", href: "#achievements" },
  { label: "GitHub", href: "#github" },
  { label: "Certifications", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const PERSONAL_INFO = {
  name: "Ponduru Sampath Kumar",
  firstName: "Sampath",
  role: "AI/ML Engineer | Full Stack Developer | GenAI Enthusiast",
  roles: ["AI/ML Engineer", "Full Stack Developer", "GenAI Enthusiast"],
  tagline:
    "Passionate Computer Science student focused on Machine Learning, Deep Learning, NLP, and scalable full-stack applications.",
  email: "sampathkumarponduru5@gmail.com",
  github: "https://github.com/sampath-2006",
  linkedin: "https://www.linkedin.com/in/sampath-kumar-ponduru-5aa694356/",
  education: {
    institution: "National Institute of Technology, Durgapur",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2023 – 2027",
    logo: "/nit-durgapur.png",
  },
  interests: [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Software Development",
    "Computer Vision",
    "Generative AI",
  ],
  stats: {
    projects: 10,
    skills: 20,
    experience: 3,
  },
};

export const SKILLS: Skill[] = [
  // Languages
  { name: "Python", level: 92, category: "languages" },
  { name: "Java", level: 78, category: "languages" },
  { name: "C++", level: 75, category: "languages" },
  { name: "SQL", level: 80, category: "languages" },
  { name: "TypeScript", level: 30, category: "languages" },
  { name: "JavaScript", level: 35, category: "languages" },
  { name: "CSS", level: 35, category: "languages" },

  // Frameworks
  { name: "React", level: 35, category: "frameworks" },
  { name: "Next.js", level: 30, category: "frameworks" },
  { name: "Flask", level: 85, category: "frameworks" },
  { name: "Tailwind CSS", level: 40, category: "frameworks" },

  // AI/ML
  { name: "Machine Learning", level: 90, category: "ai-ml" },
  { name: "Deep Learning", level: 85, category: "ai-ml" },
  { name: "NLP", level: 80, category: "ai-ml" },
  { name: "GenAI", level: 78, category: "ai-ml" },
  { name: "TensorFlow", level: 82, category: "ai-ml" },
  { name: "PyTorch", level: 80, category: "ai-ml" },
  { name: "Scikit-learn", level: 88, category: "ai-ml" },
  { name: "Pandas", level: 90, category: "ai-ml" },
  { name: "Computer Vision", level: 76, category: "ai-ml" },

  // Tools
  { name: "Git/GitHub", level: 85, category: "tools" },
  { name: "Vercel", level: 78, category: "tools" },
  { name: "Data Structures", level: 82, category: "tools" },
  { name: "OOP", level: 85, category: "tools" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "vaidsys",
    company: "Vaidsys Technology",
    role: "Intern",
    type: "Internship",
    period: "May 2026 - Present",
    description:
      "Currently interning at Vaidsys Technology, contributing to software development and applying theoretical knowledge to real-world applications.",
    highlights: [
      "Software development and AI/ML integration",
      "Collaborating on scalable applications",
      "Building robust tech solutions",
    ],
    techStack: ["Python", "Machine Learning", "Software Development"],
  },
  {
    id: "plasmid",
    company: "Plasmid",
    role: "ML/DL Intern",
    type: "Virtual Internship",
    period: "2024",
    description:
      "Worked on machine learning and deep learning projects with a focus on data preprocessing, feature engineering, and model evaluation.",
    highlights: [
      "Data preprocessing & cleaning pipelines",
      "Feature engineering & selection",
      "SMOTE for imbalanced data handling",
      "Exploratory Data Analysis (EDA)",
      "Model evaluation & hyperparameter tuning",
    ],
    techStack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    id: "ediglobe",
    company: "Ediglobe",
    role: "Machine Learning Intern",
    type: "Virtual Internship",
    period: "2024",
    description:
      "Developed online fraud detection systems using machine learning techniques and Python-based implementations.",
    highlights: [
      "Online Fraud Detection system",
      "Machine Learning model development",
      "Python-based implementation",
      "Data analysis & visualization",
    ],
    techStack: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "deepfake-detection",
    title: "DeepFake Detection",
    description:
      "Advanced deepfake detection system using CNN and Transfer Learning with Xception model, achieving 92% accuracy in identifying manipulated media.",
    longDescription:
      "Built a sophisticated deepfake detection pipeline leveraging convolutional neural networks and transfer learning. The system uses the Xception architecture pre-trained on ImageNet, fine-tuned on deepfake datasets to achieve 92% classification accuracy.",
    techStack: ["Python", "TensorFlow", "Xception", "CNN", "OpenCV"],
    category: "ai-ml",
    githubUrl: "https://github.com/sampath-2006",
    highlights: [
      "92% detection accuracy",
      "CNN + Transfer Learning",
      "Xception architecture",
      "Real-time detection capability",
    ],
    imageUrl: "/projects/deepfake.png",
  },
  {
    id: "agricultural-platform",
    title: "Agricultural Platform",
    description:
      "Comprehensive agricultural platform featuring crop recommendation, disease detection, fertilizer prediction, and real-time crop prices.",
    longDescription:
      "Full-stack agricultural assistance platform combining machine learning models for crop recommendation, plant disease detection using computer vision, intelligent fertilizer prediction, and real-time crop price tracking.",
    techStack: ["React", "Flask", "Python", "TensorFlow", "REST API"],
    category: "full-stack",
    githubUrl: "https://github.com/sampath-2006",
    highlights: [
      "Crop recommendation engine",
      "Disease detection via CV",
      "Fertilizer prediction",
      "Real-time crop prices",
    ],
    imageUrl: "/projects/agriculture.png",
  },
  {
    id: "customer-churn",
    title: "Customer Churn Prediction",
    description:
      "ML-powered customer churn prediction system using RandomForest Classifier, deployed on Render with full CI/CD pipeline.",
    longDescription:
      "End-to-end machine learning pipeline for predicting customer churn using RandomForest Classifier. Features include data preprocessing, feature engineering, model training, and deployment on Render with GitHub integration.",
    techStack: ["Python", "Scikit-learn", "RandomForest", "Render", "Git"],
    category: "ai-ml",
    githubUrl: "https://github.com/sampath-2006",
    highlights: [
      "RandomForest Classifier",
      "Deployed on Render",
      "Full CI/CD pipeline",
      "Git/GitHub integration",
    ],
    imageUrl: "/projects/churn.png",
  },
  {
    id: "smart-surveillance",
    title: "Smart Surveillance System",
    description:
      "Intelligent surveillance system using computer vision for real-time object detection and anomaly detection in video feeds.",
    techStack: ["Python", "OpenCV", "YOLO", "Deep Learning"],
    category: "ai-ml",
    githubUrl: "https://github.com/sampath-2006",
    highlights: [
      "Real-time object detection",
      "Anomaly detection",
      "Video stream processing",
      "Alert system",
    ],
    imageUrl: "/projects/surveillance.png",
  },
  {
    id: "nlp-text-classification",
    title: "NLP Text Classification",
    description:
      "Natural Language Processing project for automated text classification using transformer-based models and traditional ML approaches.",
    techStack: ["Python", "NLTK", "Transformers", "Scikit-learn"],
    category: "nlp",
    githubUrl: "https://github.com/sampath-2006",
    highlights: [
      "Transformer-based models",
      "Text preprocessing pipeline",
      "Multi-class classification",
      "Performance benchmarking",
    ],
    imageUrl: "/projects/nlp.png",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    description:
      "Intelligent conversational AI chatbot built with modern NLP techniques and generative AI capabilities for context-aware responses.",
    techStack: ["Python", "GenAI", "NLP", "Flask", "REST API"],
    category: "nlp",
    githubUrl: "https://github.com/sampath-2006",
    highlights: [
      "Context-aware responses",
      "Generative AI powered",
      "RESTful API backend",
      "Conversation memory",
    ],
    imageUrl: "/projects/chatbot.png",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "deepfake-accuracy",
    title: "92% DeepFake Detection Accuracy",
    description:
      "Achieved 92% accuracy in deepfake detection using CNN and Transfer Learning with Xception model.",
    icon: "target",
    metric: "92%",
  },
  {
    id: "ml-internships",
    title: "ML Internship Excellence",
    description:
      "Successfully completed ML/DL internships at Plasmid, Ediglobe, and currently at Vaidsys, building real-world AI solutions.",
    icon: "briefcase",
    metric: "3",
  },
  {
    id: "academic-excellence",
    title: "NIT Durgapur Scholar",
    description:
      "Pursuing B.Tech in CSE at National Institute of Technology, Durgapur — one of India's premier institutions.",
    icon: "graduation-cap",
    metric: "NIT",
  },
  {
    id: "problem-solving",
    title: "Problem Solver",
    description:
      "Strong problem-solving skills demonstrated through competitive programming and real-world project implementations.",
    icon: "lightbulb",
    metric: "10+",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ml-cert",
    title: "Machine Learning Specialization",
    issuer: "Online Platform",
    date: "2024",
    skills: ["Machine Learning", "Python", "Scikit-learn"],
  },
  {
    id: "dl-cert",
    title: "Deep Learning Fundamentals",
    issuer: "Online Platform",
    date: "2024",
    skills: ["Deep Learning", "TensorFlow", "Neural Networks"],
  },
  {
    id: "python-cert",
    title: "Python for Data Science",
    issuer: "Online Platform",
    date: "2024",
    skills: ["Python", "Pandas", "NumPy", "Data Analysis"],
  },
];

export const CONTESTS: Contest[] = [
  {
    id: "f1-pit-stop",
    title: "F1 Pit Stop Prediction",
    platform: "Kaggle",
    description: "Developed highly accurate predictive models for Formula 1 pit stop strategies and race durations as part of a competitive data science challenge. Analyzed massive historical race datasets to optimize strategy predictions.",
    rank: "Rank 432 (Score: 0.9503)",
    githubUrl: "https://github.com/sampath-2006",
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "deepfake-detection-journey",
    title: "Building a DeepFake Detection System: My Journey",
    excerpt:
      "How I built a CNN-based deepfake detection system achieving 92% accuracy using transfer learning and the Xception architecture.",
    date: "2024-12-15",
    tags: ["AI/ML", "Deep Learning", "Computer Vision"],
    readTime: "8 min read",
  },
  {
    id: "ml-internship-learnings",
    title: "What I Learned During My ML Internship",
    excerpt:
      "Key takeaways from my machine learning internship — from data preprocessing to model deployment.",
    date: "2024-10-20",
    tags: ["Career", "Machine Learning", "Internship"],
    readTime: "5 min read",
  },
  {
    id: "future-of-genai",
    title: "The Future of Generative AI in Software Development",
    excerpt:
      "Exploring how GenAI is transforming the software development landscape and what it means for developers.",
    date: "2024-08-10",
    tags: ["GenAI", "Software Development", "Future Tech"],
    readTime: "6 min read",
  },
];

export const CHATBOT_QA = [
  {
    keywords: ["who", "about", "sampath", "name", "introduction"],
    answer:
      "Hi! I'm Sampath Kumar Ponduru, a B.Tech CSE student at NIT Durgapur. I'm passionate about AI/ML, Full Stack Development, and Generative AI. I love building intelligent systems that solve real-world problems!",
  },
  {
    keywords: ["education", "college", "university", "degree", "nit"],
    answer:
      "I'm pursuing B.Tech in Computer Science & Engineering at National Institute of Technology, Durgapur (2023-2027). It's one of India's premier engineering institutions.",
  },
  {
    keywords: ["skills", "technologies", "tech", "stack", "know"],
    answer:
      "My core skills include Python, Machine Learning, Deep Learning, NLP, GenAI, React, Next.js, Flask, TensorFlow, PyTorch, and more. I'm proficient in both AI/ML and full-stack development.",
  },
  {
    keywords: ["project", "work", "built", "portfolio"],
    answer:
      "I've built several projects including a DeepFake Detection System (92% accuracy), an Agricultural Platform with crop recommendation, a Customer Churn Prediction system, Smart Surveillance System, NLP Text Classification, and an AI Chatbot.",
  },
  {
    keywords: ["experience", "internship", "job", "work"],
    answer:
      "I've completed ML/DL internships at Plasmid (data preprocessing, SMOTE, EDA, model evaluation) and Ediglobe (Online Fraud Detection using ML). Both were valuable hands-on experiences in applied AI.",
  },
  {
    keywords: ["contact", "reach", "email", "hire", "connect"],
    answer:
      "You can reach me via the Contact section below, or connect with me on LinkedIn and GitHub. I'm always open to discussing interesting projects and opportunities!",
  },
  {
    keywords: ["deepfake", "detection", "cnn"],
    answer:
      "My DeepFake Detection project uses CNN with Transfer Learning and the Xception model architecture. It achieved 92% accuracy in identifying manipulated media content.",
  },
  {
    keywords: ["hello", "hi", "hey", "greetings"],
    answer:
      "Hey there! 👋 I'm Sampath's AI assistant. Ask me anything about his skills, projects, education, or experience!",
  },
];

export const SKILL_CATEGORIES = [
  { key: "languages", label: "Languages", icon: "code" },
  { key: "frameworks", label: "Frameworks", icon: "layers" },
  { key: "ai-ml", label: "AI / ML", icon: "brain" },
  { key: "tools", label: "Tools & Concepts", icon: "wrench" },
] as const;

export const PROJECT_CATEGORIES = [
  { key: "all", label: "All Projects" },
  { key: "ai-ml", label: "AI / ML" },
  { key: "full-stack", label: "Full Stack" },
  { key: "nlp", label: "NLP" },
] as const;
