<img src="logo.svg" alt="LK Trener" width="360">

# Life Kinetik – personlig trener

En webapp (PWA) for egentrening i Life Kinetik etter trenerpermen. Appen er treneren og annonsøren: den leder deg gjennom ukens økt, leser opp instruksjonene og gir signalene på skjermen og som lyd.

**Åpne appen:** https://egl002.github.io/Life-Kinetik---Personlig-Trener/

På iPhone: åpne lenken i Safari, trykk Del → «Legg til på Hjem-skjerm». Da starter appen i fullskjerm og virker uten nett.

## Innhold

- **Økt** – ukens fokus (basiskompleks, oppfatningskompleks, tyngdepunkt) og en ferdig økt på 60, 45, 30 eller 10 minutter: oppvarming, repetisjon, hovedøvelser, avslappingslek og nedtrapping, slik permen setter dem opp.
- **Plan** – syklus på 12, 8 eller 6 uker fra «Oversiktsplanlegging» i planleggingsheftet, med fremdrift per uke.
- **Øvelser** – alle 100 øvelsene fra permen med nummer, side, symbol, oppsett, øvelser, variasjoner og «Å tenke på». Øvelser med signalprogram har ferdige varianter for trening alene. Alle øvelser kan kjøres med den frie annonsøren (retninger, farger, tall, bokstaver, klokketall, «Nå!»).
- **Annonsøren** – viser og sier signaler (nb-NO), spiller toner for lydanalyse, lyd i venstre/høyre øre for retningshørsel, metronom for rytmisk synkronisering, prikk og klokke for øyebevegelser, blink i kanten for synsfelt og plutselige utfordringer for bevegelsesflyt.

Fremdriften lagres lokalt i nettleseren.

## Filer

| Fil | Innhold |
|---|---|
| `index.html` | Appen |
| `lk-data.js` | Øvelseskatalogen fra permen (øvelser, detaljer, tagger, symboler) |
| `data.js` | Planer, øktoppsett, oppvarming/nedtrapping og signalprogrammene for egentrening |
| `sw.js`, `manifest.webmanifest`, `icon*` | Offline og hjem-skjerm |

Publiseres automatisk til GitHub Pages ved push til `main` (`.github/workflows/pages.yml`).

## Opphavsrett

Øvelsestekster og symboler er fra Life Kinetik-trenerkompendiet (© Life Kinetik / Horst Lutz, Life Kinetik Sverige 2022), digitalisert til personlig bruk.

## Innlest tale

Appen leser opp med Google-stemmen **Callirrhoe** (Chirp 3 HD). Lydklippene ligger i `audio/`, ett per setning, med en hash av teksten som filnavn. Tekst som mangler klipp, leses av telefonens egen stemme.

Hvis teksten i appen endres:
1. Kjør `window.LK_LINES()` i nettleserkonsollen på appen og lagre resultatet i `tts/lines.json`.
2. Push. Arbeidsflyten **Lag innlest tale** lager bare de nye klippene (nøkkelen ligger i repo-secret `GOOGLE_TTS_KEY`) og publiserer appen på nytt.

Stemmeprøver: `tts/samples/`.
