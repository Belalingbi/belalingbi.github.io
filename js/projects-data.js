'use strict';

window.PORTFOLIO_PROJECTS = Object.freeze([
  {
    id: 'aegistradebot',
    title: 'AegisTradeBot',
    categories: ['cyber', 'fintech'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/AegisTradeBot/main/assets/logo-1.jpg',
    fallbackLogo: 'assets/images/projects/aegistradebot.svg',
    repoUrl: 'https://github.com/Belalingbi/AegisTradeBot',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'AES-256-GCM'],
    fr: {
      badge: 'FinTech & Cybersécurité',
      tagline: 'Plateforme de trading multi-actifs durcie & bot autonome',
      description: 'Trading Crypto/Actions/Dérivés avec coffre-fort AES-256-GCM, Risk Gate synchrone en 7 étapes, MFA TOTP et journal d’audit WORM chaîné SHA-256.'
    },
    en: {
      badge: 'FinTech & Cybersecurity',
      tagline: 'Hardened multi-asset trading platform & autonomous bot',
      description: 'Crypto, equities, and derivatives trading with an AES-256-GCM vault, 7-step synchronous Risk Gate, TOTP MFA, and SHA-256 chained WORM audit log.'
    }
  },
  {
    id: 'aegisonion',
    title: 'AegisOnion',
    categories: ['cyber', 'systems'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/AegisOnion/main/Logo-AegisOnion-Github%20n%C2%B01.png',
    fallbackLogo: 'assets/images/projects/aegisonion.svg',
    repoUrl: 'https://github.com/Belalingbi/AegisOnion',
    tech: ['Electron', 'Kotlin', 'Tor', 'MV3', 'Anti-Fingerprinting'],
    fr: {
      badge: 'Navigateur & Anonymat',
      tagline: 'Navigateur web universel, sécurisé & anonyme',
      description: '4 modes strictement isolés (Shields, Conteneur, Tor SOCKS5h Fail-Closed, Quarantaine No-JS), anti-fingerprinting et zéro télémétrie.'
    },
    en: {
      badge: 'Browser & Anonymity',
      tagline: 'Universal, hardened & anonymous web browser',
      description: '4 strictly isolated modes (Standard Shields, Container, Tor SOCKS5h Fail-Closed, No-JS Quarantine), anti-fingerprinting, and zero telemetry.'
    }
  },
  {
    id: 'vectragrid',
    title: 'VectraGrid',
    categories: ['cyber', 'ai'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/VectraGrid/main/frontend/public/assets/logo-hero.jpeg',
    fallbackLogo: 'assets/images/projects/vectragrid.svg',
    repoUrl: 'https://github.com/Belalingbi/VectraGrid',
    tech: ['Python', 'SQLite WAL', 'Docker', 'OWASP ASVS', '5G/NR'],
    fr: {
      badge: 'EdTech Cyber / Réseaux / IA',
      tagline: 'Plateforme d’apprentissage Cybersécurité, Réseaux & IA',
      description: 'Parcours guidés et labs isolés sur 4 niveaux avec progression automatique, flags dynamiques HMAC-SHA256 et certificats vérifiables.'
    },
    en: {
      badge: 'Cyber / Networks / AI EdTech',
      tagline: 'Hardened Cybersecurity, Telecom & AI learning platform',
      description: 'Guided tracks and isolated labs across 4 levels with automated progression, dynamic HMAC-SHA256 flags, and verifiable certificates.'
    }
  },
  {
    id: 'linkme',
    title: 'LinkMe',
    categories: ['cyber', 'web'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/LinkMe/main/client/assets/logo-full.svg',
    fallbackLogo: 'assets/images/projects/linkme.svg',
    repoUrl: 'https://github.com/Belalingbi/LinkMe',
    tech: ['Node.js', 'WebCrypto E2EE', 'SQLite', 'SSE', 'Zero-Trust'],
    fr: {
      badge: 'Réseau Social & E2EE',
      tagline: 'Super-app socioprofessionnelle souveraine & E2EE',
      description: 'Messagerie chiffrée de bout en bout (ECDH P-256 + AES-256-GCM), réseau pro, vidéos/Shorts et centre cyber. Zéro dépendance npm runtime.'
    },
    en: {
      badge: 'Social Network & E2EE',
      tagline: 'Sovereign socio-professional super-app & E2EE',
      description: 'End-to-end encrypted messaging (ECDH P-256 + AES-256-GCM), professional feed, Shorts, and integrated cyber center. Zero runtime npm dependencies.'
    }
  },
  {
    id: 'omnios',
    title: 'OmniOS / OmniCore',
    categories: ['systems', 'cyber'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/OmniCore/main/LOGO.jpg',
    fallbackLogo: 'assets/images/projects/omnios.svg',
    repoUrl: 'https://github.com/Belalingbi/OmniCore',
    tech: ['C', 'x86_64', 'UEFI', 'Microkernel', 'HMAC-SHA256'],
    fr: {
      badge: 'Méta-OS & Micro-Noyau',
      tagline: 'Méta-OS universel multi-ABI & micro-noyau durci',
      description: 'Exécution unifiée Linux (ELF64), Windows (PE64), macOS (Mach-O 64) et Android (APK) avec boot UEFI vérifié, W^X et confinement IOMMU.'
    },
    en: {
      badge: 'Meta-OS & Microkernel',
      tagline: 'Universal multi-ABI Meta-OS & hardened Ring 0 microkernel',
      description: 'Unified execution for Linux (ELF64), Windows (PE64), macOS (Mach-O 64), and Android (APK) with verified UEFI boot, W^X, and IOMMU isolation.'
    }
  },
  {
    id: 'hilai',
    title: 'HILAI v2.1',
    categories: ['ai', 'cyber'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/HILAI/main/LOGO_v2.1.jpg',
    fallbackLogo: 'assets/images/projects/hilai.svg',
    repoUrl: 'https://github.com/Belalingbi/HILAI',
    tech: ['Python', 'Multimodal AI', 'OpenCV', 'FFmpeg', 'Docker'],
    fr: {
      badge: 'Studio IA Multimodal',
      tagline: 'Studio IA universel, multimodal & Human-in-the-Loop',
      description: 'Génération et conversion locale (image, audio, vidéo, texte), montage vidéo autonome et bouclier anti-Prompt Injection / anti-SSRF.'
    },
    en: {
      badge: 'Multimodal AI Studio',
      tagline: 'Universal, multimodal & Human-in-the-Loop AI Studio',
      description: '100% local Python generation and conversion (image, audio, video, text), autonomous video editing, and anti-Prompt Injection / anti-SSRF shield.'
    }
  },
  {
    id: 'aegis',
    title: 'AEGIS',
    categories: ['cyber'],
    logoUrl: 'assets/images/projects/aegis-logo.svg',
    fallbackLogo: 'assets/images/projects/aegis-logo.svg',
    repoUrl: 'https://github.com/Belalingbi/aegis',
    tech: ['Python', 'CLI/TUI', 'Scapy', 'Forensics', 'Docker'],
    fr: {
      badge: 'Framework Cybersécurité CLI',
      tagline: 'Framework modulaire de cybersécurité CLI / TUI',
      description: 'Suite unifiée d’audit : reconnaissance DNS/TCP, audit HTTP/SSL, analyse forensique (entropie, IOCs), fuzzing web et surveillance de logs.'
    },
    en: {
      badge: 'CLI Cybersecurity Framework',
      tagline: 'Modular CLI / TUI cybersecurity framework',
      description: 'Unified security audit suite: DNS/TCP reconnaissance, HTTP/SSL auditing, forensics (entropy, IOCs), web fuzzing, and log monitoring.'
    }
  },
  {
    id: 'aura',
    title: 'Aura Language',
    categories: ['systems'],
    logoUrl: 'https://raw.githubusercontent.com/Belalingbi/aura-lang/main/Logo.jpg',
    fallbackLogo: 'assets/images/projects/aura.svg',
    repoUrl: 'https://github.com/Belalingbi/aura-lang',
    tech: ['Python', 'AST', 'Bytecode VM', 'GC', 'CSP Channels'],
    fr: {
      badge: 'Langage de Programmation',
      tagline: 'Langage de programmation moderne & VM Bytecode',
      description: 'Langage orienté objet avec double moteur (interpréteur AST + VM Bytecode avec GC Mark-and-Sweep), concurrence CSP et sandboxing.'
    },
    en: {
      badge: 'Programming Language',
      tagline: 'Modern programming language & Bytecode VM',
      description: 'Object-oriented language with dual execution engine (AST interpreter + stack Bytecode VM with Mark-and-Sweep GC), CSP concurrency, and sandboxing.'
    }
  }
]);
