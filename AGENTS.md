# AGENTS.md – fsr-wiwi-halle.de

Hinweise für Coding-Agents (und Menschen), die an dieser Website arbeiten.
Der wichtigste Teil ist das **Design-System** weiter unten. Die Referenz dafür
ist `/erstiwoche`; Startseite, Kalender, Anmeldung, Kontakt, Mitglieder
und Footer folgen ihm bereits.

## Projekt

- Next.js 15 (App Router), React 19, Tailwind 3, shadcn/ui (`components/ui`),
  Icons aus `lucide-react`, Animationen mit `motion` über die Bausteine in
  `components/motion` (siehe „Bewegung“). Paketmanager ist **bun**.
- `bun dev` startet lokal, `bun run build` baut. Prüfen vor jedem Commit:
  `npx tsc --noEmit -p .` und `bun run lint`.
- Events kommen aus dem CMS (`CMS_ENDPOINT`, `CMS_TOKEN`) über
  `app/_actions/event.ts` (nur Server); der Typ `EventItem` steht in `app/types.d.ts`.
  Der Client lädt Termine nur über `app/_actions/events-page.ts` nach.
- Server Actions sind öffentlich aufrufbar: Eingaben dort mit zod prüfen und
  die Captcha-Lösung mit `verifyCaptcha` (`lib/captcha.ts`). `GenericForm`
  reicht sie als zweites Argument an `onCreate` weiter.
- Sprache der Seite und der Code-Kommentare: Deutsch. Kommentare knapp und nur,
  wo sie etwas erklären, das der Code nicht sagt.
- Daten der Ersti-Woche (Tag, Start, Guide, Sponsoren, `ERSTI_PAGE`,
  `ERSTI_PROGRAM` = `/erstiwoche#lineup`) zentral in `lib/ersti.ts`;
  Legislaturen in `lib/data.ts` (`/mitglieder` leitet auf die neueste weiter).
- Navigation und Footer-Links stehen in `lib/siteConfig.ts` bzw.
  `components/Footer.tsx`. Links aufs Ersti-Programm immer über die Konstanten.
- Sitemap und robots.txt erzeugt Next selbst aus `app/sitemap.ts` und
  `app/robots.ts` (Termine kommen aus dem CMS). Neue öffentliche Seiten dort
  in `STATIC_PAGES` eintragen.
- Metadaten jeder Seite über `pageMetadata` (`lib/metadata.ts`): setzt Titel,
  Beschreibung, canonical und die Vorschau (Open Graph, Twitter). Nie einen
  canonical im Layout setzen – den erben sonst alle Seiten.
- Unbekannte Inhalte (z. B. Termine) mit `notFound()` beantworten, nicht mit
  einer normalen Seite – sonst liefert der Server Status 200.
- Ordner und Route-Gruppen nur mit ASCII benennen (`(ueber-uns)`, nicht
  `(Über uns)`): Umlaute und Leerzeichen landen in den Chunk-URLs.
- Seitenspezifische Teile liegen neben der Seite (z. B. `erstiwoche/lineup.tsx`),
  alles Wiederverwendbare in `components/` und `lib/`. Ungenutzten Code löschen
  statt auskommentieren.

### Zeit und Termine

- Immer Berliner Zeit über `lib/berlin.ts` (`formatBerlin`, `timeRange`,
  `berlinDateKey`, `getWeekDays`). Nie `getHours()` oder `format()` ohne Zeitzone.
- `useNow()` (`lib/use-now.ts`) liefert die Zeit erst nach dem Mount (kein
  Hydration-Mismatch). Zum Testen `?now=2026-10-06T14:20` an die URL hängen.
- Anmeldestatus, Plätze und Losverfahren nur über `lib/events.ts`
  (`seatsLabel`, `isFull`, `isLottery`, `canRegister`, `lotteryText`, …).
  Keine eigenen Status-Texte bauen.

---

## Design-System „Festival-Poster“

### Heuristiken

1. **Eine laute Fläche pro Seite.** Oben ein Hero über die volle Breite
   (Bordeaux oder Foto), darunter ruhig: weißer Grund, Karten, viel Luft.
   Höchstens ein weiteres kräftiges Band (Bordeaux-Karte oder `zinc-950`).
2. **Typografie trägt das Design.** `font-black`, enge Laufweite, große
   Versalien. Ein Wort pro Hero darf als Outline-Schrift stehen
   (z. B. „Ersti **Woche**“, „Legislatur **2026**“). Keine Verläufe auf Text.
3. **Jede Sektion startet gleich:** Eyebrow + h2 über `SectionHeading`.
   Eine `h1` pro Seite, und die sitzt im Hero.
4. **Bordeaux ist Fläche oder Akzent, nie beides gleichzeitig.** Flächen
   `bg-fsr-deep text-white`; Akzente `text-fsr`, `bg-fsr/10`, `border-fsr/40`.
   Keine weiteren Buntfarben; Rot (`destructive`) nur für „Ausgebucht“.
5. **Rundungen staffeln:** Bänder `rounded-[2rem]`, Karten `rounded-3xl`,
   Elemente in Karten `rounded-2xl`, Status/Filter/Chips `rounded-full`.
6. **Links statt Modals.** Ein Klick auf einen Termin führt immer zu
   `/kalender/[slug]` (`eventHref`). Inhalte nie in Dialogen verstecken.
7. **Status spricht Klartext und ist überall gleich:** „Anmeldung nötig ·
   12 Plätze frei“, „Anmeldung nötig – es wird gelost“, „Losverfahren“,
   „Ausgebucht“, „Läuft gerade“, „Vorbei“ – über `EventStatus` bzw. `seatsLabel`.
8. **Zeit sichtbar machen.** Heute ist vorausgewählt, „Jetzt“ markiert,
   Vergangenes abgeblendet (`opacity-55`) oder eingeklappt; Countdown nur vor
   dem Ereignis, danach Status.
9. **Mobil zuerst.** Eine Spalte, Buttons gestapelt (`flex-col sm:flex-row`),
   Tap-Ziele ≥ 40 px, kein horizontales Scrollen (Ausnahme: Laufband).
   Sticky-Leisten sitzen bei `top-[72px]` unter der Navbar.
10. **Saisonales bleibt dezent.** Die Startseite bleibt allgemein; die
    Ersti-Woche erscheint dort nur als `ErstiTeaser`, nie als eigener Hero.
11. **Nur echte Inhalte.** Keine erfundenen Fakten, Zahlen oder Zitate;
    Texte aus dem CMS oder bestehenden Seiten übernehmen.
12. **Barrierefrei.** Fokus immer sichtbar (`focus-visible:ring-2
    focus-visible:ring-fsr`, auf Dunkel `ring-white`), Deko mit `aria-hidden`,
    Alt-Texte für Inhaltsbilder, `prefers-reduced-motion` respektieren
    (`MotionProvider` im Layout, `motion-reduce:animate-none` für CSS).
13. **Keine fremden Server ohne Zustimmung.** Karten und Instagram nur über
    `IframeConsent`; statt fremder Bilder Lucide-Icons oder Dateien in `public/`.

### Farben

| Token | Klassen | Wofür |
|---|---|---|
| Bordeaux tief | `bg-fsr-deep`, `text-fsr-deep` | Heros, primäre Buttons auf Hell, Datums-Kacheln, aktive Tabs, Avatare. Theme-unabhängig. |
| Bordeaux Akzent | `text-fsr`, `bg-fsr/10`, `border-fsr/40`, `ring-fsr` | Eyebrows, Icons, Tönungen, Hover-Rahmen. Im Dark Mode heller. |
| Bordeaux hell | `text-fsr-foreground` | Akzent auf dunklen Flächen (Eyebrow im `zinc-950`-Band). |
| Dunkel | `bg-zinc-950 text-white` | Meta-Bänder (Sitzung), Footer, Laufband (`bg-foreground`). |
| Text | `text-foreground`, `text-muted-foreground` | Fließtext, Sekundäres. Auf Dunkel `text-white/85`, `/70`, `/60`. |

### Typografie

| Rolle | Klassen |
|---|---|
| Poster-Hero `h1` | `text-[clamp(3.6rem,14vw,9rem)] font-black uppercase leading-[0.85] tracking-tighter` |
| `PageHero` `h1` | normal `text-[clamp(2.4rem,7vw,4.75rem)] font-black leading-[0.95] tracking-tight`, mit `poster` `text-[clamp(3rem,10vw,6.5rem)] uppercase` |
| Sektion `h2` | `text-4xl font-black tracking-tight md:text-5xl` (über `SectionHeading`) |
| Box-Titel | `text-2xl font-black tracking-tight` |
| Karten-Titel | `text-lg font-bold leading-tight` |
| Eyebrow | `text-sm font-bold uppercase tracking-widest text-fsr` (Fakten-Labels `text-xs`) |
| Poster-Liste | `text-3xl font-black uppercase sm:text-5xl` mit Outline-Nummer |
| Outline | `text-transparent [-webkit-text-stroke:2px_white]`; auf Hell `[-webkit-text-stroke:1.5px_hsl(var(--fsr1))]` |
| Zahlen, Uhrzeiten | `tabular-nums` |

### Layout

- Seiteninhalt in `<div className="flex flex-col gap-16 md:gap-24">`.
  Breite (`max-w-6xl px-4`) kommt aus `app/layout.tsx`.
- Volle Breite nur über `FullBleed` (bzw. die Heros). Als erstes Element
  gleicht es das `pt-8` von `<main>` aus.
- Kartenraster: `grid gap-3` oder `gap-4`, `sm:grid-cols-2 lg:grid-cols-3`.
- Inhalt + Seitenleiste: `md:grid-cols-[1fr_20rem]`, Leiste
  `md:sticky md:top-24 md:self-start`.
- Intro + Liste: `md:grid-cols-[2fr_3fr]`.
- Unvollständige letzte Reihe mittig: `flex flex-wrap justify-center` mit
  festen Breiten statt Grid (siehe `SponsorStrip`, 5 pro Reihe, mobil 3).

### Bausteine

| Komponente | Datei | Einsatz |
|---|---|---|
| `FullBleed` | `components/full-bleed.tsx` | Abschnitt über die volle Fensterbreite |
| `HomeHero` | `components/home-hero.tsx` | Startseite: Campus-Foto, „Willkommen“, optional `ErstiTeaser` |
| `ErstiHero` | `components/ersti/ersti-hero.tsx` | Kampagnen-Hero der Ersti-Woche mit Laufband |
| `Lineup`, `NowCard`, `FaqSection` | `app/(lang)/(Erstiwoche)/erstiwoche/*.tsx` | Programm mit Tagesleiste, „Jetzt / Als Nächstes“, FAQ der Ersti-Woche |
| `ErstiTeaser` | `components/ersti/ersti-teaser.tsx` | Kleiner Hinweis mit Live-Status, verlinkt aufs Programm |
| `PageHero`, `HeroLead` | `components/page-hero.tsx` | Kopf jeder Unterseite (Eyebrow, `h1`, optional Zurück-Link), mit gestaffeltem Einstieg |
| `HeroDeco` | `components/hero-deco.tsx` | Verläufe + Outline-Logo (mit Parallax) für Bordeaux-Flächen |
| `Prose` | `components/prose.tsx` | Langer Fließtext (Impressum, Datenschutz, Ordnungen) mit nackten `h2`/`ul`/`a` |
| `SectionHeading`, `Eyebrow` | `components/section-heading.tsx` | Einstieg jeder Sektion |
| `PosterList` | `components/poster-list.tsx` | 3–5 Begriffe mit großer Schrift und Nummer |
| `MeetingCard` | `components/meeting-card.tsx` | Dunkles Band zur öffentlichen Sitzung |
| `BufakBanner` | `components/bufak-banner.tsx` | Getöntes Band auf der Startseite: BuFaK 2027 in Halle, verlinkt auf `BUFAK_URL` |
| `EventHeader`, `EventNotFound` | `components/events/event-header.tsx` | `PageHero` für Termine mit Status-Chips |
| `SignupCard` | `components/events/signup-card.tsx` | Termin mit Platz-Balken und Anmelde-Button |
| `EventStatus`, `LotteryNote` | `components/events/event-status.tsx` | Status-Badges, Hinweis zum Losverfahren |
| `EventFacts`, `EventActions` | `components/events/event-*.tsx` | „Auf einen Blick“ und Buttons in der Seitenleiste |
| `EventMarkdown` | `components/events/event-markdown.tsx` | Beschreibungen aus dem CMS (Markdown, ohne HTML) |
| `SponsorStrip` | `components/ersti/sponsor-strip.tsx` | Logo-Raster, weiße Logos auf dunkler Kachel (`onDark`) |
| `GenericForm` | `components/forms/generic-form.tsx` | Jedes Formular: Karte, Lade-Spinner, Ergebnis statt Formular, „Erneut versuchen“ mit erhaltenen Eingaben |
| `ResultState` | `components/result-state.tsx` | Erfolg/Fehler nach einer Aktion: gezeichnetes Icon, Text, optionale Schritte und Buttons |
| `SignupSuccess` | `components/events/signup-result.tsx` | Erfolgsansicht nach einer Anmeldung (Schritte bis zur E-Mail-Bestätigung) |

Vor neuen Komponenten prüfen, ob es einen Baustein schon gibt. Wiederholt sich
ein Muster ein drittes Mal, wird es ein Baustein.

### Muster

- **Karte:** `rounded-3xl border bg-card p-5` (oder `p-6 sm:p-8` für Formulare).
  Getönter Kopf `bg-fsr/10 p-5`, Datums-Kachel
  `size-16 rounded-2xl bg-fsr-deep text-white` mit Wochentag + Tag.
- **Link-Kachel:** Icon in `size-11 rounded-2xl bg-fsr/10 text-fsr`, oben rechts
  `ArrowUpRight`, Hover `hover:border-fsr/40 hover:shadow-md`.
- **Buttons:** auf Hell primär `bg-fsr-deep text-white hover:bg-fsr-deep/90`,
  sekundär `variant="outline"`. Auf Bordeaux/Dunkel primär `bg-white text-fsr-deep`
  (bzw. `text-zinc-950`), sekundär `border-white/40 bg-transparent text-white hover:bg-white/10`.
  Höchstens zwei nebeneinander.
- **Chips auf Dunkel:** `rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/25`;
  aktiv `bg-white text-fsr-deep`.
- **Fakten:** `dl` mit `divide-y`; `dt` als kleine Eyebrow, `dd` `font-medium`.
  Auf Dunkel als Poster-Fakten (`MeetingCard`).
- **Hero-Deko:** immer `HeroDeco` (zwei radiale Verläufe plus `logo_outline.png`
  mit `invert opacity-[0.07]`, `aria-hidden`), nicht nachbauen.
- **Leerer Zustand:** `rounded-3xl border border-dashed p-10 text-center text-muted-foreground`
  mit einem Link, wie es weitergeht.
- **Formulare und Ergebnisse:** nie nur ein Toast oder eine leere Seite. Erfolg zeigt,
  was als Nächstes passiert (Schritte, z. B. „E-Mail bestätigen“) und bietet einen
  sinnvollen nächsten Klick; Fehler zeigen die Meldung des Servers und „Erneut versuchen“.
- **Lange Wörter in Postern:** Versalien trennt der Browser nicht zuverlässig – lange
  Wörter mit `&shy;` vorbereiten (z. B. `Fachschafts&shy;rat`).

### Bewegung

Subtil, aber mit Charakter: Inhalte gleiten herein, wenn man sie erreicht, aktive
Markierungen wandern mit, Deko bewegt sich langsamer als die Seite. Nie dauerhaft
wackeln, nie länger als eine knappe Sekunde.

**Seiten benutzen kein `motion` direkt**, sondern die Bausteine aus
`@/components/motion`. Fehlt einer für den Use Case, wird er dort angelegt (mit den
Kurven und Dauern aus `presets.ts`) und hier eingetragen – nicht in der Seite gebaut.
Ausnahme sind einmalige Spezialfälle mit eigenem Baustein (z. B. `ResultState`).

| Baustein | Einsatz |
|---|---|
| `Enter` | Einstieg ganz oben (Heros) per CSS, gestaffelt über `step`; `variant="rise"` für die Poster-`h1`, `"pop"` für Sticker. Läuft auch vor der Hydration. |
| `Reveal` | Einzelnes Element (Karte, Band, Text, Embed) gleitet beim Hineinscrollen ein. `variant`: `up`, `fade`, `scale` (Karten/Bänder), `left`, `right` (Seitenleisten). |
| `Stagger` + `StaggerItem` | Raster und Listen erscheinen nacheinander. `as` setzt das Tag (`ul`/`li`, `ol`, `aside` …), Grid-Klassen wie `col-span-2` gehören auf das `StaggerItem`. |
| `Swap` | Inhalt tauschen bei Zustandswechsel (Formular → Ergebnis, Tageswechsel, Platzhalter → Inhalt); `direction` −1/1 für seitliche Wechsel. |
| `Appear` | Bedingte Elemente nach Nutzeraktion: `drop` (Dropdown), `sheet` (Vollbild-Menü), `pop` (kleine Buttons), `fade`. |
| `Collapse` | Auf- und Zuklappen in der Höhe (vergangene Termine, neue Formularzeilen). |
| `ActivePill` | Hintergrund des aktiven Tabs/Links, der zum neuen Eintrag gleitet (`layoutId`); Elternelement `relative isolate`. |
| `ProgressBar` | Balken, der sich beim Erscheinen füllt (Plätze, Live-Fortschritt). |
| `Parallax` | Deko oder Hero-Foto, das langsamer scrollt (nur oben auf der Seite). |

Regeln:

- `SectionHeading`, `PosterList`, `MeetingCard`, `SponsorStrip`, `SignupCard` und die
  Heros sind schon animiert – nicht zusätzlich in `Reveal` packen.
- **Nichts darf ohne JS unsichtbar bleiben.** Vom Server Gerendertes startet sichtbar;
  `Reveal`/`Stagger` verstecken nur, was beim Laden unter dem Fenster liegt
  (`useReveal`). `trigger="mount"` nur für Inhalte, die erst im Browser entstehen
  (Menü, „Jetzt“-Karte). Heros nur mit `Enter` (CSS), nie mit `initial` von motion.
- Hover bleibt Tailwind: `transition` + kleine Verschiebung/Drehung
  (`group-hover:translate-x-0.5`, `group-hover:-rotate-6`), bei Transforms über
  300 ms mit `motion-reduce:transition-none`.
- Puls (`animate-ping`) nur für „läuft gerade“, „Jetzt“ und den aktuellen Schritt.
- `MotionProvider` (`reducedMotion="user"`) im Layout schaltet Transforms bei
  „Bewegung reduzieren“ ab; die Hooks blenden dann gar nicht erst aus.

### Texte

- Ersti-Inhalte sprechen die Gruppe an („ihr/euch“), Formulare und
  Einzelaktionen die Person („du“).
- Kurz und aktiv. Gedankenstrich „–“ für Einschübe, Mittelpunkt „·“ als Trenner
  in Meta-Zeilen („Dienstag, 06.10. · 15:00–18:00 Uhr“).
- Uhrzeiten mit `timeRange` (Mitternacht als „24:00“), Datum „Dienstag, 06.10.2026“.
- Buttons sagen, was passiert: „Jetzt anmelden“, „Zur Verlosung anmelden“,
  „In meinen Kalender“, „Alle Termine in den Kalender“.
- Umami-Events: `data-umami-event="<Aktion>-<Quelle>-<slug>"`, z. B.
  `Signup-ERSTI-unilympics`.

### Checkliste

- [ ] `npx tsc --noEmit -p .` und `bun run lint` sind sauber.
- [ ] Bei 390 px und 1200 px angesehen, Dark Mode kurz geprüft.
- [ ] Neue Seite: `PageHero` + `SectionHeading` + Seiten-Wrapper.
- [ ] Neue Seite: `pageMetadata` mit eigenem `path`, öffentlich in `STATIC_PAGES`.
- [ ] Animationen nur über `@/components/motion`; Karten-Raster mit `Stagger`, Einzelnes mit `Reveal`.
- [ ] Termine verlinken auf `/kalender/[slug]`, Status-Texte aus `lib/events.ts`.
- [ ] Keine neuen externen Bilder/Skripte ohne `IframeConsent`.
