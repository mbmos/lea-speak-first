# 🚀 Guide d'upload GitHub — LEA Speak First™

Ce guide vous accompagne pas à pas pour héberger votre projet sur GitHub et garder le contrôle des versions.

---

## Étape 0 — Prérequis

1. **Créer un compte GitHub** (gratuit) : https://github.com/signup
2. **Installer Git** sur votre machine : https://git-scm.com/downloads
   - Vérifier l'installation : `git --version`
3. **Configurer Git** (une seule fois) :
   ```bash
   git config --global user.name "Mbaruku Kahambilo"
   git config --global user.email "votre-email@example.com"
   ```

---

## Étape 1 — Décompresser le ZIP

```bash
# Décompressez le fichier lea-speak-first-github.zip où vous voulez
unzip lea-speak-first-github.zip
cd lea-speak-first

# Vérifiez que tout est là
ls -la
# Vous devez voir : README.md, package.json, src/, prisma/, scripts/, etc.
```

---

## Étape 2 — Créer le dépôt sur GitHub

1. Allez sur https://github.com/new
2. Remplissez :
   - **Owner** : `InnovaLeaplyStartup` (ou votre organisation)
   - **Repository name** : `lea-speak-first`
   - **Description** : `LEA Speak First™ — Formation anglais 3 mois, 36 sessions, méthode 70% pratique. Plateforme web + canevas pédagogique.`
   - **Visibility** : ⚠️ **Private** (recommandé — projet propriétaire)
   - **NE PAS cocher** "Add a README", ".gitignore", "license" — ils sont déjà dans le ZIP
3. Cliquez **Create repository**

GitHub vous affiche une page avec des commandes. Gardez-la ouverte, on va les utiliser.

---

## Étape 3 — Lier le projet local à GitHub

Dans votre terminal, à la racine du projet décompressé :

```bash
# 1. Initialiser Git
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Vérifier ce qui sera commité (optionnel mais recommandé)
git status
# Vous devez voir vos fichiers en vert (added). Pas de node_modules, pas de .env, pas de .db.

# 4. Premier commit
git commit -m "feat: initial release — LEA Speak First™ v1.0 (2025)

- Next.js 16 + TypeScript + Prisma + SQLite
- 36 sessions bilingues FR/EN (curriculum.ts)
- Portail formateur (5 onglets) + portail étudiant (4 onglets)
- Double approbation pour ajout formateur
- Grille d'évaluation A0 → A1 (8 critères)
- Identité navy + gold LEA"

# 5. Renommer la branche principale en 'main'
git branch -M main

# 6. Ajouter l'origine distante (REMPLACEZ par l'URL de votre repo GitHub)
git remote add origin https://github.com/VOTRE-ORG/lea-speak-first.git

# 7. Pousser le code vers GitHub
git push -u origin main
```

🎉 **Votre projet est maintenant sur GitHub !**

---

## Étape 4 — Premier commit vérifié (optionnel)

Avant de push, vérifiez que `.gitignore` fonctionne bien :

```bash
# Vérifier que ces fichiers ne sont PAS suivis par git
git status --ignored | grep -E "(node_modules|.env|custom.db|.next)"
# Si rien ne s'affiche, c'est parfait.
# Si vous voyez un de ces fichiers, vérifiez .gitignore.
```

---

## Étape 5 — Ajouter les livrables PDF/PPTX en Release

Les fichiers PDF et PPTX sont trop volumineux pour le repo Git. On va les attacher à une **release GitHub**.

### 5.1 — Préparer les livrables

Récupérez les 4 fichiers (depuis votre espace de téléchargement LEA) :
- `LEA-Canvas-Formation.pdf` (318 KB)
- `LEA-Syllabus-Etudiant.pdf` (125 KB)
- `LEA-Syllabus-Formateur.pdf` (127 KB)
- `LEA-Presentation-Lancement.pptx` (3.9 MB)

### 5.2 — Créer la release

1. Sur votre repo GitHub, allez dans **Releases** → **Create a new release**
2. **Choose a tag** : tapez `v1.0.0` puis cliquez "Create new tag: v1.0.0 on publish"
3. **Release title** : `LEA Speak First™ v1.0 — Édition 2025`
4. **Description** :
   ```markdown
   ## 🎉 Première release officielle

   ### Contenu de la release

   | Fichier | Description |
   |---------|-------------|
   | `LEA-Canvas-Formation.pdf` | Canevas pédagogique complet — 84 pages |
   | `LEA-Syllabus-Etudiant.pdf` | Syllabus étudiant — 10 pages |
   | `LEA-Syllabus-Formateur.pdf` | Syllabus formateur — 11 pages |
   | `LEA-Presentation-Lancement.pptx` | Présentation de lancement — 12 slides |

   ### Comment installer

   1. Cloner le repo : `git clone https://github.com/VOTRE-ORG/lea-speak-first.git`
   2. Suivre le README.md à la racine du projet

   ### Identifiants de démo

   Voir README.md — section "Identifiants de démonstration".
   ```
5. **Drag & drop** les 4 fichiers PDF/PPTX dans la zone "Attach binaries"
6. Cliquez **Publish release**

🎉 Les livrables sont désormais téléchargeables depuis l'onglet Releases du repo.

---

## Étape 6 — Workflow quotidien de versioning

### Faire un commit après une modification

```bash
# 1. Voir ce qui a changé
git status

# 2. Ajouter les fichiers modifiés
git add .
# ou cibler un fichier précis :
# git add src/components/admin/overview-tab.tsx

# 3. Commiter avec un message clair
git commit -m "fix: corrige l'affichage du tableau de bord sur mobile"

# 4. Pousser vers GitHub
git push
```

### Convention de messages (Conventional Commits)

| Préfixe | Usage |
|----------|-------|
| `feat:` | Nouvelle fonctionnalité |
| `fix:` | Correction de bug |
| `docs:` | Documentation (README, commentaires) |
| `style:` | Formatage, CSS, sans changement de logique |
| `refactor:` | Refactorisation sans changement de comportement |
| `chore:` | Tâches techniques (dépendances, config) |
| `seed:` | Mise à jour du curriculum / seed |

### Exemples

```bash
git commit -m "feat: ajoute l'export PDF du dossier étudiant"
git commit -m "fix: corrige l'auth admin en production"
git commit -m "seed: ajoute 2 sessions de révision en mois 2"
git commit -m "docs: enrichit le README avec la section déploiement"
```

---

## Étape 7 — Tags et versions (quand vous publiez une nouvelle version)

```bash
# 1. Tagger le commit actuel
git tag -a v1.1.0 -m "v1.1.0 — Ajout de l'export PDF + corrections UI"

# 2. Pousser le tag vers GitHub
git push origin v1.1.0

# 3. Sur GitHub, créer une Release à partir de ce tag
#    (onglet Releases → Draft a new release → choisir le tag v1.1.0)
```

**Convention de versioning (SemVer)** : `MAJEUR.MINEUR.CORRECTIF`
- `v1.0.0` → version initiale
- `v1.1.0` → nouvelle fonctionnalité (ajout non cassant)
- `v1.1.1` → correction de bug
- `v2.0.0` → changement cassant (refonte majeure)

---

## Étape 8 — Branches et collaboration (avancé)

Si plusieurs personnes travaillent dessus :

```bash
# Créer une branche pour une fonctionnalité
git checkout -b feature/export-pdf-dossier

# ... travailler, committer ...
git add . && git commit -m "feat: export PDF du dossier étudiant"

# Pousser la branche
git push -u origin feature/export-pdf-dossier

# Sur GitHub : ouvrir une Pull Request pour fusionner dans main
```

---

## Étape 9 — Protection de la branche main (recommandé)

Sur GitHub : **Settings** → **Branches** → **Add branch protection rule**
- Branch name pattern : `main`
- ☑ Require a pull request before merging
- ☑ Require approvals (1 minimum)
- ☑ Require status checks to pass before merging

Cela empêche de pusher directement sur `main` et force la revue de code.

---

## Étape 10 — Sauvegarde et clonage sur une autre machine

### Cloner le projet ailleurs

```bash
git clone https://github.com/VOTRE-ORG/lea-speak-first.git
cd lea-speak-first
npm install
cp .env.example .env
npx prisma db push && npx tsx scripts/seed.ts
npm run dev
```

### Récupérer les dernières modifications

```bash
git pull
npm install        # si package.json a changé
npx prisma generate # si schema.prisma a changé
```

---

## 🆘 Dépannage

### "Permission denied (publickey)" au push

Vous n'avez pas configuré de clé SSH. Deux options :
- **Option A (HTTPS)** : utilisez l'URL HTTPS au lieu de SSH : `git remote set-url origin https://github.com/VOTRE-ORG/lea-speak-first.git`
- **Option B (SSH)** : générez une clé SSH → https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### "fatal: refusing to merge unrelated histories"

Vous avez créé un README sur GitHub directement. Forcez la fusion :
```bash
git pull origin main --allow-unrelated-histories
git push
```

### J'ai commité un fichier sensible (.env, .db) par erreur

```bash
# Retirer le fichier de l'index (mais le garder en local)
git rm --cached .env
git rm --cached db/custom.db
git commit -m "chore: retire les fichiers sensibles du tracking git"
git push

# Pour supprimer complètement de l'historique (avancé) :
# Utilisez BFG Repo-Cleaner ou git filter-repo
```

### Je veux annuler mon dernier commit (non poussé)

```bash
git reset HEAD~1              # conserve les changements
# ou
git reset --hard HEAD~1       # supprime les changements
```

---

## 📞 Besoin d'aide ?

- **Documentation Git** : https://git-scm.com/doc
- **Documentation GitHub** : https://docs.github.com
- **Cheat sheet Git** : https://education.github.com/git-cheat-sheet-education.pdf

---

**Bonne versioning ! 🚀**

— Généré pour Innova Leaply Startup · Learning English Academy (LEA)
