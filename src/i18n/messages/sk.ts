export const sk = {
  brand: {
    name: "Informatika 101",
    tagline: "Hravý 3D lab informatiky pre začiatočníkov",
    toyLab: "Toy lab · zadarmo",
  },
  nav: {
    home: "Domov",
    lessons: "Lekcie",
    lab: "Laboratórium",
    start: "Štart",
    how: "Ako",
    help: "Pomoc",
    glossary: "Slovníček",
    language: "Jazyk",
  },
  landing: {
    brandMark: "Informatika 101",
    headline: "informatika",
    subhead: "Otvor počítač. Nie slidy.",
    lead: "{count} voľných 3D lekcií — hardvér, bity, sieť, kód.",
    startFirst: "Začať prvú lekciu",
    continueWith: "Pokračovať · {title}",
    doneCount: "{done}/{total} hotových",
    clickHint: "Ťahaj scénu · klikaj diely",
    studioLabel: "virtuálny počítač",
    scrollHint: "Ako to funguje",
    howEyebrow: "Postup",
    howTitle: "Ako to funguje",
    howLead: "Štyri kroky. Žiadne slidové monológy.",
    previewEyebrow: "Náhľad",
    previewTitle: "Vyber lekciu. Hneď vieš, čo ťa čaká.",
    previewLead: "Prejdi myšou po číslach — vpravo sa mení popis. Klik otvorí lab.",
    openLesson: "Otvoriť lekciu",
    syllabusEyebrow: "Osnova",
    doneBadge: "hotovo",
    lessonsTitle: "Lekcie",
    lessonsLead: "{count} lekcií · jedna cesta",
    ctaTitle: "Všetky lekcie",
    ctaTitleLine2: "sú voľné.",
    ctaBody:
      "{task} Účet nepotrebuješ — postup ostane v tomto prehliadači.",
    footer: "informatika 101 · {count} lekcií · zadarmo",
    loadingScene: "Načítavam 3D scénu…",
    steps: [
      {
        n: "01",
        title: "Klikni na diel",
        body: "Každý blok v 3D je súčasť počítača. Otvoríš detail a priblíženie.",
      },
      {
        n: "02",
        title: "Skladaj a skúšaj",
        body: "Pridávaš alebo berieš diely. Čo nie je na stole, v labe neexistuje.",
      },
      {
        n: "03",
        title: "Sleduj tok dát",
        body: "Vstup → procesor → pamäť → výstup. Vidíš, kadiaľ idú bity.",
      },
      {
        n: "04",
        title: "Tri otázky",
        body: "Krátky kvíz. Odznak ostane v prehliadači. Účet nepotrebuješ.",
      },
    ],
  },
  help: {
    title: "Pomoc a nápoveda",
    description: "Ako sa pohybovať v laborke Informatika 101",
    mouse: "Myš:",
    mouseBody: "ťahaním otáčaš 3D scénu, kolieskom približuješ.",
    click: "Klik:",
    clickBody: "na súčasti zobrazí vysvetlenie v pravom paneli.",
    lessons: "Lekcie:",
    lessonsBody:
      "všetky sú voľné (free-explore). Kvíz (aspoň 2/3) dáva body a odznak, nie zámok.",
    controls: "Ovládanie:",
    controlsBody: "prepínače a tlačidlá v paneli vpravo menia 3D scénu.",
    hintTitle: "Nápoveda k tejto lekcii",
  },
  glossary: {
    title: "Slovníček pojmov",
    description:
      "Krátke vysvetlenia slov z lekcií. Z 3D detailu môžeš skočiť priamo sem.",
  },
  quiz: {
    title: "Mini kvíz",
    intro:
      "Odpovedz na 3 otázky. Na odznak a body potrebuješ aspoň {pass}/3 správne. Všetky lekcie sú už voľné — skáč kam chceš.",
    lastScore: "Posledný výsledok: {score}/3.",
    check: "Skontrolovať odpovede",
    result: "Výsledok: {score}/3.",
    badge: "Výborne! Získavaš odznak „{badge}“.",
    retryHint: "Skús to znova — môžeš kvíz opakovať.",
    retry: "Skúsiť znova",
  },
  checkpoint: {
    title: "Rýchla kontrola",
    verify: "Overiť",
    done: "Kontrola splnená. {explanation}",
    retry: "Skúsiť znova",
  },
  lesson: {
    task: "Tvoja úloha",
    taskDone: "Úloha hotová",
    checkDone: "Kontrola",
    completed: "Splnené",
    tabLab: "Úloha",
    tabSchema: "Schéma",
    tabInfo: "Info",
    tabQuiz: "Kvíz",
    sceneControls: "Ovládanie scény",
    tip: "Tip",
    guide: "Sprievodca Byte",
    readAloud: "Prečítať",
    selection: "Výber / meranie",
    terms: "Pojmy z tejto lekcie",
    quizGate:
      "Najprv splň úlohu v 3D (záložka Úloha) a rýchlu kontrolu. Potom kvíz pôjde ľahšie.",
    nextLesson: "Ďalšia lekcia",
    controls: "Ovládanie",
    a11y: "Prístupnosť",
    lowPower: "Ľahký režim (bez 3D)",
    reduceMotion: "Menej animácií",
    taskCompleteQuiz: "Úloha splnená! Teraz skús mini kvíz v paneli vpravo.",
    taskCompleteCheck: "Úloha splnená! Ešte rýchla kontrola v paneli Úloha.",
    passedNext:
      "Gratulujem! Môžeš pokračovať na „{title}“ — alebo skáč kam chceš, všetky lekcie sú voľné.",
    passedAll: "Hotovo! Prešiel/a si všetky lekcie.",
    parts: "Diely:",
    lowPowerTitle: "2D režim bez WebGL",
    lowPowerBody:
      "Ľahký režim — schéma namiesto 3D. Ovládanie v paneli vpravo funguje rovnako.",
  },
  detail: {
    zoom: "Zoom · Detail",
    back: "Späť na prehľad",
    glossary: "Slovníček: {term}",
  },
  canvas: {
    zoomIn: "Priblížiť",
    zoomOut: "Oddialiť",
    resetView: "Obnoviť pohľad",
    overview: "Prehľad",
    fullscreen: "Celá obrazovka",
    detailOpen: "Detail otvorený · klik mimo = späť",
    hint: "Klikni na diel = detail + zoom · ťahaj = toč",
    loading: "Načítavam 3D scénu…",
  },
  hub: {
    mascot:
      "Ahoj! Som Byte. Všetky lekcie sú odomknuté — skáč kam chceš. V 3D si diely pridávaj a odoberaj!",
    reset: "Resetovať postup",
    progress: "{done}/{total} lekcií",
  },
  common: {
    points: "{n} b",
    close: "Zavrieť",
  },
  noscript: {
    title: "Informatika 101 — Virtuálny počítač",
    body: "Interaktívny 3D kurz informatiky. {count} voľných lekcií bez registrácie.",
  },
}

type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends readonly (infer U)[]
      ? DeepStringify<U>[]
      : T[K] extends object
        ? DeepStringify<T[K]>
        : T[K]
}

export type Dictionary = DeepStringify<typeof sk>
