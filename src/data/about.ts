export interface TimelineChapter {
  when: string;
  title: string;
  body: string;
}

export const about =
  "Hey, I’m Raúl. I’m never quite sure which title to introduce myself with: AI/ML Engineer, Data Scientist, Consultant, Bioinformatician, ... and trust me, I could go on. But if I had to sum it up in one sentence: I turn data into products that help people, one way or another. \n\n Wondering how I got here? Here’s my journey so far.";

export const timeline: TimelineChapter[] = [
  {
    when: '2016',
    title: 'Hello world!',
    body: "An optional programming course I took during high school introduced me to building blocks in Visual Basic (I know… don’t judge me) and completely changed how I saw software. From then on, every system I came across made me wonder how it was built.",
  },
  {
    when: '2019',
    title: 'Wait, can I do both?',
    body: 'Then came one of those big life decisions: picking a degree. I had two clear candidates: computer science, which I’d always liked, and genetics, a late but instant crush. Luckily, the then brand-new Bachelor’s in Bioinformatics crossed my path, and I realised I didn’t have to choose: it offered me the best of both worlds.'
  },
  {
    when: '2023 – 2026',
    title: 'Cancer research & deep learning',
    body: 'After graduating, I had the opportunity to join one of Spain’s leading genomics research institutes, the Centre for Genomic Regulation (CRG). There, I began applying novel computational techniques to cancer research, including designing and training deep learning models, which became a core part of my work.'
  },
  {
    when: '2024 – 2026',
    title: 'Specializing in data and machine learning',
    body: 'Alongside my research, I completed a Master’s in Health Data Science, deepening my knowledge of data science and machine learning while staying close to the life sciences.',
  },
  {
    when: '2026',
    title: 'A turning point',
    body: 'I decided to close my chapter at the CRG, and in research, to specialise further in machine learning and deep learning and start exploring generative AI. I joined Multiverse Computing, a young Spanish unicorn working on cutting-edge AI, on a six-month contract in its services arm, building solutions for external clients.',
  },
  {
    when: '2026 – now',
    title: 'Scaling up',
    body: 'Those months taught me a lot, exposing me to diverse projects, technologies and ways of working, and I wanted to keep growing that way. So I joined Accenture, a global leader in technology and AI consulting, as an AI Engineer in the AI innovation hub, where I currently build and deploy GenAI solutions for major banking clients.',
  },
];
