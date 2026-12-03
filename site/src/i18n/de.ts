// German (second language, complete at release). Typed as Dictionary, so the compiler reports any
// missing key. Draft translation: the owner should review the wording before go-live.
import type { Dictionary } from './en';

export const de: Dictionary = {
  lang: 'de',
  brand: { name: 'Info-Statics', logoAlt: 'Info-Statics-Logo' },
  nav: {
    index: 'Startseite',
    about: 'Über uns',
    services: 'Dienstleistungen',
    projects: 'Projekte',
    contact: 'Kontakt',
  },
  switcherLabel: 'Sprache',
  languageNames: { en: 'English', de: 'Deutsch', bg: 'Български' },
  footerNote: 'Informatik und statistische Berechnungen.',
  skipLink: 'Zum Inhalt springen',
  fallbackNotice: 'Dieser Text wird auf Englisch angezeigt, bis die Übersetzung verfügbar ist.',
  ui: {
    menuOpen: 'Menü',
    progressLabel: 'Lesefortschritt',
    filterLabel: 'Nach Bereich filtern',
    filterAll: 'Alle',
    emptyList: 'Einträge werden hier aufgeführt, sobald sie geprüft wurden.',
    photoAlt: 'Foto eines Solarpark-Feldes unter blauem Himmel',
    viewServices: 'Dienstleistungen ansehen',
    contactCta: 'Kontakt',
    readMore: 'Weiterlesen',
  },
  domains: { informatics: 'Informatik', statistics: 'Statistik', both: 'Informatik und Statistik' },
  proficiency: { working: 'Grundkenntnisse', proficient: 'Sehr gute Kenntnisse', expert: 'Expertenwissen' },
  chooser: { heading: 'Info-Statics', intro: 'Sprache wählen.', choose: 'Weiter' },
  home: {
    kicker: 'Informatik · Statistische Berechnungen',
    heading: 'Info-Statics',
    intro: 'Info-Statics verbindet Informatik und statistische Berechnungen in einer Praxis.',
    domainsHeading: 'Zwei Bereiche, eine Praxis',
    informaticsText: 'Informatik: Softwarewerkzeuge, Datenverarbeitung und Informationssysteme.',
    statisticsText: 'Statistik: statistische Berechnungen, Analyse und Auswertung numerischer Daten.',
    servicesLink: 'Zu den Dienstleistungen',
  },
  services: {
    heading: 'Dienstleistungen',
    intro: 'Die Praxis bietet Dienstleistungen in beiden Bereichen an.',
    domainLabel: 'Bereich',
    items: [
      {
        name: 'Datenverarbeitung und Softwarewerkzeuge',
        domain: 'informatics',
        description: 'Entwurf und Umsetzung von Werkzeugen, die Daten erfassen, verarbeiten und prüfen.',
      },
      {
        name: 'Statistische Berechnungen und Analyse',
        domain: 'statistics',
        description:
          'Berechnung, Analyse und Auswertung statistischer Ergebnisse, mit angegebener Methode und Annahmen.',
      },
      {
        name: 'Kombinierte Projekte aus Informatik und Statistik',
        domain: 'both',
        description: 'Projekte, die sowohl die technische Umsetzung als auch die statistische Methode benötigen.',
      },
    ],
  },
  about: {
    heading: 'Über uns und Kompetenzen',
    intro: 'Kenntnisse und Erfahrung, nach Bereichen gegliedert.',
    skillsHeading: 'Kompetenzmatrix',
    matrix: {
      caption: 'Kompetenzbereiche nach Bereich und Kenntnisstand',
      name: 'Kompetenzbereich',
      domain: 'Bereich',
      proficiency: 'Kenntnisstand',
      evidence: 'Nachweis',
    },
    skillSetHeading: 'Fähigkeiten',
    skillSetEmpty: 'Die Fähigkeiten werden hier aufgeführt.',
    skillsEmpty: 'Die Kompetenzbereiche werden hier aufgeführt.',
  },
  skills: { areas: [], skillSet: [] },
  projects: {
    heading: 'Projekte',
    intro: 'Ausgewählte Arbeiten, mit der Methode für jede Berechnung.',
    items: [],
    methodLabel: 'Methode, Annahmen und Datenquelle',
    linkLabel: 'Link zum Projekt',
  },
  contact: {
    heading: 'Kontakt',
    intro: 'Kontaktieren Sie uns zu einem Projekt oder einer Anfrage.',
    emailLabel: 'E-Mail',
    email: '',
    profilesHeading: 'Profile',
    profiles: [],
  },
};
