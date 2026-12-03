# web-dev.md — Norgesmesterskap Elite Tennis 2026 (innendørs)

> **Tilstands-dokument. Les dette først i hver ny session.**
> Oppdater «Nåværende status» og legg til én linje i changelog ved slutt av hver session.

## 1. Prosjektet på én setning
Enkel landingsside (én lang side med anker-navigasjon) for
Norgesmesterskapet Elite i tennis 2026, innendørs. Statisk HTML/CSS/JS – ingen
framework, ingen build-steg, ingen cookies (krav fra arrangør).

## 2. Nåværende status
- [x] Konsept besluttet: one-pager med ankre (ikke under-sider)
- [x] web-dev.md + mappestruktur på plass
- [x] Innhold fra arrangør mottatt (session 2)
- [x] index.html + styles.css + main.js bygd – design: court-grønn + ball-gul,
      Anton (display) + Public Sans (body), marquee, scrollspy, reveal-animasjoner
- [ ] Bytte ut alle TBA-chips og `<!-- BEKREFT -->`-kommentarer i index.html
- [x] Kart: bytte OSM-bbox til arenaens eksakte koordinater
- [x] Deploy til server + domene + HTTPS (se §10)

**Sist oppdatert:** 2026-10-15 — session 5: Deploy live på https://nm-elite2026.no (se §10). Session 4 (2026-10-01): Dato endret til 16.–22. desember, navn endret til «Norgesmesterskap Elite», hotellpartner (Grand Hotel Gjøvik) lagt til (se changelog)

## 3. Tekniske beslutninger
| Område | Valg | Grunn |
|---|---|---|
| Arkitektur | Statisk one-pager (`public/index.html`) | Enkel, rask, triviel å hoste |
| Stack | Rå HTML + CSS + litt JS (meny, scrollspy, reveal) | Ingen npm/build |
| Fonts | Anton + Public Sans via Google Fonts | Setter ingen cookies – OK |
| Kart | OpenStreetMap-embed | Ingen Google-cookies (krav) |
| Hosting | Cloudflare Workers (static assets), auto-deploy fra GitHub `main` | Flyttet fra homelab 2026-12-02 (Telenor-blokkering, siden må være oppe) |
| Domene/DNS | nm-elite2026.no (registrert hos GoDaddy, DNS hos Cloudflare) | Se §10 |

## 4. Mappestruktur
    norgesmesterskap-tennis-2026/
    ├── web-dev.md            ← denne filen (tilstand)
    ├── README.md             ← quick start for folk
    └── public/               ← alt som deployes
        ├── index.html
        ├── css/styles.css
        ├── js/main.js
        └── img/              ← sponsorlogos, bilder (WebP)

## 5. Seksjoner på siden + status
| # | Anker | Status |
|---|---|---|
| 1 | hero | Ferdig (dato); by/arena BEKREFT |
| 2 | #om | Ferdig (åpent arrangement, gratis inngang) |
| 3 | #paamelding (nå "Turneringsinformasjon") | Delvis: klasser ferdige; gebyr/frist/lenke/baller TBA |
| 4 | #program | Delvis: omgjort til fase-kort (Kvalifisering/Hovedturnering/Finaler) i stedet for Dag 1/2/3; eksakte datoer per fase BEKREFT, publiseres på Tournament Software |
| 5 | #lokasjon | Delvis: parkering ca. 50, trapp/ingen heis; adresse+koordinater TBA |
| 6 | #fasiliteter | Delvis: kiosk/strenging ferdig; oppvarming TBA. Baller flyttet til §3/Turneringsinformasjon |
| 7 | #overnatting | Delvis: Grand Hotel Gjøvik lagt til som første partner (spillerpakker TBA); 2 slots gjenstår |
| 8 | #sponsorer | Placeholder-slots (4) |
| 9 | #kontakt + footer | Ferdig unntatt telefon; GDPR-merknad uten cookies |

## 6. Åpne spørsmål (resten)
- [x] Dato oppdatert til 16.–22. desember 2026 (per Ken, session 4 — erstatter tidligere 7.–20. desember som var hele vinduet fra Tennisforbundets terminliste) → satt i hero, #om og #program.
- [ ] #program: kortene er nå Kvalifisering/Hovedturnering/Finaler (faser, ikke dager). Grunnen til den lange perioden er avklart (kval før hovedturnering). Eksakte datoer per fase er ukjent til trekning er gjort — kampoppsett publiseres da på Tournament Software.
- [x] #fasiliteter: "Baller" flyttet til #paamelding/Turneringsinformasjon (hører sammen med Reglement, ikke en fysisk fasilitet). fas-grid gikk fra 4 til 3 kort (Kiosk, Strenging, Oppvarmingsbaner). Åpent: er det ønskelig å fylle på med et 4. fasilitetskort (f.eks. tribune/sitteplasser, førstehjelp) — avventer svar fra Ken.
- [ ] Arena: navn, adresse, antall baner + kartkoordinater (OSM-bbox)
- [ ] BEKREFT: er arrangøren «Gjøvik Tennisklubb»? (avledet av e-post)
- [ ] BEKREFT: reglement-lenken peker på PADEL – byttes til tennis-variant?
- [ ] Baller: merke/modell
- [ ] Startgebyr per klasse + betalingsmåte (VIPPS?)
- [ ] Påmeldingsfrist + dato for uttrekk + final lenke (tennis.no / ntf.tournamentsoftware.com)
- [ ] Premiebeløp per klasse (pengepremier til vinnere – beløp TBA)
- [ ] Sponsorer: navn + logo-filer (be om WebP/PNG)
- [ ] Hotellpartner 2 og 3 (Grand Hotel Gjøvik er lagt inn som første partner); spillerpakker med NM-pris for Grand Hotel Gjøvik kommer senere
- [ ] Kart/gangavstand mellom hotellpartner(e) og Gjøvik Tennishall — Ken lurer på om dette bør vises (tekst vs. kartembed som gjenbruker OSM-mønsteret fra #lokasjon). Avventer beslutning.
- [ ] Bilder av banedekket (rødt/grønt) fra Gjøvik Tennishall — legges inn når Ken har tatt gode bilder
- [ ] Telefon til Per Granlund
- [ ] Eksakt antall parkeringsplasser (starter på «ca. 50»)
- [x] Domene + server (IP/hostname) for deploy → se §10

## 7. Vegkart
1. Samle svar på §6 (kan komme gradvis – siden tåler TBA-chips)
2. Bytte ut alle `BEKREFT`-kommentarer + `.chip--tba` i index.html
3. Kartkoordinater → OSM-embed (bbox i `figure.kart`)
4. Sponsorlogos → filer i `public/img/`, bytte slots mot `<img>`
5. Lokal test: `cd public && python3 -m http.server` → sjekk mobil + alle lenker
6. Deploy: `git push` til `main` (Cloudflare bygger og publiserer automatisk)

## 8. Konvensjoner
- Alt innhold på norsk (bokmål)
- TBA i siden: alltid `<span class="chip chip--tba">…</span>` + `<!-- BEKREFT: … -->`
- Ingen cookies/trackere (krav fra arrangør). Google Fonts = OK (ingen cookies)
- Deploy = `git push` til `main` → Cloudflare Workers Builds (ikke rsync/deploy.sh lenger)

## 9. Changelog (én linje per session)
- 2025-__-__: Oppstart. Konsept (one-pager) + mappestruktur + web-dev.md.
- 2025-__-__: Innhold fra arrangør (session 2). Bygd index.html/styles.css/main.js
  med fullt designsystem. 12 åpne spørsmål i §6.
- 2026-09-10: Designgjennomgang (session 3). Fikset CSS-syntaxfeil i .btn--ball:hover (manglende komma i rgba, ødela hover-skyggen). Omdøpt public.html/ → public/ for å matche mappestruktur (§4) og deploy-steget (§7). Vurdering: nåværende neubrutalist/tenniscore-design treffer 2026-trender godt — gjenstående arbeid er innholdsinnhenting (§6), ikke redesign. Videre utvikling anbefales fortsatt som statisk HTML/CSS/JS her, ikke i Claude Design (som ikke støtter no-cookie-kravet).
- 2026-09-10: Fjernet "Dusj & omklæring"-kortet under #fasiliteter — garderobe er standard på innendørsarenaer og trengte ingen BEKREFT-placeholder. fas-grid gikk fra 5 til 4 kort i CSS.
- 2026-09-10: Skrevet om intro-teksten i #om — fjernet feilaktig påstand om "sesongens prestisjefulleste turnering" (det er utendørs-NM som regnes som mest prestisjefylt; innendørs er fortsatt fullverdig NM). Ny vinkel: "årets siste sjanse til å kalle seg norgesmester". Måned bekreftet: desember 2026 — hero-chip endret fra "Dato annonseres" (TBA) til "Desember 2026" (ikke lenger TBA-stil, men eksakt dato gjenstår).
- 2026-09-10: Eksakte datoer bekreftet: 7.–20. desember 2026. Satt i hero-chip og #om-teksten. ÅPENT: dette er en 14-dagersperiode, mens §5/#program fortsatt sier "spilles over tre dager" — uavklart om dette er en skrivefeil, eller om kamper/klasser er spredt utover perioden med finaler på slutten. Ikke rørt #program før dette er avklart med Ken.
- 2026-09-10: Datoene bekreftet mot Tennisforbundets offisielle terminliste (uke 50–51). Rettet #program-ingressen fra feilaktig "tre dager" til korrekt 14-dagers periode (7.–20. desember). ÅPENT: "Dag 1/2/3"-kortgriden i #program passer ikke lenger innholdsmessig — venter på avklaring/kampoppsett før den restruktureres.
- 2026-09-10: Restrukturert #program (per Kens avklaring: kval-turnering før hovedturnering er grunnen til den lange perioden, kampoppsett er ikke klart før trekning på Tournament Software). "Dag 1/2/3"-kortene erstattet med Kvalifisering/Hovedturnering/Finaler-kort. Fortsatt bare en mockup — ingen CSS-endringer nødvendig, gjenbrukte eksisterende dag-grid.
- 2026-09-10: Omdøpt §02 fra "Påmelding & klasser" til "Turneringsinformasjon" (dekker bedre det seksjonen faktisk inneholder: klasser, gebyr, uttrekk, premier, reglement, nå også baller). Flyttet "Baller" fra #fasiliteter til denne seksjonen (ved siden av Reglement) — det er konkurranseteknisk info, ikke en arenafasilitet. fas-grid justert fra 4 til 3 kolonner i CSS. Nav-lenken beholdt som kort "Påmelding" siden det fortsatt er hovedhandlingen i seksjonen.
- 2026-09-10: "Gjøvik Tennisklubb" i Arrangør-kortet (§01/#om) er nå en lenke til https://gjoviktennisklubb.no — verifisert som klubbens ekte, offisielle nettside (funnet via websøk). Fant også klubbens offisielle Instagram (@gjovik_tennisklubb) og Facebook (facebook.com/Gjoviktennisklubb) via klubbens nettside, samt at tennis.no redirecter til tennisogpadel.no (Norges Tennis- og Padelforbund, NTPF — forklarer hvorfor eksisterende reglement-lenke peker dit). Ingen av disse er lagt inn ennå — venter på Kens avgjørelse om plassering.
- 2026-09-10: Lenket de to "tennis.no"-nevnelsene i #paamelding (påmeldings-ingress + "Uttrekk publiseres på...") til https://www.tennisogpadel.no (dit tennis.no redirecter). Lagt til Instagram-lenke (@gjovik_tennisklubb) i #kontakt-kortet, under telefonlinjen.
- 2026-09-10: Lagt til ny aksentfarge --leire (#b1502e, teglstein-rød) hentet fra faktiske bilder av banedekket på Gjøvik Tennishall (rødt dekke, grønt oppland). Brukt på: sec-num-tallene i lyse seksjoner (mørke seksjoner beholder gul --ball for kontrast), én av de dekorative sirklene i hero (byttet fra krem til leire-rødt), og en ny bane-info-chip i #lokasjon rett under adressen. Engangsprosjekt for 2026 — holdt endringen liten/sparsom fremfor en full paletteomlegging.
- 2026-09-10: Rettet ordlyden i bane-info-chippen — "grønt oppland" var upresist/feil (kan forveksles med det gamle fylkesnavnet Oppland, som Gjøvik faktisk lå i). Endret til "Rødt banedekke · grønt rundt banen".
- 2026-09-10: Fjernet bane-info-teksten/chippen igjen etter Kens ønske — banefargene skal vises med ekte bilder senere, ikke beskrives i tekst. Ryddet bort ubrukt CSS (.bane-info, .chip--leire). Beholdt selve --leire-fargen (brukes fortsatt i sec-num og hero-sirkelen).
- 2026-10-01: Besluttet å fortsette videre utvikling på denne kodede siden fremfor skisse-alternativene fra Claude Design (de var kun innsalgsmateriell til klubbstyret). Tre endringer gjennomført: (1) Dato endret fra 7.–20. desember til 16.–22. desember 2026 i hero, #om og #program. (2) Navn endret fra «Norgesmesterskapet» til «Norgesmesterskapet Elite» i title, meta description, hero (aria-label + h1), marquee og #om-teksten — NB: logo/wordmark i header ("NM·TENNIS 2026") er IKKE endret, siden det er en forkortelse; avventer Kens bekreftelse på om den også skal oppdateres. (3) Lagt til Grand Hotel Gjøvik som første hotellpartner i #overnatting, lenket til strawberry.no (fjernet UTM/annonse-parametre fra lenken i tråd med sidens no-tracking-prinsipp), med chip "Spillerpakker m/ NM-pris kommer". ÅPENT: Ken foreslo et kart som viser gangavstand mellom hotellet (Jernbanegaten 5) og Gjøvik Tennishall (Mathias Topps veg 5) — begge sentrumsadresser i Gjøvik (postnr. 2821), men ingen walking-distance-tall er lagt inn uten ekte rutedata. Ikke bygget ennå — avventer Kens valg av format.
- 2026-10-01: Lagt til en 5. klasse: Mixeddobbel, i klasse-grid under Turneringsinformasjon (startgebyr TBA, som de andre). klasse-grid i CSS justert fra 4 til 5 kolonner på desktop (responsiv nedtrapping til 2/1 kolonne er uendret).
- 2026-10-15: Deploy (session 5). nm-elite2026.no kjøpt hos GoDaddy og satt opp mot hellutserver: nginx, portåpninger i Telenor-ruteren, A-record, Let's Encrypt (HTTPS + HTTP→HTTPS-omdirigering, www fungerer). Nextcloud (snap) flyttet bort fra port 80/443 for å gi nginx plass. Lagt til deploy/nm-elite2026.no.conf og deploy/deploy.sh. Verifisert utenfra: https 200, http 301, www 200.
- 2026-10-15: Session 6 (små oppdateringer). Header-logo endret til «NM·TENNIS ELITE 2026» (bekreftet av Ken). Tennisball-favicon lagt til (`public/favicon.svg`). «Kommer»/«TBA»-chips på lyse kort endret fra gul til terrakotta (--leire) — gul ga ~1,4:1 kontrast på kortbakgrunnen, terrakotta ~5,1:1 (WCAG AA). Gul beholdes på mørke seksjoner. Ikke deployet ennå: kjør `./deploy/deploy.sh`.
- 2026-11-01: Påmeldingslenken («Gå til påmelding») peker nå til Tournament Software: https://ntf.tournamentsoftware.com/tournament/7C48E307-2217-4C18-B8B2-CDB0054349DF. Ikke hentet automatisk (robots.txt blokkerer), så frist, gebyr, uttrekk, baller og program må fylles inn manuelt fra siden.
- 2026-11-01: Oppdatert med info fra Tournament Software og arrangørens tekst: frist 11. des kl. 23.59, uttrekk 11. des, trekning 7. des, spilleplan (kval 16–17. des, hoved 18–22. des, mix 20. des), startkontingent (single 600, dobbel/mix 350 pr. spiller, Vipps 90327), format, seeding, spilleregler, baller (Wilson Tour Premier All Court), overnatting (Home Hotel Grand, Hovdetun), kontakt Per Granlund. Gjenstår: premiebeløp, reglement-lenke (padel), 4. wildcard/kvalifisering-detaljer og parkering.
- 2026-11-01: Lenker til trekning og kamper på Tournament Software lagt inn under #program.
- 2026-11-01: Påmeldingsåpning (22. okt kl. 12.00) lagt inn i #paamelding. Tidslinje: start 16. des, slutt 22. des.
- 2026-11-01: Overnatting redusert til to kort (Home Hotel Grand + Hovdetun, grid 2 kolonner). Påmeldingsknappen har mørk tekst (var gul-på-gul). Lenker på lyse kort i mørke seksjoner er grønne (kontakt-kortet var gul-på-hvit).
- 2026-11-02: Home Hotel Grand lagt inn som sponsor (første sponsorplass, tekstlenke til hotellet uten logo). Lenken er renset for sporingsparametere (utm/gad/gbraid) i tråd med no-tracking-kravet.

- 2026-12-02: Flyttet hosting fra homelab (nginx på hellutserver) til Cloudflare. Kode i GitHub (Conflict0204/nm-elite2026), `wrangler.jsonc` med `assets.directory = ./public`, auto-deploy fra `main`. Nameservere flyttet fra GoDaddy til Cloudflare; gamle A/www/_domainconnect-records slettet; custom domains `nm-elite2026.no` og `www.nm-elite2026.no` koblet til Worker. Verifisert: https 200 på begge, ingen Set-Cookie. Self-hosted-kravet fjernet (var Kens egen øvelse, ikke arrangørkrav). Også siden forrige logg: sponsorgrid med 15 logoer (3 kolonner), Grand Hotel-logo i overnatting, favicon og kontrastfikser.

## 10. Drift / hosting
- **URL:** https://nm-elite2026.no (www fungerer også)
- **Hosting:** Cloudflare Workers (static assets). Prosjekt `nm-elite2026`, workers.dev-URL `nm-elite2026.ken-hellerud.workers.dev`. Konfig: `wrangler.jsonc` (`assets.directory: ./public`).
- **Deploy:** `git push` til `main` i GitHub-repoet Conflict0204/nm-elite2026 → Cloudflare Workers Builds bygger og publiserer automatisk. Lokal test: `cd public && python3 -m http.server`.
- **DNS:** Cloudflare (Full setup). Nameservere satt hos GoDaddy (registrar). Custom domains `nm-elite2026.no` og `www.nm-elite2026.no` håndteres av Worker-prosjektet (Settings → Domains). TXT `_dmarc` beholdt. Ikke legg tilbake A-record mot hjemmeserveren.
- **HTTPS:** Automatisk sertifikat fra Cloudflare.
- **Cookies:** Verifisert 2026-12-02: ingen Set-Cookie fra nm-elite2026.no. Sjekk på nytt hvis Cloudflare-funksjoner (bot-beskyttelse, analytics) skrus på.
- **Gammelt oppsett (avviklet 2026-12-02):** nginx på hellutserver, `deploy/nm-elite2026.no.conf` og `deploy/deploy.sh` (rsync). Beholdt i repoet kun som referanse. Portåpninger 80/443 i Telenor-ruteren kan fjernes.
- **Åpent:** Innholds-TBD (premiebeløp, reglement-lenke til tennis i stedet for padel, parkering, sponsorlenker).

## 11. Påmeldingstellere (2026-12-03)
- Hvert klassekort i #paamelding viser antall påmeldinger, lest fra `public/paameldinger.json` (nøkler: herresingle, damesingle, herredobbel, damedobbel, mixeddobbel + `oppdatert`-dato). Oppdateres manuelt og pushes.
- Automatisk henting fra Tournament Software er IKKE bygget: robots.txt forbyr /tournament/ og /sport/, og det ligger en cookie-vegg foran. Krever tillatelse/feed fra NTF.
- Påmeldingsfrist rettet til søndag 6. des 23.59 (offisiell frist i Tournament Software). Linjen «Uttrekk» (11. des) fjernet; «Trekning» står igjen.
