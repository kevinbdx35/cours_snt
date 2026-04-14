export interface Theme {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  path: string;
  duration: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'video' | 'interactive' | 'quiz' | 'playground' | 'simulator';
  image?: string;
  imageSource?: string;
  video?: {
    url: string;
    title: string;
    channel: string;
    duration: string;
    description: string;
  };
  playground?: {
    code: string;
    title?: string;
    description?: string;
    height?: string;
  };
  simulator?: {
    type: 'network' | 'database' | 'embedded' | 'algorithm' | 'data-visualization' | 'html-css';
    title?: string;
    description?: string;
    initialConfig?: Record<string, unknown>;
  };
}

export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  sections: Section[];
  quiz?: Quiz[];
  objectives: string[];
  sources: string[];
}