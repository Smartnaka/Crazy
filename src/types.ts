export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  architectureFocus: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
  focus: string[];
}

export interface TopologyNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  protocol: string;
  guarantees: string[];
  samplePayload: string;
  position: [number, number, number];
}
