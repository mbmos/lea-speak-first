# LEA Speak First™

> **You speak from day one.** — Formation anglais 3 mois, 36 sessions, 70% pratique, pour grands débutants (A0 → A1 CECRL).

Plateforme web complète de gestion de formation + canevas pédagogique pour l'anglais parlé. Conçue par **Innova Leaply Startup** pour la **Learning English Academy (LEA)**.

![Status](https://img.shields.io/badge/status-v1.0--2025-success)
![License](https://img.shields.io/badge/license-Proprietary-red)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-6-indigo)
![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

---

## 📋 Table des matières

- [Aperçu](#aperçu)
- [Méthode Speak First™](#méthode-speak-first)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Installation](#installation)
- [Identifiants de démonstration](#identifiants-de-démonstration)
- [Structure du projet](#structure-du-projet)
- [Base de données](#base-de-données)
- [Personnalisation](#personnalisation)
- [Aller en production](#aller-en-production)
- [Livrables complémentaires](#livrables-complémentaires)
- [ Licence](#licence)

---

## Aperçu

**LEA Speak First™** est une formation d'anglais de 3 mois destinée aux grands débutants (niveau A0). Elle suit la méthode **Speak First™** : 70% pratique orale, 30% théorie. À l'issue des 3 mois, l'apprenant atteint le niveau **A1 du CECRL**.

Cette plateforme gère toute la formation :

- Inscription des étudiants en 2 étapes
- Portail formateur (5 onglets : vue d'ensemble, étudiants, programme, équipe, évaluation)
- Portail étudiant (4 onglets : progression, profil, manuel de référence, astuces)
- 36 sessions avec déroulé minute par minute (template 7 ou 5 étapes)
- Gestion d'équipe avec **double approbation** pour ajouter un formateur
- Grille d'évaluation A0 → A1 sur 8 critères
- Groupe WhatsApp pour la pratique hors salle

## Méthode Speak First™

| Principe | Mise en œuvre |
|----------|---------------|
| **70% pratique / 30% théorie** | 84 min de production orale par session de 2h |
| **Immersion dès le jour 1** | L'apprenant parle dès la première session, même avec 10 mots |
| **Template immuable** | 7 étapes (Mois 1-2) ou 5 étapes (Mois 3) pour stabiliser le cadre |
| **Défi WhatsApp quotidien** | Prolonge la pratique entre les sessions |
| **Correction bienveillante** | Immédiate mais sur le sens d'abord, la forme ensuite |
| **Trajectoire A0 → A1 mesurée** | Évaluation mensuelle sur 8 critères (score /32) |

### Structure des 3 mois

| Mois | Sessions | Template | Objectif |
|------|----------|----------|----------|
| **Mois 1** | 1-12 | 7 étapes · 2h | Speak First Foundations — poser les briques |
| **Mois 2** | 13-24 | 7 étapes · 2h | Connecting and Deepening — relier les notions |
| **Mois 3** | 25-36 | 5 étapes · 2h | Pure Oral Practice — 0% théorie nouvelle |

Chaque session du Mois 2 connecte explicitement à une session du Mois 1 (champ `connectsToFr/En` dans les données). Le Mois 3 mobilise l'ensemble des acquis dans des scénarios immersifs.

## Fonctionnalités

### Espace public
- Landing page bilingue FR/EN (toggle dans le header)
- Inscription en 2 étapes : infos personnelles → profil d'apprentissage
- Code étudiant auto-généré (`LEA-2025-XXX`)

### Portail formateur (5 onglets)
1. **Vue d'ensemble** — 4 KPIs, graphiques cohorte + répartition CECRL, activité récente
2. **Étudiants** — liste filtrable + dossiers individuels (progression, présence, notes, évaluations)
3. **Programme** — 36 sessions avec déroulé minute par minute + notes formateur
4. **Équipe** — gestion formateurs avec **double approbation** (Alpha + Beta doivent valider)
5. **Évaluation** — grille A0→A1 sur 8 critères, évaluations mensuelles

### Portail étudiant (4 onglets)
1. **Ma progression** — niveau CECRL, trajectoire A0→A1, prochaine session, grille 36 sessions
2. **Mon profil** — infos personnelles + profil d'apprentissage + historique évaluations
3. **Manuel de référence** — vocabulaire + expressions par session (recherchable)
4. **Astuces & ressources** — 6 astuces + 6 ressources externes + films par niveau

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Framework | **Next.js 16** (App Router, Turbopack) |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4** + **shadcn/ui** (New York) |
| ORM | **Prisma 6** + SQLite (local) |
| State | **Zustand** (client) + native fetch (server state) |
| Charts | **Recharts** |
| Icons | **lucide-react** |
| Toasts | **sonner** |
| Fonts | Liberation Serif/Sans, DejaVu Mono |

## Installation

### Prérequis

- **Node.js 20+** (ou Bun — recommandé pour la vitesse)
- npm / pnpm / yarn / bun (au choix)

### Option A — Avec npm

```bash
# 1. Cloner le dépôt
git clone https://github.com/VOTRE-ORGANISATION/lea-speak-first.git
cd lea-speak-first

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.example .env
# (Modifier .env si besoin — par défaut : SQLite local dans db/custom.db)

# 4. Initialiser la base de données
npx prisma db push
npx prisma generate

# 5. Seed (36 sessions + 2 admins + 4 étudiants démo + 1 requête en attente)
npx tsx scripts/seed.ts

# 6. Lancer le serveur de développement
npm run dev
# → http://localhost:3000
```

### Option B — Avec Bun (recommandé)

```bash
bun install
cp .env.example .env
bun run db:push
bun run db:generate
bun run scripts/seed.ts
bun run dev
```

## Identifiants de démonstration

### Espace formateur (admin)
| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Alpha | `alpha@lea-academy.com` | `lea-admin-2025` |
| Beta | `beta@lea-academy.com` | `lea-admin-2025` |

### Espace étudiant
Tous les comptes étudiants utilisent le mot de passe `lea-student-2025` :

| Étudiant | Email |
|----------|-------|
| Grace Mukamana | `grace.mukamana@example.com` |
| Patrick Bizimana | `patrick.bizimana@example.com` |
| Aline Uwase | `aline.uwase@example.com` |
| Eric Nshuti | `eric.nshuti@example.com` |

> ⚠️ **Avant la production** : remplacez l'auth simplifiée par NextAuth.js + bcrypt. Voir [Aller en production](#aller-en-production).

## Structure du projet

```
lea-speak-first/
├── src/
│   ├── app/
│   │   ├── api/                  # 14 routes REST
│   │   │   ├── admin/            # login, overview, students, sessions, team, evaluations
│   │   │   ├── student/          # login, dashboard, manual, tips
│   │   │   ├── enroll/           # Inscription publique
│   │   │   └── tips/             # Ressources statiques
│   │   ├── layout.tsx            # Layout racine + I18nProvider
│   │   ├── page.tsx              # Orchestrateur de vues
│   │   └── globals.css           # Thème navy/gold
│   ├── components/
│   │   ├── views/                # Landing, Login, Enroll, Admin, Student
│   │   ├── admin/                # 5 onglets admin
│   │   ├── student/              # 4 onglets étudiant
│   │   ├── brand-header.tsx
│   │   └── i18n-provider.tsx
│   └── lib/
│       ├── i18n.ts               # Dictionnaire FR/EN
│       ├── store.ts              # Routeur de vues (Zustand)
│       ├── db.ts                 # Client Prisma
│       └── utils.ts
├── prisma/
│   └── schema.prisma             # 10 modèles (Admin, Student, Session, etc.)
├── scripts/
│   ├── curriculum.ts             # Données des 36 sessions (bilingue)
│   └── seed.ts                   # Script de seed
├── public/
│   ├── lea-logo.svg
│   └── lea-emblem.svg
├── upload/                       # Fichiers source (PDFs, notes projet)
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── components.json
├── eslint.config.mjs
├── .env.example
├── .gitignore
├── .gitattributes
├── LICENSE
└── README.md                     # Ce fichier
```

## Base de données

SQLite stockée dans `db/custom.db` (non commitée — régénérée via le seed).

### Réinitialiser complètement

```bash
rm db/custom.db
npx prisma db push
npx tsx scripts/seed.ts
```

### Schéma (10 modèles)

- `Admin` (Alpha, Beta, TEAM) — avec workflow de double approbation
- `AdminRequest` + `AdminApproval` — pour ajouter un formateur
- `Student` — avec code unique `LEA-2025-XXX`
- `Session` + `SessionStep` — programme pédagogique
- `Attendance` — présence par session
- `Progress` — progression par session + niveau CECRL
- `Note` — notes formateur sur étudiants
- `Evaluation` — évaluations mensuelles A0→A1

## Personnalisation

### Changer les couleurs de la marque

Éditez les variables CSS dans `src/app/globals.css` :

```css
:root {
  --navy: #0F1E3D;        /* Bleu marine principal */
  --gold: #C9A14A;        /* Or accent */
  --cream: #FAF8F3;       /* Fond crème */
}
```

### Modifier le programme (36 sessions)

1. Éditez `scripts/curriculum.ts`
2. Réinitialisez la DB :
   ```bash
   rm db/custom.db && npx prisma db push && npx tsx scripts/seed.ts
   ```

### Ajouter une traduction

Toutes les chaînes sont dans `src/lib/i18n.ts`. Ajoutez votre clé puis utilisez `t('taCle')` dans n'importe quel composant via `useI18n()`.

## Aller en production

Avant une mise en production réelle :

- [ ] Remplacer l'auth simplifiée par **NextAuth.js** + bcrypt pour les mots de passe
- [ ] Migrer SQLite → PostgreSQL (changer `datasource` dans `schema.prisma`)
- [ ] Ajouter un middleware de protection des routes `/api/admin/*`
- [ ] Configurer un service d'email (Resend, SendGrid) pour les notifications
- [ ] Mettre en place un backup automatique de la DB
- [ ] Configurer les variables d'environnement de production (`.env.production`)
- [ ] Déployer sur Vercel / Railway / Render

## Livrables complémentaires

Les livrables suivants sont fournis en tant qu'**assets de release GitHub** (non commités dans le repo pour éviter l'encombrement binaire) :

| Fichier | Description |
|---------|-------------|
| `LEA-Canvas-Formation.pdf` | Canevas pédagogique complet — 84 pages, 36 sessions minute par minute |
| `LEA-Syllabus-Etudiant.pdf` | Syllabus étudiant — 10 pages |
| `LEA-Syllabus-Formateur.pdf` | Syllabus formateur — 11 pages avec checklists |
| `LEA-Presentation-Lancement.pptx` | Présentation de lancement — 12 slides 16:9 |

Téléchargez-les depuis l'onglet **Releases** du dépôt GitHub.

## Licence

**Propriétaire — © 2025 Innova Leaply Startup.** Tous droits réservés.

Ce logiciel et ses supports pédagogiques sont la propriété exclusive d'Innova Leaply Startup. Aucune utilisation, copie, modification ou distribution n'est autorisée sans autorisation écrite préalable.

Voir [LICENSE](LICENSE) pour les détails complets.

Les noms **LEA™**, **Speak First™** et **LEA Speak First™** sont des marques d'Innova Leaply Startup.

---

<p align="center">
  <em>You speak from day one.</em><br/>
  © 2025 Innova Leaply Startup — Learning English Academy
</p>
