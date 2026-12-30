# Technical Requirements Document (TRD) — Site Portfolio GitHub Pages

**Projet :** Portfolio Web — Jean De Dieu Steve Belalingbi Nzekene  
**Architecture cible :** Site statique (Static Site) déployé sur GitHub Pages  
**Version :** 2.0 (Édition avec Catalogue Projets, Logos & Filtrage Dynamique)

---

## 1. Architecture & Stack Technique
- **Frontend :** HTML5 sémantique, CSS3 moderne (Grid, Flexbox, variables CSS, Light/Dark mode), JavaScript Vanilla (ES6+).
- **Avantages pour GitHub Pages :** Zéro étape de build obligatoire, déploiement instantané, zéro vulnérabilité *supply-chain* (`node_modules`), score Lighthouse ≥ 95.
- **Typographie :** Google Fonts (`Inter` + `JetBrains Mono` pour les tags techniques et noms de projets).
- **Icônes :** Lucide Icons ou SVG inline optimisés.

---

## 2. Structure du Dépôt Git (`belalingbi.github.io`)

```text
belalingbi.github.io/
├── assets/
│   ├── images/
│   │   ├── profile.webp                 # Photo professionnelle (1798578099908.webp)
│   │   ├── og-preview.png               # Image de partage LinkedIn / X (1200x630)
│   │   └── projects/                    # Copies locales optimisées (fallback si lien raw indisponible)
│   │       ├── aegistradebot.jpg
│   │       ├── aegisonion.png
│   │       ├── vectragrid.jpeg
│   │       ├── linkme.svg
│   │       ├── omnios.jpg
│   │       ├── hilai.jpg
│   │       ├── aegis-logo.svg
│   │       └── aura.jpg
│   └── docs/
│       └── CV_Jean_De_Dieu_Steve_Belalingbi_Nzekene.pdf
├── css/
│   └── style.css                        # Design system, cartes projets, timeline, Dark Mode
├── js/
│   ├── projects-data.js                 # Données structurées JSON des 8 projets GitHub
│   └── main.js                          # Rendu des cartes, filtres par catégorie, thème, menu mobile
├── index.html                           # Page principale sémantique
├── PRD.md                               # Documentation produit
├── TRD.md                               # Documentation technique
├── robots.txt                           # SEO
├── sitemap.xml                          # SEO
└── README.md                            # Présentation du dépôt
```

---

## 3. Schéma de Données des Projets (`js/projects-data.js`)

Les projets sont stockés dans un tableau structuré permettant le **filtrage dynamique** et la gestion d'un **fallback local** (`onerror`) si une image distante GitHub ne charge pas :

```javascript
export const PROJECTS = [
  {
    id: "aegistradebot",
    title: "AegisTradeBot",
    category: ["cyber", "fintech"],
    tagline: "Plateforme de trading multi-actifs durcie & bot autonome",
    description: "Trading Crypto/Actions/Dérivés avec coffre-fort AES-256-GCM, Risk Gate synchrone en 7 étapes, MFA TOTP et journal WORM chaîné SHA-256.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/AegisTradeBot/main/assets/logo-1.jpg",
    fallbackLogo: "assets/images/projects/aegistradebot.jpg",
    repoUrl: "https://github.com/Belalingbi/AegisTradeBot",
    tech: ["Python", "FastAPI", "React", "TypeScript", "AES-256-GCM"]
  },
  {
    id: "aegisonion",
    title: "AegisOnion",
    category: ["cyber", "systems"],
    tagline: "Navigateur web universel, sécurisé & anonyme",
    description: "4 modes strictement isolés (Shields, Conteneur, Tor SOCKS5h Fail-Closed, Quarantaine No-JS), anti-fingerprinting et zéro télémétrie.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/AegisOnion/main/Logo-AegisOnion-Github%20n%C2%B01.png",
    fallbackLogo: "assets/images/projects/aegisonion.png",
    repoUrl: "https://github.com/Belalingbi/AegisOnion",
    tech: ["Electron", "Kotlin", "Tor", "MV3", "Anti-Fingerprinting"]
  },
  {
    id: "vectragrid",
    title: "VectraGrid",
    category: ["cyber", "ai"],
    tagline: "Plateforme d'apprentissage Cybersécurité, Réseaux & IA",
    description: "Parcours guidés et labs isolés sur 4 niveaux avec progression automatique, flags dynamiques HMAC-SHA256 et certificats vérifiables.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/VectraGrid/main/frontend/public/assets/logo-hero.jpeg",
    fallbackLogo: "assets/images/projects/vectragrid.jpeg",
    repoUrl: "https://github.com/Belalingbi/VectraGrid",
    tech: ["Python", "SQLite WAL", "Docker", "OWASP ASVS", "5G/NR"]
  },
  {
    id: "linkme",
    title: "LinkMe",
    category: ["cyber", "web"],
    tagline: "Super-app socioprofessionnelle souveraine & E2EE",
    description: "Messagerie chiffrée de bout en bout (ECDH P-256 + AES-256-GCM), réseau pro, vidéos/Shorts et centre cyber. Zéro dépendance npm runtime.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/LinkMe/main/client/assets/logo-full.svg",
    fallbackLogo: "assets/images/projects/linkme.svg",
    repoUrl: "https://github.com/Belalingbi/LinkMe",
    tech: ["Node.js", "WebCrypto E2EE", "SQLite", "SSE", "Zero-Trust"]
  },
  {
    id: "omnios",
    title: "OmniOS / OmniCore",
    category: ["systems", "cyber"],
    tagline: "Méta-OS universel multi-ABI & micro-noyau durci",
    description: "Exécution unifiée Linux (ELF64), Windows (PE64), macOS (Mach-O 64) et Android (APK) avec boot UEFI vérifié, W^X et confinement IOMMU.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/OmniCore/main/LOGO.jpg",
    fallbackLogo: "assets/images/projects/omnios.jpg",
    repoUrl: "https://github.com/Belalingbi/OmniCore",
    tech: ["C", "x86_64", "UEFI", "Microkernel", "HMAC-SHA256"]
  },
  {
    id: "hilai",
    title: "HILAI v2.1",
    category: ["ai", "cyber"],
    tagline: "Studio IA universel, multimodal & Human-in-the-Loop",
    description: "Génération et conversion locale (image, audio, vidéo, texte), montage vidéo autonome et bouclier anti-Prompt Injection / anti-SSRF.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/HILAI/main/LOGO_v2.1.jpg",
    fallbackLogo: "assets/images/projects/hilai.jpg",
    repoUrl: "https://github.com/Belalingbi/HILAI",
    tech: ["Python", "Multimodal AI", "OpenCV", "FFmpeg", "Docker"]
  },
  {
    id: "aegis",
    title: "AEGIS",
    category: ["cyber"],
    tagline: "Framework modulaire de cybersécurité CLI / TUI",
    description: "Suite unifiée d'audit : reconnaissance DNS/TCP, audit HTTP/SSL, analyse forensique (entropie, IOCs), fuzzing web et surveillance de logs.",
    logoUrl: "assets/images/projects/aegis-logo.svg",
    fallbackLogo: "assets/images/projects/aegis-logo.svg",
    repoUrl: "https://github.com/Belalingbi/aegis",
    tech: ["Python", "CLI/TUI", "Scapy", "Forensics", "Docker"]
  },
  {
    id: "aura",
    title: "Aura Language",
    category: ["systems"],
    tagline: "Langage de programmation moderne & VM Bytecode",
    description: "Langage orienté objet avec double moteur (interpréteur AST + VM Bytecode avec GC Mark-and-Sweep), concurrence CSP et sandboxing.",
    logoUrl: "https://raw.githubusercontent.com/Belalingbi/aura-lang/main/Logo.jpg",
    fallbackLogo: "assets/images/projects/aura.jpg",
    repoUrl: "https://github.com/Belalingbi/aura-lang",
    tech: ["Python", "AST", "Bytecode VM", "GC", "CSP Channels"]
  }
];
```

---

## 4. Design System & Variables CSS (`css/style.css`)
- **Mode Clair (`:root`) :** `--bg-primary: #f8fafc`, `--bg-surface: #ffffff`, `--brand-navy: #0f2942`, `--brand-accent: #0284c7`, `--text-primary: #0f172a`.
- **Mode Sombre (`[data-theme="dark"]`) :** `--bg-primary: #0b1120`, `--bg-surface: #111827`, `--brand-navy: #38bdf8`, `--brand-accent: #0ea5e9`, `--text-primary: #f1f5f9`.
- **Grille de Projets :** `display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;`.
- **Cartes Projets :** Image logo en en-tête (`height: 150px; object-fit: contain; padding: 12px; background: var(--bg-primary);`), ombre douce et élévation au survol (`transform: translateY(-4px)`).

---

## 5. Sécurité, Performance & Déploiement GitHub Pages
- **Sécurité :**
  - `Content-Security-Policy` stricte dans une balise `<meta http-equiv="Content-Security-Policy">`.
  - Liens externes systématiquement accompagnés de `target="_blank" rel="noopener noreferrer"`.
  - Rendu DOM sécurisé (`textContent` / `createElement`, zéro `innerHTML` non échappé).
- **Performance :**
  - Images avec `loading="lazy"` et dimensions définies (`width`/`height`).
  - Copie locale des logos dans `assets/images/projects/` recommandée pour garantir l'affichage même si un dépôt change de nom de branche.
- **Déploiement :**
  1. Créer le dépôt **`belalingbi.github.io`** sur `https://github.com/Belalingbi`.
  2. Pousser le code sur la branche `main`.
  3. Activer **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
  4. Le site sera en ligne sur **`https://belalingbi.github.io/`**.