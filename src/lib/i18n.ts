// LEA Speak First™ — Bilingual FR/EN dictionary
// Used by the i18n context provider

export type Lang = 'fr' | 'en';

export const dict = {
  // ---- Brand & global ----
  brand: { fr: 'LEA — Speak First™', en: 'LEA — Speak First™' },
  tagline: {
    fr: 'You speak from day one. — Vous parlez dès le premier jour.',
    en: 'You speak from day one.',
  },
  poweredBy: { fr: 'par Innova Leaply Startup', en: 'by Innova Leaply Startup' },

  // ---- Landing / hero ----
  heroTitle: {
    fr: 'Apprenez à parler anglais, pas à l\'étudier.',
    en: 'Learn to speak English, not to study it.',
  },
  heroSubtitle: {
    fr: 'Une formation de 3 mois, 36 sessions, 70% pratique. Conçue pour les grands débutants (A0). Vous parlez dès la première séance.',
    en: 'A 3-month program, 36 sessions, 70% practice. Designed for absolute beginners (A0). You speak from the very first session.',
  },
  ctaEnroll: { fr: 'Je m\'inscris', en: 'Enroll now' },
  ctaAdmin: { fr: 'Espace formateur', en: 'Trainer portal' },
  ctaStudent: { fr: 'Espace étudiant', en: 'Student portal' },

  // ---- Login ----
  loginTitle: { fr: 'Connexion', en: 'Sign in' },
  email: { fr: 'Email', en: 'Email' },
  password: { fr: 'Mot de passe', en: 'Password' },
  signIn: { fr: 'Se connecter', en: 'Sign in' },
  back: { fr: 'Retour', en: 'Back' },
  demoCreds: { fr: 'Identifiants démo', en: 'Demo credentials' },
  invalidCreds: { fr: 'Identifiants invalides', en: 'Invalid credentials' },

  // ---- Enrollment form (2-step) ----
  enrollTitle: { fr: 'Inscription à la formation', en: 'Program enrollment' },
  enrollStep1: { fr: 'Étape 1 — Informations personnelles', en: 'Step 1 — Personal information' },
  enrollStep2: { fr: 'Étape 2 — Profil d\'apprentissage', en: 'Step 2 — Learning profile' },
  firstName: { fr: 'Prénom', en: 'First name' },
  lastName: { fr: 'Nom', en: 'Last name' },
  phone: { fr: 'Téléphone', en: 'Phone' },
  age: { fr: 'Âge', en: 'Age' },
  city: { fr: 'Ville', en: 'City' },
  occupation: { fr: 'Profession', en: 'Occupation' },
  motivation: { fr: 'Pourquoi apprendre l\'anglais ?', en: 'Why do you want to learn English?' },
  englishLevel: { fr: 'Niveau actuel', en: 'Current level' },
  learningGoal: { fr: 'Objectif principal', en: 'Main goal' },
  preferredTime: { fr: 'Créneau préféré', en: 'Preferred time' },
  source: { fr: 'Comment nous avez-vous connus ?', en: 'How did you hear about us?' },
  consent: { fr: 'J\'accepte d\'être contacté(e) par LEA', en: 'I agree to be contacted by LEA' },
  next: { fr: 'Suivant', en: 'Next' },
  previous: { fr: 'Précédent', en: 'Previous' },
  submit: { fr: 'Soumettre mon inscription', en: 'Submit enrollment' },
  enrollSuccess: {
    fr: 'Inscription reçue ! Votre dossier sera examiné par l\'équipe pédagogique.',
    en: 'Enrollment received! Your application will be reviewed by our team.',
  },

  // ---- Admin portal tabs ----
  adminOverview: { fr: 'Vue d\'ensemble', en: 'Overview' },
  adminRoster: { fr: 'Étudiants', en: 'Students' },
  adminProgram: { fr: 'Programme', en: 'Program' },
  adminTeam: { fr: 'Équipe', en: 'Team' },
  adminEval: { fr: 'Évaluation', en: 'Evaluation' },

  // ---- Admin overview ----
  totalStudents: { fr: 'Étudiants inscrits', en: 'Enrolled students' },
  activeStudents: { fr: 'Étudiants actifs', en: 'Active students' },
  sessionsCompleted: { fr: 'Sessions dispensées', en: 'Sessions delivered' },
  avgProgress: { fr: 'Progression moyenne', en: 'Average progress' },
  pendingApprovals: { fr: 'Approbations en attente', en: 'Pending approvals' },
  recentActivity: { fr: 'Activité récente', en: 'Recent activity' },
  cohortProgress: { fr: 'Progression de la cohorte', en: 'Cohort progress' },
  cecrlDistribution: { fr: 'Répartition CECRL', en: 'CECRL distribution' },

  // ---- Admin roster ----
  studentCode: { fr: 'Code', en: 'Code' },
  studentName: { fr: 'Nom', en: 'Name' },
  status: { fr: 'Statut', en: 'Status' },
  cecrlLevel: { fr: 'Niveau CECRL', en: 'CECRL level' },
  attendance: { fr: 'Présence', en: 'Attendance' },
  actions: { fr: 'Actions', en: 'Actions' },
  viewDossier: { fr: 'Voir le dossier', en: 'View dossier' },
  dossier: { fr: 'Dossier étudiant', en: 'Student dossier' },
  notes: { fr: 'Notes du formateur', en: 'Trainer notes' },
  addNote: { fr: 'Ajouter une note', en: 'Add a note' },
  noteContent: { fr: 'Votre note...', en: 'Your note...' },
  save: { fr: 'Enregistrer', en: 'Save' },
  cancel: { fr: 'Annuler', en: 'Cancel' },
  close: { fr: 'Fermer', en: 'Close' },
  noNotes: { fr: 'Aucune note pour le moment.', en: 'No notes yet.' },
  progressBySession: { fr: 'Progression par session', en: 'Progress by session' },
  evaluationsHistory: { fr: 'Historique des évaluations', en: 'Evaluation history' },

  // ---- Admin program viewer ----
  month1: { fr: 'Mois 1 — Fondations', en: 'Month 1 — Foundations' },
  month2: { fr: 'Mois 2 — Connexion', en: 'Month 2 — Connecting' },
  month3: { fr: 'Mois 3 — Pratique orale', en: 'Month 3 — Oral practice' },
  sessionNumber: { fr: 'Session', en: 'Session' },
  objectives: { fr: 'Objectifs', en: 'Objectives' },
  keyVocab: { fr: 'Vocabulaire clé', en: 'Key vocabulary' },
  keyExpressions: { fr: 'Expressions clés', en: 'Key expressions' },
  realLifeSim: { fr: 'Simulation réelle', en: 'Real-life simulation' },
  whatsappChallenge: { fr: 'Défi WhatsApp', en: 'WhatsApp challenge' },
  minuteByMinute: { fr: 'Déroulé minute par minute', en: 'Minute-by-minute schedule' },
  trainerNotes: { fr: 'Notes formateur', en: 'Trainer notes' },
  connectsTo: { fr: 'Connexion', en: 'Connects to' },
  theme: { fr: 'Thématique', en: 'Theme' },
  template7: { fr: 'Template 7 étapes', en: '7-step template' },
  template5: { fr: 'Template 5 étapes', en: '5-step template' },

  // ---- Admin team ----
  teamMembers: { fr: 'Membres de l\'équipe', en: 'Team members' },
  pendingRequests: { fr: 'Requêtes en attente', en: 'Pending requests' },
  role: { fr: 'Rôle', en: 'Role' },
  approve: { fr: 'Approuver', en: 'Approve' },
  reject: { fr: 'Rejeter', en: 'Reject' },
  approved: { fr: 'Approuvé', en: 'Approved' },
  rejected: { fr: 'Rejeté', en: 'Rejected' },
  awaiting: { fr: 'En attente', en: 'Awaiting' },
  dualApprovalRequired: {
    fr: 'Double approbation requise : les deux formateurs (Alpha + Beta) doivent valider.',
    en: 'Dual approval required: both trainers (Alpha + Beta) must validate.',
  },
  requestReason: { fr: 'Motif de la requête', en: 'Request reason' },

  // ---- Admin evaluation ----
  evaluationRubric: { fr: 'Grille d\'évaluation A0 → A1', en: 'A0 → A1 evaluation rubric' },
  rubricDesc: {
    fr: '8 critères notés de 0 (not yet) à 4 (fluent). Évaluations mensuelles par étudiant.',
    en: '8 criteria scored 0 (not yet) to 4 (fluent). Monthly evaluations per student.',
  },
  selectStudent: { fr: 'Sélectionner un étudiant', en: 'Select a student' },
  selectMonth: { fr: 'Sélectionner un mois', en: 'Select a month' },
  criterion_greet: { fr: 'Saluer et se présenter', en: 'Greet and introduce' },
  criterion_questions: { fr: 'Poser/répondre à des questions simples', en: 'Ask/answer simple questions' },
  criterion_routine: { fr: 'Décrire sa routine', en: 'Describe daily routine' },
  criterion_family: { fr: 'Parler de sa famille', en: 'Talk about family' },
  criterion_place: { fr: 'Décrire un lieu', en: 'Describe a place' },
  criterion_abilities: { fr: 'Exprimer des capacités (can/can\'t)', en: 'Express abilities (can/can\'t)' },
  criterion_conversation: { fr: 'Conversation de 3-5 min', en: '3-5 min conversation' },
  criterion_presentation: { fr: 'Présentation orale de 2 min', en: '2-min oral presentation' },
  score: { fr: 'Score', en: 'Score' },
  overallComment: { fr: 'Commentaire général', en: 'Overall comment' },
  saveEvaluation: { fr: 'Enregistrer l\'évaluation', en: 'Save evaluation' },

  // ---- Student portal tabs ----
  studentProgress: { fr: 'Ma progression', en: 'My progress' },
  studentProfile: { fr: 'Mon profil', en: 'My profile' },
  studentManual: { fr: 'Manuel de référence', en: 'Reference manual' },
  studentTips: { fr: 'Astuces & ressources', en: 'Tips & resources' },

  // ---- Student progress ----
  welcomeBack: { fr: 'Bon retour', en: 'Welcome back' },
  yourLevel: { fr: 'Votre niveau actuel', en: 'Your current level' },
  yourTrajectory: { fr: 'Votre trajectoire A0 → A1', en: 'Your A0 → A1 trajectory' },
  sessionsCompleted_: { fr: 'sessions validées', en: 'sessions completed' },
  oralPracticeHours: { fr: 'Heures de pratique orale', en: 'Oral practice hours' },
  nextSession: { fr: 'Prochaine session', en: 'Next session' },
  month: { fr: 'Mois', en: 'Month' },
  session: { fr: 'Session', en: 'Session' },

  // ---- Student profile ----
  personalInfo: { fr: 'Informations personnelles', en: 'Personal information' },
  learningProfile: { fr: 'Profil d\'apprentissage', en: 'Learning profile' },
  myGoals: { fr: 'Mes objectifs', en: 'My goals' },
  enrolledOn: { fr: 'Inscrit le', en: 'Enrolled on' },

  // ---- Student manual ----
  manualIntro: {
    fr: 'Manuel de référence — toutes les expressions clés par session.',
    en: 'Reference manual — all key expressions by session.',
  },
  searchSession: { fr: 'Rechercher une session...', en: 'Search a session...' },

  // ---- Student tips ----
  tipsTitle: { fr: 'Astuces pour progresser plus vite', en: 'Tips to progress faster' },
  resourcesTitle: { fr: 'Ressources recommandées', en: 'Recommended resources' },

  // ---- Common ----
  loading: { fr: 'Chargement...', en: 'Loading...' },
  error: { fr: 'Erreur', en: 'Error' },
  logout: { fr: 'Déconnexion', en: 'Sign out' },
  search: { fr: 'Rechercher', en: 'Search' },
  filter: { fr: 'Filtrer', en: 'Filter' },
  all: { fr: 'Tous', en: 'All' },
  yes: { fr: 'Oui', en: 'Yes' },
  no: { fr: 'Non', en: 'No' },
  minutes: { fr: 'min', en: 'min' },
  notEvaluatedYet: { fr: 'Pas encore évalué', en: 'Not evaluated yet' },
} as const;

export type DictKey = keyof typeof dict;

export function t(key: DictKey, lang: Lang): string {
  const entry = dict[key];
  return entry[lang] || entry.fr || String(key);
}
