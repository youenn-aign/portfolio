# 📋 À compléter pour ton portfolio

Ce fichier recense toutes les informations dont j'ai besoin de ta part pour finaliser ton portfolio. Aucune modification n'a encore été apportée au code : tout est prêt à être mis à jour dès que tu me donnes les éléments.

---

## 1. Informations personnelles

| Élément | État actuel | Ce qu'il faut me donner |
|---------|-------------|-------------------------|
| Ton nom | `"Alex"` en dur dans `about.component.html` | Youenn AIGNELOT |
| Ton email | `contact@example.com` (placeholder) | youenn.aignelot@proton.me |
| Ton téléphone | Absent | on va pas mettre mon téléphone |
| Ta ville | `"Paris, France"` / `"Lyon, France"` (placeholders) | "Nantes, France" |
| Ton GitHub | `https://github.com/` (vide) | Lien vers ton profil GitHub |
| Ton LinkedIn | `https://linkedin.com/` (vide) | Lien vers ton profil LinkedIn |
| Ta photo | Emoji `👨‍💻` dans `about.component.html` | Un fichier image (photo de profil) |
| Ton CV | Aucun fichier dans le repo | Un PDF ou autre document |

---

## 2. Tes vrais projets

Les 5 projets actuels dans `src/app/core/data/projects.ts` sont **fictifs** (noms génériques, descriptions templates, URLs `votre-nom`).

Pour chaque projet à conserver, merci de me fournir :

**Projet 1**
- Nom :
- Description courte (une phrase) :
- Description détaillée (2-3 phrases) :
- Technologies (liste séparée par des virgules) :
- Année de réalisation :
- Lien GitHub (ou "aucun") :
- Lien démo (ou "aucun") :
- En vedette sur la page d'accueil ? (oui/non) :
- Nom du fichier image (ex: `assets/images/mon-projet.jpg`) :

**Projet 2**
(même liste)

**Projet 3**
(même liste)

… et ainsi de suite pour tous les projets que tu souhaites présenter.

---

## 3. Parcours et formations

Dans `src/app/core/data/resume.ts`, les expériences et formations utilisent des placeholders :

- [ ] Nom réel de tes entreprises (actuellement : "Entreprise X", "Entreprise Y")
- [ ] Tes vrais postes
- [ ] Tes vraies périodes (ex: "2024 – 2025")
- [ ] Tes vraies localisations
- [ ] Tes vraies descriptions de missions (liste de tâches)
- [ ] Nom réel de tes écoles (actuellement : "IUT de votre ville", "Lycée de votre ville")
- [ ] Tes vrais diplômes
- [ ] Tes vraies périodes de formation
- [ ] Tes vrais détails de formation

---

## 4. Compétences

Dans `src/app/core/data/skills.ts`, 14 compétences sont déjà listées avec catégorie et niveau (0-100).

- [ ] Vérifier que cette liste correspond à tes compétences réelles
- [ ] Ajuster les niveaux si besoin
- [ ] Ajouter des compétences manquantes
- [ ] Retirer celles que tu ne souhaites pas afficher

---

## 5. Textes et traductions (français / anglais)

Dans `src/app/core/i18n/fr.ts` et `en.ts`, plusieurs textes sont génériques :

- [ ] Personnaliser le sous-titre du hero (actuellement : étudiant 3ème année BUT Informatique)
- [ ] Personnaliser le texte "À propos de moi"
- [ ] Personnaliser le sous-titre de chaque section (Compétences, Parcours, Projets, Contact)
- [ ] Personnaliser le pied de page (copyright)

---

## 6. Assets (images)

Le dossier `src/assets/` **n'existe pas**. Pour chaque projet, il faudra :

- [ ] Créer le dossier `src/assets/images/`
- [ ] Ajouter les captures d'écran de chaque projet
- [ ] Mettre à jour les chemins `image` dans `projects.ts` pour qu'ils pointent vers les vrais fichiers

---

## 7. Checklist récapitulative

Quand tu m'auras fourni ces éléments, je pourrai :

1. Remplacer les projets fictifs par tes vrais projets dans `projects.ts`
2. Mettre à jour tes infos personnelles (nom, email, téléphone, liens sociaux, photo)
3. Remplacer les entreprises/écoles par tes vrais parcours dans `resume.ts`
4. Ajuster tes compétences dans `skills.ts`
5. Personnaliser tous les textes dans `fr.ts` et `en.ts`
6. Ajouter les images dans `src/assets/images/`
7. Tester le build en local

---

## Fichiers concernés dans le repo

- `src/app/core/data/projects.ts` — données des projets
- `src/app/core/data/resume.ts` — expériences et formations
- `src/app/core/data/skills.ts` — compétences
- `src/app/features/about/about.component.html` — page À propos (nom, photo, texte)
- `src/app/features/contact/contact.component.html` — page Contact (liens sociaux, email)
- `src/app/core/i18n/fr.ts` — traductions français
- `src/app/core/i18n/en.ts` — traductions anglais

---

**Comment procéder :** réponds-moi avec les éléments que tu souhaites fournir en premier (même partiellement), et je m'occupe des modifications dans le code.
