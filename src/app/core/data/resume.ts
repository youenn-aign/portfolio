export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
  location: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  location: string;
  details: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    title: 'Développeur Fullstack (Alternance)',
    company: 'Entreprise X',
    period: '2025 – Aujourd\'hui',
    location: 'Paris, France',
    description: [
      'Développement de fonctionnalités avec Angular et Node.js',
      'Conception et maintenance d\'API REST',
      'Participation aux revues de code et aux cérémonies Agile',
    ],
  },
  {
    id: 'exp-2',
    title: 'Développeur Web (Stage)',
    company: 'Entreprise Y',
    period: '2024',
    location: 'Lyon, France',
    description: [
      'Création d\'un site vitrine avec React et Tailwind CSS',
      'Intégration de maquettes Figma en HTML/CSS',
      'Optimisation du référencement naturel (SEO)',
    ],
  },
];

export const EDUCATIONS: Education[] = [
  {
    id: 'edu-1',
    degree: 'BUT Informatique (BAC+3)',
    school: 'IUT de votre ville',
    period: '2023 – 2026',
    location: 'France',
    details: [
      'Spécialisation en développement d\'applications',
      'Projets : gestion de base de données, développement web, algorithmes',
    ],
  },
  {
    id: 'edu-2',
    degree: 'Baccalauréat Scientifique',
    school: 'Lycée de votre ville',
    period: '2020 – 2023',
    location: 'France',
    details: ['Spécialité Mathématiques et Sciences du Numérique'],
  },
];