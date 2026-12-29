export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  year: number;
}

export const PROJECTS: Project[] = [
  {
    id: 'projet-1',
    title: 'Application de gestion de tâches',
    description:
      'Application fullstack de gestion de tâches collaborative avec authentification, tableaux Kanban et notifications en temps réel.',
    shortDescription: 'Gestion de tâches collaborative avec Kanban',
    image: 'assets/images/task-manager.jpg',
    technologies: ['Angular', 'Node.js', 'MongoDB', 'Socket.io'],
    githubUrl: 'https://github.com/votre-nom/task-manager',
    demoUrl: 'https://task-manager-demo.vercel.app',
    featured: true,
    year: 2025,
  },
  {
    id: 'projet-2',
    title: 'Site e-commerce éco-responsable',
    description:
      'Plateforme de vente en ligne de produits écologiques avec panier, paiement simulé et espace admin pour la gestion des stocks.',
    shortDescription: 'E-commerce de produits écologiques',
    image: 'assets/images/ecommerce.jpg',
    technologies: ['React', 'Stripe', 'Firebase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/votre-nom/eco-shop',
    demoUrl: 'https://eco-shop.vercel.app',
    featured: true,
    year: 2025,
  },
  {
    id: 'projet-3',
    title: 'API météo avec cache',
    description:
      'API REST fournissant des prévisions météorologiques avec système de cache Redis pour optimiser les appels tiers.',
    shortDescription: 'API météo optimisée avec cache Redis',
    image: 'assets/images/weather-api.jpg',
    technologies: ['Python', 'FastAPI', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/votre-nom/weather-api',
    featured: false,
    year: 2024,
  },
  {
    id: 'projet-4',
    title: 'Portfolio personnel (ce site)',
    description:
      'Site portfolio développé avec Angular 22, Tailwind CSS et rendu côté serveur (SSR) pour une performance optimale.',
    shortDescription: 'Portfolio Angular 22 avec SSR',
    image: 'assets/images/portfolio.jpg',
    technologies: ['Angular', 'Tailwind CSS', 'SSR'],
    githubUrl: 'https://github.com/votre-nom/portfolio',
    featured: true,
    year: 2026,
  },
  {
    id: 'projet-5',
    title: 'Application de suivi de budget',
    description:
      'Application mobile-first de suivi de budget personnel avec catégorisation automatique des dépenses et graphiques.',
    shortDescription: 'Suivi de budget personnel mobile',
    image: 'assets/images/budget.jpg',
    technologies: ['Ionic', 'Capacitor', 'SQLite', 'TypeScript'],
    githubUrl: 'https://github.com/votre-nom/budget-tracker',
    featured: false,
    year: 2024,
  },
];

