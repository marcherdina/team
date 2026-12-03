import { Question, QuestionCategory } from '../types';

export const CATEGORY_META: Record<
  QuestionCategory,
  { label: string; description: string; color: string }
> = {
  collaboration: {
    label: 'Zusammenarbeit & Vertrauen',
    description: 'OE-übergreifendes Miteinander, Vertrauen & Team-Support',
    color: '#000000'
  },
  culture: {
    label: 'Zufriedenheit & Transparenz',
    description: 'Gesamtzufriedenheit, Informationsfluss & Offenheit',
    color: '#222222'
  },
  learning: {
    label: 'Ideen & Verbesserung',
    description: 'Gestaltungsspielraum, Eigeninitiative & Weiterentwicklung',
    color: '#333333'
  },
  leadership: {
    label: 'Unterstützung durch Führung',
    description: 'Rückhalt, Orientierung & Support durch die Führungskraft',
    color: '#555555'
  },
  mission: {
    label: 'Strategie & Zukunft',
    description: 'Strategische Ausrichtung und Zukunftsfähigkeit unserer OE (I/FI-R8)',
    color: '#777777'
  },
  workload: {
    label: 'Workload & Balance',
    description: 'Arbeitsbelastung und Balance',
    color: '#999999'
  },
  focus: {
    label: 'Planbarkeit & Prioritäten',
    description: 'Verlässliche Planung und Stabilität der Prioritäten',
    color: '#1a1a1a'
  },
  tech: {
    label: 'Technik, Architektur & Tooling',
    description: 'Technische Qualität, Refactoring-Balance, Werkzeuge & Infrastruktur',
    color: '#444444'
  },
  team: {
    label: 'Entwicklungsprozess',
    description: 'Softwareentwicklungsprozess und Abläufe im Produktteam',
    color: '#111111'
  }
};

export const QUESTIONS_POOL: Question[] = [
  {
    id: 1,
    title: 'Wie zufrieden bist du insgesamt mit deiner aktuellen Arbeitssituation?',
    category: 'culture',
    categoryLabel: 'Zufriedenheit & Transparenz',
    tag: 'Gesamtzufriedenheit',
    options: [
      { text: 'Sehr zufrieden – rundum motiviert & stimmige Rahmenbedingungen', points: 5 },
      { text: 'Zufrieden – überwiegend positives Arbeitsgefühl', points: 4 },
      { text: 'Neutral – teils zufrieden, teils Luft nach oben', points: 3 },
      { text: 'Unzufrieden – spürbare Reibung oder Belastung im Alltag', points: 2 },
      { text: 'Sehr unzufrieden – dringender Veränderungsbedarf', points: 1 }
    ]
  },
  {
    id: 2,
    title: 'Wie zufrieden bist du mit der Zusammenarbeit innerhalb unserer OE (I/FI-R8)?',
    category: 'collaboration',
    categoryLabel: 'Zusammenarbeit & Vertrauen',
    tag: 'OE-Zusammenarbeit',
    options: [
      { text: 'Sehr zufrieden – nahtlose Abstimmung und starkes Miteinander', points: 5 },
      { text: 'Zufrieden – konstruktive Zusammenarbeit über Teamgrenzen hinweg', points: 4 },
      { text: 'Neutral – funktioniert im Großen und Ganzen, gelegentliche Silos', points: 3 },
      { text: 'Unzufrieden – häufige Reibungsverluste oder Abstimmungsprobleme', points: 2 },
      { text: 'Sehr unzufrieden – starkes Silodenken und kaum Kooperation', points: 1 }
    ]
  },
  {
    id: 3,
    title: 'Wie zufrieden bist du mit dem gegenseitigen Vertrauen und der Unterstützung im Team?',
    category: 'collaboration',
    categoryLabel: 'Zusammenarbeit & Vertrauen',
    tag: 'Vertrauen & Support',
    options: [
      { text: 'Sehr zufrieden – hohes Vertrauen, Offenheit und sofortige Hilfsbereitschaft', points: 5 },
      { text: 'Zufrieden – verlässlicher Rückhalt und kollegialer Umgang', points: 4 },
      { text: 'Neutral – grundsätzlich okay, aber ausbaufähig', points: 3 },
      { text: 'Unzufrieden – wenig Unterstützung oder zurückhaltende Kommunikation', points: 2 },
      { text: 'Sehr unzufrieden – fehlendes Vertrauen, man fühlt sich allein gelassen', points: 1 }
    ]
  },
  {
    id: 4,
    title: 'Wie zufrieden bist du mit dem Softwareentwicklungsprozess in deinem Produktteam?',
    category: 'team',
    categoryLabel: 'Entwicklungsprozess',
    tag: 'Dev-Prozess',
    options: [
      { text: 'Sehr zufrieden – klare, schlanke Abläufe, die echten Flow ermöglichen', points: 5 },
      { text: 'Zufrieden – gut eingespielter Prozess mit kleinen Verbesserungsmöglichkeiten', points: 4 },
      { text: 'Neutral – Prozess funktioniert, hat aber spürbaren Overhead', points: 3 },
      { text: 'Unzufrieden – umständliche Abläufe bremsen die Umsetzung', points: 2 },
      { text: 'Sehr unzufrieden – unklare oder stark blockierende Prozesse', points: 1 }
    ]
  },
  {
    id: 5,
    title: 'Wie zufrieden bist du mit der Qualität der technischen Lösungen und Softwarearchitektur in deinem Produktteam?',
    category: 'tech',
    categoryLabel: 'Technik, Architektur & Tooling',
    tag: 'Architektur & Qualität',
    options: [
      { text: 'Sehr zufrieden – saubere, wartbare und zukunftssichere Architektur', points: 5 },
      { text: 'Zufrieden – solide technische Qualität mit überschaubaren Schulden', points: 4 },
      { text: 'Neutral – funktioniert, aber spürbare technische Altlasten', points: 3 },
      { text: 'Unzufrieden – wachsende Tech-Debts erschweren Änderungen', points: 2 },
      { text: 'Sehr unzufrieden – fragile Lösungen bremsen die Entwicklung massiv', points: 1 }
    ]
  },
  {
    id: 6,
    title: 'Wie zufrieden bist du mit dem Verhältnis zwischen Feature-Entwicklung und technischer Verbesserung in deinem Produktteam?',
    category: 'tech',
    categoryLabel: 'Technik, Architektur & Tooling',
    tag: 'Features vs. Tech-Debt',
    options: [
      { text: 'Sehr zufrieden – ideale Balance zwischen neuen Features und Refactoring/Qualität', points: 5 },
      { text: 'Zufrieden – technischer Pflege wird meist ausreichend Raum gegeben', points: 4 },
      { text: 'Neutral – Features dominieren leicht, Wartung kommt manchmal zu kurz', points: 3 },
      { text: 'Unzufrieden – kaum Zeit für technische Verbesserungen oder Schuldenabbau', points: 2 },
      { text: 'Sehr unzufrieden – reiner Feature-Druck auf Kosten der Systemstabilität', points: 1 }
    ]
  },
  {
    id: 7,
    title: 'Wie zufrieden bist du mit der Planbarkeit deiner Arbeit und der Stabilität unserer Prioritäten?',
    category: 'focus',
    categoryLabel: 'Planbarkeit & Prioritäten',
    tag: 'Planbarkeit & Prios',
    options: [
      { text: 'Sehr zufrieden – verlässliche Planung und klare, stabile Prioritäten', points: 5 },
      { text: 'Zufrieden – meist gute Planbarkeit mit seltenen, begründeten Anpassungen', points: 4 },
      { text: 'Neutral – gelegentliche Umplanungen stören den Fokus', points: 3 },
      { text: 'Unzufrieden – häufige Prioritätenwechsel erschweren fokussiertes Arbeiten', points: 2 },
      { text: 'Sehr unzufrieden – ständiges Ad-hoc-Umsteuern, kaum Planbarkeit', points: 1 }
    ]
  },
  {
    id: 8,
    title: 'Wie zufrieden bist du mit unseren Entwicklungswerkzeugen und unserer Infrastruktur (gesamt nicht produktspezifisch)?',
    category: 'tech',
    categoryLabel: 'Technik, Architektur & Tooling',
    tag: 'Tooling & Infrastruktur',
    options: [
      { text: 'Sehr zufrieden – moderne, schnelle und äußerst zuverlässige Tools & Infra', points: 5 },
      { text: 'Zufrieden – alles läuft stabil mit nur minimalen Reibungspunkten', points: 4 },
      { text: 'Neutral – zweckmäßig, aber an einigen Stellen langsam oder umständlich', points: 3 },
      { text: 'Unzufrieden – häufige Tool-Probleme oder langsame Pipelines kosten Zeit', points: 2 },
      { text: 'Sehr unzufrieden – Infrastruktur und Werkzeuge blockieren regelmäßig', points: 1 }
    ]
  },
  {
    id: 9,
    title: 'Wie zufrieden bist du mit dem Informationsfluss und der Transparenz innerhalb unserer OE (I/FI-R8)?',
    category: 'culture',
    categoryLabel: 'Zufriedenheit & Transparenz',
    tag: 'Transparenz & Infos',
    options: [
      { text: 'Sehr zufrieden – relevante Infos und Entscheidungen werden offen und zeitnah geteilt', points: 5 },
      { text: 'Zufrieden – guter Überblick über Themen und Hintergründe', points: 4 },
      { text: 'Neutral – wichtige Infos kommen an, manchmal aber verspätet', points: 3 },
      { text: 'Unzufrieden – oft unklar, was in anderen Bereichen entschieden wird', points: 2 },
      { text: 'Sehr unzufrieden – fehlende Transparenz und Intransparenz bei Entscheidungen', points: 1 }
    ]
  },
  {
    id: 10,
    title: 'Wie zufrieden bist du mit der Unterstützung durch deine Führungskraft?',
    category: 'leadership',
    categoryLabel: 'Unterstützung durch Führung',
    tag: 'Führungskraft',
    options: [
      { text: 'Sehr zufrieden – starker Rückhalt, offenes Ohr und schnelle Hilfe bei Blockern', points: 5 },
      { text: 'Zufrieden – verlässliche Unterstützung und konstruktiver Austausch', points: 4 },
      { text: 'Neutral – Unterstützung ist grundsätzlich da, könnte aber gezielter sein', points: 3 },
      { text: 'Unzufrieden – wenig Rückhalt oder späte Reaktionen auf Anliegen', points: 2 },
      { text: 'Sehr unzufrieden – fehlende Unterstützung bei Problemen und Entscheidungen', points: 1 }
    ]
  },
  {
    id: 11,
    title: 'Wie zufrieden bist du mit deinen Möglichkeiten, eigene Ideen einzubringen und Dinge zu verbessern?',
    category: 'learning',
    categoryLabel: 'Ideen & Verbesserung',
    tag: 'Ideen & Mitgestaltung',
    options: [
      { text: 'Sehr zufrieden – Ideen werden aktiv gewünscht, gehört und umgesetzt', points: 5 },
      { text: 'Zufrieden – guter Spielraum für eigene Vorschläge und Verbesserungen', points: 4 },
      { text: 'Neutral – Vorschläge sind möglich, versanden aber gelegentlich', points: 3 },
      { text: 'Unzufrieden – wenig Gehör oder kaum Zeit, Verbesserungen anzustoßen', points: 2 },
      { text: 'Sehr unzufrieden – starre Vorgaben ohne echten Gestaltungsspielraum', points: 1 }
    ]
  },
  {
    id: 12,
    title: 'Wie zufrieden bist du mit der strategischen Ausrichtung und Zukunftsfähigkeit unserer OE (I/FI-R8)?',
    category: 'mission',
    categoryLabel: 'Strategie & Zukunft',
    tag: 'Strategie & Zukunft',
    options: [
      { text: 'Sehr zufrieden – klare Vision, überzeugende Richtung und starke Zukunftsperspektive', points: 5 },
      { text: 'Zufrieden – nachvollziehbare Strategie und gute Weiterentwicklung', points: 4 },
      { text: 'Neutral – grobe Richtung erkennbar, einige Fragen zur Langfristigkeit offen', points: 3 },
      { text: 'Unzufrieden – strategische Ausrichtung wirkt unklar oder wenig zukunftssicher', points: 2 },
      { text: 'Sehr unzufrieden – kein erkennbarer Kurs oder fehlende Zukunftsperspektive', points: 1 }
    ]
  }
];

export const getQuestionById = (id: number): Question | undefined => {
  return QUESTIONS_POOL.find((q) => q.id === id);
};

/**
 * Returns the fixed catalog of questions in consistent order for every participant.
 */
export const getFixedQuestions = (): Question[] => {
  return [...QUESTIONS_POOL];
};
