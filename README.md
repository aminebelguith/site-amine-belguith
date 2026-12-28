# Site personnel — Amine Belguith

Mini-projet de **Programmation Web I** (1ère année Génie Informatique, Institut International de Technologie — IIT Sfax, AU 2026-2027).  
Enseignante responsable : **Fatma ELLOUZE**.

## Lancer le site
Ouvrir `index.html` dans un navigateur moderne (fonctionne 100 % hors ligne, compatible GitHub Pages, sans framework ni CDN externe).

## Arborescence structurée du projet
```text
site-amine-belguith/
├── index.html                        # Page d'accueil (Hero portrait, Bento grid, réseaux)
├── README.md                         # Documentation & organisation du projet
├── cv-amine-belguith.pdf             # CV téléchargeable (PDF A4, 1 page)
├── css/
│   └── style.css                     # Design system clair/sombre, responsive & animations
├── js/
│   ├── main.js                       # Menu mobile, thème, scroll reveal, filtres, lightbox, toast
│   ├── quiz.js                       # Quiz multi-thèmes (12/15 Q), stats & historique
│   └── contact.js                    # Validation inline, aperçu en direct, copie & mailto
├── pages/                            # Les 9 pages secondaires en HTML5 sémantique
│   ├── parcours.html                 # Parcours académique & diplômes
│   ├── competences.html              # Compétences techniques, BI & méthodologies
│   ├── experiences.html              # Stages & expériences professionnelles
│   ├── evenements.html               # Manifestations, formations & certifications
│   ├── projets.html                  # Matières étudiées & projets réalisés
│   ├── passions.html                 # Passions, sport, valeurs & qualités
│   ├── quiz.html                     # Quiz interactif (Web / BI & SQL / Mixte)
│   ├── temoignage.html               # Témoignage sur l'IIT Sfax
│   └── contact.html                  # Formulaire de contact & coordonnées
└── images/                           # Ressources visuelles classées par thème
    ├── profile/
    │   └── amine-photo.jpg           # Portrait utilisé dans l'en-tête et le Hero
    ├── diplomes/                     # Illustrations des 3 diplômes
    │   ├── diplome-iit.svg
    │   ├── diplome-licence.svg
    │   └── diplome-bac.svg
    ├── evenements/                   # 10 certificats & attestations officiels
    │   ├── cert-python.png           # Python Programmer Bootcamp (365 Data Science)
    │   ├── cert-powerbi.png          # Power BI (365 Data Science)
    │   ├── cert-data-science.png     # Sciences et analyses des données (HP LIFE)
    │   ├── cert-scrum.png            # The Basics of Scrum (PMI)
    │   ├── cert-generative-ai.png    # Generative AI Overview (PMI)
    │   ├── cert-design-thinking.png  # Design Thinking (HP LIFE)
    │   ├── cert-gomycode-web.png     # Intro au développement web (GOMYCODE)
    │   ├── cert-figma.jpg            # Figma UI/UX Design (Udemy)
    │   ├── cert-cle.jpg              # Programme CLE (ISGI, 4C, OIT, AFD)
    │   └── cert-hackathon-instart.jpg # Initiative InStart (JCI)
    └── passions/                     # Illustrations des passions & qualités
        ├── passion-design.svg
        ├── passion-sport.svg
        └── passion-tech.svg
```

## Rôle des dossiers principaux
| Dossier / Fichier | Rôle |
| --- | --- |
| `index.html` | Point d'entrée principal du site (compatible GitHub Pages). |
| `pages/` | Regroupe les 9 pages thématiques reliées par une navigation cohérente. |
| `css/` | Feuille de style unique et centralisée (`style.css`). |
| `js/` | Scripts modulaires Vanilla JS séparés par responsabilité. |
| `images/profile/` | Photo portrait officielle (avatar navigation + portrait Hero). |
| `images/diplomes/` | Visuels dédiés au parcours académique. |
| `images/evenements/` | Visuels de la galerie filtrable des certifications & hackathons. |
| `images/passions/` | Visuels illustrant les passions, le sport et l'éthique. |

## Déployer sur GitHub Pages
1. Créer un dépôt GitHub public (ex. `site-amine-belguith`).
2. Pousser le contenu du dossier `site-amine-belguith/` à la racine de la branche `main`.
3. Dans **Settings → Pages → Branch**, choisir `main` / `/ (root)` puis enregistrer.
4. Le site sera accessible sur `https://<votre-pseudo>.github.io/site-amine-belguith/`.
