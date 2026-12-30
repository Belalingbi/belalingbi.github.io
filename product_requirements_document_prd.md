# Product Requirements Document (PRD) — Portfolio Web Professionnel

**Projet :** Portfolio Personnel & Vitrine Technologique — Jean De Dieu Steve Belalingbi Nzekene  
**Titre :** Ingénieur Réseaux Télécoms, Cybersécurité & Architecte Systèmes / IA  
**Cible de déploiement :** GitHub Pages (`https://belalingbi.github.io/`)  
**Version :** 2.0 (Édition Complète avec Catalogue Projets & Logos)

---

## 1. Vision et Objectifs du Produit
L'objectif de ce site portfolio est de présenter de manière professionnelle, interactive et visuellement impactante le parcours, les expertises techniques, les certifications et les **8 projets open-source phares** de **Jean De Dieu Steve Belalingbi Nzekene** (Fondateur de **CyberAnonymat**).

Le site doit servir de vitrine numérique centrale pour :
- Attirer des recruteurs, ESN, DSI et entreprises innovantes en France (Épinal / Grand Est / mobilité nationale) et à l'international.
- Mettre en valeur l'envergure technique de ses créations open-source (langage de programmation, méta-OS, navigateur anonyme, plateforme E2EE, studio IA multimodal, bot de trading sécurisé, framework de cybersécurité et plateforme d'apprentissage).
- Faciliter le téléchargement du CV/Portfolio au format PDF et la prise de contact directe.

---

## 2. Public Cible (Personas)
1. **Recruteurs & Responsables RH :** Recherchent une lecture rapide des compétences clés, du niveau de diplôme (Master 2), des certifications (ANSSI, Cisco, IBM SkillsBuild) et des coordonnées.
2. **CTO / RSSI / Directeurs Techniques :** Souhaitent évaluer la profondeur technique (Security-by-Design, W^X, E2EE, EBIOS RM, forensics, IA, développement bas niveau) et accéder directement aux dépôts GitHub.
3. **Apprenants & Communauté Tech :** Veulent découvrir la chaîne YouTube **CyberAnonymat**, la plateforme **VectraGrid** et tester les outils open-source.

---

## 3. Catalogue des Projets GitHub à Intégrer

Chaque projet sera affiché sous forme de **carte interactive** comportant : le logo/visuel officiel du projet, le nom, un badge de catégorie, un résumé technique, les technologies clés et un bouton direct vers le dépôt GitHub.

| # | Projet | Catégorie | Lien GitHub Officiel | Chemin du Logo / Image (dans le dépôt) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **AegisTradeBot** | FinTech & Cybersécurité | [github.com/Belalingbi/AegisTradeBot](https://github.com/Belalingbi/AegisTradeBot) | `https://raw.githubusercontent.com/Belalingbi/AegisTradeBot/main/assets/logo-1.jpg` |
| 2 | **AegisOnion** | Navigateur & Anonymat | [github.com/Belalingbi/AegisOnion](https://github.com/Belalingbi/AegisOnion) | `https://raw.githubusercontent.com/Belalingbi/AegisOnion/main/Logo-AegisOnion-Github%20n%C2%B01.png` |
| 3 | **VectraGrid** | EdTech Cyber / Réseaux / IA | [github.com/Belalingbi/VectraGrid](https://github.com/Belalingbi/VectraGrid) | `https://raw.githubusercontent.com/Belalingbi/VectraGrid/main/frontend/public/assets/logo-hero.jpeg` |
| 4 | **LinkMe** | Réseau Social & E2EE | [github.com/Belalingbi/LinkMe](https://github.com/Belalingbi/LinkMe) | `https://raw.githubusercontent.com/Belalingbi/LinkMe/main/client/assets/logo-full.svg` |
| 5 | **OmniOS / OmniCore** | Méta-OS & Micro-Noyau | [github.com/Belalingbi/OmniCore](https://github.com/Belalingbi/OmniCore) | `https://raw.githubusercontent.com/Belalingbi/OmniCore/main/LOGO.jpg` |
| 6 | **HILAI v2.1** | Studio IA Multimodal | [github.com/Belalingbi/HILAI](https://github.com/Belalingbi/HILAI) | `https://raw.githubusercontent.com/Belalingbi/HILAI/main/LOGO_v2.1.jpg` |
| 7 | **AEGIS** | Framework Cybersécurité CLI | [github.com/Belalingbi/aegis](https://github.com/Belalingbi/aegis) | `assets/images/projects/aegis-logo.svg` *(visuel bouclier cyber à fournir ou badge généré)* |
| 8 | **Aura Language** | Langage de Programmation | [github.com/Belalingbi/aura-lang](https://github.com/Belalingbi/aura-lang) | `https://raw.githubusercontent.com/Belalingbi/aura-lang/main/Logo.jpg` |

### Descriptions synthétiques pour les cartes projets
- **AegisTradeBot :** Plateforme de trading multi-actifs (Crypto, Actions, Dérivés) durcie avec coffre-fort AES-256-GCM, Risk Gate synchrone en 7 étapes, MFA TOTP et journal d'audit WORM chaîné SHA-256.
- **AegisOnion :** Navigateur web universel et anonyme avec 4 modes strictement isolés (Standard Shields, Conteneur, Tor SOCKS5h Fail-Closed, Quarantaine No-JS), anti-fingerprinting et zéro télémétrie.
- **VectraGrid (by CyberAnonymat) :** Plateforme d'apprentissage durcie en Cybersécurité, Réseaux/Télécoms (5G/NR, RFC) et IA, avec progression automatique sur 4 niveaux et flags dynamiques HMAC-SHA256.
- **LinkMe :** Super-application socioprofessionnelle souveraine réunissant messagerie E2EE (ECDH P-256 + AES-256-GCM), réseau pro, vidéos/Shorts et centre de cybersécurité intégré. Zéro dépendance npm runtime.
- **OmniOS / OmniCore :** Méta-OS universel multi-ABI et micro-noyau *Ring 0* exécutant Linux (ELF64), Windows (PE64), macOS (Mach-O 64) et Android (APK/ART) avec démarrage UEFI vérifié et protection W^X.
- **HILAI v2.1 :** Studio d'Intelligence Artificielle multimodal (*Human-in-the-Loop*) gérant image, audio, vidéo et texte tout format en local 100% Python, avec bouclier anti-Prompt Injection et montage vidéo autonome.
- **AEGIS :** Framework modulaire de cybersécurité CLI/TUI centralisant reconnaissance réseau, audit web/SSL, forensique, fuzzing, surveillance de logs et diagnostic système.
- **Aura Language :** Langage de programmation orienté objet moderne doté d'une double architecture d'exécution (interpréteur AST et machine virtuelle bytecode à pile avec garbage collector *Mark-and-Sweep*).

---

## 4. Structure et Sections du Site (Architecture de l'Information)
1. **En-tête (Hero Section)** : Photo professionnelle (`1798578099908.webp`), nom complet, titre, accroche et 3 boutons d'action (*Télécharger le CV PDF*, *Explorer mes projets*, *Me contacter*).
2. **À propos (Profil & Accroche)** : Synthèse du parcours (Master 2 Réseaux Télécoms, fondateur de CyberAnonymat, conception d'outils open-source).
3. **Portfolio de Projets GitHub (Section Phare)** :
   - Filtres interactifs par catégorie : `Tous` | `Cybersécurité` | `IA & Data` | `Systèmes & Langages` | `Web & FinTech`.
   - Grille responsive de cartes projets avec **logo officiel**, résumé, tags techno et lien direct vers GitHub.
4. **Expertises Techniques** : Réseaux & Télécoms, Cybersécurité, Systèmes & OS, Développement & Data, Web & Marketing Digital.
5. **Certifications Professionnelles (2026)** : ANSSI / Club EBIOS, Cisco Networking Academy, IBM SkillsBuild (Parcours Cybersécurité complet).
6. **Parcours Professionnel (Timeline)** : CyberAnonymat (2026), Enseignant Maths & Informatique (2021–2025), Webmaster Micolaboratoire (2019–2021), Graphiste Kumassua (2018–2019).
7. **Formation Académique** : Master 2, Master 1, Licence Réseaux de Télécommunication (I.P.U.P), Baccalauréat Série D.
8. **Langues, Soft Skills, Permis & Centres d'intérêt**.
9. **Contact & Footer** : Tél. `+33 (0)7 53 93 12 09`, e-mails (`belalingbi@gmail.com`, `belalingbi@europe.com`), Épinal (France), liens GitHub, YouTube `@CyberAnonymat` et plateforme `cyberanonymat-tutoriel.netlify.app`.

---

## 5. Exigences Non-Fonctionnelles
- **Design & Identité Visuelle :** Charte sobre et moderne (Bleu nuit `#0f2942`, Bleu cyan `#0284c7`, fond clair `#f8fafc` avec support du **Mode Sombre**).
- **Responsive Design :** Adaptation fluide sur ordinateur, tablette et smartphone.
- **Accessibilité & Performance :** Contrastes WCAG 2.1 AA, chargement différé (`loading="lazy"`) des logos projets, balises `alt` descriptives.