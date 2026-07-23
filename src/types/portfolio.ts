export interface PersonalInfo {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  about: string;
}

export interface NavigationItem {
  name: string;
  href: string;
}

export interface Statistic {
  value: string;
  label: string;
  icon: string;
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ExperienceAchievement {
  text: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: ExperienceAchievement[];
  highlight: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  objective: string;
  keyFeatures: string[];
  contributions: string[];
  architecture: string[];
  tags: string[];
  links: {
    demo?: string;
    github?: string;
    caseStudy?: string;
  };
  caseStudyContent?: {
    problem: string;
    solution: string;
    contributions: string[];
    techStack: string;
  };
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  link?: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
}

export interface GitHubStatsData {
  username: string;
  repositories: number;
  commits: number;
  stars: number;
  contributions: number;
}

export interface RadarChartValue {
  subject: string;
  A: number;
  fullMark: number;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  navigation: NavigationItem[];
  statistics: Statistic[];
  skillCategories: SkillCategory[];
  experience: Experience;
  projects: Project[];
  education: Education[];
  certifications: Certification[];
  journey: JourneyMilestone[];
  githubStats: GitHubStatsData;
  radarData: RadarChartValue[];
}
