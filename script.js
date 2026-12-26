/* ============================================================
   XZAR-X  —  Dual Personality Theme Engine + i18n
               + Custom Cursor, Typewriter, Matrix Canvas,
                 3D Tilt, Scroll Progress, Animated Counters,
                 Magnetic Buttons, Back-to-Top, Glitch Engine
   ============================================================ */

(() => {
  'use strict';

  /* ==========================================================
     1.  TRANSLATIONS
     ========================================================== */
  const TRANSLATIONS = {
    en: {
      'hero.badge':    'IT Engineer · AI-Assisted Builder',
      'hero.title1':   'Designing IT Systems.',
      'hero.title2':   'Automating Workflows.',
      'hero.subtitle':
        'From industrial maintenance tools and web apps to' +
        ' Python automation and security testing — I turn' +
        ' real-world problems into working solutions.',
      'hero.cta': 'See What I Do ↓',

      'about.tag':   'About',
      'about.title': 'About Me',
      'about.intro':
        'Computer Science Engineer (WSTiE, 2012) with 14+ years' +
        ' of experience in technical/maintenance environments' +
        ' (Oracle EBS, Teta ME, backup & recovery) and an' +
        ' AI-Assisted Engineering builder.',
      'about.specLabel': 'Core areas:',
      'about.spec1':
        '✅ Architecture & AI-Assisted Delivery: I define' +
        ' requirements, system architecture, and business logic' +
        ' (TPM/maintenance tools, web apps, WordPress), shipping' +
        ' working software with AI agents.',
      'about.spec2':
        '✅ Automation & Integrations: I streamline workflows' +
        ' using Python, Bash, REST APIs, webhooks, and' +
        ' no-code/low-code platforms (Make, Tally, CRM).',
      'about.spec3':
        '✅ Cybersecurity & QA/UAT: Hands-on security testing' +
        ' and vulnerability analysis (Hack The Box Rank:' +
        ' Professional, 40 Academy badges) paired with' +
        ' thorough QA/UAT validation.',
      'about.whyLabel': 'How I work:',
      'about.why1':
        '🎯 Requirements Architect & Tester: Instead of writing' +
        ' boilerplate manually, I own the specification, edge' +
        ' cases, QA/UAT testing, and production rollout.',
      'about.why2':
        '🎯 Industrial & IT Support Background: Years in' +
        ' manufacturing operations (Oracle EBS, Teta ME, system' +
        ' backup/recovery) let me bridge operations and IT.',
      'about.why3':
        '🎯 Knowledge Sharing: I run the @xzar206 YouTube' +
        ' channel (185k+ views) and maintain open-source' +
        ' tooling on GitHub.',
      'about.ctaText':
        'Explore my projects below — from the industrial PONAR' +
        ' Maintenance Manager & TPM and FocusTrader to CLI' +
        ' security utilities and workflow automations.',

      'stats.years':    'Years in Tech & Maint.',
      'stats.projects': 'Portfolio Projects',
      'stats.htb':      'Hack The Box Machines',
      'stats.yt':       'YouTube Views',

      'services.tag':   'Competencies',
      'services.title': 'What I Bring to the Table',
      'services.web.title': 'Business & Maintenance Tools',
      'services.web.desc':
        'TPM & lubrication management systems, offline-capable' +
        ' web/PWA apps, and custom WordPress setups designed' +
        ' from real operational needs.',
      'services.bots.title': 'Automation & API Integrations',
      'services.bots.desc':
        'Python & Bash scripts, REST API integrations,' +
        ' webhooks, and Make workflows that eliminate manual,' +
        ' repetitive tasks.',
      'services.sec.title': 'Cybersecurity & QA',
      'services.sec.desc':
        'HTB Rank: Professional (40 Academy badges),' +
        ' vulnerability analysis, security tooling, and' +
        ' structured QA/UAT testing before deployment.',

      'projects.tag':   'Projects',
      'projects.title': 'My Projects',
      'projects.ponar.desc':
        'Digital lubrication database (113 KŚT machines, 84' +
        ' lubricants) migrated from Excel/VBA plus a TPM' +
        ' instruction & A4 PDF checklist generator deployed in' +
        ' a manufacturing plant.',
      'projects.shadowmap.desc':
        'Automated recon & reporting toolkit for Bug' +
        ' Bounty hunting. Reconnaissance, enumeration' +
        ' and report generation in one CLI.',
      'projects.focustrader.desc':
        'Custom SMC-based trading assistant — smart money' +
        ' concepts analysis, automated signals and' +
        ' position management.',
      'projects.vulnmap.desc':
        'Vulnerability mapping tool — scan, identify' +
        ' and catalog security weaknesses across' +
        ' network infrastructure.',
      'projects.hashmap.desc':
        'Hash identification & cracking utility' +
        ' — recognize hash types and run' +
        ' dictionary/brute-force attacks.',
      'projects.dotfiles.desc':
        'Automated dotfiles backup via GitHub Releases' +
        ' — version-controlled config snapshots' +
        ' with one command.',
      'projects.zdrowie.desc':
        'Professional WP site for the eco industry.' +
        ' Dedicated lightweight theme, zero bloatware,' +
        ' performance-optimized with ACF-powered' +
        ' content management.',
      'projects.edutools.desc':
        'EdTech app streamlining classroom lessons.' +
        ' RWD interface for interactive whiteboards,' +
        ' pure PHP/MySQL backend.' +
        ' Deployed and actively used in a school.',
      'projects.echosolver.desc':
        'Accessibility tool removing barriers for blind' +
        ' users. Automates CAPTCHA using a hybrid engine' +
        ' (Neural/API) with 100% accuracy.' +
        ' Full NVDA integration & One-File EXE.',
      'projects.autopilot.desc':
        'Lead magnet automation for a leadership coach:' +
        ' diagnostic quiz (Tally) → scoring (Make)' +
        ' → personalized PDF report (PDFMonkey)' +
        ' → participant email → CRM entry (MailerLite).',

      'links.tag':   'Connect',
      'links.title': 'Find Me Online',

      'hire.title':    'Open to IT Collaboration',
      'hire.subtitle':
        'Looking for an IT Engineer combining' +
        ' production/maintenance domain experience, automation,' +
        ' and security testing? Send me a message.',
      'hire.btn': '📩 Get in Touch',

      'contact.tag':     'Contact',
      'contact.title':   'Get In Touch',
      'contact.name':    'Name',
      'contact.email':   'Email',
      'contact.subject': 'Subject',
      'contact.message': 'Message',
      'contact.send':    '📩 Send Message',
      'contact.success':
        '✅ Message sent! I\'ll get back to you soon.',
      'contact.error':
        '❌ Something went wrong. Please try again.',

      'footer.copy': '© 2026 Xzar — All rights reserved.',

      'nav.about':     'About',
      'nav.portfolio': 'Portfolio',
      'nav.contact':   'Contact',
    },
    pl: {
      'hero.badge':    'Inżynier Informatyki · AI-Assisted Builder',
      'hero.title1':   'Projektuję Systemy IT.',
      'hero.title2':   'Automatyzuję Procesy.',
      'hero.subtitle':
        'Od narzędzi wsparcia produkcji/UR i aplikacji webowych' +
        ' po automatyzację w Pythonie i testy bezpieczeństwa' +
        ' — zamieniam realne problemy w działające rozwiązania.',
      'hero.cta': 'Zobacz Kompetencje ↓',

      'about.tag':   'O mnie',
      'about.title': 'O mnie',
      'about.intro':
        'Inżynier Informatyki (WSTiE, 2012) z ponad 14-letnim' +
        ' doświadczeniem w środowisku technicznym i Utrzymania' +
        ' Ruchu (Oracle EBS, Teta ME, backup/recovery) oraz' +
        ' twórca narzędzi w modelu AI-Assisted Engineering.',
      'about.specLabel': 'Obszary praktyki:',
      'about.spec1':
        '✅ Architektura i Wdrożenia AI-Assisted: Projektuję' +
        ' wymagania, architekturę i logikę narzędzi biznesowych' +
        ' (TPM/UR, aplikacje webowe, WordPress), dostarczając' +
        ' gotowe rozwiązania we współpracy z AI.',
      'about.spec2':
        '✅ Automatyzacja i Integracje: Usprawniam procesy za' +
        ' pomocą Pythona, Basha, REST API, webhooków oraz' +
        ' platform no-code/low-code (Make, Tally, CRM).',
      'about.spec3':
        '✅ Cyberbezpieczeństwo i QA/UAT: Praktyczne testy' +
        ' bezpieczeństwa i analiza podatności (Hack The Box' +
        ' Rank: Professional, 40 odznak Academy) oraz' +
        ' rygorystyczna weryfikacja QA/UAT.',
      'about.whyLabel': 'Jak pracuję:',
      'about.why1':
        '🎯 Rola Architekta i Testera: Zamiast pisać kod ręcznie' +
        ' linijka po linijce, odpowiadam za specyfikację, obsługę' +
        ' przypadków brzegowych, testy QA/UAT i wdrożenie.',
      'about.why2':
        '🎯 Doświadczenie UR i IT Support: Lata pracy w' +
        ' środowisku produkcyjnym (Oracle EBS, Teta ME, backup' +
        ' i odzyskiwanie danych) pozwalają mi łączyć biznes i IT.',
      'about.why3':
        '🎯 Dzielenie się Wiedzą: Prowadzę kanał YouTube' +
        ' (@xzar206, 185k+ wyświetleń) oraz rozwijam narzędzia' +
        ' w portfolio na GitHubie.',
      'about.ctaText':
        'Sprawdź moje projekty poniżej — od przemysłowego' +
        ' systemu PONAR Maintenance Manager & TPM i FocusTradera' +
        ' po narzędzia CLI oraz automatyzacje procesów.',

      'stats.years':    'lat w technice i UR',
      'stats.projects': 'projektów w portfolio',
      'stats.htb':      'maszyn Hack The Box',
      'stats.yt':       'wyświetleń na YouTube',

      'services.tag':   'Kompetencje',
      'services.title': 'Obszary Kompetencji',
      'services.web.title': 'Narzędzia Biznesowe i UR',
      'services.web.desc':
        'Systemy TPM i zarządzania smarowaniem, aplikacje' +
        ' webowe/PWA działające offline oraz witryny WordPress' +
        ' projektowane pod realne potrzeby operacyjne.',
      'services.bots.title': 'Automatyzacja i Integracje API',
      'services.bots.desc':
        'Skrypty Python i Bash, integracje REST API, webhooki' +
        ' oraz scenariusze Make eliminujące powtarzalną pracę' +
        ' ręczną.',
      'services.sec.title': 'Cyberbezpieczeństwo i QA',
      'services.sec.desc':
        'HTB Rank: Professional (40 odznak Academy), analiza' +
        ' podatności, narzędzia security oraz uporządkowane' +
        ' testy QA/UAT przed wdrożeniem.',

      'projects.tag':   'Projekty',
      'projects.title': 'Moje Projekty',
      'projects.ponar.desc':
        'Cyfrowa baza smarowania (113 maszyn KŚT, 84 środki)' +
        ' zmigrowana z Excel/VBA oraz system generowania kart' +
        ' instrukcji i checklist TPM (PDF A4) wdrożone w' +
        ' zakładzie produkcyjnym.',
      'projects.shadowmap.desc':
        'Zautomatyzowany toolkit rekonesansu i' +
        ' raportowania do Bug Bounty. Skanowanie,' +
        ' enumeracja i generowanie raportów w jednym CLI.',
      'projects.focustrader.desc':
        'Asystent tradingowy oparty na SMC — analiza' +
        ' Smart Money Concepts, automatyczne sygnały' +
        ' i zarządzanie pozycjami.',
      'projects.vulnmap.desc':
        'Narzędzie do mapowania podatności — skanuj,' +
        ' identyfikuj i kataloguj słabości bezpieczeństwa' +
        ' w infrastrukturze sieciowej.',
      'projects.hashmap.desc':
        'Narzędzie do identyfikacji i łamania hashy' +
        ' — rozpoznawanie typów hashy oraz ataki' +
        ' słownikowe i brute-force.',
      'projects.dotfiles.desc':
        'Automatyczny backup dotfiles przez GitHub' +
        ' Releases — wersjonowane snapshoty konfiguracji' +
        ' jednym poleceniem.',
      'projects.zdrowie.desc':
        'Profesjonalna witryna WP dla branży eko. Lekki,' +
        ' dedykowany motyw, zero bloatware i optymalizacja' +
        ' wydajności. System ACF zapewniający intuicyjne' +
        ' zarządzanie treścią.',
      'projects.edutools.desc':
        'Aplikacja EdTech usprawniająca prowadzenie lekcji.' +
        ' Responsywny interfejs zaprojektowany pod tablice' +
        ' interaktywne. Backend: czysty PHP/MySQL.' +
        ' Wdrożona i aktywnie wykorzystywana w szkole.',
      'projects.echosolver.desc':
        'Narzędzie Accessibility usuwające bariery dla' +
        ' osób niewidomych. Automatyzuje CAPTCHA przy' +
        ' użyciu hybrydowego silnika (Neural/API)' +
        ' ze 100% skutecznością. Pełna integracja z NVDA.',
      'projects.autopilot.desc':
        'Automatyzacja lead magnet dla coacha liderskiego:' +
        ' quiz diagnostyczny (Tally) → scoring (Make)' +
        ' → spersonalizowany raport PDF (PDFMonkey)' +
        ' → email do uczestnika → zapis do CRM (MailerLite).',

      'links.tag':   'Kontakt',
      'links.title': 'Znajdź Mnie Online',

      'hire.title':    'Zapraszam do Kontaktu',
      'hire.subtitle':
        'Szukasz Inżyniera Informatyki łączącego doświadczenie' +
        ' z produkcji/UR, automatyzację procesów i testy' +
        ' bezpieczeństwa? Napisz przez formularz.',
      'hire.btn': '📩 Przejdź do Kontaktu',

      'contact.tag':     'Kontakt',
      'contact.title':   'Napisz Do Mnie',
      'contact.name':    'Imię',
      'contact.email':   'Email',
      'contact.subject': 'Temat',
      'contact.message': 'Wiadomość',
      'contact.send':    '📩 Wyślij Wiadomość',
      'contact.success':
        '✅ Wiadomość wysłana! Odezwę się wkrótce.',
      'contact.error':
        '❌ Coś poszło nie tak. Spróbuj ponownie.',

      'footer.copy':
        '© 2026 Xzar — Wszelkie prawa zastrzeżone.',

      'nav.about':     'O mnie',
      'nav.portfolio': 'Portfolio',
      'nav.contact':   'Kontakt',
    },
  };

  /* ==========================================================
     1b.  DARK MODE CONTENT OVERRIDES
     ========================================================== */
  const DARK_OVERRIDES = {
    en: {
      'hero.badge':    '> init xzar.sh --ai-assisted',
      'hero.title1':   'Architecting Systems.',
      'hero.title2':   'Automating Workflows.',
      'hero.subtitle':
        'CS Engineer (WSTiE 2012), Python & Bash automation,' +
        ' HTB Professional — turning real operational' +
        ' problems into tested tools.',
      'hero.cta': './explore --competencies ↓',

      'about.tag':   'whoami',
      'about.title': 'whoami',
      'about.intro':
        '14+ yrs in industrial tech & IT support (Oracle EBS,' +
        ' Teta ME, backup/recovery). I design architecture,' +
        ' specs, and QA/UAT workflows in an AI-Assisted' +
        ' Engineering model.',
      'about.specLabel': 'root@skills:~$',
      'about.spec1':
        '✅ Systems & TPM Tools: Architecture, specs, and' +
        ' delivery of offline-first web apps (PONAR TPM),' +
        ' WordPress, and internal utilities.',
      'about.spec2':
        '✅ Automation Pipelines: Python, Bash, REST APIs,' +
        ' webhooks, and Make workflows replacing manual' +
        ' Excel/VBA routines.',
      'about.spec3':
        '✅ SecOps & QA/UAT: HTB Rank: Professional (40' +
        ' Academy badges), vulnerability analysis, and' +
        ' rigorous pre-release testing.',
      'about.whyLabel': 'cat ./workflow.txt',
      'about.why1':
        '🎯 AI-Assisted Engineering: I focus on requirements,' +
        ' edge cases, QA/UAT verification, and production' +
        ' integration.',
      'about.why2':
        '🎯 Production-Floor Context: Hands-on background in' +
        ' plant maintenance (Oracle EBS, Teta ME, backup &' +
        ' recovery).',
      'about.why3':
        '🎯 Public Proof: @xzar206 on YouTube (185k+ views)' +
        ' and open repositories on GitHub.',
      'about.ctaText':
        'Inspect ./projects below — PONAR TPM, FocusTrader,' +
        ' ShadowMap, and more tools built and verified' +
        ' end-to-end.',

      'stats.years':    'yrs in tech & UR',
      'stats.projects': 'projects shipped',
      'stats.htb':      'HTB machines pwned',
      'stats.yt':       'YouTube views',

      'services.tag':   'competencies.sh',
      'services.title': './list-competencies --verbose',
      'services.web.title': 'Business & TPM Stack',
      'services.web.desc':
        'Industrial maintenance databases, offline web/PWA' +
        ' tools, and custom WordPress deployments tailored' +
        ' to real operations.',
      'services.bots.title': 'Automation & API Pipelines',
      'services.bots.desc':
        'Python & Bash scripts, REST API integrations,' +
        ' webhooks, and Make scenarios removing repetitive' +
        ' manual work.',
      'services.sec.title': 'Security Testing & QA',
      'services.sec.desc':
        'HTB Rank: Professional, 40 Academy badges,' +
        ' vulnerability mapping, and structured QA/UAT' +
        ' testing.',

      'projects.tag':   'ls ~/projects',
      'projects.title': '~/projects $',

      'links.tag':   'locate --online',
      'links.title': 'locate xzar --network',

      'hire.title':    'Open Channel?',
      'hire.subtitle':
        'Recruiting for IT / Automation / Security or looking' +
        ' to collaborate on systems? Ping me via the' +
        ' contact form.',
      'hire.btn': '📩 ./open-contact',

      'contact.tag':     'open_channel',
      'contact.title':   '> open_channel',
      'contact.name':    'IDENTIFIER',
      'contact.email':   'RETURN_ADDR',
      'contact.subject': 'SUBJECT',
      'contact.message': 'MESSAGE_BODY',
      'contact.send':    '📩 ./send --message',

      'nav.about':     '~/about',
      'nav.portfolio': '~/projects',
      'nav.contact':   './contact',

      'footer.copy':
        '© 2026 Xzar — All rights reserved.' +
        ' | root@xzar:~$',
    },

    pl: {
      'hero.badge':    '> init xzar.sh --ai-assisted',
      'hero.title1':   'Projektuję Systemy.',
      'hero.title2':   'Automatyzuję Procesy.',
      'hero.subtitle':
        'Inżynier Informatyki (WSTiE 2012), Python & Bash,' +
        ' HTB Professional — zamieniam realne problemy' +
        ' operacyjne w przetestowane narzędzia.',
      'hero.cta': './sprawdź-kompetencje ↓',

      'about.tag':   'whoami',
      'about.title': 'whoami',
      'about.intro':
        '14+ lat w technice/UR i wsparciu IT (Oracle EBS,' +
        ' Teta ME, backup/recovery). Projektuję architekturę,' +
        ' wymagania i testy QA/UAT w modelu AI-Assisted' +
        ' Engineering.',
      'about.specLabel': 'root@skills:~$',
      'about.spec1':
        '✅ Systemy i Narzędzia TPM: Architektura, specyfikacja' +
        ' i wdrożenia aplikacji offline web (PONAR TPM),' +
        ' WordPress oraz narzędzi wewnętrznych.',
      'about.spec2':
        '✅ Pipeline\'y Automatyzacji: Python, Bash, REST API,' +
        ' webhooki i Make zastępujące ręczne procesy' +
        ' Excel/VBA.',
      'about.spec3':
        '✅ SecOps & QA/UAT: HTB Rank: Professional (40' +
        ' odznak Academy), analiza podatności i rygorystyczne' +
        ' testy przed wdrożeniem.',
      'about.whyLabel': 'cat ./workflow.txt',
      'about.why1':
        '🎯 AI-Assisted Engineering: Skupiam się na' +
        ' wymaganiach, edge-case\'ach, weryfikacji QA/UAT' +
        ' oraz integracji produkcyjnej.',
      'about.why2':
        '🎯 Kontekst Produkcyjny: Praktyka z zakładu' +
        ' produkcyjnego (Oracle EBS, Teta ME, backup i' +
        ' odzyskiwanie danych).',
      'about.why3':
        '🎯 Dowody w Sieci: Kanał YouTube @xzar206 (185k+' +
        ' wyświetleń) i publiczne repozytoria na GitHubie.',
      'about.ctaText':
        'Sprawdź ./projekty poniżej — PONAR TPM, FocusTrader,' +
        ' ShadowMap i inne narzędzia zaprojektowane oraz' +
        ' zweryfikowane end-to-end.',

      'stats.years':    'lat w technice i UR',
      'stats.projects': 'projektów w repo',
      'stats.htb':      'maszyn HTB',
      'stats.yt':       'wyświetleń YT',

      'services.tag':   'kompetencje.sh',
      'services.title': './lista-kompetencji --verbose',
      'services.web.title': 'Narzędzia Biznesowe & TPM',
      'services.web.desc':
        'Przemysłowe bazy utrzymania ruchu, aplikacje web/PWA' +
        ' działające offline i dedykowane wdrożenia WordPress' +
        ' pod realne procesy.',
      'services.bots.title': 'Automatyzacja & API Pipelines',
      'services.bots.desc':
        'Skrypty Python i Bash, integracje REST API,' +
        ' webhooki i scenariusze Make eliminujące ręczną,' +
        ' powtarzalną pracę.',
      'services.sec.title': 'Testy Security & QA',
      'services.sec.desc':
        'HTB Rank: Professional, 40 odznak Academy,' +
        ' mapowanie podatności oraz uporządkowane testy' +
        ' QA/UAT.',

      'projects.tag':   'ls ~/projekty',
      'projects.title': '~/projekty $',

      'links.tag':   'locate --online',
      'links.title': 'locate xzar --network',

      'hire.title':    'Otwarty Kanał',
      'hire.subtitle':
        'Rekrutujesz do IT / Automatyzacji / Security lub' +
        ' chcesz porozmawiać o współpracy przy systemach?' +
        ' Napisz przez formularz.',
      'hire.btn': '📩 ./otwórz-kontakt',

      'contact.tag':     'open_channel',
      'contact.title':   '> open_channel',
      'contact.name':    'IDENTYFIKATOR',
      'contact.email':   'ADRES_ZWROTNY',
      'contact.subject': 'TEMAT',
      'contact.message': 'TREŚĆ_WIADOMOŚCI',
      'contact.send':    '📩 ./wyślij --wiadomość',

      'nav.about':     '~/o-mnie',
      'nav.portfolio': '~/projekty',
      'nav.contact':   './kontakt',

      'footer.copy':
        '© 2026 Xzar — Wszelkie prawa zastrzeżone.' +
        ' | root@xzar:~$',
    },
  };

  /* ==========================================================
     2.  DOM REFERENCES
     ========================================================== */
  const root        = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle  = document.getElementById('lang-toggle');
  const toggleLabel = document.querySelector(
    '.theme-toggle__label'
  );
  const glitchEls = document.querySelectorAll('.glitch');
  const i18nEls   = document.querySelectorAll('[data-i18n]');
  const revealEls = document.querySelectorAll('.reveal');

  /* ==========================================================
     3.  CONSTANTS
     ========================================================== */
  const THEME_KEY   = 'xzar-theme';
  const LANG_KEY    = 'xzar-lang';
  const THEME_LIGHT = 'light';
  const THEME_DARK  = 'dark';
  const LABEL_LIGHT = 'Light';
  const LABEL_DARK  = 'Dark';
  const LANG_EN     = 'en';
  const LANG_PL     = 'pl';

  /* ==========================================================
     4.  STATE
     ========================================================== */
  let currentTheme = loadPref(THEME_KEY) || detectSystemTheme();
  let currentLang  = loadPref(LANG_KEY)  || LANG_EN;

  /* Flag: typewriter plays once — subsequent lang/theme
     changes just update text instantly. */
  let typewriterPlayed = false;

  /* ==========================================================
     5.  INIT
     ========================================================== */
  applyTheme(currentTheme);
  applyLang(currentLang);
  initScrollReveal();
  initScrollSpy();
  initHamburger();
  initTypewriter();
  initMatrixCanvas();
  initCustomCursor();
  initTilt();
  initScrollProgress();
  initCounters();
  initMagneticButtons();
  initBackToTop();
  initGlitchEngine();

  /* ==========================================================
     6.  EVENT LISTENERS
     ========================================================== */

  // Theme toggle — fade content during swap
  themeToggle.addEventListener('click', () => {
    document.body.classList.add('theme-transitioning');
    setTimeout(() => {
      currentTheme =
        currentTheme === THEME_LIGHT ? THEME_DARK : THEME_LIGHT;
      applyTheme(currentTheme);
      savePref(THEME_KEY, currentTheme);
      document.body.classList.remove('theme-transitioning');
    }, 280);
  });

  // Keyboard support for theme toggle
  themeToggle.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      themeToggle.click();
    }
  });

  // Language toggle
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === LANG_EN ? LANG_PL : LANG_EN;
    applyLang(currentLang);
    savePref(LANG_KEY, currentLang);
  });

  /* ==========================================================
     7.  THEME HELPERS
     ========================================================== */

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    toggleLabel.textContent =
      theme === THEME_DARK ? LABEL_DARK : LABEL_LIGHT;
    applyLang(currentLang);
  }

  function detectSystemTheme() {
    return window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches ? THEME_DARK : THEME_LIGHT;
  }

  /* ==========================================================
     8.  i18n HELPERS
     ========================================================== */

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);

    const base  = TRANSLATIONS[lang]  || TRANSLATIONS[LANG_EN];
    const dark  = DARK_OVERRIDES[lang] || DARK_OVERRIDES[LANG_EN];
    const isDark =
      root.getAttribute('data-theme') === THEME_DARK;

    const dict = isDark
      ? Object.assign({}, base, dark)
      : base;

    i18nEls.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-toggle__flag')
      .forEach(flag => {
        flag.classList.toggle(
          'active',
          flag.getAttribute('data-lang-active') === lang
        );
      });

    // Sync glitch data-text with current textContent
    syncGlitchAttributes();
  }

  /* ==========================================================
     9.  SHARED UTILITIES
     ========================================================== */

  function syncGlitchAttributes() {
    glitchEls.forEach(el => {
      el.setAttribute('data-text', el.textContent);
    });
  }

  function loadPref(key) {
    return localStorage.getItem(key);
  }

  function savePref(key, value) {
    localStorage.setItem(key, value);
  }

  /* ==========================================================
     10. SCROLL REVEAL
     ========================================================== */

  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(el => observer.observe(el));
  }

  /* ==========================================================
     11. SCROLL SPY
     ========================================================== */

  function initScrollSpy() {
    const spySections = [
      document.getElementById('about'),
      document.getElementById('projects'),
      document.getElementById('contact'),
    ].filter(Boolean);

    const navLinks = document.querySelectorAll('.nav__link');
    if (!navLinks.length) return;

    function updateActive() {
      const trigger = window.scrollY + window.innerHeight * 0.45;
      let activeId = null;

      spySections.forEach(section => {
        if (section.offsetTop <= trigger) {
          activeId = section.id;
        }
      });

      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${activeId}`
        );
      });
    }

    window.addEventListener('scroll', updateActive, {
      passive: true,
    });
    updateActive();
  }

  /* ==========================================================
     12. HAMBURGER MENU
     ========================================================== */

  function initHamburger() {
    const hamburger = document.getElementById('nav-hamburger');
    const navList   = document.getElementById('nav-list');
    if (!hamburger || !navList) return;

    function closeNav() {
      hamburger.setAttribute('aria-expanded', 'false');
      navList.classList.remove('open');
    }

    function openNav() {
      hamburger.setAttribute('aria-expanded', 'true');
      navList.classList.add('open');
    }

    hamburger.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen =
        hamburger.getAttribute('aria-expanded') === 'true';
      isOpen ? closeNav() : openNav();
    });

    navList.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('#main-nav')) closeNav();
    });
  }

  /* ==========================================================
     13. CONTACT FORM (Formspree AJAX)
     ========================================================== */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const btn    = contactForm.querySelector('.contact__btn');
      const status = document.getElementById('contact-status');
      const lang   = root.getAttribute('data-lang') || 'en';

      btn.disabled = true;
      btn.textContent = '⏳';
      status.textContent = '';
      status.className = 'contact__status';

      try {
        const data = new FormData(contactForm);
        const res  = await fetch(contactForm.action, {
          method:  'POST',
          body:    data,
          headers: { 'Accept': 'application/json' },
        });

        if (res.ok) {
          status.textContent =
            TRANSLATIONS[lang]['contact.success'];
          status.classList.add('contact__status--ok');
          contactForm.reset();
        } else {
          throw new Error('fail');
        }
      } catch {
        status.textContent =
          TRANSLATIONS[lang]['contact.error'];
        status.classList.add('contact__status--err');
      } finally {
        btn.disabled = false;
        btn.textContent =
          TRANSLATIONS[lang]['contact.send'];
      }
    });
  }

  /* ==========================================================
     14. TYPEWRITER EFFECT
         Runs once on page load for the hero subtitle.
         Subsequent lang/theme changes just update text
         normally (no re-animation).
     ========================================================== */

  function initTypewriter() {
    const el = document.querySelector('.hero__subtitle');
    if (!el || typewriterPlayed) return;

    // Delay enough for i18n to have applied the text
    setTimeout(() => {
      if (typewriterPlayed) return;

      const text = el.textContent.trim();
      el.textContent = '';
      // Ensure visible during animation
      el.style.opacity = '1';

      let i = 0;
      function type() {
        if (i < text.length) {
          el.textContent += text[i];
          i++;
          // Slight random delay for organic feel
          setTimeout(type, 14 + Math.random() * 18);
        } else {
          // Done — clean up inline opacity
          el.style.opacity = '';
          typewriterPlayed = true;
        }
      }

      type();
    }, 500);
  }

  /* ==========================================================
     15. MATRIX CANVAS
         Falling katakana / alphanumeric characters.
         Only visible in dark mode.
         Very subtle — opacity controlled in CSS.
     ========================================================== */

  function initMatrixCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx   = canvas.getContext('2d');
    const CHARS =
      'アカサタナハマヤラワイキシチニヒミリケセテネヘメコソト' +
      'ノホモロヲABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>{}[]';

    const FONT_SIZE = 14;
    let columns, drops;

    function resize() {
      canvas.width  = canvas.offsetWidth  || canvas.parentElement.offsetWidth;
      canvas.height = canvas.offsetHeight || canvas.parentElement.offsetHeight;
      columns = Math.floor(canvas.width / FONT_SIZE);
      drops   = new Array(columns).fill(0).map(
        () => Math.floor(Math.random() * -50)
      );
    }

    function draw() {
      const isDark =
        root.getAttribute('data-theme') === THEME_DARK;

      if (!isDark) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        requestAnimationFrame(draw);
        return;
      }

      // Semi-transparent black fade — creates trail effect
      ctx.fillStyle = 'rgba(11, 13, 15, 0.055)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Character color — subtle lime
      ctx.fillStyle = 'rgba(180, 248, 46, 0.065)';
      ctx.font      = `${FONT_SIZE}px monospace`;

      for (let col = 0; col < drops.length; col++) {
        if (drops[col] < 0) {
          drops[col]++;
          continue;
        }

        const char = CHARS[
          Math.floor(Math.random() * CHARS.length)
        ];
        ctx.fillText(
          char,
          col * FONT_SIZE,
          drops[col] * FONT_SIZE
        );

        // Reset column at random point after bottom
        if (
          drops[col] * FONT_SIZE > canvas.height &&
          Math.random() > 0.972
        ) {
          drops[col] = Math.floor(Math.random() * -30);
        }
        drops[col]++;
      }

      requestAnimationFrame(draw);
    }

    resize();
    draw();

    window.addEventListener('resize', resize, { passive: true });
  }

  /* ==========================================================
     16. CUSTOM CURSOR
         Dot:  follows mouse instantly (no lag).
         Ring: follows with smooth lerp lag (rAF loop).
         Expands on interactive element hover.
         Disabled on touch devices.
     ========================================================== */

  function initCustomCursor() {
    const dot  = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    // Touch device detection — restore normal cursor
    if (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    ) {
      document.body.classList.add('touch-device');
      return;
    }

    let mouseX = window.innerWidth  / 2;
    let mouseY = window.innerHeight / 2;
    let ringX  = mouseX;
    let ringY  = mouseY;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot follows instantly
      dot.style.left = `${mouseX}px`;
      dot.style.top  = `${mouseY}px`;
    });

    // Ring follows with lerp — organic lag
    (function animateRing() {
      const LAG = 0.11;
      ringX += (mouseX - ringX) * LAG;
      ringY += (mouseY - ringY) * LAG;
      ring.style.left = `${ringX}px`;
      ring.style.top  = `${ringY}px`;
      requestAnimationFrame(animateRing);
    })();

    // Hover state on interactive elements
    const interactive = document.querySelectorAll(
      'a, button, [role="button"], .project-card,' +
      ' .service-card, .link-card, input, textarea'
    );

    interactive.forEach(el => {
      el.addEventListener('mouseenter', () => {
        dot.classList.add('cursor-dot--hover');
        ring.classList.add('cursor-ring--hover');
      });
      el.addEventListener('mouseleave', () => {
        dot.classList.remove('cursor-dot--hover');
        ring.classList.remove('cursor-ring--hover');
      });
    });

    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      dot.style.opacity  = '';
      ring.style.opacity = '';
    });
  }

  /* ==========================================================
     17. 3D CARD TILT
         Applies perspective rotation on mousemove.
         Disables default CSS hover translateY conflict.
         Desktop only.
     ========================================================== */

  function initTilt() {
    if ('ontouchstart' in window) return;
    if (window.innerWidth < 768) return;

    const cards = document.querySelectorAll(
      '.project-card, .service-card'
    );

    const MAX_ROTATE = 8; // degrees

    cards.forEach(card => {
      card.classList.add('tilt-enabled');

      card.addEventListener('mouseenter', () => {
        // Disable transition for immediate tilt response
        card.style.transition = 'box-shadow var(--transition),' +
          ' border-color var(--transition)';
      });

      card.addEventListener('mousemove', e => {
        const rect    = card.getBoundingClientRect();
        const x       = e.clientX - rect.left;
        const y       = e.clientY - rect.top;
        const centerX = rect.width  / 2;
        const centerY = rect.height / 2;

        const rotY =  ((x - centerX) / centerX) * MAX_ROTATE;
        const rotX = -((y - centerY) / centerY) * MAX_ROTATE;

        card.style.transform =
          `perspective(1000px)` +
          ` rotateX(${rotX}deg)` +
          ` rotateY(${rotY}deg)` +
          ` translateZ(8px)`;
      });

      card.addEventListener('mouseleave', () => {
        // Restore smooth transition for reset
        card.style.transition =
          'all .5s cubic-bezier(.4,0,.2,1)';
        card.style.transform = '';

        // Clean up after transition
        setTimeout(() => {
          card.style.transition = '';
        }, 500);
      });
    });
  }

  /* ==========================================================
     18. SCROLL PROGRESS BAR
         Fills left-to-right as user scrolls the page.
     ========================================================== */

  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    function update() {
      const scrolled   = window.scrollY;
      const docHeight  =
        document.documentElement.scrollHeight -
        window.innerHeight;
      const pct = docHeight > 0
        ? Math.min((scrolled / docHeight) * 100, 100)
        : 0;
      bar.style.width = `${pct}%`;
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ==========================================================
     19. ANIMATED COUNTERS
         IntersectionObserver triggers count-up animation
         when stats section enters the viewport.
         Runs once per counter.
     ========================================================== */

  function initCounters() {
    const nums = document.querySelectorAll('.stats__num');
    if (!nums.length) return;

    if (!('IntersectionObserver' in window)) {
      nums.forEach(el => {
        el.textContent = el.getAttribute('data-count');
      });
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);

          const target   = parseInt(
            entry.target.getAttribute('data-count'), 10
          );
          const duration = 1400; // ms
          const start    = performance.now();

          function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            entry.target.textContent =
              Math.round(eased * target);

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 }
    );

    nums.forEach(el => observer.observe(el));
  }

  /* ==========================================================
     20. MAGNETIC BUTTONS
         CTA buttons attract toward the cursor within
         a proximity zone of ~80px.
         Desktop only.
     ========================================================== */

  function initMagneticButtons() {
    if ('ontouchstart' in window) return;

    const btns = document.querySelectorAll(
      '.hero__cta, .hire__btn, .contact__btn'
    );

    btns.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'none';
      });

      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const ox   = e.clientX - (rect.left + rect.width  / 2);
        const oy   = e.clientY - (rect.top  + rect.height / 2);
        // 25% of offset distance — subtle attraction
        btn.style.transform =
          `translate(${ox * 0.25}px, ${oy * 0.3}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transition =
          'all .55s cubic-bezier(.4,0,.2,1)';
        btn.style.transform = '';
        setTimeout(() => {
          btn.style.transition = '';
        }, 550);
      });
    });
  }

  /* ==========================================================
     21. BACK TO TOP BUTTON
         Shows after 300px scroll.
         SVG ring tracks scroll progress.
         Smooth scroll to top on click.
     ========================================================== */

  function initBackToTop() {
    const btn      = document.getElementById('back-to-top');
    const ringFill = document.getElementById('progress-ring');
    if (!btn) return;

    // SVG circle r=16, circumference = 2π×16 ≈ 100.53
    const CIRCUMFERENCE = 2 * Math.PI * 16;

    function update() {
      const scrolled  = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      // Show / hide button
      if (scrolled > 300) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }

      // Update SVG ring offset
      if (ringFill && docHeight > 0) {
        const progress = Math.min(scrolled / docHeight, 1);
        const offset   = CIRCUMFERENCE - progress * CIRCUMFERENCE;
        ringFill.style.strokeDashoffset = offset;
      }
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================
     22. GLITCH ENGINE
         Auto-triggers the glitch animation on .glitch elements
         at random intervals (~6–12 s).
     ========================================================== */

  function initGlitchEngine() {
    if (!glitchEls.length) return;

    function triggerGlitch() {
      // Sync data-text before each trigger
      syncGlitchAttributes();

      glitchEls.forEach(el => {
        el.classList.remove('glitch-active');
        // Force reflow to restart animation
        void el.offsetWidth;
        el.classList.add('glitch-active');

        // Remove class after animation completes
        setTimeout(() => {
          el.classList.remove('glitch-active');
        }, 480);
      });

      // Next trigger: random 6–13 s
      setTimeout(
        triggerGlitch,
        6000 + Math.random() * 7000
      );
    }

    // Initial delay before first glitch
    setTimeout(triggerGlitch, 3000 + Math.random() * 3000);
  }

})();

/* =============================================================
   SERVICE WORKER — PWA registration
   Requires sw.js in the root directory.
   ============================================================= */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then(reg => {
        console.log('[SW] Registered:', reg.scope);
      })
      .catch(err => {
        console.warn('[SW] Registration failed:', err);
      });
  });
}
