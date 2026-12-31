// Fælles data til både spørgeskema (index.html) og TV-show (show.html)
window.NYTAAR_DATA = {
  people: [
    'Andreas',
    'Emma',
    'Kasper',
    'Lærke',
    'Mads',
    'Mikkel',
    'Nikolaj Vinther',
    'Nikolaj Volsgaard',
    'Rikke',
    'Signe'
  ],

  confessions: [
    {
      id: 'dumb',
      short: 'Dummeste beslutning 2026',
      emoji: '🔥',
      question: 'Din dummeste eller mest fortrudte beslutning/bytur i 2026?',
      placeholder: 'Fx en bytur der stak af, et impuls-køb, en sms der aldrig skulle være sendt...'
    },
    {
      id: 'hottake',
      short: 'Upopulær holdning',
      emoji: '🗣️',
      question: 'En upopulær/ufiltreret holdning du har (gerne om gruppen eller noget helt random)?',
      placeholder: 'Hold dig ikke tilbage — ingen ved hvem der skrev det (endnu)...'
    },
    {
      id: 'redflag',
      short: 'Hemmelighed / Red flag',
      emoji: '🚩',
      question: 'En pinlig ting, en hemmelighed eller et kæmpe red flag ved dig selv fra 2026, som de færreste her ved?',
      placeholder: 'Noget der får stuen til at tabe kæben...'
    }
  ],

  awards: [
    {
      id: 'drunk_text',
      emoji: '📱',
      title: 'Mest sandsynligt at sende en fortrudt besked i fuldskab i nat',
      short: 'Fortrudt fuldebesked',
      penalty: 'Vinderen overleverer sin telefon til sidemanden i 30 sek. — eller tager 3 tåre!'
    },
    {
      id: 'first_out',
      emoji: '💀',
      title: 'Først til at falde i søvn, knække sig eller bare forsvinde i nat',
      short: 'Først ude af spillet',
      penalty: 'Vinderen må give 2 tåre væk til den, de tror overlever længst — og drikker selv 2 for at bevise de stadig er med!'
    },
    {
      id: 'excuse',
      emoji: '🤥',
      title: 'Årets dårligste undskyldning / værst til at melde fra i sidste øjeblik',
      short: 'Dårligste undskyldning',
      penalty: 'Vinderen har 10 sekunder til at opfinde en elendig undskyldning for at gå hjem nu — ellers 3 tåre!'
    },
    {
      id: 'prison',
      emoji: '⛓️',
      title: 'Hvem ville klare sig værst i fængsel?',
      short: 'Værst i fængsel',
      penalty: 'Vinderen udpeger sin "cellekammerat" som livvagt — I skåler og tager 2 tåre sammen!'
    },
    {
      id: 'scandal',
      emoji: '🚨',
      title: 'Hvem ender i den største skandale i 2027?',
      short: 'Største skandale 2027',
      penalty: 'Vinderen holder en 10-sekunders krise-pressemeddelelse og deler 3 tåre ud!'
    },
    {
      id: 'escalate',
      emoji: '🔥',
      title: 'Hvem eskalerer altid en bytur alt for meget?',
      short: 'Eskalerer byturen',
      penalty: 'Vinderen bestemmer en fælles skål-regel for resten af showet — alle tager 2 tåre på den med det samme!'
    }
  ],

  // 3 skjulte AI-fælder der blandes ind i Runde 1 (selv Andreas kender dem ikke)
  aiTraps: [
    {
      catId: 'dumb',
      text: 'Sagde ja til en sidste omgang kl. 04 på en hverdag, vågnede op med en halvt spist durum på hovedpuden og missede hele formiddagen.'
    },
    {
      catId: 'hottake',
      text: 'Folk der bruger over et kvarter på at vælge mad på Wolt burde miste retten til nogensinde at bestemme hvor vi spiser.'
    },
    {
      catId: 'redflag',
      text: 'Jeg har flere gange i år skrevet "er lige på vej ud ad døren", mens jeg stadig lå i sengen uden tøj på.'
    }
  ],

  // Ekstra Nytårs-kaos kort (tryk K eller på knappen under showet)
  chaosCards: [
    {
      title: '⚡ NYTÅRS-KAOS: MOBIL-TJEK',
      body: 'Alle tjekker deres seneste 3 afsendte beskeder. Den person, der har sendt den mest akavede/mærkelige besked, deler 4 tåre ud — nægter man at vise, drikker man 3 selv.'
    },
    {
      title: '⚡ NYTÅRS-KAOS: 2026-TABET',
      body: 'Alle, der har mistet en nøgle, jakke, dankort, airpod eller værdigheden på en bytur i 2026, tager 2 tåre pr. ting (maks 5).'
    },
    {
      title: '⚡ NYTÅRS-KAOS: LØGNEDETEKTOR',
      body: 'På 3-2-1 peger alle på den i rummet, der er bedst til at lyve med et helt straight face. Personen med flest fingre drikker 3 tåre.'
    },
    {
      title: '⚡ NYTÅRS-KAOS: NYTÅRSFORSÆTTET',
      body: 'Personen med mindst i glasset nævner ét nytårsforsæt for 2027. Alle der IKKE tror på det, tager 2 tåre — flertallet bestemmer om personen selv må bunde.'
    },
    {
      title: '⚡ NYTÅRS-KAOS: VANDFALD',
      body: 'Klassisk nytårs-vandfald! Den der sidder tættest på TV’et starter — ingen stopper før personen til venstre stopper.'
    },
    {
      title: '⚡ NYTÅRS-KAOS: SKÅL FOR 2027',
      body: 'Alle rejser sig op, giver en high-five til den person de glæder sig mest til at drikke med i 2027, og tager 2 store tåre!'
    }
  ],

  // Sudden-death tiebreakers hvis 2+ deler 1. pladsen i finalen
  tiebreakers: [
    {
      title: '⏱️ 10 SEKUNDER I HOVEDET',
      body: 'Finalisterne lukker øjnene. Værten trykker "Start 10s stopur" — råb "NU!" når du tror der er gået præcis 10,00 sekunder. Tættest på vinder gaven!',
      hasStopwatch: true
    },
    {
      title: '✊✋✌️ STEN-SAKS-PAPIR (BEDST UD AF 3)',
      body: 'Rejs jer op foran TV’et! Klassisk sten-saks-papir — første person til 2 sejre tager aftenens gave med hjem!',
      maxPlayers: 2
    },
    {
      title: '📸 2026-BILLEDE-JAGT',
      body: 'Frem med mobilen! Den første finalist der finder og viser et billede fra 2026 med en drink eller øl i hånden, vinder gaven!'
    },
    {
      title: '🌍 LANDE PÅ SKIFT (3 SEK. PR. TUR)',
      body: 'Nævn et land på skift — ingen gentagelser. Tøver du over 3 sekunder eller gentager et land, er du ude. Sidste tilbage vinder!'
    },
    {
      title: '🥂 10-SEKUNDERS NYTÅRSTALE',
      body: 'Hver finalist har 10 sekunder til at holde den bedste nytårstale for 2027. Resten af stuen peger på 3-2-1 — flest fingre vinder gaven!'
    },
    {
      title: '🎯 GÆT ET TAL (1–100)',
      body: 'Finalisterne skriver et tal fra 1 til 100 i hemmelighed. Værten trykker "Træk tal" — tættest på vinder aftenens gave!'
    }
  ]
};

// Hjælpefunktion til Supabase RPC-kald
window.nytaarRpc = async function (fn, args) {
  const C = window.NYTAAR_CONFIG || {};
  if (!C.url || !C.anon) throw new Error('Mangler config.js (Supabase-opsætning)');
  const headers = { 'Content-Type': 'application/json', apikey: C.anon };
  if (/^eyJ/.test(C.anon || '')) headers.Authorization = 'Bearer ' + C.anon;
  const res = await fetch(C.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers,
    body: JSON.stringify(args),
    signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined
  });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch (e) {}
  if (!res.ok) {
    const msg = String((json && (json.message || json.hint)) || text || res.status);
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return json;
};
