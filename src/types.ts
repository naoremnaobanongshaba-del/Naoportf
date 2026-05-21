export interface Project {
  id: string;
  title: string;
  category: 'Graphic Design' | 'Video Projects' | 'Motion Graphics' | 'Websites' | 'Branding Projects' | 'UI/UX Concepts';
  description: string;
  techs: string[];
  thumbnail: string;
  demoUrl?: string;
  behanceUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: 'Design & VFX' | 'UI/UX & Web';
  level: number; // percentage (e.g. 95)
  icon: string; // lucide icon name or logo identifier
  color: string; // Tailwind color class for glow/bar (e.g. "cyan", "violet", "emerald", "amber")
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  avatar: string;
}
