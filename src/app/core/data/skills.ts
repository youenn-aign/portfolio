export interface Skill {
  name: string;
  category: 'langage' | 'framework' | 'outils' | 'base-de-donnees' | 'autre';
  level: number; // 0 à 100
}

export const SKILLS: Skill[] = [
  // Langages
  { name: 'TypeScript', category: 'langage', level: 85 },
  { name: 'JavaScript', category: 'langage', level: 80 },
  { name: 'Python', category: 'langage', level: 70 },
  { name: 'Java', category: 'langage', level: 65 },
  { name: 'C#', category: 'langage', level: 60 },
  // Frameworks
  { name: 'Angular', category: 'framework', level: 85 },
  { name: 'React', category: 'framework', level: 75 },
  { name: 'Node.js', category: 'framework', level: 70 },
  { name: 'Spring Boot', category: 'framework', level: 60 },
  // Outils
  { name: 'Git', category: 'outils', level: 80 },
  { name: 'Docker', category: 'outils', level: 65 },
  { name: 'Tailwind CSS', category: 'outils', level: 80 },
  { name: 'VS Code', category: 'outils', level: 90 },
  // Bases de données
  { name: 'MongoDB', category: 'base-de-donnees', level: 70 },
  { name: 'PostgreSQL', category: 'base-de-donnees', level: 65 },
  { name: 'MySQL', category: 'base-de-donnees', level: 60 },
  { name: 'Redis', category: 'base-de-donnees', level: 55 },
];

export const getSkillsByCategory = (category: Skill['category']) =>
  SKILLS.filter((s) => s.category === category);