import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Static study tips & recommended resources (no DB needed)
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  await ctx.params; // just to satisfy signature
  return NextResponse.json({
    tips: [
      {
        icon: 'mic',
        titleFr: 'Parle tous les jours, même 5 minutes',
        titleEn: 'Speak every day, even 5 minutes',
        bodyFr: 'La régularité bat l\'intensité. Un message vocal de 5 min/jour dans le groupe WhatsApp vaut mieux qu\'une heure le dimanche.',
        bodyEn: 'Consistency beats intensity. A 5-min voice message every day in the WhatsApp group beats one hour on Sunday.',
      },
      {
        icon: 'repeat',
        titleFr: 'Répète les Key Expressions à voix haute',
        titleEn: 'Repeat Key Expressions out loud',
        bodyFr: 'La mémoire se construit par la bouche, pas par les yeux. Répète chaque expression 5 fois, fort, avec intonation.',
        bodyEn: 'Memory is built through the mouth, not the eyes. Repeat each expression 5 times, loud, with intonation.',
      },
      {
        icon: 'shield',
        titleFr: 'Accepte l\'erreur publiquement',
        titleEn: 'Accept mistakes publicly',
        bodyFr: 'L\'erreur est la preuve que tu essaies. Plus tu te trompes tôt, plus tu progresses vite. Le formateur corrige avec bienveillance.',
        bodyEn: 'Mistakes prove you are trying. The earlier you make them, the faster you progress. The trainer corrects kindly.',
      },
      {
        icon: 'ear',
        titleFr: 'Écoute ta propre voix',
        titleEn: 'Listen to your own voice',
        bodyFr: 'Enregistre-toi 1 min/jour. Écoute-toi sans te juger. Tu repèreras toi-même tes progrès semaine après semaine.',
        bodyEn: 'Record yourself 1 min/day. Listen without judging. You\'ll spot your own progress week by week.',
      },
      {
        icon: 'film',
        titleFr: 'Choisis un film que tu connais par cœur',
        titleEn: 'Pick a movie you know by heart',
        bodyFr: 'Regarde-le en VO sous-titrée EN. Comme tu connais l\'histoire, ton cerveau associe les sons au sens sans effort.',
        bodyEn: 'Watch it in OV with EN subtitles. Since you know the story, your brain links sounds to meaning effortlessly.',
      },
      {
        icon: 'people',
        titleFr: 'Trouve un binôme WhatsApp',
        titleEn: 'Find a WhatsApp buddy',
        bodyFr: 'Échange 1 message vocal par jour avec un camarade. Vous vous corrigez mutuellement, vous vous motivez.',
        bodyEn: 'Exchange 1 voice message per day with a classmate. You correct each other, you motivate each other.',
      },
    ],
    resources: [
      {
        title: 'BBC Learning English — 6 Minute English',
        url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
        typeFr: 'Podcast court (6 min)',
        typeEn: 'Short podcast (6 min)',
        levelFr: 'A0 → A2',
        levelEn: 'A0 → A2',
      },
      {
        title: 'Duolingo Podcast',
        url: 'https://podcast.duolingo.com/',
        typeFr: 'Podcast bilingue',
        typeEn: 'Bilingual podcast',
        levelFr: 'A1+',
        levelEn: 'A1+',
      },
      {
        title: 'English with Lucy (YouTube)',
        url: 'https://www.youtube.com/@EnglishwithLucy',
        typeFr: 'Vidéos de prononciation',
        typeEn: 'Pronunciation videos',
        levelFr: 'A0 → B1',
        levelEn: 'A0 → B1',
      },
      {
        title: 'Easy English (YouTube, street interviews)',
        url: 'https://www.youtube.com/@EasyEnglish',
        typeFr: 'Interviews dans la rue, sous-titrées',
        typeEn: 'Street interviews, subtitled',
        levelFr: 'A1+',
        levelEn: 'A1+',
      },
      {
        title: 'Cambridge Dictionary',
        url: 'https://dictionary.cambridge.org/',
        typeFr: 'Dictionnaire avec prononciation audio',
        typeEn: 'Dictionary with audio pronunciation',
        levelFr: 'Tous niveaux',
        levelEn: 'All levels',
      },
      {
        title: 'CECRL — Cadre européen (officiel)',
        url: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
        typeFr: 'Référentiel officiel',
        typeEn: 'Official reference',
        levelFr: 'Tous niveaux',
        levelEn: 'All levels',
      },
    ],
    moviesByLevel: [
      { level: 'A0', title: 'Monstres et Cie', why: 'Couleurs, nombres, alphabet' },
      { level: 'A0', title: 'Sesame Street (série)', why: 'Alphabet, verbes être et avoir' },
      { level: 'A1', title: 'Toy Story', why: 'Verbes réguliers et irréguliers au présent' },
      { level: 'A1', title: 'Head, Shoulders, Knees and Toes (chanson)', why: 'Parties du corps' },
      { level: 'A2', title: 'Harry Potter 1', why: 'Temps du passé' },
      { level: 'A2', title: 'Friends (série)', why: 'Pronoms personnels sujets et objets' },
      { level: 'A2', title: 'Yesterday (Beatles)', why: 'Passé composé' },
    ],
  });
}
