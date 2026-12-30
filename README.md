# Portfolio — Jean De Dieu Steve Belalingbi Nzekene

[![Security Hardening Check](https://github.com/Belalingbi/belalingbi.github.io/actions/workflows/security-check.yml/badge.svg)](https://github.com/Belalingbi/belalingbi.github.io/actions/workflows/security-check.yml)

Site portfolio professionnel bilingue (**Français / Anglais** avec détection automatique selon la langue/pays du visiteur) et durci (**Security-by-Design**), conçu pour être hébergé sur **GitHub Pages** (`https://belalingbi.github.io/`).

## Fonctionnalités Clés

- **Bilingue FR / EN automatique :** Détection locale respectueuse de la vie privée (`navigator.languages` + fuseau horaire `Intl.DateTimeFormat`) et sélecteur manuel persistant.
- **Catalogue des 8 Projets Open-Source :** AegisTradeBot, AegisOnion, VectraGrid, LinkMe, OmniOS/OmniCore, HILAI v2.1, AEGIS et Aura Language, avec filtrage dynamique et logos fallback locaux.
- **Durcissement & Cybersécurité :**
  - Politique `Content-Security-Policy` stricte (`default-src 'none'`, `script-src 'self'`, `object-src 'none'`).
  - Rendu DOM 100% protégé contre les failles XSS (`createElement` + `textContent`, zéro `innerHTML`, zéro script inline).
  - Protection anti-clickjacking, `rel="noopener noreferrer"` systématique, validation HTTPS des URLs et assemblage dynamique des adresses e-mail contre le scraping.
  - Zéro dépendance `node_modules` (surface d'attaque supply-chain nulle).
  - Fichier standard `/.well-known/security.txt` et workflow CI GitHub Actions de vérification sécurité.
- **Mode Clair / Sombre** & **Design Responsive**.

## Contact

- **GitHub :** [github.com/Belalingbi](https://github.com/Belalingbi/)
- **YouTube :** [@CyberAnonymat](https://youtube.com/@CyberAnonymat)
- **E-mails :** `belalingbi@gmail.com` • `belalingbi@europe.com` • `cyberanonymat@gmail.com`
