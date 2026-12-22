(function () {
  /* ========================================================================
     KONFIGURACJA PRODUKCYJNA (OVH 100 MB — bez bazy danych i PHP)
     Aby aktywować wysyłkę na e-mail: wklej klucz z web3forms.com poniżej.
     ======================================================================== */
  var CONFIG = {
    web3formsKey: '',
    contactEmail: 'euro169@wp.pl', // Zmień np. na 'kontakt@domrelacji.pl' po uruchomieniu skrzynki na OVH
    phoneDisplay: '+48 664 411 496',
    phoneHref: 'tel:+48664411496',
    phoneHours: '10:00–18:00',
    surveyEnabled: true    // true = udostępnia przełącznik „Ankieta wstępna (3 kroki)” obok szybkiego formularza
  };

  var TRANSLATIONS = {
    pl: {
      page_title: 'DOM RELACJI — Prywatny Salon Doboru Psychologicznego · Trójmiasto',
      privacy_page_title: 'Polityka Prywatności i Poufności — DOM RELACJI · Trójmiasto',
      preloader_sub: 'PRYWATNY SALON DOBORU · TRÓJMIASTO',

      nav_audience: 'Dla kogo',
      nav_method: 'Metodologia',
      nav_stages: '6 Etapów',
      nav_tiers: 'Współpraca',
      nav_founder: 'Założycielka',
      nav_faq: 'FAQ',
      nav_apply: 'Kontakt',
      nav_btn: 'Umów rozmowę',

      hero_coords_l: 'UL. CHWARZNIEŃSKA 136–138 · GDYNIA · TRÓJMIASTO',
      hero_coords_r: 'SPOTKANIA PO UMÓWIENIU · PL / DE / RU',
      hero_eye: 'PRYWATNA PRAKTYKA DOBORU PARTNERSKIEGO',
      hero_title: 'Prywatny salon <em>świadomego</em> doboru.',
      hero_lead: 'Prywatne biuro matrymonialne w Trójmieście prowadzone osobiście przez psychologa i seksuologa klinicznego. Zamiast aplikacji randkowych — spokojna rozmowa, rzetelna analiza potrzeb relacyjnych i dyskretny dobór osób, z którymi naprawdę jest o czym budować przyszłość.',
      hero_cta: 'Umów poufną konsultację',
      hero_secondary: 'Zobacz 6 etapów',

      tr_1_l: 'Gabinet · Gdynia',
      tr_1_v: 'ul. Chwarznieńska 136–138',
      tr_2_l: 'Prowadzenie procesu',
      tr_2_v: 'Psycholog &amp; Seksuolog',
      tr_3_l: 'Standard prywatności',
      tr_3_v: 'Zero publicznych profili',
      tr_4_l: 'Telefon · 10:00–18:00',

      pi_pill: 'ZAPROSZENIE OSOBISTE · GDYNIA',
      pi_title: 'Zapraszam osobiście na pierwszą <em>rozmowę przy kawie</em>.',
      pi_desc: 'Każdą współpracę zaczynam od spokojnego spotkania w cztery oczy — bez pośpiechu i bez zobowiązań. Zapraszam osobiście do gabinetu w Gdyni przy <strong>ul. Chwarznieńskiej 136–138</strong> (lub na rozmowę online, jeśli tak Ci wygodniej).',
      pi_cta: 'Umów pierwszą wizytę',

      diff_eye: '01 / PODEJŚCIE',
      diff_title: 'Dlaczego <em>psychologia relacji</em> zmienia wszystko.',
      diff_sub: 'Kiedy wiesz już, czego chcesz od życia, nie szukasz przypadkowych znajomości — zależy Ci na spokoju, dyskrecji i realnym dopasowaniu.',

      c1_tag: 'APLIKACJE RANDKOWE',
      c1_h: 'Przypadek i brak prywatności',
      c1_p: 'Publiczne zdjęcia, powierzchowne algorytmy oraz brak jakiejkolwiek weryfikacji intencji i dojrzałości emocjonalnej.',
      c1_l1: 'Zero prywatności w środowisku zawodowym',
      c1_l2: 'Zmęczenie przypadkowymi rozmowami',
      c1_l3: 'Brak analizy potrzeb relacyjnych',

      c2_tag: 'KLASYCZNE BIURA',
      c2_h: 'Kryteria z kwestionariusza',
      c2_p: 'Tradycyjni swaci dopasowują wiek, wykształcenie i wygląd — rzadko sięgając głębiej niż lista deklaracji na papierze.',
      c2_l1: 'Brak wykształcenia psychologicznego',
      c2_l2: 'Pomijanie sfery intymnej i granic',
      c2_l3: 'Powtarzalne rozczarowania mimo „dobrych parametrów”',

      c3_tag: 'DOM RELACJI · PRACA PSYCHOLOGA',
      c3_h: 'Świadomy dobór',
      c3_p: 'Każde spotkanie poprzedza osobista rozmowa i analiza relacyjna prowadzona przez psychologa i seksuologa klinicznego.',
      c3_l1: 'Zero publicznych profili — pełna dyskrecja',
      c3_l2: 'Analiza więzi, wartości i zgodności intymnej',
      c3_l3: 'Organizacja spotkań i rozmowa po każdej randce',

      aud_eye: '02 / DLA KOGO JEST DOM RELACJI',
      aud_title: 'Dla osób 40+ oraz <em>seniorów 60+</em>.',
      aud_sub: 'Inaczej szuka się relacji w biegu między pracą a domem, a inaczej na spokojniejszym etapie życia. Dopasowujemy tempo i formę kontaktu do Ciebie.',

      aud1_tag: '35–55+ · AKTYWNI ZAWODOWO',
      aud1_title: 'Dla osób <em>zabieganych</em> i zdecydowanych.',
      aud1_lead: 'Dla osób z ustabilizowaną pozycją zawodową, które nie chcą tracić wieczorów na aplikacje randkowe i przypadkowe rozmowy.',
      aud1_l1: 'Oszczędność czasu — spotykasz tylko osoby, z którymi realnie warto usiąść do rozmowy',
      aud1_l2: 'Wsparcie w wyjściu z powtarzalnych schematów po rozwodzie lub dłuższym rozstaniu',
      aud1_l3: 'Pełna dyskrecja — nic nie pojawia się w internecie ani w środowisku zawodowym',
      aud1_l4: 'Rozmowa uwzględniająca styl życia, dzieci, wartości oraz sferę intymną',
      aud1_foot: 'Najwygodniej: krótka wiadomość lub ankieta wstępna poniżej',

      aud2_tag: '60+ · SENIORZY',
      aud2_title: 'Bliskość na <em>dojrzałym</em> etapie życia.',
      aud2_lead: 'Dla osób, które szukają dobrego towarzystwa na spacery, wyjścia i codzienność — bez internetu, bez pośpiechu i z gwarancją, że każdą osobę znamy osobiście.',
      aud2_l1: 'Bez komputera i formularzy — wystarczy telefon i spotkanie przy kawie w Gdyni',
      aud2_l2: 'Bezpieczeństwo — spotykasz wyłącznie realne, osobiście zweryfikowane osoby',
      aud2_l3: 'Pełen szacunek dla zdrowia, codziennych przyzwyczajeń i dorosłych dzieci',
      aud2_l4: 'Możliwość relacji w modelu LAT (własne mieszkania przy pełnej wyłączności)',
      aud2_foot: 'Najwygodniej: bezpośredni telefon pod +48 664 411 496 (10:00–18:00)',

      met_eye: '03 / ROZMOWA DIAGNOSTYCZNA',
      met_title: 'O czym rozmawiamy podczas <em>wywiadu</em>.',
      met_lead: 'Ankieta to za mało, by dobrać dwie osoby na lata. Z każdym kandydatem przeprowadzamy osobistą, spokojną rozmowę w pięciu obszarach — dzięki temu oddzielamy życzenia na papierze od tego, co naprawdę działa w codziennym życiu.',

      dim_1_t: 'Historia relacyjna i gotowość',
      dim_1_tag: 'MODUŁ I · GOTOWOŚĆ DO ZWIĄZKU',
      dim_1_d: 'Sprawdzamy, czy poprzednie rozdziały są naprawdę domknięte oraz czy szukasz partnera do wspólnego życia — a nie jedynie „plastra” na samotność czy opiekuna.',

      dim_2_t: 'Codzienność i model związku (w tym LAT)',
      dim_2_tag: 'MODUŁ II · BLISKOŚĆ VS AUTONOMIA',
      dim_2_d: 'Rozmawiamy o tym, jak wyobrażasz sobie zwykły weekend we dwoje: czy chcesz połączyć domy, czy preferujesz coraz popularniejszy model LAT (osobne mieszkania i wyłączność).',

      dim_3_t: 'System wartości i finanse',
      dim_3_tag: 'MODUŁ III · FUNDAMENTY ŻYCIOWE',
      dim_3_d: 'Określamy kwestie absolutnie nienegocjowalne: światopogląd, stosunek do wiary, podejście do finansów oraz niezależności majątkowej przy dorosłych dzieciach.',

      dim_4_t: 'Komunikacja i styl przywiązania',
      dim_4_tag: 'MODUŁ IV · DOJRZAŁOŚĆ EMOCJONALNA',
      dim_4_d: 'Badamy styl przywiązania (lękowy, unikający, bezpieczny), reakcje na napięcie oraz sposób prowadzenia rozmów w sytuacjach trudnych.',

      dim_5_t: 'Realne oczekiwania i sfera intymna',
      dim_5_tag: 'MODUŁ V · SEKSUOLOGIA KLINICZNA',
      dim_5_d: 'Oddzielamy realne potrzeby od mechanizmu szukania „ideału bez wad” — oraz z pełnym taktem uwzględniamy temperament i zgodność w sferze intymnej.',

      st_eye: '04 / PRZEBIEG WSPÓŁPRACY',
      st_title: 'Sześć kroków od rozmowy do <em>spotkania</em>.',
      st_sub: 'Kliknij wybrany etap, aby zobaczyć, jak wygląda praca krok po kroku.',

      s1_t: 'Konsultacja wstępna (Trójmiasto lub online)',
      s1_d: 'Spokojna rozmowa kwalifikacyjna w gabinecie lub online. Poznajemy Twoje cele, omawiamy gotowość do procesu i przedstawiamy indywidualną propozycję współpracy.',
      s2_t: 'Pogłębiony wywiad i profilowanie psychologiczne',
      s2_d: 'Szczegółowa diagnoza relacyjna prowadzona przez psychologa i seksuologa: 5 modułów rozmowy o gotowości, modelu związku, wartościach, komunikacji i sferze intymnej.',
      s3_t: 'Indywidualny profil relacyjny',
      s3_d: 'Synteza wywiadu w precyzyjną mapę kompatybilności — oddzielenie realnych fundamentów bezpiecznego związku od powierzchownych wyobrażeń.',
      s4_t: 'Poufny, wyselekcjonowany dobór kandydatów',
      s4_d: 'Osobista selekcja wyłącznie wśród osób zweryfikowanych psychologicznie. Zero publicznych profili, zero przypadkowych propozycji.',
      s5_t: 'Dyskretnie zaaranżowane spotkanie w wybranej przestrzeni Trójmiasta',
      s5_d: 'Organizacja pierwszego spotkania w kameralnym, eleganckim miejscu na terenie Gdyni, Sopotu lub Gdańska — z pełnym poszanowaniem prywatności obu stron.',
      s6_t: 'Rozmowa po spotkaniu i dalsze dopasowanie',
      s6_d: 'Spokojna, rzeczowa rozmowa po randce. Twoje wrażenia pomagają jeszcze lepiej dobrać kolejne propozycje.',

      s1_short: 'Konsultacja wstępna',
      s2_short: 'Pogłębiony wywiad i profilowanie',
      s3_short: 'Indywidualny profil relacyjny',
      s4_short: 'Poufny dobór kandydatów',
      s5_short: 'Zaaranżowane spotkanie',
      s6_short: 'Rozmowa po spotkaniu',

      inter_quote: '„Dobra relacja nie zaczyna się od listy idealnych cech, lecz od rozmowy, w której nikogo nie trzeba udawać.”',
      inter_loc: 'DOM RELACJI · GDYNIA · SOPOT · GDAŃSK',

      tie_eye: '05 / FORMY WSPÓŁPRACY',
      tie_title: 'Jak możemy <em>współpracować</em>.',
      tie_sub: 'Zaczynamy od Pakietu Wstępnego i osobistej rozmowy. Szczegóły oraz wycenę dalszej opieki ustalamy indywidualnie po poznaniu Twoich potrzeb.',

      t1_k: '01 / NA START',
      t1_n: 'Pakiet Wstępny',
      t1_s: 'Pierwsza wizyta, spokojne wprowadzenie w usługę i założenie Twojego poufnego profilu w bazie.',
      t1_l1: 'Pierwsze spotkanie osobiste z psychologiem w gabinecie w Gdyni (ul. Chwarznieńska 136–138) lub online',
      t1_l2: 'Omówienie całego procesu doboru, zasad dyskrecji i odpowiedź na wszystkie pytania',
      t1_l3: 'Rozmowa o Twoich oczekiwaniach i założenie poufnego profilu w zamkniętej bazie biura',
      t1_l4: 'Wspólny dobór dalszej formy współpracy (Opieka Aktywna lub VIP) — bez żadnej presji',
      t1_p: 'Jednorazowa opłata za wizytę wstępną i założenie profilu — podawana przed spotkaniem',

      t2_k: '02 / PÓŁROCZNA OPIEKA',
      t2_n: 'Opieka Aktywna',
      t2_s: 'Pełny proces psychologicznego doboru przez 6 miesięcy.',
      t2_l1: 'Pogłębiony wywiad i indywidualny profil relacyjny',
      t2_l2: '3–5 starannie wyselekcjonowanych propozycji',
      t2_l3: 'Dyskretna organizacja pierwszego kontaktu i spotkania',
      t2_p: 'Wycena indywidualna po pierwszej rozmowie',

      t3_k: '03 / INDYWIDUALNA OPIEKA',
      t3_n: 'Opieka VIP',
      t3_s: 'Indywidualne, priorytetowe poszukiwania prowadzone wyłącznie pod Twój profil.',
      t3_l1: 'Priorytetowy dobór i aktywne, dyskretne poszukiwanie kandydata poza obecną bazą',
      t3_l2: 'Propozycje dopasowań bez sztywnego limitu w okresie współpracy',
      t3_l3: 'Rozmowy przygotowujące przed spotkaniami i omówienie po każdej randce',
      t3_p: 'Wycena indywidualna po pierwszej rozmowie',
      t_cta: 'Zapytaj o termin',

      ext_title: 'Wsparcie wizerunkowe i <em>warsztaty</em>',
      ext_kicker: 'OPCJE DODATKOWE',
      ex1_k: 'WIZERUNEK',
      ex1_h: 'Sesja z fotografem portretowym',
      ex1_p: 'Naturalne, aktualne zdjęcia w spokojnej atmosferze — bez sztucznego pozowania.',
      ex2_k: 'STYL',
      ex2_h: 'Konsultacja ze stylistą',
      ex2_p: 'Dyskretna pomoc w doborze stroju na pierwsze spotkania — tak, aby czuć się swobodnie i naturalnie.',
      ex3_k: 'KOMUNIKACJA',
      ex3_h: 'Kameralne spotkania o relacjach',
      ex3_p: 'Praktyczne warsztaty w małym gronie o stawianiu granic, zaufaniu i spokojnej rozmowie na początku znajomości.',

      founder_note: 'mgr Lucyna Grochowska · Psycholog, Seksuolog kliniczny · Gdynia',
      f_eye: '06 / PROWADZĄCA PROCES',
      f_name: 'mgr Lucyna <em>Grochowska</em>',
      f_bio: 'Psycholog z 8-letnim doświadczeniem klinicznym, psychotraumatolog, psychoterapeutka oraz seksuolog kliniczny (w trakcie certyfikacji). Konsultacje prowadzi osobiście w języku polskim, niemieckim i rosyjskim, pracując pod stałą superwizją.',

      cb1_l: 'Praktyka psychologiczna',
      cb1_v: 'Psycholog · 8 lat doświadczenia klinicznego',
      cb2_l: 'Bliskość i intymność',
      cb2_v: 'Seksuolog kliniczny (w trakcie certyfikacji)',
      cb3_l: 'Doświadczenie i relacje',
      cb3_v: 'Psychotraumatolog · Psychoterapeutka (w trakcie certyfikacji)',
      cb4_l: 'Standardy pracy',
      cb4_v: 'Stała superwizja · Konsultacje PL, DE i RU',

      eth_h: 'Jasna granica: biuro a gabinet psychoterapii',
      eth_p: 'Nie łączymy ról: osoby korzystające z biura matrymonialnego nie są jednocześnie pacjentami psychoterapii u mgr Lucyny Grochowskiej, a obecni pacjenci gabinetu terapeutycznego nie są wpisywani do bazy biura. Usługa polega na psychologicznym doborze partnera i nie stanowi psychoterapii.',

      faq_eye: '07 / OCHRONA PRYWATNOŚCI I PYTANIA',
      faq_title: 'Najważniejsze <em>kwestie</em>.',
      disc_title: 'Zero publicznych baz',
      disc_body: 'Twoja historia, zawód i wizerunek pozostają wyłącznie do wiadomości mgr Lucyny Grochowskiej. Wewnętrzne notatki psychologa nigdy nie są udostępniane kandydatom.',

      q1_q: 'Jak wyglądają warunki współpracy i pierwsza wizyta?',
      q1_a: 'Zaczynamy od Pakietu Wstępnego — pierwszej rozmowy w gabinecie przy ul. Chwarznieńskiej 136–138 w Gdyni lub online, wprowadzenia w cały proces i założenia poufnego profilu. Jednorazową opłatę za wizytę wstępną podajemy przed spotkaniem, a wycenę Opieki Aktywnej i VIP ustalamy indywidualnie po poznaniu Twoich oczekiwań.',
      q2_q: 'Kto ma dostęp do moich danych i zdjęć?',
      q2_a: 'Wyłącznie mgr Lucyna Grochowska. Żadne dane kontaktowe (nazwisko, telefon, adres) ani zdjęcia nie trafiają do internetu. Ograniczony opis i wizerunek pokazujemy wyłącznie zweryfikowanym kandydatom — zawsze za Twoją zgodą.',
      q3_q: 'Czy seniorzy poradzą sobie bez komputera?',
      q3_a: 'Tak. Nie trzeba zakładać żadnego konta ani wypełniać formularza online. Wystarczy zadzwonić pod numer +48 664 411 496 (10:00–18:00) i umówić się na spokojne spotkanie przy kawie w gabinecie w Gdyni.',
      q4_q: 'Czym różni się to od terapii?',
      q4_a: 'Celem procesu jest trafne poznanie kompatybilnego partnera w oparciu o psychologię relacji i seksuologię, a nie leczenie. Dokumentacja biura i gabinetu terapeutycznego jest całkowicie rozdzielona.',
      q5_q: 'Czy bierzecie pod uwagę model LAT (osobne mieszkania)?',
      q5_a: 'Tak — w grupach 40+ i 60+ coraz więcej osób ceni wyłączny, bliski związek przy zachowaniu własnego domu i niezależności. Podczas wywiadu i w ankiecie wstępnej zawsze pytamy o preferowany model relacji.',

      inv_eye: '08 / KONTAKT I ZGŁOSZENIE',
      inv_title: 'Porozmawiajmy <em>poufnie</em>.',
      inv_sub: 'Zadzwoń bezpośrednio albo wybierz formę kontaktu online — odpowiadamy osobiście w ciągu 48 godzin.',
      dp_label: 'BEZPOŚREDNIA ROZMOWA TELEFONICZNA',
      dp_sub: 'Wolisz umówić spotkanie przy kawie bez wypełniania formularza?',
      dp_hours: 'Odbieram w godz. 10:00–18:00',

      tab_quick: 'Szybki kontakt',
      tab_survey: 'Ankieta wstępna (3 kroki)',

      fn_name: 'Imię i nazwisko',
      fn_name_p: 'Twoje imię i nazwisko',
      fn_phone: 'Telefon lub komunikator',
      fn_email: 'Adres e-mail',
      fn_venue: 'Preferowane miejsce konsultacji',
      fn_v1: 'Gdynia, ul. Chwarznieńska 136–138 — spotkanie osobiste',
      fn_v2: 'Sopot / Gdańsk — do uzgodnienia',
      fn_v3: 'Konsultacja online (wideo)',
      fn_lang: 'Preferowany język rozmowy',
      fn_l_pl: 'Język polski (PL)',
      fn_l_de: 'Język niemiecki (DE)',
      fn_l_ru: 'Język rosyjski (RU)',
      fn_notes: 'Kilka słów o Twoich oczekiwaniach',
      fn_notes_p: 'Czego szukasz na obecnym etapie życia?',
      fn_rodo_pre: 'Wyrażam zgodę na kontakt w sprawie konsultacji wstępnej i zapoznałem/am się z ',
      fn_rodo_link: 'Polityką Prywatności',
      inv_val: 'Jednorazowa opłata za Pakiet Wstępny podawana przed spotkaniem · Pełna poufność',
      fn_submit: 'Wyślij zgłoszenie',
      fn_sending: 'Wysyłanie zgłoszenia...',
      fn_ok_live: 'Dziękujemy. Twoje poufne zgłoszenie zostało wysłane bezpośrednio do mgr Lucyny Grochowskiej. Odezwiemy się w ciągu 48 godzin.',
      fn_ok_demo: 'Zgłoszenie przygotowane poprawnie (tryb testowy bez podpiętego klucza Web3Forms). Możesz także napisać bezpośrednio na adres: ',

      sv_step_1_lbl: 'Krok I / III · Dane podstawowe',
      sv_step_2_lbl: 'Krok II / III · Styl życia i model relacji',
      sv_step_3_lbl: 'Krok III / III · Kogo szukasz i zgody',
      sv_name: 'Imię i nazwisko',
      sv_age: 'Wiek',
      sv_age_p: 'np. 48',
      sv_city: 'Miejscowość',
      sv_city_p: 'Gdynia / Sopot / Gdańsk',
      sv_job: 'Wykształcenie / zawód lub status emerytalny',
      sv_job_p: 'np. wyższe, architekt / emerytura',
      sv_marital: 'Stan cywilny',
      sv_m_1: 'Panna / Kawaler',
      sv_m_2: 'Po rozwodzie',
      sv_m_3: 'Wdowa / Wdowiec',
      sv_kids: 'Dzieci (wiek, czy mieszkają razem)',
      sv_kids_p: 'np. brak / syn dorosły, mieszka osobno',
      sv_pkids: 'Stosunek do posiadania dzieci przez partnera',
      sv_pk_1: 'Otwartość / akceptuję',
      sv_pk_2: 'Preferuję dorosłe dzieci',
      sv_pk_3: 'Preferuję bez dzieci',
      sv_habits: 'Używki (papierosy, alkohol)',
      sv_h_1: 'Nie palę / okazjonalnie lub wcale',
      sv_h_2: 'Palę okazjonalnie',
      sv_h_3: 'Palę regularnie',
      sv_pets: 'Stosunek do zwierząt',
      sv_p_1: 'Lubię zwierzęta / mam pupila',
      sv_p_2: 'Neutralny',
      sv_p_3: 'Wolę bez zwierząt (np. alergia)',
      sv_activity: 'Aktywność fizyczna i mobilność (ważne dla 60+)',
      sv_activity_p: 'np. spacery, podróże, w pełni mobilny/a',
      sv_model: 'Preferowany model relacji',
      sv_mod_1: 'Elastycznie — wyjdzie w relacji',
      sv_mod_2: 'Docelowo wspólne zamieszkanie',
      sv_mod_3: 'LAT — wyłączność, lecz osobne mieszkania',
      sv_health: 'Ogólny stan zdrowia / ważne kwestie życiowe (opcjonalnie)',
      sv_health_p: 'Opcjonalnie — informacje podlegają ochronie art. 9 RODO',
      sv_tage: 'Preferowany przedział wiekowy partnera',
      sv_tage_p: 'np. 42–55 lat',
      sv_dist: 'Maks. odległość / przeprowadzka',
      sv_dist_p: 'np. tylko Trójmiasto / do 100 km',
      sv_extra: 'Czego najbardziej oczekujesz od relacji?',
      sv_rodo_art9: 'Wyrażam wyraźną zgodę na przetwarzanie dobrowolnie podanych danych szczególnych kategorii (art. 9 ust. 2 lit. a RODO) wyłącznie w celu analizy dopasowania i kojarzenia par.',
      sv_err: 'Uzupełnij wymagane pola i zgody przed przejściem dalej.',
      sv_prev: '← Wstecz',
      sv_next: 'Dalej →',
      sv_submit: 'Wyślij ankietę wstępną',

      foot_loc: 'ul. Chwarznieńska 136–138, Gdynia · Trójmiasto',
      foot_privacy: 'Polityka Prywatności',
      foot_top: 'Powrót na górę ↑',

      // Polityka prywatności
      pol_back: '← Powrót na stronę główną',
      pol_eye: 'DOKUMENT PRAWNY · RODO / GDPR',
      pol_h1: 'Polityka <em>Prywatności</em> i Poufności.',
      pol_intro: 'Ochrona danych osobowych i pełna dyskrecja stanowią fundament działalności Domu Relacji. Poniżej przedstawiamy przejrzyste zasady przetwarzania informacji przekazywanych w ramach zgłoszeń, ankiet wstępnych oraz procesu doboru partnerskiego.',
      pol_1_h: '1. Administrator danych osobowych',
      pol_1_p: 'Administratorem Twoich danych osobowych jest mgr Lucyna Grochowska — Gabinet Psychologiczno-Psychoterapeutyczny, ul. Chwarznieńska 136–138, 81-602 Gdynia. Kontakt w sprawach ochrony danych osobowych: euro169@wp.pl, tel. +48 664 411 496.',
      pol_2_h: '2. Cel i podstawa prawna przetwarzania',
      pol_2_p: 'Twoje dane osobowe przetwarzane są wyłącznie w następujących celach:',
      pol_2_l1: 'zawarcia i realizacji umowy o świadczenie usług matrymonialnych i doradztwa relacyjnego (art. 6 ust. 1 lit. b RODO);',
      pol_2_l2: 'oceny dopasowania partnerskiego na podstawie danych szczególnych kategorii (stan zdrowia/mobilność, światopogląd, przekonania, sfera intymna) — wyłącznie na podstawie Twojej wyraźnej zgody (art. 9 ust. 2 lit. a RODO);',
      pol_2_l3: 'wypełnienia obowiązków prawnych ciążących na Administratorze, np. podatkowych i księgowych (art. 6 ust. 1 lit. c RODO).',
      pol_3_h: '3. Odbiorcy danych i ochrona wizerunku',
      pol_3_p: 'Twoje dane mogą być powierzane wyłącznie podmiotom wspierającym działalność Administratora (np. biuro rachunkowe, dostawca hostingu i zabezpieczonej poczty) na podstawie umów powierzenia, a także — w ściśle ograniczonym zakresie (bez danych teleadresowych) — zweryfikowanym kandydatom na partnera za Twoją wyraźną zgodą. Żadne dane ani fotografie nie są publikowane w internecie.',
      pol_4_h: '4. Separacja dokumentacji i zasada minimalizacji',
      pol_4_p: 'Dokumentacja biura matrymonialnego jest całkowicie oddzielona od dokumentacji medycznej i psychologicznej gabinetu terapeutycznego. Wewnętrzna „Notatka własna psychologa” nigdy nie jest udostępniana kandydatom i pozostaje objęta ścisłą tajemnicą zawodową.',
      pol_5_h: '5. Okres przechowywania i Twoje prawa',
      pol_5_p: 'Dane przetwarzane na podstawie zgody przechowujemy do momentu jej wycofania lub zakończenia realizacji umowy, a po tym czasie wyłącznie przez okres wymagany przepisami prawa (np. podatkowego). Przysługuje Ci prawo dostępu do danych, ich sprostowania, usunięcia („prawo do bycia zapomnianym”), ograniczenia przetwarzania, przenoszenia danych, cofnięcia zgody w dowolnym momencie oraz wniesienia skargi do Prezesa UODO.',
      pol_6_h: '6. Dobrowolność podania danych i pliki techniczne',
      pol_6_p: 'Podanie danych jest dobrowolne, lecz niezbędne do przeprowadzenia wywiadu dopasowującego oraz świadczenia usług biura matrymonialnego. Strona nie stosuje reklamowych plików cookie ani skryptów śledzących; lokalna pamięć przeglądarki (localStorage) służy wyłącznie do zapamiętania wybranego języka (PL / DE / RU).'
    },
    de: {
      page_title: 'DOM RELACJI — Privater Salon für psychologische Partnervermittlung · Dreistadt',
      privacy_page_title: 'Datenschutzerklärung & Vertraulichkeit — DOM RELACJI · Dreistadt',
      preloader_sub: 'PRIVATER SALON FÜR PARTNERWAHL · DREISTADT',

      nav_audience: 'Für wen',
      nav_method: 'Methodik',
      nav_stages: '6 Schritte',
      nav_tiers: 'Zusammenarbeit',
      nav_founder: 'Gründerin',
      nav_faq: 'FAQ',
      nav_apply: 'Kontakt',
      nav_btn: 'Gespräch vereinbaren',

      hero_coords_l: 'UL. CHWARZNIEŃSKA 136–138 · GDYNIA · DREISTADT',
      hero_coords_r: 'NACH TERMINVEREINBARUNG · PL / DE / RU',
      hero_eye: 'PRIVATE PRAXIS FÜR PARTNERVERMITTLUNG',
      hero_title: 'Privater Salon für <em>bewusste</em> Partnerwahl.',
      hero_lead: 'Private Partnervermittlung in der Dreistadt, persönlich geleitet von einer Psychologin und klinischen Sexologin. Statt Dating-Apps: ein ruhiges Gespräch, fundierte Analyse Ihrer Beziehungsbedürfnisse und diskrete Auswahl von Menschen, mit denen sich Zukunft wirklich lohnt.',
      hero_cta: 'Vertrauliche Beratung buchen',
      hero_secondary: 'Die 6 Schritte ansehen',

      tr_1_l: 'Praxis · Gdynia',
      tr_1_v: 'ul. Chwarznieńska 136–138',
      tr_2_l: 'Begleitung',
      tr_2_v: 'Psychologin &amp; Sexologin',
      tr_3_l: 'Diskretion',
      tr_3_v: 'Keine öffentlichen Profile',
      tr_4_l: 'Telefon · 10:00–18:00',

      pi_pill: 'PERSÖNLICHE EINLADUNG · GDYNIA',
      pi_title: 'Ich lade Sie persönlich zu einem ersten <em>Gespräch bei Kaffee</em> ein.',
      pi_desc: 'Jede Zusammenarbeit beginnt mit einem ruhigen Gespräch unter vier Augen — ohne Eile und ohne Verpflichtung. Ich empfange Sie persönlich in meiner Praxis in Gdynia, <strong>ul. Chwarznieńska 136–138</strong> (oder online, ganz wie es Ihnen angenehmer ist).',
      pi_cta: 'Ersttermin vereinbaren',

      diff_eye: '01 / ANSATZ',
      diff_title: 'Warum <em>Beziehungspsychologie</em> den Unterschied macht.',
      diff_sub: 'Wenn Sie wissen, was Sie vom Leben erwarten, suchen Sie keine Zufallsbekanntschaften — sondern Ruhe, Diskretion und echte Passung.',

      c1_tag: 'DATING-APPS',
      c1_h: 'Zufall und fehlende Privatsphäre',
      c1_p: 'Öffentliche Fotos, oberflächliche Algorithmen und keinerlei Prüfung von Absichten oder emotionaler Reife.',
      c1_l1: 'Keine Privatsphäre im beruflichen Umfeld',
      c1_l2: 'Erschöpfung durch unverbindliche Chats',
      c1_l3: 'Keine Analyse echter Beziehungsbedürfnisse',

      c2_tag: 'KLASSISCHE AGENTUREN',
      c2_h: 'Kriterien aus dem Fragebogen',
      c2_p: 'Traditionelle Vermittler gleichen Alter, Bildung und Aussehen ab — selten schauen sie tiefer als die Angaben auf dem Papier.',
      c2_l1: 'Keine psychologische Ausbildung',
      c2_l2: 'Intime Bedürfnisse und Grenzen werden ausgeklammert',
      c2_l3: 'Wiederkehrende Enttäuschungen trotz „guter Eckdaten“',

      c3_tag: 'DOM RELACJI · PSYCHOLOGISCHE ARBEIT',
      c3_h: 'Bewusste Auswahl',
      c3_p: 'Jedem Kennenlernen geht ein persönliches Gespräch und eine Beziehungsanalyse durch die Psychologin und klinische Sexologin voraus.',
      c3_l1: 'Keine öffentlichen Profile — volle Diskretion',
      c3_l2: 'Analyse von Bindung, Werten und intimer Harmonie',
      c3_l3: 'Organisation der Treffen und Nachbesprechung jedes Dates',

      aud_eye: '02 / FÜR WEN DOM RELACJI DA IST',
      aud_title: 'Für Menschen 40+ und <em>Senioren 60+</em>.',
      aud_sub: 'Zwischen Beruf und Alltag sucht man anders nach Nähe als in einem ruhigeren Lebensabschnitt. Wir passen Tempo und Kontaktform an Sie an.',

      aud1_tag: '35–55+ · BERUFSTÄTIGE',
      aud1_title: 'Für Menschen, die <em>Zeit</em> und Klarheit schätzen.',
      aud1_lead: 'Für beruflich gefestigte Menschen, die ihre Abende nicht mit Dating-Apps und zufälligen Gesprächen verbringen möchten.',
      aud1_l1: 'Zeitersparnis — Sie treffen nur Menschen, mit denen sich ein Gespräch wirklich lohnt',
      aud1_l2: 'Begleitung heraus aus wiederkehrenden Mustern nach Scheidung oder langer Trennung',
      aud1_l3: 'Volle Diskretion — nichts erscheint im Internet oder im beruflichen Umfeld',
      aud1_l4: 'Einbezug von Lebensstil, Kindern, Werten und intimer Ebene',
      aud1_foot: 'Am bequemsten: kurze Nachricht oder kurzer Vorabfragebogen unten',

      aud2_tag: '60+ · SENIOREN',
      aud2_title: 'Nähe in einem <em>reifen</em> Lebensabschnitt.',
      aud2_lead: 'Für Menschen, die gute Gesellschaft für Spaziergänge, Ausflüge und den Alltag suchen — ohne Internet, ohne Hektik und mit der Sicherheit, dass wir jede Person persönlich kennen.',
      aud2_l1: 'Ohne Computer und Formulare — ein Anruf und ein Treffen bei Kaffee in Gdynia genügen',
      aud2_l2: 'Sicherheit — Sie begegnen ausschließlich realen, persönlich geprüften Menschen',
      aud2_l3: 'Voller Respekt für Gesundheit, Gewohnheiten und erwachsene Kinder',
      aud2_l4: 'Auch im LAT-Modell (getrennte Wohnungen bei voller Exklusivität)',
      aud2_foot: 'Am bequemsten: direkter Anruf unter +48 664 411 496 (10:00–18:00)',

      met_eye: '03 / DIAGNOSTISCHES GESPRÄCH',
      met_title: 'Worüber wir im <em>Interview</em> sprechen.',
      met_lead: 'Ein Fragebogen reicht nicht aus, um zwei Menschen für Jahre zusammenzubringen. Mit jedem Kandidaten führen wir ein persönliches, ruhiges Gespräch in fünf Bereichen — so trennen wir Wunschlisten von dem, was im Alltag wirklich trägt.',

      dim_1_t: 'Beziehungsgeschichte und Bereitschaft',
      dim_1_tag: 'MODUL I · BEREITSCHAFT FÜR EINE BEZIEHUNG',
      dim_1_d: 'Wir prüfen, ob frühere Kapitel wirklich abgeschlossen sind und ob Sie einen ebenbürtigen Partner suchen — nicht bloß ein „Pflaster“ gegen Einsamkeit oder eine Betreuung.',

      dim_2_t: 'Alltag und Beziehungsmodell (inkl. LAT)',
      dim_2_tag: 'MODUL II · NÄHE VS. AUTONOMIE',
      dim_2_d: 'Wir sprechen darüber, wie Sie sich ein gewöhnliches Wochenende zu zweit vorstellen: ob Sie zusammenziehen möchten oder das Modell LAT (getrennte Wohnungen und Exklusivität) bevorzugen.',

      dim_3_t: 'Wertesystem und Finanzen',
      dim_3_tag: 'MODUL III · LEBENSFUNDAMENTE',
      dim_3_d: 'Wir klären nicht verhandelbare Themen: Weltanschauung, Haltung zum Glauben, Umgang mit Finanzen sowie wirtschaftliche Unabhängigkeit bei erwachsenen Kindern.',

      dim_4_t: 'Kommunikation und Bindungsstil',
      dim_4_tag: 'MODUL IV · EMOTIONALE REIFE',
      dim_4_d: 'Wir betrachten Ihren Bindungsstil (ängstlich, vermeidend, sicher), Reaktionen auf Spannung und die Art, schwierige Gespräche zu führen.',

      dim_5_t: 'Realistische Erwartungen und Intimität',
      dim_5_tag: 'MODUL V · KLINISCHE SEXOLOGIE',
      dim_5_d: 'Wir trennen reale Bedürfnisse von der Suche nach einem „fehlerfreien Ideal“ — und beziehen Temperament sowie Harmonie im intimen Bereich mit vollem Takt ein.',

      st_eye: '04 / ABLAUF DER ZUSAMMENARBEIT',
      st_title: 'Sechs Schritte vom Gespräch zum <em>Treffen</em>.',
      st_sub: 'Klicken Sie auf einen Schritt, um zu sehen, wie unsere Arbeit abläuft.',

      s1_t: 'Erstgespräch (Dreistadt oder online)',
      s1_d: 'Ein ruhiges Kennenlerngespräch in der Praxis oder online. Wir lernen Ihre Ziele kennen, klären die Bereitschaft für den Prozess und besprechen den passenden Rahmen.',
      s2_t: 'Tiefgehendes Interview und psychologisches Profil',
      s2_d: 'Detaillierte Beziehungsdiagnostik durch die Psychologin und Sexologin: 5 Module zu Bereitschaft, Beziehungsmodell, Werten, Kommunikation und Intimität.',
      s3_t: 'Individuelles Beziehungsprofil',
      s3_d: 'Verdichtung des Interviews zu einer präzisen Kompatibilitätskarte — Trennung tragfähiger Grundlagen von flüchtigen Vorstellungen.',
      s4_t: 'Vertrauliche, handverlesene Vorauswahl',
      s4_d: 'Persönliche Auswahl ausschließlich unter psychologisch geprüften Personen. Keine öffentlichen Profile, keine Zufallsvorschläge.',
      s5_t: 'Diskret arrangiertes Treffen in der Dreistadt',
      s5_d: 'Organisation des ersten Treffens an einem ruhigen, stilvollen Ort in Gdynia, Sopot oder Danzig — mit voller Wahrung der Privatsphäre beider Seiten.',
      s6_t: 'Nachgespräch und weitere Feinabstimmung',
      s6_d: 'Ein ruhiges, sachliches Gespräch nach dem Date. Ihre Eindrücke helfen, die nächsten Vorschläge noch passender auszuwählen.',

      s1_short: 'Erstgespräch',
      s2_short: 'Interview & Profil',
      s3_short: 'Beziehungsprofil',
      s4_short: 'Vertrauliche Auswahl',
      s5_short: 'Arrangiertes Treffen',
      s6_short: 'Nachgespräch',

      inter_quote: '„Eine gute Beziehung beginnt nicht mit einer Liste idealer Eigenschaften, sondern mit einem Gespräch, in dem niemand etwas vorspielen muss.“',
      inter_loc: 'DOM RELACJI · GDYNIA · SOPOT · DANZIG',

      tie_eye: '05 / FORMEN DER ZUSAMMENARBEIT',
      tie_title: 'Wie wir <em>zusammenarbeiten</em> können.',
      tie_sub: 'Wir beginnen mit dem Einstiegspaket und einem persönlichen Gespräch. Umfang und Honorar der weiteren Begleitung vereinbaren wir individuell.',

      t1_k: '01 / ZUM START',
      t1_n: 'Einstiegspaket',
      t1_s: 'Erstgespräch, verständliche Einführung in unsere Arbeitsweise und Anlage Ihres vertraulichen Profils.',
      t1_l1: 'Persönliches Erstgespräch mit der Psychologin in der Praxis in Gdynia (ul. Chwarznieńska 136–138) oder online',
      t1_l2: 'Vorstellung des gesamten Vermittlungsprozesses, der Diskretionsregeln und Antworten auf alle Fragen',
      t1_l3: 'Gespräch über Ihre Erwartungen und Anlage Ihres vertraulichen Profils in der geschlossenen Kartei',
      t1_l4: 'Gemeinsame Wahl der weiteren Zusammenarbeit (Aktive Begleitung oder VIP) — ohne Druck',
      t1_p: 'Einmalige Gebühr für das Erstgespräch und die Profilanlage — transparent vor dem Termin mitgeteilt',

      t2_k: '02 / 6-MONATS-BEGLEITUNG',
      t2_n: 'Aktive Begleitung',
      t2_s: 'Vollständiger psychologischer Vermittlungsprozess über 6 Monate.',
      t2_l1: 'Tiefgehendes Interview und individuelles Beziehungsprofil',
      t2_l2: '3–5 sorgfältig ausgewählte Vorschläge',
      t2_l3: 'Diskrete Organisation des ersten Kontakts und Treffens',
      t2_p: 'Individuelles Honorar nach dem Erstgespräch',

      t3_k: '03 / INDIVIDUELLE BETREUUNG',
      t3_n: 'VIP-Begleitung',
      t3_s: 'Individuelle, priorisierte Suche ausschließlich nach Ihrem Profil.',
      t3_l1: 'Priorisierte Auswahl und aktive, diskrete Suche auch außerhalb der bestehenden Kartei',
      t3_l2: 'Passende Vorschläge ohne starre Obergrenze während der Zusammenarbeit',
      t3_l3: 'Vorbereitungsgespräche vor den Treffen und Nachbesprechung nach jedem Date',
      t3_p: 'Individuelles Honorar nach dem Erstgespräch',
      t_cta: 'Termin anfragen',

      ext_title: 'Auftreten &amp; <em>Workshops</em>',
      ext_kicker: 'ZUSÄTZLICHE OPTIONEN',
      ex1_k: 'AUFTRITT',
      ex1_h: 'Porträt-Shooting',
      ex1_p: 'Natürliche, aktuelle Fotos in entspannter Atmosphäre — ganz ohne gestellte Posen.',
      ex2_k: 'STIL',
      ex2_h: 'Stilberatung',
      ex2_p: 'Diskrete Unterstützung bei der Auswahl der Garderobe für die ersten Treffen — damit Sie sich wohl und authentisch fühlen.',
      ex3_k: 'KOMMUNIKATION',
      ex3_h: 'Kleine Runden über Beziehungen',
      ex3_p: 'Praxisnahe Workshops in kleinem Kreis zu Grenzen, Vertrauen und ruhigem Gespräch zu Beginn einer Bekanntschaft.',

      founder_note: 'Mag. Lucyna Grochowska · Psychologin, klinische Sexologin · Gdynia',
      f_eye: '06 / LEITUNG',
      f_name: 'Mag. Lucyna <em>Grochowska</em>',
      f_bio: 'Psychologin mit 8 Jahren klinischer Erfahrung, Psychotraumatologin, Psychotherapeutin und klinische Sexologin (in Zertifizierung). Sie führt alle Gespräche persönlich auf Polnisch, Deutsch und Russisch unter laufender Supervision.',

      cb1_l: 'Psychologische Praxis',
      cb1_v: 'Psychologin · 8 Jahre klinische Erfahrung',
      cb2_l: 'Nähe &amp; Intimität',
      cb2_v: 'Klinische Sexologin (in Zertifizierung)',
      cb3_l: 'Erfahrung &amp; Beziehungen',
      cb3_v: 'Psychotraumatologin · Psychotherapeutin (in Zertifizierung)',
      cb4_l: 'Arbeitsstandard',
      cb4_v: 'Laufende Supervision · Beratung PL, DE &amp; RU',

      eth_h: 'Klare Trennung: Vermittlung und Psychotherapie',
      eth_p: 'Wir vermischen keine Rollen: Klienten der Partnervermittlung sind nicht gleichzeitig Psychotherapiepatienten bei Mag. Lucyna Grochowska, und aktuelle Therapiepatienten werden nicht in die Vermittlungskartei aufgenommen. Die Leistung besteht in psychologischer Partnerwahl und stellt keine Psychotherapie dar.',

      faq_eye: '07 / PRIVATSPHÄRE &amp; FRAGEN',
      faq_title: 'Die wichtigsten <em>Punkte</em>.',
      disc_title: 'Keine öffentlichen Datenbanken',
      disc_body: 'Ihre Geschichte, Ihr Beruf und Ihr Bild bleiben ausschließlich bei Mag. Lucyna Grochowska. Interne Notizen der Psychologin werden niemals an Kandidaten weitergegeben.',

      q1_q: 'Wie laufen Ersttermin und Konditionen ab?',
      q1_a: 'Wir beginnen mit dem Einstiegspaket — dem ersten Gespräch in der Praxis in der ul. Chwarznieńska 136–138 in Gdynia oder online, einer Einführung in den gesamten Ablauf und der Anlage Ihres vertraulichen Profils. Die einmalige Gebühr teilen wir vorab mit; die Konditionen der Aktiven Begleitung und VIP-Begleitung legen wir individuell fest.',
      q2_q: 'Wer hat Zugriff auf meine Daten und Fotos?',
      q2_a: 'Ausschließlich Mag. Lucyna Grochowska. Kontaktdaten (Name, Telefon, Adresse) und Fotos gelangen niemals ins Internet. Eine eingeschränkte Beschreibung und Bilder zeigen wir nur persönlich geprüften Kandidaten — stets nur mit Ihrer Zustimmung.',
      q3_q: 'Kommen Senioren auch ohne Computer zurecht?',
      q3_a: 'Ja. Es muss weder ein Konto erstellt noch ein Online-Formular ausgefüllt werden. Ein Anruf unter +48 664 411 496 (10:00–18:00) genügt für ein ruhiges Gespräch bei Kaffee in der Praxis in Gdynia.',
      q4_q: 'Worin liegt der Unterschied zur Therapie?',
      q4_a: 'Ziel ist das treffende Kennenlernen eines passenden Partners auf Basis von Beziehungspsychologie und Sexologie — nicht eine Behandlung. Die Unterlagen von Vermittlung und Therapiepraxis sind vollständig getrennt.',
      q5_q: 'Berücksichtigen Sie auch das Modell LAT (getrennte Wohnungen)?',
      q5_a: 'Ja — in den Gruppen 40+ und 60+ schätzen viele eine exklusive, nahe Beziehung bei Erhalt der eigenen Wohnung und Unabhängigkeit. Wir fragen im Gespräch und im Vorabfragebogen stets nach dem gewünschten Modell.',

      inv_eye: '08 / KONTAKT &amp; ANFRAGE',
      inv_title: 'Sprechen wir <em>vertraulich</em>.',
      inv_sub: 'Rufen Sie direkt an oder schreiben Sie uns online — wir melden uns persönlich innerhalb von 48 Stunden.',
      dp_label: 'DIREKTER TELEFONKONTAKT',
      dp_sub: 'Möchten Sie ein Treffen bei Kaffee ohne Formular vereinbaren?',
      dp_hours: 'Erreichbar 10:00–18:00 Uhr',

      tab_quick: 'Kurzkontakt',
      tab_survey: 'Vorabfragebogen (3 Schritte)',

      fn_name: 'Vor- und Nachname',
      fn_name_p: 'Ihr Vor- und Nachname',
      fn_phone: 'Telefon oder Messenger',
      fn_email: 'E-Mail-Adresse',
      fn_venue: 'Bevorzugter Ort des Gesprächs',
      fn_v1: 'Gdynia, ul. Chwarznieńska 136–138 — vor Ort',
      fn_v2: 'Sopot / Danzig — nach Absprache',
      fn_v3: 'Online-Beratung (Video)',
      fn_lang: 'Bevorzugte Gesprächssprache',
      fn_l_pl: 'Polnisch (PL)',
      fn_l_de: 'Deutsch (DE)',
      fn_l_ru: 'Russisch (RU)',
      fn_notes: 'Einige Worte zu Ihren Erwartungen',
      fn_notes_p: 'Was wünschen Sie sich in Ihrer aktuellen Lebensphase?',
      fn_rodo_pre: 'Ich stimme der Kontaktaufnahme zum Erstgespräch zu und habe die ',
      fn_rodo_link: 'Datenschutzerklärung',
      inv_val: 'Einmalige Gebühr für das Einstiegspaket wird vorab mitgeteilt · Volle Vertraulichkeit',
      fn_submit: 'Anfrage senden',
      fn_sending: 'Anfrage wird gesendet...',
      fn_ok_live: 'Vielen Dank. Ihre vertrauliche Anfrage wurde direkt an Mag. Lucyna Grochowska übermittelt. Wir melden uns innerhalb von 48 Stunden.',
      fn_ok_demo: 'Anfrage vorbereitet (Testmodus ohne hinterlegten Web3Forms-Schlüssel). Sie können auch direkt schreiben an: ',

      sv_step_1_lbl: 'Schritt I / III · Basisdaten',
      sv_step_2_lbl: 'Schritt II / III · Lebensstil & Beziehungsmodell',
      sv_step_3_lbl: 'Schritt III / III · Wunschpartner & Einwilligungen',
      sv_name: 'Vor- und Nachname',
      sv_age: 'Alter',
      sv_age_p: 'z. B. 48',
      sv_city: 'Wohnort',
      sv_city_p: 'Gdynia / Sopot / Danzig',
      sv_job: 'Bildung / Beruf oder Ruhestand',
      sv_job_p: 'z. B. Studium, Architekt / Ruhestand',
      sv_marital: 'Familienstand',
      sv_m_1: 'Ledig',
      sv_m_2: 'Geschieden',
      sv_m_3: 'Verwitwet',
      sv_kids: 'Kinder (Alter, wohnen im Haushalt?)',
      sv_kids_p: 'z. B. keine / erwachsener Sohn, eigener Haushalt',
      sv_pkids: 'Einstellung zu Kindern des Partners',
      sv_pk_1: 'Offen / akzeptiere ich',
      sv_pk_2: 'Bevorzugt erwachsene Kinder',
      sv_pk_3: 'Bevorzugt ohne Kinder',
      sv_habits: 'Rauchen / Alkohol',
      sv_h_1: 'Nichtraucher / gar nicht oder gelegentlich',
      sv_h_2: 'Gelegentlich',
      sv_h_3: 'Regelmäßig',
      sv_pets: 'Einstellung zu Haustieren',
      sv_p_1: 'Ich mag Tiere / habe ein Haustier',
      sv_p_2: 'Neutral',
      sv_p_3: 'Lieber ohne Tiere (z. B. Allergie)',
      sv_activity: 'Aktivität und Mobilität (wichtig ab 60+)',
      sv_activity_p: 'z. B. Spaziergänge, Reisen, voll mobil',
      sv_model: 'Bevorzugtes Beziehungsmodell',
      sv_mod_1: 'Flexibel — entwickelt sich gemeinsam',
      sv_mod_2: 'Perspektivisch zusammenwohnen',
      sv_mod_3: 'LAT — exklusiv, getrennte Wohnungen',
      sv_health: 'Allgemeiner Gesundheitszustand / wichtige Hinweise (optional)',
      sv_health_p: 'Optional — geschützt nach Art. 9 DSGVO',
      sv_tage: 'Gewünschtes Alter des Partners',
      sv_tage_p: 'z. B. 42–55 Jahre',
      sv_dist: 'Max. Entfernung / Umzugsbereitschaft',
      sv_dist_p: 'z. B. nur Dreistadt / bis 100 km',
      sv_extra: 'Was erwarten Sie sich am meisten von einer Beziehung?',
      sv_rodo_art9: 'Ich willige ausdrücklich in die Verarbeitung meiner freiwillig angegebenen besonderen Kategorien personenbezogener Daten (Art. 9 Abs. 2 lit. a DSGVO) ausschließlich zum Zweck der Passungsanalyse und Partnervermittlung ein.',
      sv_err: 'Bitte füllen Sie die Pflichtfelder aus und bestätigen Sie die Einwilligungen.',
      sv_prev: '← Zurück',
      sv_next: 'Weiter →',
      sv_submit: 'Fragebogen senden',

      foot_loc: 'ul. Chwarznieńska 136–138, Gdynia · Dreistadt',
      foot_privacy: 'Datenschutzerklärung',
      foot_top: 'Nach oben ↑',

      // Datenschutzerklärung
      pol_back: '← Zurück zur Startseite',
      pol_eye: 'RECHTLICHER HINWEIS · DSGVO / RODO',
      pol_h1: 'Datenschutz <em>und</em> Vertraulichkeit.',
      pol_intro: 'Der Schutz personenbezogener Daten und volle Diskretion bilden das Fundament von Dom Relacji. Nachfolgend erläutern wir transparent die Verarbeitung von Informationen aus Anfragen, Vorabfragebögen und dem Vermittlungsprozess.',
      pol_1_h: '1. Verantwortliche Stelle',
      pol_1_p: 'Verantwortlich für die Datenverarbeitung ist Mag. Lucyna Grochowska — Gabinet Psychologiczno-Psychoterapeutyczny, ul. Chwarznieńska 136–138, 81-602 Gdynia, Polen. Kontakt für Datenschutzanliegen: euro169@wp.pl, Tel. +48 664 411 496.',
      pol_2_h: '2. Zwecke und Rechtsgrundlagen der Verarbeitung',
      pol_2_p: 'Ihre personenbezogenen Daten werden ausschließlich zu folgenden Zwecken verarbeitet:',
      pol_2_l1: 'Abschluss und Durchführung des Vermittlungs- und Beratungsvertrags (Art. 6 Abs. 1 lit. b DSGVO);',
      pol_2_l2: 'Einschätzung der Partnerschaftskompatibilität anhand besonderer Datenkategorien (Gesundheit/Mobilität, Weltanschauung, Überzeugungen, Intimsphäre) — ausschließlich auf Grundlage Ihrer ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO);',
      pol_2_l3: 'Erfüllung gesetzlicher Pflichten der Verantwortlichen, z. B. steuer- und buchhaltungsrechtlicher Pflichten (Art. 6 Abs. 1 lit. c DSGVO).',
      pol_3_h: '3. Datenempfänger und Bildschutz',
      pol_3_p: 'Daten werden ausschließlich an Auftragsverarbeiter (z. B. Steuerberatung, Hosting, gesicherte E-Mail) sowie — in streng begrenztem Umfang und ohne Kontaktdaten — nur mit Ihrer ausdrücklichen Zustimmung an persönlich geprüfte Kandidaten weitergegeben. Keine Daten oder Fotos werden im Internet veröffentlicht.',
      pol_4_h: '4. Trennung der Unterlagen und Datenminimierung',
      pol_4_p: 'Die Unterlagen der Partnervermittlung sind vollständig von der medizinischen und psychologischen Dokumentation der Therapiepraxis getrennt. Interne Notizen der Psychologin werden niemals an Kandidaten weitergegeben und unterliegen der Schweigepflicht.',
      pol_5_h: '5. Speicherdauer und Ihre Rechte',
      pol_5_p: 'Auf Einwilligung beruhende Daten werden bis zum Widerruf oder Vertragsende gespeichert, danach nur im gesetzlich vorgeschriebenen Umfang (z. B. Steuerrecht). Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, jederzeitigen Widerruf Ihrer Einwilligung sowie Beschwerde bei der zuständigen Datenschutzaufsichtsbehörde (UODO).',
      pol_6_h: '6. Freiwilligkeit und technische Speicherung',
      pol_6_p: 'Die Angabe Ihrer Daten ist freiwillig, aber für das Auswahlgespräch und die Vermittlung erforderlich. Diese Website verwendet keine Werbe-Cookies oder Tracking-Skripte; der lokale Speicher (localStorage) dient ausschließlich zum Merken der gewählten Sprache (PL / DE / RU).'
    },
    ru: {
      page_title: 'DOM RELACJI — Частный салон психологического подбора · Труймясто',
      privacy_page_title: 'Политика конфиденциальности — DOM RELACJI · Труймясто',
      preloader_sub: 'ЧАСТНЫЙ САЛОН ПОДБОРА · ТРУЙМЯСТО',

      nav_audience: 'Для кого',
      nav_method: 'Методология',
      nav_stages: '6 этапов',
      nav_tiers: 'Форматы',
      nav_founder: 'Основательница',
      nav_faq: 'FAQ',
      nav_apply: 'Контакт',
      nav_btn: 'Записаться',

      hero_coords_l: 'UL. CHWARZNIEŃSKA 136–138 · ГДЫНЯ · ТРУЙМЯСТО',
      hero_coords_r: 'ПО ПРЕДВАРИТЕЛЬНОЙ ЗАПИСИ · PL / DE / RU',
      hero_eye: 'ЧАСТНАЯ ПРАКТИКА ПОДБОРА ПАРТНЁРА',
      hero_title: 'Частный салон <em>осознанного</em> подбора.',
      hero_lead: 'Частное брачное агентство в Труймясте, которое лично ведёт психолог и клинический сексолог. Вместо приложений знакомств — спокойный разговор, вдумчивый анализ потребностей в отношениях и деликатный подбор людей, с которыми действительно хочется строить будущее.',
      hero_cta: 'Назначить конфиденциальную консультацию',
      hero_secondary: 'Смотреть 6 этапов',

      tr_1_l: 'Кабинет · Гдыня',
      tr_1_v: 'ul. Chwarznieńska 136–138',
      tr_2_l: 'Ведение процесса',
      tr_2_v: 'Психолог и сексолог',
      tr_3_l: 'Стандарт приватности',
      tr_3_v: 'Ноль публичных анкет',
      tr_4_l: 'Телефон · 10:00–18:00',

      pi_pill: 'ЛИЧНОЕ ПРИГЛАШЕНИЕ · ГДЫНЯ',
      pi_title: 'Приглашаю лично на первую <em>беседу за чашкой кофе</em>.',
      pi_desc: 'Каждое сотрудничество я начинаю со спокойной личной встречи наедине — без спешки и обязательств. Приглашаю вас в свой кабинет в Гдыне по адресу <strong>ul. Chwarznieńska 136–138</strong> (или онлайн, если так удобнее).',
      pi_cta: 'Записаться на первую встречу',

      diff_eye: '01 / ПОДХОД',
      diff_title: 'Почему <em>психология отношений</em> меняет всё.',
      diff_sub: 'Когда вы уже знаете, чего хотите от жизни, вам не нужны случайные знакомства — важны спокойствие, конфиденциальность и настоящее совпадение.',

      c1_tag: 'ДЕЙТИНГ-ПРИЛОЖЕНИЯ',
      c1_h: 'Случайность и публичность',
      c1_p: 'Открытые фотографии, поверхностные алгоритмы и полное отсутствие проверки намерений и эмоциональной зрелости.',
      c1_l1: 'Отсутствие приватности в деловой среде',
      c1_l2: 'Усталость от случайных переписок',
      c1_l3: 'Игнорирование потребностей в отношениях',

      c2_tag: 'ОБЫЧНЫЕ АГЕНТСТВА',
      c2_h: 'Анкетные критерии',
      c2_p: 'Классические свахи сопоставляют возраст, образование и внешность — редко заглядывая глубже формального списка на бумаге.',
      c2_l1: 'Отсутствие психологического образования',
      c2_l2: 'Игнорирование интимной сферы и границ',
      c2_l3: 'Повторные разочарования при «хороших данных»',

      c3_tag: 'DOM RELACJI · РАБОТА ПСИХОЛОГА',
      c3_h: 'Осознанный подбор',
      c3_p: 'Каждой встрече предшествует личная беседа и анализ отношений, которые проводит психолог и клинический сексолог.',
      c3_l1: 'Никаких публичных профилей — полная дискретность',
      c3_l2: 'Анализ привязанности, ценностей и интимного согласия',
      c3_l3: 'Организация встреч и разбор впечатлений после свидания',

      aud_eye: '02 / ДЛЯ КОГО СОЗДАН DOM RELACJI',
      aud_title: 'Для людей 40+ и <em>старшего поколения 60+</em>.',
      aud_sub: 'По-разному ищут отношения в ритме карьеры и на более спокойном этапе жизни. Мы подстраиваем темп и формат общения под вас.',

      aud1_tag: '35–55+ · АКТИВНЫЙ РИТМ',
      aud1_title: 'Для тех, кто ценит <em>время</em> и ясность.',
      aud1_lead: 'Для состоявшихся людей, которые не хотят тратить вечера на приложения знакомств и случайные переписки.',
      aud1_l1: 'Экономия времени — вы встречаетесь только с людьми, с которыми действительно есть о чём говорить',
      aud1_l2: 'Поддержка в выходе из повторяющихся сценариев после развода или долгого расставания',
      aud1_l3: 'Полная конфиденциальность — ничего не попадает в сеть и деловую среду',
      aud1_l4: 'Разговор с учётом образа жизни, детей, ценностей и интимной сферы',
      aud1_foot: 'Удобнее всего: короткое сообщение или предварительная анкета ниже',

      aud2_tag: '60+ · СТАРШЕЕ ПОКОЛЕНИЕ',
      aud2_title: 'Близость в <em>зрелом</em> возрасте.',
      aud2_lead: 'Для тех, кто ищет близкого человека для прогулок, общения и повседневной жизни — без интернета, без спешки и с уверенностью, что мы знаем каждого лично.',
      aud2_l1: 'Без компьютера и анкет — достаточно позвонить и прийти на встречу за кофе в Гдыне',
      aud2_l2: 'Безопасность — только реальные люди, которых мы лично проверили',
      aud2_l3: 'Уважение к здоровью, привычному укладу и взрослым детям',
      aud2_l4: 'Возможен формат LAT (отдельные квартиры при верности и регулярных встречах)',
      aud2_foot: 'Удобнее всего: прямой звонок на +48 664 411 496 (10:00–18:00)',

      met_eye: '03 / ДИАГНОСТИЧЕСКОЕ ИНТЕРВЬЮ',
      met_title: 'О чём мы говорим на <em>интервью</em>.',
      met_lead: 'Анкеты недостаточно, чтобы соединить двух людей на годы. С каждым кандидатом мы проводим личную, спокойную беседу по пяти темам — это помогает отличить ожидания на бумаге от того, что действительно важно в жизни.',

      dim_1_t: 'История отношений и готовность',
      dim_1_tag: 'МОДУЛЬ I · ГОТОВНОСТЬ К СОЮЗУ',
      dim_1_d: 'Проверяем, действительно ли завершены прошлые главы, и ищет ли человек равноценного партнёра — а не «пластырь» от одиночества или сиделку.',

      dim_2_t: 'Повседневность и модель союза (включая LAT)',
      dim_2_tag: 'МОДУЛЬ II · БЛИЗОСТЬ И АВТОНОМИЯ',
      dim_2_d: 'Обсуждаем идеальный обычный уикенд вдвоём: совместное проживание или формат LAT (отдельные квартиры при исключительной верности и общем времени).',

      dim_3_t: 'Система ценностей и финансы',
      dim_3_tag: 'МОДУЛЬ III · ЖИЗНЕННЫЕ ОПОРЫ',
      dim_3_d: 'Проясняем принципиальные вопросы: мировоззрение, отношение к вере, взгляд на финансы и имущественную независимость при наличии взрослых детей.',

      dim_4_t: 'Коммуникация и тип привязанности',
      dim_4_tag: 'МОДУЛЬ IV · ЭМОЦИОНАЛЬНАЯ ЗРЕЛОСТЬ',
      dim_4_d: 'Исследуем тип привязанности (тревожный, избегающий, надёжный), реакции на напряжение и способность вести конструктивный диалог.',

      dim_5_t: 'Реальные ожидания и интимная сфера',
      dim_5_tag: 'МОДУЛЬ V · КЛИНИЧЕСКАЯ СЕКСОЛОГИЯ',
      dim_5_d: 'Отделяем реальные потребности от защиты «поиска идеала без изъянов» — и деликатно учитываем темперамент и гармонию в интимной жизни.',

      st_eye: '04 / КАК ПРОХОДИТ РАБОТА',
      st_title: 'Шесть шагов от беседы до <em>встречи</em>.',
      st_sub: 'Нажмите на этап, чтобы узнать, как всё устроено шаг за шагом.',

      s1_t: 'Первичная консультация (Труймясто или онлайн)',
      s1_d: 'Спокойная квалификационная беседа в кабинете или онлайн. Знакомство с вашими целями, оценка готовности к процессу и индивидуальное предложение о сотрудничестве.',
      s2_t: 'Глубинное интервью и психологическое профилирование',
      s2_d: 'Детальная диагностика отношений с психологом-сексологом: 5 модулей беседы о готовности, модели союза, ценностях, коммуникации и интимной сфере.',
      s3_t: 'Индивидуальный профиль отношений',
      s3_d: 'Синтез беседы в точную карту совместимости — отделение реальных основ надёжного союза от поверхностных представлений.',
      s4_t: 'Конфиденциальный, точечный подбор кандидатов',
      s4_d: 'Личный отбор исключительно среди людей, прошедших психологическую верификацию. Без публичных анкет и случайных предложений.',
      s5_t: 'Деликатно организованная встреча в Труймясте',
      s5_d: 'Проведение первого знакомства в камерной, изысканной обстановке Гдыни, Сопота или Гданьска с полным уважением к приватности обеих сторон.',
      s6_t: 'Разбор впечатлений и дальнейшая настройка поиска',
      s6_d: 'Спокойный, предметный разговор после свидания. Ваши впечатления помогают ещё точнее подобрать следующие знакомства.',

      s1_short: 'Первичная консультация',
      s2_short: 'Глубинное интервью и профиль',
      s3_short: 'Индивидуальный профиль',
      s4_short: 'Точечный подбор',
      s5_short: 'Организация встречи',
      s6_short: 'Разбор после встречи',

      inter_quote: '«Хорошие отношения начинаются не со списка идеальных качеств, а с разговора, в котором не нужно притворяться.»',
      inter_loc: 'DOM RELACJI · ГДЫНЯ · СОПОТ · ГДАНЬСК',

      tie_eye: '05 / ФОРМАТЫ РАБОТЫ',
      tie_title: 'Как мы можем <em>работать</em>.',
      tie_sub: 'Мы начинаем с Базового старта и личной беседы. Детали и стоимость дальнейшего сопровождения определяются индивидуально.',

      t1_k: '01 / НА СТАРТЕ',
      t1_n: 'Базовый старт',
      t1_s: 'Первая встреча, спокойное знакомство с услугой и создание вашего конфиденциального профиля в базе.',
      t1_l1: 'Первая личная встреча с психологом в кабинете в Гдыне (ul. Chwarznieńska 136–138) или онлайн',
      t1_l2: 'Подробный рассказ о всём процессе подбора, правилах приватности и ответы на все вопросы',
      t1_l3: 'Разговор о ваших ожиданиях и внесение конфиденциального профиля в закрытую базу',
      t1_l4: 'Совместный выбор дальнейшего формата (Активное сопровождение или VIP) — без давления',
      t1_p: 'Разовая оплата за первую встречу и создание профиля — озвучивается заранее',

      t2_k: '02 / ПОЛУГОДОВАЯ ПРОГРАММА',
      t2_n: 'Активное сопровождение',
      t2_s: 'Полный процесс психологического подбора в течение 6 месяцев.',
      t2_l1: 'Глубинное интервью и индивидуальный профиль отношений',
      t2_l2: '3–5 тщательно подобранных предложений',
      t2_l3: 'Деликатная организация первого контакта и встречи',
      t2_p: 'Индивидуальная стоимость после первой беседы',

      t3_k: '03 / ИНДИВИДУАЛЬНОЕ ВЕДЕНИЕ',
      t3_n: 'VIP Сопровождение',
      t3_s: 'Индивидуальный, приоритетный поиск под ваш запрос.',
      t3_l1: 'Приоритетный подбор и активный, деликатный поиск кандидата за пределами текущей базы',
      t3_l2: 'Подходящие предложения без жёсткого лимита в период программы',
      t3_l3: 'Подготовительные беседы перед свиданиями и разбор после каждой встречи',
      t3_p: 'Индивидуальная стоимость после первой беседы',
      t_cta: 'Уточнить дату',

      ext_title: 'Поддержка образа и <em>встречи</em>',
      ext_kicker: 'ДОПОЛНИТЕЛЬНО',
      ex1_k: 'ОБРАЗ',
      ex1_h: 'Портретная фотосессия',
      ex1_p: 'Естественные, актуальные фотографии в спокойной обстановке — без натянутого позирования.',
      ex2_k: 'СТИЛЬ',
      ex2_h: 'Консультация со стилистом',
      ex2_p: 'Деликатная помощь в подборе гардероба на первые встречи, чтобы чувствовать себя свободно и уверенно.',
      ex3_k: 'КОММУНИКАЦИЯ',
      ex3_h: 'Камерные встречи об отношениях',
      ex3_p: 'Практические занятия в малой группе о личных границах, доверии и спокойном диалоге в начале знакомства.',

      founder_note: 'магистр Люцина Гроховска · Психолог, Клинический сексолог · Гдыня',
      f_eye: '06 / РУКОВОДИТЕЛЬ ПРОЦЕССА',
      f_name: 'магистр Люцина <em>Гроховска</em>',
      f_bio: 'Психолог с 8-летним клиническим опытом, психотравматолог, психотерапевт и клинический сексолог (в процессе сертификации). Консультации проводит лично на польском, немецком и русском языках под постоянной супервизией.',

      cb1_l: 'Психологическая практика',
      cb1_v: 'Психолог · 8 лет клинического опыта',
      cb2_l: 'Близость и интимность',
      cb2_v: 'Клинический сексолог (в процессе сертификации)',
      cb3_l: 'Опыт и отношения',
      cb3_v: 'Психотравматолог · Психотерапевт (в процессе сертификации)',
      cb4_l: 'Стандарты работы',
      cb4_v: 'Постоянная супервизия · PL, DE и RU',

      eth_h: 'Чёткая граница: агентство и кабинет психотерапии',
      eth_p: 'Мы не совмещаем роли: клиенты брачного агентства не проходят одновременно психотерапию у магистра Люцины Гроховской, а действующие пациенты терапевтического кабинета не включаются в базу агентства. Услуга заключается в психологическом подборе пары и не является психотерапией.',

      faq_eye: '07 / ПРИВАТНОСТЬ И ВОПРОСЫ',
      faq_title: 'Ключевые <em>принципы</em>.',
      disc_title: 'Ноль открытых баз',
      disc_body: 'Ваша история, профессия и образ известны исключительно магистру Люцине Гроховской. Внутренние заметки психолога никогда не передаются кандидатам.',

      q1_q: 'Как проходят первая встреча и оплата?',
      q1_a: 'Мы начинаем с Базового старта — первой беседы в кабинете на ul. Chwarznieńska 136–138 в Гдыне или онлайн, знакомства со всеми этапами и создания конфиденциального профиля. Разовую стоимость первой встречи мы сообщаем заранее, а программы «Активное сопровождение» и VIP рассчитываются индивидуально.',
      q2_q: 'Кто имеет доступ к моим данным и фотографиям?',
      q2_a: 'Только магистр Люцина Гроховска. Контакты (фамилия, телефон, адрес) и фото не публикуются в сети. Ограниченное описание и снимки показываются только проверенным кандидатам и исключительно с вашего согласия.',
      q3_q: 'Смогут ли обратиться люди старшего возраста без компьютера?',
      q3_a: 'Да. Не нужно создавать аккаунт или заполнять онлайн-анкету. Достаточно позвонить по номеру +48 664 411 496 (10:00–18:00) и договориться о спокойной встрече за кофе в кабинете в Гдыне.',
      q4_q: 'Чем это отличается от психотерапии?',
      q4_a: 'Цель процесса — точный подбор совместимого партнёра на основе психологии отношений и сексологии, а не лечение. Документация агентства и терапевтического кабинета полностью разделена.',
      q5_q: 'Учитывается ли формат LAT (отдельное проживание)?',
      q5_a: 'Да — в категориях 40+ и 60+ многие ценят верный, близкий союз при сохранении собственного дома и автономии. Этот вопрос всегда уточняется на интервью и в анкете.',

      inv_eye: '08 / КОНТАКТ И ЗАЯВКА',
      inv_title: 'Свяжитесь с нами <em>конфиденциально</em>.',
      inv_sub: 'Позвоните напрямую или выберите удобный способ связи онлайн — мы отвечаем лично в течение 48 часов.',
      dp_label: 'ПРЯМАЯ ТЕЛЕФОННАЯ СВЯЗЬ',
      dp_sub: 'Предпочитаете договориться о встрече без заполнения формы?',
      dp_hours: 'Отвечаю с 10:00 до 18:00',

      tab_quick: 'Быстрый контакт',
      tab_survey: 'Предварительная анкета (3 шага)',

      fn_name: 'Имя и фамилия',
      fn_name_p: 'Ваше имя и фамилия',
      fn_phone: 'Телефон или мессенджер',
      fn_email: 'Электронная почта',
      fn_venue: 'Предпочитаемое место консультации',
      fn_v1: 'Гдыня, ul. Chwarznieńska 136–138 — лично',
      fn_v2: 'Сопот / Гданьск — по согласованию',
      fn_v3: 'Онлайн-консультация (видео)',
      fn_lang: 'Предпочитаемый язык беседы',
      fn_l_pl: 'Польский язык (PL)',
      fn_l_de: 'Немецкий язык (DE)',
      fn_l_ru: 'Русский язык (RU)',
      fn_notes: 'Несколько слов о ваших ожиданиях',
      fn_notes_p: 'Что важно для вас на данном этапе жизни?',
      fn_rodo_pre: 'Я даю согласие на связь по вопросу первичной консультации и ознакомился(лась) с ',
      fn_rodo_link: 'Политикой конфиденциальности',
      inv_val: 'Разовая оплата за Базовый старт сообщается до встречи · Полная конфиденциальность',
      fn_submit: 'Отправить заявку',
      fn_sending: 'Отправка заявки...',
      fn_ok_live: 'Спасибо. Ваша конфиденциальная заявка направлена лично магистру Люцине Гроховской. Мы свяжемся с вами в течение 48 часов.',
      fn_ok_demo: 'Заявка сформирована корректно (демо-режим без подключённого ключа Web3Forms). Вы также можете написать напрямую на адрес: ',

      sv_step_1_lbl: 'Шаг I / III · Основные данные',
      sv_step_2_lbl: 'Шаг II / III · Образ жизни и модель союза',
      sv_step_3_lbl: 'Шаг III / III · Кого вы ищете и согласия',
      sv_name: 'Имя и фамилия',
      sv_age: 'Возраст',
      sv_age_p: 'напр., 48',
      sv_city: 'Город',
      sv_city_p: 'Гдыня / Сопот / Гданьск',
      sv_job: 'Образование / профессия или пенсионный статус',
      sv_job_p: 'напр., высшее, архитектор / пенсия',
      sv_marital: 'Семейное положение',
      sv_m_1: 'Не замужем / Холост',
      sv_m_2: 'В разводе',
      sv_m_3: 'Вдова / Вдовец',
      sv_kids: 'Дети (возраст, живут ли вместе)',
      sv_kids_p: 'напр., нет / взрослый сын, живёт отдельно',
      sv_pkids: 'Отношение к детям партнёра',
      sv_pk_1: 'Открыт(а) / принимаю',
      sv_pk_2: 'Предпочтительно взрослые дети',
      sv_pk_3: 'Предпочтительно без детей',
      sv_habits: 'Вредные привычки (сигареты, алкоголь)',
      sv_h_1: 'Не курю / изредка или совсем нет',
      sv_h_2: 'Курю изредка',
      sv_h_3: 'Курю регулярно',
      sv_pets: 'Отношение к животным',
      sv_p_1: 'Люблю животных / есть питомец',
      sv_p_2: 'Нейтрально',
      sv_p_3: 'Предпочитаю без животных (напр., аллергия)',
      sv_activity: 'Физическая активность и мобильность (важно для 60+)',
      sv_activity_p: 'напр., прогулки, путешествия, полностью мобилен(а)',
      sv_model: 'Предпочитаемая модель отношений',
      sv_mod_1: 'Гибко — решится в процессе',
      sv_mod_2: 'В перспективе совместное проживание',
      sv_mod_3: 'LAT — верность, но отдельные квартиры',
      sv_health: 'Общее состояние здоровья / важные нюансы (необязательно)',
      sv_health_p: 'Необязательно — данные защищены ст. 9 RODO',
      sv_tage: 'Желаемый возраст партнёра',
      sv_tage_p: 'напр., 42–55 лет',
      sv_dist: 'Макс. расстояние / переезд',
      sv_dist_p: 'напр., только Труймясто / до 100 км',
      sv_extra: 'Чего вы больше всего ждёте от отношений?',
      sv_rodo_art9: 'Я даю явное согласие на обработку добровольно указанных данных особых категорий (ст. 9 ч. 2 п. a RODO) исключительно для анализа совместимости и подбора пары.',
      sv_err: 'Пожалуйста, заполните обязательные поля и отметьте согласия.',
      sv_prev: '← Назад',
      sv_next: 'Далее →',
      sv_submit: 'Отправить анкету',

      foot_loc: 'ul. Chwarznieńska 136–138, Гдыня · Труймясто',
      foot_privacy: 'Политика конфиденциальности',
      foot_top: 'Наверх ↑',

      // Polityka prywatności
      pol_back: '← Вернуться на главную страницу',
      pol_eye: 'ПРАВОВОЙ ДОКУМЕНТ · RODO / GDPR',
      pol_h1: 'Политика <em>конфиденциальности</em>.',
      pol_intro: 'Защита персональных данных и полная дискретность являются основой работы Dom Relacji. Ниже представлены прозрачные правила обработки сведений, передаваемых в заявках, предварительных анкетах и в процессе подбора пары.',
      pol_1_h: '1. Администратор персональных данных',
      pol_1_p: 'Администратором ваших персональных данных является магистр Люцина Гроховска — Психолого-психотерапевтический кабинет, ul. Chwarznieńska 136–138, 81-602 Gdynia. Контакт по вопросам защиты данных: euro169@wp.pl, тел. +48 664 411 496.',
      pol_2_h: '2. Цели и правовые основания обработки',
      pol_2_p: 'Ваши персональные данные обрабатываются исключительно в следующих целях:',
      pol_2_l1: 'заключения и исполнения договора на услуги подбора пары и консультационного сопровождения (ст. 6 ч. 1 п. b RODO);',
      pol_2_l2: 'оценки совместимости на основе данных особых категорий (здоровье/мобильность, мировоззрение, убеждения, интимная сфера) — только с вашего явного согласия (ст. 9 ч. 2 п. a RODO);',
      pol_2_l3: 'выполнения обязанностей Администратора, предусмотренных законом, например налоговых и бухгалтерских (ст. 6 ч. 1 п. c RODO).',
      pol_3_h: '3. Получатели данных и защита изображений',
      pol_3_p: 'Данные могут передаваться исключительно подрядчикам, поддерживающим работу Администратора (бухгалтерия, хостинг, защищённая почта) по договорам поручения, а также — в строго ограниченном объёме (без контактных данных) — проверенным кандидатам исключительно с вашего согласия. Никакие данные и фото не публикуются в сети.',
      pol_4_h: '4. Разделение документации и минимизация данных',
      pol_4_p: 'Документация брачного агентства полностью отделена от медицинской и психологической документации терапевтического кабинета. Внутренняя «Заметка психолога» никогда не передаётся кандидатам и охраняется профессиональной тайной.',
      pol_5_h: '5. Срок хранения и ваши права',
      pol_5_p: 'Данные на основании согласия хранятся до его отзыва или завершения договора, а затем лишь в сроки, требуемые законом (например, налоговым). Вы имеете право на доступ, исправление, удаление, ограничение обработки, перенос данных, отзыв согласия в любой момент и жалобу в UODO.',
      pol_6_h: '6. Добровольность данных и технические файлы',
      pol_6_p: 'Предоставление данных добровольно, но необходимо для проведения интервью и оказания услуг подбора. Сайт не использует рекламные cookie и трекинг; localStorage служит лишь для запоминания языка (PL / DE / RU).'
    }
  };

  var lang = 'pl';
  var activeDim = 0;
  var activeStage = 0;
  var surveyStep = 0;
  var romans = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  /* Apply feature flags cleanly */
  if (!CONFIG.surveyEnabled) document.body.classList.add('no-survey');

  function detectInitialLang() {
    try {
      var match = window.location.search.match(/[?&]lang=(pl|de|ru)/i);
      if (match) return match[1].toLowerCase();
      var saved = window.localStorage.getItem('dom_relacji_lang');
      if (saved === 'pl' || saved === 'de' || saved === 'ru') return saved;
    } catch (e) {}
    return 'pl';
  }

  function saveLang(next) {
    try {
      window.localStorage.setItem('dom_relacji_lang', next);
    } catch (e) {}
  }

  function renderDim() {
    var tagEl = document.getElementById('dimTag');
    var titleEl = document.getElementById('dimTitle');
    var descEl = document.getElementById('dimDesc');
    if (!tagEl || !titleEl || !descEl) return;
    var n = activeDim + 1;
    tagEl.textContent = TRANSLATIONS[lang]['dim_' + n + '_tag'];
    titleEl.textContent = TRANSLATIONS[lang]['dim_' + n + '_t'];
    descEl.textContent = TRANSLATIONS[lang]['dim_' + n + '_d'];
    document.querySelectorAll('.dim-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-dim'), 10) === activeDim);
    });
  }

  function renderStage() {
    var numEl = document.getElementById('dossierNum');
    var titleEl = document.getElementById('dossierTitle');
    var descEl = document.getElementById('dossierDesc');
    if (!numEl || !titleEl || !descEl) return;
    var n = activeStage + 1;
    numEl.textContent = romans[activeStage];
    titleEl.textContent = TRANSLATIONS[lang]['s' + n + '_t'];
    descEl.textContent = TRANSLATIONS[lang]['s' + n + '_d'];
    document.querySelectorAll('.roman-btn').forEach(function (btn) {
      var isOn = parseInt(btn.getAttribute('data-stage'), 10) === activeStage;
      btn.classList.toggle('is-active', isOn);
      btn.setAttribute('aria-selected', isOn ? 'true' : 'false');
    });
    document.querySelectorAll('.mini-stage').forEach(function (btn) {
      btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-stage'), 10) === activeStage);
    });
  }

  function renderSurveyStep() {
    var steps = document.querySelectorAll('.survey-step');
    if (!steps.length) return;
    steps.forEach(function (st, idx) {
      st.classList.toggle('is-active', idx === surveyStep);
    });
    var fill = document.getElementById('surveyBarFill');
    var pct = document.getElementById('surveyPct');
    var lbl = document.getElementById('surveyStepLabel');
    var prevBtn = document.getElementById('svPrevBtn');
    var nextBtn = document.getElementById('svNextBtn');
    var submitBtn = document.getElementById('svSubmitBtn');
    var err = document.getElementById('surveyErr');

    var p = [33, 66, 100][surveyStep];
    if (fill) fill.style.width = p + '%';
    if (pct) pct.textContent = p + '%';
    if (lbl) lbl.textContent = TRANSLATIONS[lang]['sv_step_' + (surveyStep + 1) + '_lbl'];
    if (prevBtn) prevBtn.style.visibility = surveyStep === 0 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.display = surveyStep < 2 ? 'inline-flex' : 'none';
    if (submitBtn) submitBtn.style.display = surveyStep === 2 ? 'inline-flex' : 'none';
    if (err) err.classList.remove('is-show');
  }

  function applyLang(next) {
    lang = (next === 'ru' || next === 'de') ? next : 'pl';
    saveLang(lang);
    document.documentElement.lang = lang;
    var isPrivacy = document.body.getAttribute('data-page') === 'privacy';
    document.title = isPrivacy ? TRANSLATIONS[lang].privacy_page_title : TRANSLATIONS[lang].page_title;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (TRANSLATIONS[lang][k] !== undefined) {
        el.innerHTML = TRANSLATIONS[lang][k];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder');
      if (TRANSLATIONS[lang][k] !== undefined) {
        el.setAttribute('placeholder', TRANSLATIONS[lang][k]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    renderDim();
    renderStage();
    renderSurveyStep();
  }

  /* Language buttons */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  /* Fast Preloader Dismissal */
  var preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('is-done');
      }, 420);
    });
    setTimeout(function () {
      preloader.classList.add('is-done');
    }, 1500);
  }

  /* Mobile Drawer Menu */
  var menuBtn = document.getElementById('menuToggle');
  var drawer = document.getElementById('mobileDrawer');
  function closeDrawer() {
    if (!menuBtn || !drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* 5-Module Methodology Tabs */
  document.querySelectorAll('.dim-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeDim = parseInt(btn.getAttribute('data-dim'), 10);
      renderDim();
    });
  });

  /* 6-Stage Roman Dossier */
  document.querySelectorAll('[data-stage]').forEach(function (el) {
    el.addEventListener('click', function () {
      activeStage = parseInt(el.getAttribute('data-stage'), 10);
      renderStage();
    });
  });
  var romanTabs = document.getElementById('romanTabs');
  if (romanTabs) {
    romanTabs.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        activeStage = (activeStage + 1) % 6;
        renderStage();
      } else if (e.key === 'ArrowLeft') {
        activeStage = (activeStage + 5) % 6;
        renderStage();
      }
    });
  }

  /* FAQ Accordion */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* Dual-Mode Form Switcher */
  document.querySelectorAll('.mode-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mode = tab.getAttribute('data-mode');
      document.querySelectorAll('.mode-tab').forEach(function (t) {
        var isOn = t.getAttribute('data-mode') === mode;
        t.classList.toggle('is-active', isOn);
        t.setAttribute('aria-selected', isOn ? 'true' : 'false');
      });
      var pq = document.getElementById('panelQuick');
      var ps = document.getElementById('panelSurvey');
      if (pq) pq.classList.toggle('is-active', mode === 'quick');
      if (ps) ps.classList.toggle('is-active', mode === 'survey');
    });
  });

  /* Helper: send payload via Web3Forms or mailto fallback */
  function sendInquiry(payload, subject, mailBody, statusBox, btn, defaultBtnKey, resetForm) {
    if (CONFIG.web3formsKey) {
      btn.disabled = true;
      btn.textContent = TRANSLATIONS[lang].fn_sending;
      var xhr = new XMLHttpRequest();
      xhr.open('POST', 'https://api.web3forms.com/submit', true);
      xhr.setRequestHeader('Content-Type', 'application/json');
      xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
          btn.disabled = false;
          btn.textContent = TRANSLATIONS[lang][defaultBtnKey];
          if (xhr.status >= 200 && xhr.status < 300) {
            statusBox.textContent = TRANSLATIONS[lang].fn_ok_live;
            statusBox.classList.add('is-show');
            if (resetForm) resetForm();
          } else {
            statusBox.innerHTML = TRANSLATIONS[lang].fn_ok_demo + '<a href="mailto:' + CONFIG.contactEmail + '">' + CONFIG.contactEmail + '</a>';
            statusBox.classList.add('is-show');
          }
        }
      };
      payload.access_key = CONFIG.web3formsKey;
      payload.subject = subject;
      xhr.send(JSON.stringify(payload));
    } else {
      statusBox.innerHTML = TRANSLATIONS[lang].fn_ok_demo +
        '<a href="mailto:' + CONFIG.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(mailBody) + '">' +
        CONFIG.contactEmail + '</a>';
      statusBox.classList.add('is-show');
    }
  }

  /* Quick Contact Form */
  var form = document.getElementById('noirForm');
  var statusBox = document.getElementById('noirStatus');
  var submitBtn = document.getElementById('noirSubmitBtn');
  if (form && statusBox && submitBtn) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = document.getElementById('nBot');
      if (hp && hp.value) return;

      var name = document.getElementById('nName').value.trim();
      var phone = document.getElementById('nPhone').value.trim();
      var email = document.getElementById('nEmail').value.trim();
      var venue = document.getElementById('nVenue').value;
      var prefLang = document.getElementById('nPrefLang').value;
      var notes = document.getElementById('nNotes').value.trim();

      var mailBody =
        'Tryb: Szybki kontakt\n' +
        'Imię / Name / Имя: ' + name + '\n' +
        'Telefon / Телефон: ' + phone + '\n' +
        'E-mail: ' + email + '\n' +
        'Miejsce / Ort / Формат: ' + venue + '\n' +
        'Język / Sprache / Язык: ' + prefLang + '\n\n' + notes;

      sendInquiry(
        { from_name: name, email: email, phone: phone, venue: venue, preferred_language: prefLang, message: notes },
        'DOM RELACJI — Szybkie zgłoszenie (' + prefLang.toUpperCase() + ')',
        mailBody,
        statusBox,
        submitBtn,
        'fn_submit',
        function () { form.reset(); }
      );
    });
  }

  /* 3-Step Survey Wizard */
  var sForm = document.getElementById('surveyForm');
  var sPrev = document.getElementById('svPrevBtn');
  var sNext = document.getElementById('svNextBtn');
  var sSubmit = document.getElementById('svSubmitBtn');
  var sErr = document.getElementById('surveyErr');
  var sStatus = document.getElementById('surveyStatus');

  function validateStep(stepIndex) {
    var stepEl = document.querySelector('.survey-step[data-step="' + stepIndex + '"]');
    if (!stepEl) return true;
    var controls = stepEl.querySelectorAll('input, select, textarea');
    for (var i = 0; i < controls.length; i++) {
      if (!controls[i].checkValidity()) {
        if (sErr) sErr.classList.add('is-show');
        controls[i].focus();
        return false;
      }
    }
    if (sErr) sErr.classList.remove('is-show');
    return true;
  }

  if (sPrev) {
    sPrev.addEventListener('click', function () {
      if (surveyStep > 0) {
        surveyStep -= 1;
        renderSurveyStep();
      }
    });
  }
  if (sNext) {
    sNext.addEventListener('click', function () {
      if (validateStep(surveyStep) && surveyStep < 2) {
        surveyStep += 1;
        renderSurveyStep();
      }
    });
  }
  if (sForm && sStatus && sSubmit) {
    sForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = document.getElementById('sBot');
      if (hp && hp.value) return;
      if (!validateStep(2)) return;

      var data = {
        from_name: document.getElementById('svName').value.trim(),
        age: document.getElementById('svAge').value.trim(),
        city: document.getElementById('svCity').value.trim(),
        job_or_retired: document.getElementById('svJob').value.trim(),
        marital_status: document.getElementById('svMarital').value,
        children: document.getElementById('svKids').value.trim(),
        partner_children: document.getElementById('svPartnerKids').value,
        habits: document.getElementById('svHabits').value,
        pets: document.getElementById('svPets').value,
        activity_mobility: document.getElementById('svActivity').value.trim(),
        relationship_model: document.getElementById('svModel').value,
        health_notes: document.getElementById('svHealth').value.trim(),
        target_age: document.getElementById('svTargetAge').value.trim(),
        max_distance: document.getElementById('svDistance').value.trim(),
        phone: document.getElementById('svPhone').value.trim(),
        email: document.getElementById('svEmail').value.trim(),
        preferred_language: document.getElementById('svLang').value,
        message: document.getElementById('svExtra').value.trim(),
        consent_contact: 'TAK',
        consent_art9_rodo: 'TAK'
      };

      var mailBody = Object.keys(data).map(function (k) {
        return k + ': ' + data[k];
      }).join('\n');

      sendInquiry(
        data,
        'DOM RELACJI — Ankieta wstępna (' + data.preferred_language.toUpperCase() + ')',
        mailBody,
        sStatus,
        sSubmit,
        'sv_submit',
        function () {
          sForm.reset();
          surveyStep = 0;
          renderSurveyStep();
        }
      );
    });
  }

  /* Scroll Progress Rail + Sticky Header */
  var rail = document.getElementById('scrollRail');
  var hdr = document.getElementById('siteHeader');
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (rail) rail.style.transform = 'scaleX(' + p + ')';
    if (hdr) hdr.classList.toggle('is-scrolled', y > 36);
  }, { passive: true });

  /* Scroll Reveal */
  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) {
      revObs.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-in');
    });
  }

  /* Cursor-Tracked Spotlight Cards */
  document.querySelectorAll('.spot-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* Lerped Desktop Cursor Halo + Magnetic Buttons */
  var halo = document.getElementById('cursorHalo');
  if (halo && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var targetX = -120;
    var targetY = -120;
    var currX = -120;
    var currY = -120;
    var rafRunning = false;

    function tickHalo() {
      currX += (targetX - currX) * 0.22;
      currY += (targetY - currY) * 0.22;
      halo.style.transform = 'translate3d(' + currX + 'px,' + currY + 'px,0) translate(-50%, -50%)';
      if (Math.abs(targetX - currX) > 0.2 || Math.abs(targetY - currY) > 0.2) {
        requestAnimationFrame(tickHalo);
      } else {
        rafRunning = false;
      }
    }

    window.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      halo.classList.add('is-visible');
      if (!rafRunning) {
        rafRunning = true;
        requestAnimationFrame(tickHalo);
      }
    }, { passive: true });

    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('mouseenter', function () { halo.classList.add('is-hover'); });
      el.addEventListener('mouseleave', function () { halo.classList.remove('is-hover'); });
    });
  }

  document.querySelectorAll('.magnetic').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var r = btn.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) * 0.16;
      var y = (e.clientY - r.top - r.height / 2) * 0.16;
      btn.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.transform = 'translate3d(0,0,0)';
    });
  });

  /* Init language & wizard */
  applyLang(detectInitialLang());
})();
