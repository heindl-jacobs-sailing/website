import { defineCollection, z } from 'astro:content';

// Stationen der Seite „Unser Weg“.
// Foto nachtragen: Datei nach public/images/weg/ legen und hier image + imageAlt setzen.
// Ohne image erscheint automatisch eine gestaltete Karte mit „sign“.
const timeline = defineCollection({
  type: 'content',
  schema: z.object({
    date: z.string(), // Anzeige-Text, z.B. "Oktober 2025"
    chapter: z.number(), // 1 bis 3, Überschriften stehen in src/pages/unser-weg/index.astro
    order: z.number(), // aufsteigend, größere Zahl = weiter in der Zukunft
    title: z.string(),
    sign: z.string(), // Kurzwort in Neon: auf dem Foto als Schild, ohne Foto groß auf der Karte
    signNote: z.string().optional(),
    image: z.string().optional(), // Pfad unter /public/
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(), // Bildzeile, auch für "Foto: ..."
    imagePosition: z.string().optional(), // Bildausschnitt, z.B. "center 30%"
    report: z.string().optional(), // urlSlug des Berichts; erscheint erst, wenn es ihn gibt
    reportLabel: z.string().default('Zum Bericht'),
    report2: z.string().optional(),
    report2Label: z.string().default('Zum Bericht'),
    also: z
      .array(z.object({ date: z.string(), text: z.string(), report: z.string().optional() }))
      .default([]), // kleine Meilensteine nach dieser Station
    home: z.boolean().default(false), // auch auf der Startseite zeigen
    future: z.boolean().default(false), // liegt noch in der Zukunft
    olympic: z.boolean().default(false), // Olympische Spiele -> Sonder-Badge
    outlook: z.boolean().default(false), // kleiner Ausblick nach dem Ende der Linie
  }),
});

const sponsors = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    logo: z.string(), // Pfad unter /public/images/sponsors/
    url: z.string().optional(),
    order: z.number().default(0),
  }),
});

const team = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string(),
    photoCredit: z.string().optional(),
    order: z.number().default(0),
    height: z.string().optional(), // z.B. "1,86 m"
    weight: z.string().optional(), // z.B. "88 kg"
    sailingSince: z.string().optional(), // z.B. "Seit dem 12. Lebensjahr"
    education: z.string().optional(), // z.B. "BWL, 6. Semester"
  }),
});

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    excerpt: z.string(),
    draft: z.boolean().default(false),
  }),
});

const reports = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number(), // 1 = neuester Bericht, aufsteigend sortiert nach Alter
    dateBadge: z.string(), // Kurzform fürs Grid, z.B. "Apr 2026"
    dateFull: z.string(), // Volle Form für den Artikel, z.B. "April 2026"
    title: z.string(),
    teaser: z.string(),
    image: z.string(), // Pfad unter /public/images/reports/
    urlSlug: z.string(),
  }),
});

const press = defineCollection({
  type: 'content',
  schema: z.object({
    order: z.number(), // 1 = neuester Artikel, aufsteigend sortiert nach Alter
    outlet: z.string(), // Name des Mediums, z.B. "Soester Anzeiger"
    date: z.string(), // Anzeige-Text, z.B. "26. Juli 2024"
    headline: z.string(),
    teaser: z.string(),
    about: z.string(), // z.B. "Simon & Conrad" oder "Conrad Jacobs"
    url: z.string(), // externer Link zum Original-Artikel
  }),
});

export const collections = { timeline, sponsors, team, articles, reports, press };
