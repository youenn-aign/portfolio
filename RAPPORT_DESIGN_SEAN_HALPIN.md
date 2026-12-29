# Rapport d'Analyse Design — Portfolio Sean Halpin

**Source :** https://www.seanhalpin.xyz/
**Date d'analyse :** 29/12/2026
**Objectif :** Reproduire l'UI/UX, la palette de couleurs, la typographie et la structure du portfolio pour un nouveau site Angular.

---

## 1. Vue d'ensemble

Le portfolio de Seán Halpin est un site de product designer avec une esthétique colorée, chaleureuse et artisanale. Le thème est **clair par défaut** (fond beige chaud), avec une couleur de texte vert forêt profond. L'ambiance est à la fois professionnelle et expressive — pas minimaliste, mais soignée et lisible.

---

## 2. Palette de Couleurs

| Élément | Couleur | Hex | RGB | Usage |
|---------|---------|-----|-----|-------|
| Fond principal | Beige chaud / off-white | `#EDE7DE` | `rgb(237, 231, 222)` | Background du body, sections, cartes |
| Texte principal | Vert forêt profond | `#025A4E` | `rgb(2, 90, 78)` | Titres, paragraphes, navigation |
| Texte secondaire / accents | À vérifier (probablement dégradés ou tons complémentaires) | — | — | Liens, boutons, survols |
| Bordures / séparateurs | À définir | — | — | Séparateurs de sections |

> **Note :** Le site utilise un thème clair (light mode) par défaut. Aucune détection de thème sombre n'a été observée sur les pages visitées. Le contraste texte/fond est excellent (0 erreur de contraste détectée par l'audit WCAG).

---

## 3. Typographie

### Police principale
```
font-family: gt, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Canta, sans-serif;
```

- **Police primaire :** "gt" (police personnalisée ou spécifique au designer)
- **Fallbacks système :** -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Canta
- **Taille H1 :** ~114.55 px (très grand, impactant)

### Hiérarchie typographique observée

| Élément | Taille approximative | Contexte |
|---------|---------------------|----------|
| H1 (Hero) | ~114 px | "Hi. I'm Seán. A Designer." / "I'm Seán." |
| H2 (Section) | ~64 px | "AI", "Articles", "Plugins", "Mobile", "Doodler", "Droplette" |
| H3 (Sous-titre) | ~44 px | "Make it", "Collaborate", "Accessible FTW", "Keep experimenting" |
| Texte de base | ~16-18 px | Paragraphes, descriptions de projets |
| Navigation | ~16 px | Work, About, Play, Notes, Contact |

---

## 4. Structure et Navigation

### Menu de navigation (présent sur toutes les pages)

Position : Header fixe en haut, largeur pleine

| Item | Lien | Type |
|------|------|------|
| Work / | `/` (accueil) | Link |
| About | `/about` | Link |
| Play | `/fun` | Link |
| Notes | `/notes` | Link |
| Contact | — | Bouton |

Le texte "Work /" indique que l'accueil est la section Work. La barre oblique suggère une navigation hiérarchique ou simplement un style de marque.

### Pages identifiées

| Page | URL | Contenu principal |
|------|-----|-------------------|
| Accueil / Work | `/` | Hero + grille de projets (6 projets visibles) |
| About | `/about` | Présentation, parcours professionnel, valeurs, photos |
| Play / Fun | `/fun` | Collection d'outils et plugins créés (Wire Box, Figchat, Outline, Custoji, Droplette, Annotator, Browso, Cover Status, Jeffsum) |
| Notes | `/notes` | Non visitée (lien présent dans la nav) |
| 404 | `/colophon` (inexistant) | Page "Whoops" avec lien "Home" |

---

## 5. Composants et Sections

### 5.1 Hero Section

- **Titre principal :** "Hi. I'm Seán. A Designer." (sur l'accueil) / "I'm Seán." (sur About)
- **Sous-titre :** "I'm passionate about crafting experiences that are engaging, accessible, and user-centric."
- **Taille du titre :** Très grande (~114 px), occupant toute la largeur
- **Disposition :** Texte à gauche, potentiellement avec un élément visuel à droite

### 5.2 Grille de Projets (page d'accueil)

Disposition en grille réactive avec des cartes de projet :

| Projet | Catégorie | Taille de carte | Image |
|--------|-----------|-----------------|-------|
| HELP SCOUT AI | Work | Grande (439×550) | 810×422 |
| HELP SCOUT Articles | Work | Grande (732×550) | 1300×600 |
| FIGMA Plugins | Play | Grande (732×550) | 1300×600 |
| HELP SCOUT Mobile | Play | Moyenne (439×550) | 311×620 |
| MULTIPLAYER Doodler | Play | Grande (732×159) | 464×177 |
| FIGMA Droplette | Play | Moyenne (439×159) | 311×466 |

Chaque carte contient :
- Un **heading** avec le nom du projet (ex: "HELP SCOUT AI")
- Une **image** illustrative du projet
- Un **lien** vers la page détaillée du projet (ex: `/work/ai`)

### 5.3 Section "In Progress."

Section intermédiaire avec le titre "In Progress." et le sous-titre "Work in various states of design and development, from side projects, to in-flight product design and development."

### 5.4 Section About — Valeurs

Quatre valeurs présentées avec des numéros :

1. **01 Make it** — "I sketch wireframes and make prototypes. Talking through tactile designs existing in the browser is worth its weight. Design tools only carry you so far; the rest should be realized with a link my team can rally around."
2. **02 Collaborate** — "Good design is not created in a vacuum but rather in a shared space. It must be facilitated and iterated upon as a team."
3. **03 Accessible FTW** — "I aim to make everything I design accessible to all for one main reason - it's the right thing to do."
4. **04 Keep experimenting** — "Everything I create is subject to change and experimentation. Not everything will work, but it's worth trying - and learning from what doesn't."

### 5.5 Footer

Position : bas de page, largeur pleine

```
© 2026 Seán Halpin • Colophon Elsewhere Figma Github Posts CV LinkedIn Contact Message
```

Liens : Colophon, Elsewhere, Figma, Github, Posts, CV, LinkedIn, Contact, Message

---

## 6. Spécificités UX et Interaction

| Fonctionnalité | Observation |
|----------------|-------------|
| **Navigation** | Header fixe, liens texte simples, bouton Contact distinct |
| **Images** | Photos de projets en grande taille, ratios variables (paysage et portrait) |
| **Canvas** | Un élément `<canvas>` est présent sur chaque page (potentiellement pour des effets visuels ou des animations) |
| **Boutons div** | Une série de boutons "div" (45×60 px) alignés horizontalement — probablement un élément décoratif ou interactif (pixel art / grille de couleur) |
| **Erreur console** | Sur `/about` : `Uncaught TypeError: Cannot read properties of null (reading 'insertAdjacentHTML')` — bug JavaScript existant sur le site original |
| **Responsive** | Le site s'adapte (éléments offscreen sur mobile/tablet selon le viewport) |
| **404 personnalisé** | Page "Whoops" avec design cohérent et lien "Home" |

---

## 7. Recommandations pour la Reproduction (Angular)

### Stack technique suggérée
- **Framework :** Angular (déjà décidé)
- **Styling :** Tailwind CSS ou SCSS avec variables CSS pour les couleurs
- **Polices :** Charger la police "gt" si disponible, sinon utiliser les fallbacks système
- **I18n :** Français / Anglais (prévu dans l'historique du projet)

### Structure de fichiers recommandée

```
src/app/
  core/
    data/
      projects.ts       # Données des projets
      skills.ts         # Données des compétences
      resume.ts         # Données du parcours
      data.service.ts   # Service de données
    theme/
      theme.service.ts  # Gestion du thème (clair/sombre)
    i18n/
      translate.service.ts
      translate.pipe.ts
      fr.ts
      en.ts
  shared/
    components/
      skill-card/
        skill-card.component.ts
  features/
    about/
      about.component.ts
    projects/
    contact/
```

### Thème
- Thème clair par défaut (fond `#EDE7DE`, texte `#025A4E`)
- Possibilité de thème sombre selon le navigateur (préférence utilisateur)
- Variables CSS pour les couleurs afin de faciliter le basclage

### Composants clés à créer
1. **NavbarComponent** — Navigation fixe avec Work/About/Play/Notes/Contact
2. **HeroComponent** — Grande section titre + sous-titre
3. **ProjectCardComponent** — Carte de projet avec image et titre
4. **ProjectGridComponent** — Grille réactive de projets
5. **ValuesComponent** — Quatre valeurs avec numéros (01-04)
6. **FooterComponent** — Pied de page avec liens sociaux et copyright
7. **SkillCardComponent** — Carte de compétence (déjà existant dans l'historique)

---

## 8. Points de Vigilance

1. **Police "gt" :** Cette police n'est pas une police web standard. Il faudra soit l'acheter/la licencier, soit trouver une alternative proche (serif raffinée ou géométrique).

2. **Bug sur /about :** Une erreur JavaScript existe sur le site original (`insertAdjacentHTML` sur null). À éviter dans la reproduction.

3. **Canvas :** Un élément canvas est présent sur toutes les pages. Son rôle exact n'est pas déterminé (décoratif ou fonctionnel). À investiguer si nécessaire.

4. **Contraste :** L'audit a détecté 0 problème de contraste, ce qui est excellent. Maintenir ce niveau d'accessibilité.

5. **Images :** Les images de projets sont en grande résolution (jusqu'à 1300×600). Prévoir l'optimisation (WebP, lazy loading).

---

## 9. Prochaines Étapes

1. Valider la palette de couleurs complète (notamment les couleurs d'accent et de survol)
2. Créer la structure du projet Angular
3. Implémenter les composants un par un en suivant ce rapport
4. Intégrer les données (projets, compétences, parcours)
5. Tester l'accessibilité et le responsive

---

*Rapport généré à partir de l'analyse visuelle de https://www.seanhalpin.xyz/ — Pages visitées : Accueil, About, Fun, 404.*