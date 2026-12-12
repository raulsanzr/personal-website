export interface Entry {
  when: string;
  title: string;
  subtitle?: string;
  detail?: string;
  bullets?: string[];
}

export interface Badge {
  src: string;
  alt: string;
}

export interface Group {
  heading: string;
  stacked?: boolean;
  wide?: boolean;
  entries?: Entry[];
  badges?: Badge[];
}

export const cv: Group[] = [
  {
    heading: 'Experience',
    entries: [
      {
        when: '2026 – now',
        title: 'AI Engineer at Accenture',
        detail: 'Implemented AI solutions for major clients in the banking sector.',
        bullets: [
          'Built an agentic RAG chatbot (LangGraph, AWS Bedrock) integrated with the client’s APIs, resolving customer queries. Shipped the solution to production with CI/CD, Docker and monitoring (LangFuse).',
          'Designed and deployed an AI-powered procurement system for a major international bank, cross-referencing >30,000 supplier contracts and invoices to identify over $620M in savings opportunities.',
        ],
      },
      {
        when: '2026 – 2026',
        title: 'ML Engineer at Multiverse Consulting',
        detail: 'Developed machine learning models for healthcare and defense.',
        bullets: [
          'Developed a computer vision (ResNet) model to predict cardiovascular diagnoses from ECG images, reaching F1>0.94 and optimizing for recall to minimize false negatives in a clinical setting.',
          'Built a time-series anomaly detection system for vehicle movement data in a defense project, adding explainability (SHAP) and real-time visualizations so end operators could understand and trust alerts.',
        ],
      },
      {
        when: '2023 – 2026',
        title: 'Data Scientist at Centre for Genomic Regulation',
        detail: 'Designed novel deep learning approaches for cancer research.',
        bullets: [
          'Designed and trained deep learning (CNN) models for mutational signature decomposition in cancer genomics, improving accuracy by 60% through architecture iteration and hyperparameter tuning.',
          'Used GAN-based data augmentation to generate synthetic labeled samples, improving model performance on low-data scenarios.',
        ],
      },
    ],
  },
  {
    heading: 'Education',
    entries: [
      {
        when: '2023 – 2025',
        title: 'Master’s, Health Data Science (EIT Label)',
        subtitle: 'Universitat Rovira i Virgili · Remote',
      },
      {
        when: '2019 – 2022',
        title: 'Bachelor’s, Bioinformatics',
        subtitle: 'Universitat Pompeu Fabra · Barcelona',
      },
    ],
  },
  {
    heading: 'Certificates',
    badges: [
      {
        src: '/aws-certified-cloud-practitioner.png',
        alt: 'AWS Certified Cloud Practitioner (CLF-02)',
      },
      {
        src: '/aws-certified-ai-practitioner.png',
        alt: 'AWS Certified AI Practitioner (AIF-C01)',
      },
    ],
  },
  {
    heading: 'Skills',
    wide: true,
    entries: [
      { when: 'Programming', title: 'Python (NumPy, pandas, matplotlib), SQL, R, bash' },
      { when: 'ML & Deep Learning', title: 'PyTorch, scikit-learn, Hugging Face, Optuna' },
      { when: 'GenAI & LLMs', title: 'RAG, LangGraph, LlamaIndex, model compression (pruning, quantization)' },
      { when: 'Cloud & MLOps', title: 'AWS (SageMaker, Bedrock, Lambda, EC2, S3), Docker, CI/CD, MLflow, W&B, Git' },
    ],
  },
];
