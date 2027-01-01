(() => {
  'use strict';

  const DEFAULT_LANG = 'pl';
  const LANG_KEY = 'xzar-lang';

  const TRANSLATIONS = {
    pl: {
      'meta.title': 'Jarosław Koper — Strony internetowe, automatyzacje i bezpieczeństwo',
      'skip': 'Przejdź do treści',
      'nav.services': 'Usługi',
      'nav.projects': 'Projekty',
      'nav.about': 'O mnie',
      'nav.contact': 'Kontakt',
      'nav.ariaLabel': 'Nawigacja główna',
      'nav.toggleOpen': 'Otwórz menu',
      'nav.toggleClose': 'Zamknij menu',
      'hero.title': 'Strony internetowe, automatyzacje i naprawa systemów dla firm.',
      'hero.lead': 'Tworzę lekkie strony i narzędzia webowe, automatyzuję powtarzalne procesy (Make, Python, API) oraz naprawiam i zabezpieczam istniejące serwisy. Konkretny zakres, testy przed wdrożeniem i faktura VAT przez Useme.',
      'hero.ctaPrimary': 'Napisz w sprawie projektu',
      'hero.ctaSecondary': 'Zobacz realizacje',
      'hero.meta1': '14+ lat w technice i IT',
      'hero.meta2': 'Wycena po krótkim briefie',
      'hero.meta3': 'Faktura VAT (Useme)',
      'hero.meta4': 'Bezpłatny szkielet demo',
      'hero.cardRole': 'Inżynier Informatyki · Automatyzacja i web',
      'hero.spec1.k': 'Zakres',
      'hero.spec1.v': 'WordPress, PHP, Make, Python, API',
      'hero.spec2.k': 'Rozliczenie',
      'hero.spec2.v': 'Faktura VAT przez Useme',
      'hero.spec3.k': 'Kontakt',
      'services.title': 'Usługi',
      'services.s1.title': 'Strony internetowe i narzędzia webowe',
      'services.s1.desc': 'Lekkie witryny WordPress bez zbędnych wtyczek, dedykowane aplikacje PHP/JS oraz narzędzia firmowe działające również offline.',
      'services.s2.title': 'Automatyzacje procesów i integracje',
      'services.s2.desc': 'Łączenie formularzy, CRM, generatorów PDF i poczty e-mail. Skrypty Python i Bash, webhooki, REST API oraz scenariusze Make eliminujące ręczną pracę.',
      'services.s3.title': 'Naprawa, bezpieczeństwo i testy',
      'services.s3.desc': 'Usuwanie błędów i awarii w istniejących serwisach, podstawowy audyt podatności, kopie zapasowe oraz testy QA/UAT przed publikacją zmian.',
      'services.s3.stack': 'Audyt · Optymalizacja · QA/UAT',
      'services.note': 'Rozliczenie na podstawie faktury VAT przez Useme. Wycena po krótkim opisie problemu.',
      'projects.title': 'Projekty',
      'projects.tabBusiness': 'Biznesowe',
      'projects.tabOss': 'Open source',
      'projects.statusClient': 'Realizacja dla klienta',
      'projects.statusIndustrial': 'System wewnętrzny',
      'projects.autopilot.desc': 'Automatyzacja lead magnet dla coacha liderskiego: quiz diagnostyczny (Tally) → scoring (Make) → spersonalizowany raport PDF (PDFMonkey) → e-mail do uczestnika → zapis do CRM (MailerLite). Cały proces działa bez ręcznej obsługi.',
      'projects.zdrowie.desc': 'Strona firmowa na WordPress dla branży ekologicznej wymagająca szybkiego ładowania i prostej edycji treści. Dedykowany lekki motyw z polami ACF bez ciężkich kreatorów. Efekt: czysty kod i bezproblemowa obsługa po stronie klienta.',
      'projects.edutools.desc': 'Narzędzie webowe do prowadzenia zajęć na tablicach interaktywnych zamiast rozproszonych plików. Responsywny interfejs oparty na PHP i MySQL. Aplikacja wdrożona i używana na co dzień w szkole.',
      'projects.echosolver.desc': 'Bariera CAPTCHA dla osób niewidomych korzystających z czytników ekranu. Hybrydowy silnik rozpoznawania z pełną integracją NVDA spakowany do jednego pliku EXE. Gotowe narzędzie desktopowe bez skomplikowanej konfiguracji.',
      'projects.ponar.desc': 'Rozproszona ewidencja 113 maszyn KŚT i 84 środków smarnych utrzymywana dotąd w arkuszach Excel/VBA. Migracja do aplikacji webowej działającej offline z generatorem kart instrukcji i checklist TPM w PDF A4. Usprawnienie pracy działu Utrzymania Ruchu.',
      'projects.shadowmap.desc': 'Powtarzalne ręczne etapy rekonesansu w projektach bug bounty. Narzędzie CLI w Pythonie łączące skanowanie, enumerację i eksport wyników. Spójny raport gotowy do dalszej analizy z poziomu terminala.',
      'projects.vulnmap.desc': 'Potrzeba szybkiego porządkowania wyników skanowania sieci. Skrypt w Pythonie wspierający identyfikację i katalogowanie podatności w infrastrukturze. Przejrzyste zestawienie słabych punktów do priorytetyzacji poprawek.',
      'projects.hashmap.desc': 'Weryfikacja formatów skrótów i testy odporności haseł podczas audytów. Narzędzie CLI w Pythonie rozpoznające typy hashy i uruchamiające testy słownikowe oraz brute-force. Krótszy czas przygotowania środowiska testowego.',
      'projects.focustrader.desc': 'Brak uporządkowanego widoku rynku i spójnej kontroli ryzyka pozycji. Dedykowana aplikacja PHP/MySQL z analizą wykresów, sygnałami i rejestrem pozycji. Jedno narzędzie zastępujące ręczne notatki.',
      'projects.dotfiles.desc': 'Ryzyko utraty konfiguracji środowiska po awarii lub zmianie systemu. Skrypt Bash tworzący wersjonowane kopie plików dotfiles przez GitHub Releases. Odtworzenie ustawień jednym poleceniem.',
      'about.title': 'O mnie',
      'about.p1': 'Inżynier Informatyki (WSTiE, 2012) z ponad 14-letnim doświadczeniem w środowisku produkcyjnym i Utrzymania Ruchu (Oracle EBS, Teta ME, backup/recovery) oraz wsparciu IT. W projektach skupiam się na analizie problemu, architekturze, automatyzacji, testach QA/UAT i niezawodnym wdrożeniu w modelu AI-Assisted Engineering.',
      'about.p2': 'Równolegle rozwijam praktyczne kompetencje z zakresu bezpieczeństwa informacji i analizy podatności (Hack The Box Rank: Professional, 40 odznak Academy), co pomaga budować i utrzymywać stabilne, odporne na typowe błędy rozwiązania.',
      'about.fact1.k': 'Wykształcenie',
      'about.fact1.v': 'Inżynier Informatyki, WSTiE (2012)',
      'about.fact2.k': 'Staż techniczny',
      'about.fact2.v': '14+ lat — produkcja, Utrzymanie Ruchu, wsparcie IT',
      'about.fact3.k': 'Rozliczenie',
      'about.fact3.v': 'Faktura VAT przez Useme',
      'about.fact4.k': 'Publikacje',
      'about.fact4.v': 'YouTube @xzar206 — 185k+ wyświetleń',
      'contact.title': 'Kontakt',
      'contact.lead': 'Opisz krótko problem lub zakres projektu — wrócę z propozycją rozwiązania, szacowanym terminem i wyceną. Rozliczenie na fakturę VAT przez Useme.',
      'contact.name': 'Imię i nazwisko',
      'contact.email': 'E-mail',
      'contact.subject': 'Temat',
      'contact.message': 'Wiadomość',
      'contact.send': 'Wyślij wiadomość',
      'contact.sending': 'Wysyłanie...',
      'contact.success': 'Wiadomość wysłana. Odpowiem najszybciej jak to możliwe.',
      'contact.error': 'Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz bezpośrednio na e-mail.',
      'footer.copy': '© 2027 Jarosław Koper',
      'footer.top': 'Wróć na górę ↑',
    },
    en: {
      'meta.title': 'Jarosław Koper — Websites, Automation, and Security',
      'skip': 'Skip to content',
      'nav.services': 'Services',
      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.ariaLabel': 'Main navigation',
      'nav.toggleOpen': 'Open menu',
      'nav.toggleClose': 'Close menu',
      'hero.title': 'Websites, workflow automation, and system troubleshooting for businesses.',
      'hero.lead': 'I build lightweight websites and web tools, automate repetitive workflows (Make, Python, APIs), and fix or secure existing services. Clear scope, pre-release testing, and VAT invoicing via Useme.',
      'hero.ctaPrimary': 'Discuss a project',
      'hero.ctaSecondary': 'View projects',
      'hero.meta1': '14+ years in engineering & IT',
      'hero.meta2': 'Quote after a short brief',
      'hero.meta3': 'VAT invoice (Useme)',
      'hero.meta4': 'Free demo prototype',
      'hero.cardRole': 'Computer Science Engineer · Automation & Web',
      'hero.spec1.k': 'Scope',
      'hero.spec1.v': 'WordPress, PHP, Make, Python, API',
      'hero.spec2.k': 'Billing',
      'hero.spec2.v': 'VAT invoice via Useme',
      'hero.spec3.k': 'Contact',
      'services.title': 'Services',
      'services.s1.title': 'Websites and web tools',
      'services.s1.desc': 'Lightweight WordPress sites without unnecessary plugins, custom PHP/JS web applications, and internal tools capable of running offline.',
      'services.s2.title': 'Workflow automation and integrations',
      'services.s2.desc': 'Connecting forms, CRMs, PDF generators, and email. Python and Bash scripts, webhooks, REST APIs, and Make scenarios that remove repetitive manual work.',
      'services.s3.title': 'Troubleshooting, security, and testing',
      'services.s3.desc': 'Fixing bugs and outages in existing systems, baseline vulnerability reviews, backup setups, and QA/UAT testing before changes go live.',
      'services.s3.stack': 'Audit · Optimization · QA/UAT',
      'services.note': 'Billing via VAT invoice through Useme. Quote provided after a brief description of the problem.',
      'projects.title': 'Projects',
      'projects.tabBusiness': 'Business',
      'projects.tabOss': 'Open source',
      'projects.statusClient': 'Client project',
      'projects.statusIndustrial': 'Internal system',
      'projects.autopilot.desc': 'Lead magnet automation for a leadership coach: diagnostic quiz (Tally) → scoring (Make) → personalized PDF report (PDFMonkey) → participant email → CRM entry (MailerLite). Runs end to end with no manual handling.',
      'projects.zdrowie.desc': 'WordPress business site for the eco sector requiring fast load times and straightforward content editing. Custom lightweight theme with ACF fields and no heavy page builders. Result: clean codebase and easy day-to-day updates.',
      'projects.edutools.desc': 'Web application streamlining lessons on interactive whiteboards instead of scattered local files. Responsive PHP/MySQL interface built for classroom use. Deployed and actively used in a school.',
      'projects.echosolver.desc': 'CAPTCHA barriers affecting blind users working with screen readers. Hybrid recognition engine with NVDA integration packaged as a single EXE file. Ready-to-run desktop utility requiring minimal setup.',
      'projects.ponar.desc': 'Lubrication records for 113 KŚT machines and 84 lubricants previously scattered in Excel/VBA spreadsheets. Migrated to an offline-capable web app with A4 PDF TPM instruction and checklist generation. Faster daily workflows for maintenance teams.',
      'projects.shadowmap.desc': 'Repetitive manual reconnaissance steps in bug bounty workflows. Python CLI combining scanning, enumeration, and report export. Consistent output ready for further terminal-based review.',
      'projects.vulnmap.desc': 'Need to keep network scan findings organized across targets. Python utility for identifying and cataloging security weaknesses across infrastructure. Clear overview to prioritize remediation.',
      'projects.hashmap.desc': 'Checking hash formats and running password resilience tests during assessments. Python CLI that identifies hash types and runs dictionary or brute-force tests. Faster setup during authorized testing.',
      'projects.focustrader.desc': 'Lack of a unified market view and structured position tracking. Custom PHP/MySQL web app with chart analysis, signals, and position management. Replaces scattered manual notes.',
      'projects.dotfiles.desc': 'Risk of losing environment configuration after a machine change or failure. Bash script creating versioned dotfiles snapshots via GitHub Releases. Restores settings with a single command.',
      'about.title': 'About',
      'about.p1': 'Computer Science Engineer (WSTiE, 2012) with 14+ years of experience in manufacturing and maintenance environments (Oracle EBS, Teta ME, backup/recovery) as well as IT support. In projects I focus on problem analysis, architecture, automation, QA/UAT testing, and reliable rollout using an AI-Assisted Engineering approach.',
      'about.p2': 'In parallel, I build hands-on security and vulnerability analysis skills (Hack The Box Rank: Professional, 40 Academy badges), helping keep delivered systems stable and resilient against common issues.',
      'about.fact1.k': 'Education',
      'about.fact1.v': 'B.Eng. in Computer Science, WSTiE (2012)',
      'about.fact2.k': 'Technical experience',
      'about.fact2.v': '14+ years — manufacturing, maintenance, IT support',
      'about.fact3.k': 'Billing',
      'about.fact3.v': 'VAT invoice via Useme',
      'about.fact4.k': 'Publications',
      'about.fact4.v': 'YouTube @xzar206 — 185k+ views',
      'contact.title': 'Contact',
      'contact.lead': 'Share a brief description of your issue or project scope — I will reply with a proposed approach, timeline, and quote. VAT invoicing via Useme.',
      'contact.name': 'Full name',
      'contact.email': 'Email',
      'contact.subject': 'Subject',
      'contact.message': 'Message',
      'contact.send': 'Send message',
      'contact.sending': 'Sending...',
      'contact.success': 'Message sent. I will reply as soon as possible.',
      'contact.error': 'Could not send message. Please try again or email me directly.',
      'footer.copy': '© 2027 Jarosław Koper',
      'footer.top': 'Back to top ↑',
    },
  };

  const root = document.documentElement;
  const mainNav = document.getElementById('main-nav');
  const navList = document.getElementById('nav-list');
  const navToggle = document.getElementById('nav-toggle');
  const langButtons = Array.from(document.querySelectorAll('button[data-set-lang]'));
  const i18nEls = Array.from(document.querySelectorAll('[data-i18n]'));
  const tabs = Array.from(document.querySelectorAll('[role="tab"][data-tab]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));
  const contactForm = document.getElementById('contact-form');
  const contactSubmit = document.getElementById('contact-submit');
  const contactStatus = document.getElementById('contact-status');

  let currentLang = loadLang();
  let isSending = false;
  let lastStatusKey = null;

  function loadLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'pl' || saved === 'en' ? saved : DEFAULT_LANG;
    } catch { return DEFAULT_LANG; }
  }

  function saveLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* Storage unavailable */ }
  }

  const getDict = () => TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];

  function updateNavToggleLabel() {
    if (!navToggle || !mainNav) return;
    const dict = getDict();
    navToggle.setAttribute('aria-label', mainNav.classList.contains('is-open') ? dict['nav.toggleClose'] : dict['nav.toggleOpen']);
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'pl';
    const dict = getDict();
    root.setAttribute('lang', currentLang);
    root.setAttribute('data-lang', currentLang);
    document.title = dict['meta.title'];
    if (mainNav) mainNav.setAttribute('aria-label', dict['nav.ariaLabel']);
    updateNavToggleLabel();

    i18nEls.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (isSending && el === contactSubmit) return;
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });
    if (isSending && contactSubmit) contactSubmit.textContent = dict['contact.sending'];
    if (lastStatusKey && contactStatus) contactStatus.textContent = dict[lastStatusKey];
    langButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === currentLang ? 'true' : 'false');
    });
  }

  function setMenuOpen(open) {
    if (!mainNav || !navToggle) return;
    mainNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    updateNavToggleLabel();
  }

  function initMenu() {
    if (!mainNav || !navToggle) return;
    navToggle.addEventListener('click', () => setMenuOpen(!mainNav.classList.contains('is-open')));
    if (navList) navList.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('click', e => {
      if (mainNav.classList.contains('is-open') && !mainNav.contains(e.target) && !navToggle.contains(e.target)) setMenuOpen(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        const restoreFocus = mainNav.contains(document.activeElement);
        setMenuOpen(false);
        if (restoreFocus) navToggle.focus();
      }
    });
  }

  function activateTab(nextTab, moveFocus = false) {
    const target = nextTab.getAttribute('data-tab');
    tabs.forEach(tab => {
      const active = tab === nextTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
    panels.forEach(panel => { panel.hidden = panel.getAttribute('data-panel') !== target; });
    if (moveFocus) nextTab.focus();
  }

  function initTabs() {
    if (!tabs.length || !panels.length) return;
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', e => {
        const keys = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
        if (!Object.prototype.hasOwnProperty.call(keys, e.key)) return;
        e.preventDefault();
        activateTab(tabs[keys[e.key]], true);
      });
    });
  }

  function initScrollSpy() {
    const sections = ['services', 'projects', 'about', 'contact'].map(id => document.getElementById(id)).filter(Boolean);
    const links = Array.from(document.querySelectorAll('.site-nav__link'));
    if (!sections.length || !links.length) return;
    const update = () => {
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const trigger = window.scrollY + window.innerHeight * 0.35;
      let activeId = nearBottom ? sections[sections.length - 1].id : '';
      if (!nearBottom) sections.forEach(s => { if (s.offsetTop <= trigger) activeId = s.id; });
      links.forEach(link => link.classList.toggle('is-active', activeId !== '' && link.getAttribute('href') === `#${activeId}`));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initContactForm() {
    if (!contactForm || !contactSubmit || !contactStatus) return;
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (isSending) return;
      isSending = true;
      lastStatusKey = null;
      contactSubmit.disabled = true;
      contactSubmit.textContent = getDict()['contact.sending'];
      contactStatus.textContent = '';
      contactStatus.className = 'contact-form__status';
      try {
        const res = await fetch(contactForm.action, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('Request failed');
        lastStatusKey = 'contact.success';
        contactStatus.classList.add('contact-form__status--ok');
        contactForm.reset();
      } catch {
        lastStatusKey = 'contact.error';
        contactStatus.classList.add('contact-form__status--err');
      } finally {
        contactStatus.textContent = getDict()[lastStatusKey];
        isSending = false;
        contactSubmit.disabled = false;
        contactSubmit.textContent = getDict()['contact.send'];
      }
    });
  }

  function initScrollTopLinks() {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href="#top"]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });
  }

  langButtons.forEach(btn => btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-set-lang');
    if (lang === 'pl' || lang === 'en') { applyLang(lang); saveLang(lang); }
  }));

  applyLang(currentLang);
  initMenu();
  initTabs();
  initScrollSpy();
  initScrollTopLinks();
  initContactForm();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
  }
})();
