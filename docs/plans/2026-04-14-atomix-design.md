# Atomix – Design

## Konsept

Norsk fork av [Zperiod](https://github.com/Zhilips/Zperiod), tilpasset elever i 8.-10. klasse naturfag. Kun norsk (bokmal). Alle verktoy beholdes, men tekst og forklaringer formuleres for ungdomsskoleniva.

## Arkitektur

- Fork av Zperiod, strippes for andre sprak og sprakvelger
- Alle UI-strenger oversettes til norsk bokmal
- Elementdata (118 grunnstoffer) oversettes: navn, historikk, bruksomrader, farer, STSE-kontekst
- Iondata oversettes
- Metadata/SEO tilpasses norsk
- Fjerne analytics (Clarity/GA) fra originalen
- Vite-oppsett beholdes som det er

## Tilpasninger for 8.-10. klasse

- Forklaringer i et enkelt, direkte sprak
- Norske fagtermer (f.eks. "grunnstoff" ikke "element", "elektron-sky" osv.)
- "Grade 9-12" -> "8.-10. klasse" der det refereres til klassetrinn
- Branding: "Atomix" i tittel, logo-tekst, metadata

## Deploy

- Vercel med Vite-oppsett
- Mal-URL: `atomix.vercel.app` (eller tilsvarende)

## Hva som fjernes

- Sprakvelger og alle andre locale-filer (fr, zh, ru, fa, ur, tl)
- i18n-systemet (langController, translations aggregator) – hardkodes til norsk
- Tredjepartsanalytics fra originalen
