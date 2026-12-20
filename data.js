/* Øvelsesdata og plan for Hjernetrening.
   Strukturen følger planleggingsheftet og øvelsessamlingene i treningspermen.
   Tekstene er egne, forkortede beskrivelser tilpasset trening alene; sidetall viser til permen. */

/* ---------- signal-hjelpere ---------- */
const an = (set, map, o = {}) => ({ type: 'ann', set, map, ...o });      // annonsering: tall, farger, retninger …
const tn = (mode, map, o = {}) => ({ type: 'tone', mode, map, ...o });   // lydanalyse: toner
const pn = (map, o = {}) => ({ type: 'pan', map, ...o });                // retningshørsel: lyd i venstre/høyre øre
const fl = (o = {}) => ({ type: 'flow', ...o });                         // bevegelsesflyt: plutselige utfordringer
const mt = (bpm, o = {}) => ({ type: 'metro', bpm, ...o });              // rytmisk synkronisering
const dt = (path, o = {}) => ({ type: 'dot', path, ...o });              // sporende øyebevegelser på skjermen
const pe = (map, o = {}) => ({ type: 'peri', map, ...o });               // synsfelt
const cl = (w, iv, o = {}) => ({ type: 'call', w, iv, ...o });           // ord som ropes opp
const ma = (d, iv = [5, 6]) => ({ type: 'math', d, iv });                // regnestykker
const V = (t, q = null) => ({ t, q });
const X = (id, n, b, sub, page, eq, d, v, o = {}) => ({ id, n, b, sub, page, eq, d, v, ...o });

const SUB = {
  KP: 'Kroppsposisjonering', UU: 'Ustabilt underlag', RB: 'Roterende bevegelser',
  RH: 'Retningshørsel', LA: 'Lydanalyse', RS: 'Rytmisk synkronisering',
  SO: 'Sporende øyebevegelser', SF: 'Synsfelt', OF: 'Øyefokusering'
};
const PERC = { KP: 'S', UU: 'S', RB: 'S', RH: 'A', LA: 'A', RS: 'A', SO: 'V', SF: 'V', OF: 'V' };
const PERCN = { S: 'Somatosensorisk', A: 'Auditiv', V: 'Visuell', X: '1×S, 1×A, 2×V' };
const BASIS = { E: 'Bevegelsesendring', M: 'Bevegelsesmønster', F: 'Bevegelsesflyt' };

/* ---------- vanlige kodetabeller ---------- */
const lean4 = { fram: 'Len overkroppen fram', bak: 'Len bakover', venstre: 'Len til venstre', høyre: 'Len til høyre' };
const step4 = { fram: 'Ett steg fram', bak: 'Ett steg bak', venstre: 'Ett steg til venstre', høyre: 'Ett steg til høyre' };
const patchTxt = 'Øyelapp på det dominante øyet (5–10 min på, 2–5 min av), eller rød-grønne briller med rød eller grønn ball/skjerf. Appen minner deg på å bytte.';

const EX = [
/* ================= OPPSTART ================= */
X('INTRO', 'Navneball solo', 'E', ['SF'], 20, '1 ball',
  'Oppstart av syklusen, tilpasset Navneball. Kast ballen i en bue fra hånd til hånd. Signalet sier hva du sier høyt i det du kaster.', [
  V('Blå: ditt eget navn. Gul: navnet på en du kjenner. Rød: et land.', an('col3', { blå: 'Ditt eget navn', gul: 'Navnet på en du kjenner', rød: 'Et land' })),
  V('Bare lyd – fargen sies, men vises ikke.', an('col3', { blå: 'Ditt eget navn', gul: 'Navnet på en du kjenner', rød: 'Et land' }, { via: 'say' })),
  V('Bare syn – fargen vises uten lyd.', an('col3', { blå: 'Ditt eget navn', gul: 'Navnet på en du kjenner', rød: 'Et land' }, { via: 'show' })),
  V('Ny farge: grønn = en by i landet du sa sist.', an('col4', { blå: 'Ditt eget navn', gul: 'Navnet på en du kjenner', rød: 'Et land', grønn: 'En by i landet du sa sist' })),
  V('Lyd og syn sier ulike farger. Fargen du ser, gjelder.', an('col4', { blå: 'Ditt eget navn', gul: 'Navnet på en du kjenner', rød: 'Et land', grønn: 'En by i landet du sa sist' }, { via: 'clash', prio: 'show' })),
  V('Som før, men kast under beinet hver gang fargen er rød.', an('col4', { blå: 'Ditt eget navn', gul: 'Navnet på en du kjenner', rød: 'Et land – kast under beinet', grønn: 'En by i landet du sa sist' }, { via: 'mix' }))
]),

/* ================= BEVEGELSESENDRING ================= */
X('E1', 'Arm- og benmiks', 'E', ['KP'], 7, 'Ingen',
  'Stå vendt mot skjermen. Beveg én kroppsdel om gangen etter signalet, og gå tilbake til start før neste.', [
  V('Hvert tall er én bevegelse.', an('num4', { 1: 'Høyre arm strekkes opp', 2: 'Venstre arm strekkes fram', 3: 'Høyre kne løftes', 4: 'Venstre bein strekkes til siden' })),
  V('Bare lyd: du hører tallet, men ser det ikke.', an('num4', { 1: 'Høyre arm strekkes opp', 2: 'Venstre arm strekkes fram', 3: 'Høyre kne løftes', 4: 'Venstre bein strekkes til siden' }, { via: 'say' })),
  V('Bare syn: tallet vises uten lyd.', an('num4', { 1: 'Høyre arm strekkes opp', 2: 'Venstre arm strekkes fram', 3: 'Høyre kne løftes', 4: 'Venstre bein strekkes til siden' }, { via: 'show' })),
  V('Tallene 5–8 er de samme bevegelsene, men på motsatt side av kroppen.', an('num8', { 1: 'Høyre arm opp', 2: 'Venstre arm fram', 3: 'Høyre kne løftes', 4: 'Venstre bein til siden', 5: 'Som 1, speilvendt', 6: 'Som 2, speilvendt', 7: 'Som 3, speilvendt', 8: 'Som 4, speilvendt' })),
  V('Signalet kommer som regnestykke. Svaret er tallet.', an('num8', { 1: 'Høyre arm opp', 2: 'Venstre arm fram', 3: 'Høyre kne løftes', 4: 'Venstre bein til siden', 5: 'Som 1, speilvendt', 6: 'Som 2, speilvendt', 7: 'Som 3, speilvendt', 8: 'Som 4, speilvendt' }, { calc: 1, iv: [4, 5] })),
  V('Lyd og syn sier ulike tall. Det du ser, gjelder.', an('num4', { 1: 'Høyre arm opp', 2: 'Venstre arm fram', 3: 'Høyre kne løftes', 4: 'Venstre bein til siden' }, { via: 'clash', prio: 'show' })),
  V('Stå på ett bein mellom bevegelsene. Bytt støttebein når du vil.', an('num4', { 1: 'Høyre arm opp', 2: 'Venstre arm fram', 3: 'Høyre kne løftes', 4: 'Venstre bein til siden' }, { via: 'mix' })),
  V('Bilder (startprogrammet): landdyr = høyre arm opp, vanndyr = venstre arm fram, fugl = høyre kne opp, insekt = venstre bein til siden.', an('pic', { land: 'Høyre arm opp', vann: 'Venstre arm fram', luft: 'Høyre kne opp', insekt: 'Venstre bein til siden' }, { iv: [3, 4.5] })),
  V('Lukk øynene og følg bare lyden.', an('num8', { 1: 'Høyre arm opp', 2: 'Venstre arm fram', 3: 'Høyre kne løftes', 4: 'Venstre bein til siden', 5: 'Som 1, speilvendt', 6: 'Som 2, speilvendt', 7: 'Som 3, speilvendt', 8: 'Som 4, speilvendt' }, { via: 'say' }))
]),

X('E2', 'Svaiende', 'E', ['KP'], 8, 'Sammenrullet håndkle',
  'Stå med samlede føtter og len overkroppen i retningen som annonseres. Bli stående lent til neste signal. Her på ustabilt underlag.', [
  V('Stå på et sammenrullet håndkle. Len deg i pilens retning.', an('dir4', lean4, { via: 'show' })),
  V('Lukk øynene. Retningen sies høyt.', an('dir4', lean4, { via: 'say' })),
  V('Himmelretninger: nord = fram, sør = bak, vest = venstre, øst = høyre.', an('dir4', lean4, { via: 'say', alias: 'compass' })),
  V('Byer: Oslo = fram, Berlin = bak, London = venstre, Moskva = høyre.', an('dir4', lean4, { via: 'say', alias: 'city' })),
  V('Byer og himmelretninger om hverandre.', an('dir4', lean4, { via: 'say', alias: 'mix' })),
  V('Si himmelretningen til byen du hører, før du lener deg.', an('dir4', lean4, { via: 'say', alias: 'city' })),
  V('Du hører både himmelretning og by. Byen gjelder.', an('dir4', lean4, { via: 'say', alias: 'clash' })),
  V('Åtte retninger, vist med pil.', an('dir8', null, { via: 'show' }))
], { uu: 1 }),

X('E3', 'Retningstrinn', 'E', ['RB'], 8, 'Ingen',
  'Stå vendt mot skjermen. Ta ett steg i retningen som annonseres, og gå tilbake til midten.', [
  V('Steg i pilens retning.', an('dir4', step4, { via: 'show' })),
  V('Steg i MOTSATT retning av pilen.', an('dir4', { fram: 'Steg bak', bak: 'Steg fram', venstre: 'Steg til høyre', høyre: 'Steg til venstre' }, { via: 'show' })),
  V('Tall: 1 = venstre, 2 = bak, 3 = høyre, 4 = fram.', an('num4', { 1: 'Steg til venstre', 2: 'Steg bak', 3: 'Steg til høyre', 4: 'Steg fram' })),
  V('Farger: rød = venstre, blå = høyre, gul = bak, grønn = fram.', an('col4', { rød: 'Steg til venstre', blå: 'Steg til høyre', gul: 'Steg bak', grønn: 'Steg fram' })),
  V('Snu deg mot retningen og ta ett steg fram. Vend tilbake.', an('dir4', { fram: 'Steg fram', bak: 'Snu 180°, steg fram', venstre: 'Snu mot venstre, steg', høyre: 'Snu mot høyre, steg' }, { via: 'say' })),
  V('Snu deg mot retningen OG ta steget i samme retning. Gul = snu 180° og steg bakover.', an('col4', { rød: 'Snu til venstre + steg til venstre', blå: 'Snu til høyre + steg til høyre', gul: 'Snu 180° + steg bakover', grønn: 'Steg fram' })),
  V('Piler, tall og farger om hverandre.', an('multi', step4)),
  V('Åtte retninger. Kryss beina når du går til siden.', an('dir8', null))
]),

X('E4', 'Retningsløp', 'E', ['RB'], 9, 'Hodetelefoner, fri gulvplass',
  'Gå i retningen signalet gir. Her trenes retningshørsel: bruk hodetelefoner, så kommer lyden i venstre eller høyre øre.', [
  V('Ta to steg mot siden lyden kommer fra.', pn({ venstre: 'To steg til venstre', høyre: 'To steg til høyre' })),
  V('Motsatt: gå bort fra lyden.', pn({ venstre: 'To steg til høyre', høyre: 'To steg til venstre' })),
  V('Venstre øre = gå bakover, høyre øre = fram, begge = snu 180°.', pn({ venstre: 'Gå bakover', høyre: 'Gå fram', begge: 'Snu 180°' })),
  V('Ordet sier retning, øret sier hvilken fot som starter.', pn({ venstre: 'Start med venstre fot', høyre: 'Start med høyre fot' }, { words: ['fram', 'bak'] })),
  V('Snu deg mot lyden og gå to steg.', pn({ venstre: 'Snu mot venstre, to steg', høyre: 'Snu mot høyre, to steg' })),
  V('Tallet du hører = antall steg, øret = retning.', pn({ venstre: 'Til venstre', høyre: 'Til høyre' }, { words: ['1', '2', '3'] })),
  V('Lukk øynene (sørg for fri plass). Kryss beina når du går sidelengs.', pn({ venstre: 'Kryss-steg til venstre', høyre: 'Kryss-steg til høyre', begge: 'Steg fram' }))
], { pg: 9 }),

X('E5', 'Hodebevegelser', 'E', [], 9, 'Ingen',
  'Sitt eller stå. Beveg hodet rolig etter signalet. Signalene er toner, så her trenes lydanalyse.', [
  V('Lav tone: vri hodet til venstre. Høy tone: vri til høyre.', tn('pitch', { L: 'Vri hodet til venstre', H: 'Vri hodet til høyre' })),
  V('Tre toner: lav = venstre, middels = nikk fram, høy = høyre.', tn('pitch', { L: 'Vri til venstre', M: 'Nikk fram', H: 'Vri til høyre' })),
  V('Lang tone: len hodet mot venstre skulder. Kort tone: mot høyre.', tn('len', { K: 'Len mot høyre skulder', G: 'Len mot venstre skulder' })),
  V('Tonerekker: lav-lav-høy = vri venstre, høy-høy-lav = vri høyre, høy-lav-høy = nikk fram, lav-høy-lav = se opp.', tn('seq', { LLH: 'Vri venstre', HHL: 'Vri høyre', HLH: 'Nikk fram', LHL: 'Se opp' })),
  V('Svak tone: liten bevegelse. Sterk tone: rist på hodet.', tn('vol', { S: 'Lite nikk', T: 'Rist på hodet' })),
  V('Mindre forskjell mellom lav og høy tone.', tn('pitch', { L: 'Vri til venstre', H: 'Vri til høyre' }, { close: 1 })),
  V('Lukk øynene. Alle tonetyper om hverandre.', tn('mix', { L: 'Vri venstre', H: 'Vri høyre', K: 'Len mot høyre', G: 'Len mot venstre' }))
], { lydnote: 'Lydanalyse legges til via toner (permen: øvelse uten symbol).' }),

X('E7', 'Håndkompass', 'E', [], 10, 'Hodetelefoner',
  'Sitt eller stå stille. Én hånd om gangen peker i en retning. Bruk hodetelefoner: lyden i venstre eller høyre øre sier hvilken hånd.', [
  V('Pipet sier hånd. Ordet sier hvor hånden peker.', pn({ venstre: 'Venstre hånd', høyre: 'Høyre hånd' }, { words: ['opp', 'ned', 'fram', 'ut'] })),
  V('Lukk øynene.', pn({ venstre: 'Venstre hånd', høyre: 'Høyre hånd' }, { words: ['opp', 'ned', 'fram', 'ut'] })),
  V('Sidebytte: lyd fra venstre = høyre hånd, og omvendt.', pn({ venstre: 'Høyre hånd', høyre: 'Venstre hånd' }, { words: ['opp', 'ned', 'fram', 'ut'] })),
  V('Bare pip: venstre øre = venstre hånd peker opp, høyre øre = høyre hånd peker fram, begge = begge ned.', pn({ venstre: 'Venstre hånd opp', høyre: 'Høyre hånd fram', begge: 'Begge ned' })),
  V('Tallet sier retning: 1 opp, 2 ned, 3 fram, 4 ut. Øret sier hånd.', pn({ venstre: 'Venstre hånd', høyre: 'Høyre hånd' }, { words: ['1', '2', '3', '4'] })),
  V('Svakt pip = hånden peker MOTSATT vei av ordet.', pn({ venstre: 'Venstre hånd', høyre: 'Høyre hånd' }, { words: ['opp', 'ned', 'fram', 'ut'], vol: 1 })),
  V('Hendene i ulike startposisjoner. Bland alt.', pn({ venstre: 'Venstre hånd', høyre: 'Høyre hånd', begge: 'Begge hender' }, { words: ['opp', 'ned', 'fram', 'ut'], vol: 1 }))
]),

X('E11', 'Ballkast med bevegelse', 'E', ['SF'], 12, '1 ball, fri gulvplass',
  'Gå rolig rundt i rommet og kast en ball. Skjermen viser fargekort ute i kanten. Les dem med sidesynet og kast slik fargen sier, uten å stoppe.', [
  V('Fargen sier kastet.', pe({ rød: 'Kast med høyre', blå: 'Kast med venstre', gul: 'Kast med begge', grønn: 'Kast fra høyre til venstre' }, { walk: 1, ms: 1400 })),
  V('Gul betyr nå: kast bakfra over skulderen.', pe({ rød: 'Kast med høyre', blå: 'Kast med venstre', gul: 'Bakfra over skulderen', grønn: 'Fra høyre til venstre' }, { walk: 1, ms: 1200 })),
  V('Legg ut et par hindre (sko, flasker) som du må gå rundt.', pe({ rød: 'Kast med høyre', blå: 'Kast med venstre', gul: 'Bakfra over skulderen', grønn: 'Fra høyre til venstre' }, { walk: 1, ms: 1100 })),
  V('Gå raskere. Fargene vises kortere.', pe({ rød: 'Kast med høyre', blå: 'Kast med venstre', gul: 'Bakfra over skulderen', grønn: 'Fra høyre til venstre' }, { walk: 1, ms: 800 })),
  V('Tall i stedet for farger.', pe({ 1: 'Kast med høyre', 2: 'Kast med venstre', 3: 'Kast med begge', 4: 'Fra venstre til høyre' }, { walk: 1, ms: 1000 })),
  V('Både farge og tall vises. Tallet gjelder.', pe({ 1: 'Kast med høyre', 2: 'Kast med venstre', 3: 'Kast med begge', 4: 'Fra venstre til høyre' }, { walk: 1, ms: 1100, clash: 1 }))
]),

X('E12', 'Arm- og benpendel Solo', 'E', ['KP'], 12, 'Ingen',
  'Sving én arm eller ett bein over kroppens midtlinje etter signalet. Hofter og skuldre holdes rolige.', [
  V('Hvert tall er én sving.', an('num4', { 1: 'Høyre arm til venstre skulder', 2: 'Venstre arm til høyre skulder', 3: 'Høyre bein foran støttebeinet', 4: 'Venstre bein foran støttebeinet' })),
  V('Bare lyd.', an('num4', { 1: 'Høyre arm til venstre skulder', 2: 'Venstre arm til høyre skulder', 3: 'Høyre bein foran', 4: 'Venstre bein foran' }, { via: 'say' })),
  V('5–8: samme, men BAK kroppen (til skulderbladet / bak støttebeinet).', an('num8', { 1: 'Høyre arm foran', 2: 'Venstre arm foran', 3: 'Høyre bein foran', 4: 'Venstre bein foran', 5: 'Høyre arm bak', 6: 'Venstre arm bak', 7: 'Høyre bein bak', 8: 'Venstre bein bak' })),
  V('Farger i stedet for tall.', an('col4', { rød: 'Høyre arm til venstre skulder', blå: 'Venstre arm til høyre skulder', gul: 'Høyre bein foran', grønn: 'Venstre bein foran' })),
  V('Regnestykker. Svaret er tallet.', an('num8', { 1: 'Høyre arm foran', 2: 'Venstre arm foran', 3: 'Høyre bein foran', 4: 'Venstre bein foran', 5: 'Høyre arm bak', 6: 'Venstre arm bak', 7: 'Høyre bein bak', 8: 'Venstre bein bak' }, { calc: 1, iv: [4, 5] })),
  V('Lyd og syn sier ulikt. Det du hører, gjelder.', an('num4', { 1: 'Høyre arm foran', 2: 'Venstre arm foran', 3: 'Høyre bein foran', 4: 'Venstre bein foran' }, { via: 'clash', prio: 'say' })),
  V('Lukk øynene.', an('num8', { 1: 'Høyre arm foran', 2: 'Venstre arm foran', 3: 'Høyre bein foran', 4: 'Venstre bein foran', 5: 'Høyre arm bak', 6: 'Venstre arm bak', 7: 'Høyre bein bak', 8: 'Venstre bein bak' }, { via: 'say' }))
]),

X('E15', 'Øyeposisjoner', 'E', ['SO', 'SF'], 13, 'Ingen',
  'Se for deg en stor klokke rett foran deg. Hold hodet stille og flytt bare øynene helt ut til tallet som annonseres.', [
  V('Tallet vises på klokka. Se dit.', an('clock', null, { via: 'show', iv: [2, 3] })),
  V('Tallet sies. Se dit på den tenkte klokka.', an('clock', null, { via: 'say', iv: [2, 3] })),
  V('12 og 6 har byttet plass.', an('clock', null, { via: 'say', iv: [2.5, 3.5] })),
  V('3 og 8 har byttet plass (ikke motsatte tall).', an('clock', null, { via: 'say', iv: [2.5, 3.5] })),
  V('Klokka sett bakfra – speilvendt.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Klokka er vridd 90° mot høyre: 12 står der 3 pleier å stå.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Klokka står opp ned.', an('clock', null, { via: 'mix', iv: [3, 4] }))
]),

X('E20', 'Vri eller vinkle kroppsdeler', 'E', ['UU'], 15, 'Ingen',
  'Stå og vri eller vinkle ett ledd om gangen etter signalet. Når foten ikke står helt i gulvet, er det ustabilt underlag.', [
  V('Gå tilbake til normal stilling etter hver bevegelse.', an('num4', { 1: 'Rull høyre skulder bakover', 2: 'Løft venstre hoftekam', 3: 'Høyre kne innover', 4: 'Vipp venstre fot over på utsiden' })),
  V('Bli stående i posisjonen og gjør neste bevegelse derfra.', an('num4', { 1: 'Rull høyre skulder bakover', 2: 'Løft venstre hoftekam', 3: 'Høyre kne innover', 4: 'Vipp venstre fot over på utsiden' })),
  V('Bare lyd.', an('num4', { 1: 'Høyre skulder bakover', 2: 'Venstre hoftekam opp', 3: 'Høyre kne inn', 4: 'Venstre fot på utsiden' }, { via: 'say' })),
  V('5–8 er de samme, på motsatt side.', an('num8', { 1: 'Høyre skulder bakover', 2: 'Venstre hoftekam opp', 3: 'Høyre kne inn', 4: 'Venstre fot på utsiden', 5: 'Som 1, andre side', 6: 'Som 2, andre side', 7: 'Som 3, andre side', 8: 'Som 4, andre side' })),
  V('Regnestykker.', an('num8', { 1: 'Høyre skulder bakover', 2: 'Venstre hoftekam opp', 3: 'Høyre kne inn', 4: 'Venstre fot på utsiden', 5: 'Som 1, andre side', 6: 'Som 2, andre side', 7: 'Som 3, andre side', 8: 'Som 4, andre side' }, { calc: 1, iv: [4, 5] })),
  V('Lyd og syn sier ulikt. Det du ser, gjelder.', an('num4', { 1: 'Høyre skulder bakover', 2: 'Venstre hoftekam opp', 3: 'Høyre kne inn', 4: 'Venstre fot på utsiden' }, { via: 'clash', prio: 'show' })),
  V('Lukk øynene.', an('num8', { 1: 'Høyre skulder bakover', 2: 'Venstre hoftekam opp', 3: 'Høyre kne inn', 4: 'Venstre fot på utsiden', 5: 'Som 1, andre side', 6: 'Som 2, andre side', 7: 'Som 3, andre side', 8: 'Som 4, andre side' }, { via: 'say' }))
]),

X('E24', 'Svaiende duk', 'E', [], 17, '1 skjerf (rødt eller grønt), øyelapp eller rød-grønne briller',
  'Hold et skjerf og sving det i figuren som annonseres. Her trenes øyefokusering: ' + patchTxt, [
  V('Tallet sier figur.', an('num4', { 1: 'Fram og tilbake', 2: 'Opp og ned', 3: 'Sirkel', 4: 'Høyre–venstre' })),
  V('Fargen sier hånd, tallet figur.', an('num4', { 1: 'Fram og tilbake', 2: 'Opp og ned', 3: 'Sirkel', 4: 'Høyre–venstre' }, { hand: 1 })),
  V('Flere figurer: 5 = åttetall, 6 = trekant, 7 = firkant, 8 = bølge.', an('num8', { 1: 'Fram og tilbake', 2: 'Opp og ned', 3: 'Sirkel', 4: 'Høyre–venstre', 5: 'Åttetall', 6: 'Trekant', 7: 'Firkant', 8: 'Bølge' })),
  V('Figurene foran, bak, over hodet: ordet sier hvor.', an('num4', { 1: 'Fram og tilbake', 2: 'Opp og ned', 3: 'Sirkel', 4: 'Høyre–venstre' }, { extra: ['foran', 'over hodet', 'ved siden', 'bak'] })),
  V('Bare lyd. Følg skjerfet med blikket hele tiden.', an('num8', { 1: 'Fram og tilbake', 2: 'Opp og ned', 3: 'Sirkel', 4: 'Høyre–venstre', 5: 'Åttetall', 6: 'Trekant', 7: 'Firkant', 8: 'Bølge' }, { via: 'say' })),
  V('Regnestykker.', an('num8', { 1: 'Fram og tilbake', 2: 'Opp og ned', 3: 'Sirkel', 4: 'Høyre–venstre', 5: 'Åttetall', 6: 'Trekant', 7: 'Firkant', 8: 'Bølge' }, { calc: 1 }))
], { patch: 1, lydnote: 'Øyefokusering legges til med øyelapp eller rød-grønne briller (øvelse uten symbol).' }),

X('E27', 'Sporende øyebevegelser med ball i hånd', 'E', ['SO'], 18, '1 liten ball',
  'Hold en liten ball i hånden og før den rolig i ulike retninger. Hodet er helt stille, øynene følger ballen. Begge øynene skal se ballen.', [
  V('Vertikalt: før ballen opp og ned. Ordet sier hvor.', cl(['Midten', 'Til høyre', 'Til venstre'], [12, 16])),
  V('Diagonalt: vipp hodet mot skulderen og før ballen opp og ned.', cl(['Hodet mot høyre skulder', 'Hodet mot venstre skulder'], [15, 20])),
  V('Horisontalt: før ballen fra side til side.', cl(['Øverst', 'Midten', 'Nederst'], [12, 16])),
  V('Kast ballen opp med begge hender og følg den hele veien.', cl(['Lavt', 'Høyt'], [8, 12])),
  V('Varier avstanden mens du følger ballen.', cl(['Nær', 'Strak arm'], [6, 9])),
  V('Følg ballen og løs regnestykkene høyt.', ma(1)),
  V('Slipp ballen og la den sprette. Følg den med øynene.', cl(['Slipp', 'Kast'], [6, 9]))
]),

X('E29', 'Sporende øyebevegelser – prikk på skjermen', 'E', ['SO'], 19, 'Skjerm',
  'Erstatter laserpekeren. Stå 1–2 meter fra skjermen. Hold hodet helt stille og følg prikken med øynene.', [
  V('Prikken går opp og ned. Den skifter plass mellom midten, høyre og venstre.', dt('v')),
  V('Prikken går fra side til side.', dt('h')),
  V('Prikken går diagonalt.', dt('d')),
  V('Større utslag og høyere fart.', dt('rand', { sp: 1.6 })),
  V('Tall dukker opp på prikken. Si dem høyt.', dt('rand', { nums: 1 })),
  V('Si bare partallene. Klapp ved oddetall.', dt('rand', { nums: 1, sp: 1.2 })),
  V('Stå på ett bein, og legg sammen tallene i hodet.', dt('circle', { nums: 1, sp: 1.3 }))
]),

X('E36', 'Ballsjonglering Solo', 'E', ['RB'], 22, 'Badmintonracket, softball, øyelapp eller rød-grønne briller',
  'Sprett en softball på racketen. Her trenes øyefokusering: ' + patchTxt, [
  V('Sprett ballen rett foran deg med valgfri hånd.', null),
  V('Ordet sier hvor: venstre side med venstre hånd, høyre side med høyre.', cl(['Midten', 'Venstre side', 'Høyre side'], [6, 9])),
  V('Rytme: lavt, lavt, høyt. Hold takten.', mt(50, { acc: 3 })),
  V('Snu deg rundt når du slår høyt.', mt(45, { acc: 3 })),
  V('Bytt hånd hver gang du slår høyt.', mt(45, { acc: 3 })),
  V('Vekselvis foran og bak kroppen.', cl(['Foran', 'Bak'], [5, 8])),
  V('Tallet sier mønster: 1 = midten høyt-lavt-lavt, 2 = venstre side, 3 = høyre side.', an('num3', { 1: 'Midten: høyt, lavt, lavt', 2: 'Venstre side', 3: 'Høyre side' }, { iv: [8, 10] }))
], { patch: 1 }),

X('E41', 'Egg-shaker', 'E', ['RS'], 24, '1 egg-shaker',
  'Rist egget i takt med metronomen. Signalet sier retning eller rytme.', [
  V('Rist i takt. Ordet sier retning.', mt(90, { ann: { keys: ['Opp–ned', 'Fram–bak', 'Side–side'], iv: [8, 12] } })),
  V('Rytme: rist på 1 og 2, hold stille på 3 og 4.', mt(90, { acc: 4 })),
  V('Tempoet endrer seg. Følg det.', mt(90, { vary: 1 })),
  V('Fargen sier retning: rød = opp–ned, blå = fram–bak, gul = side–side.', mt(80, { ann: { set: 'col3', map: { rød: 'Opp–ned', blå: 'Fram–bak', gul: 'Side–side' }, via: 'show', iv: [8, 12] } })),
  V('Pauser i metronomen: hold takten inni deg.', mt(85, { gaps: 1 })),
  V('Bytt hånd når du hører «bytt».', mt(90, { vary: 1, ann: { keys: ['Bytt'], iv: [10, 15] } })),
  V('Lukk øynene.', mt(95, { vary: 1, gaps: 1 }))
]),

X('E43', 'Stavklapp Solo', 'E', ['RS'], 25, '1–2 skumgummistaver',
  'Slå staven mot den andre hånden eller låret i takt. Fargen sier hvor du slår.', [
  V('Slå i takt mot håndflaten.', mt(70)),
  V('Fargen sier hvor: rød = håndflaten, blå = venstre lår, gul = høyre lår.', mt(70, { ann: { set: 'col3', map: { rød: 'Håndflaten', blå: 'Venstre lår', gul: 'Høyre lår' }, iv: [6, 9] } })),
  V('Fast fargerekke rød – blå – gul. «Bytt» starter rekken på nytt.', mt(75, { ann: { keys: ['Bytt'], iv: [10, 14] } })),
  V('Tempoet endrer seg.', mt(75, { vary: 1, ann: { set: 'col3', map: { rød: 'Håndflaten', blå: 'Venstre lår', gul: 'Høyre lår' }, iv: [6, 9] } })),
  V('To staver: slå mot hverandre, og mot lårene på farge.', mt(70, { ann: { set: 'col3', map: { rød: 'Stavene mot hverandre', blå: 'Begge mot lårene', gul: 'Vekselvis' }, iv: [6, 9] } })),
  V('Pauser i rytmen.', mt(80, { gaps: 1 })),
  V('Bare lyd: fargen sies.', mt(80, { vary: 1, ann: { set: 'col3', map: { rød: 'Håndflaten', blå: 'Venstre lår', gul: 'Høyre lår' }, via: 'say', iv: [6, 9] } }))
]),

/* ================= BEVEGELSESMØNSTER ================= */
X('M2', 'Håndkompass Kombi', 'M', [], 29, 'Hodetelefoner',
  'Begge hender beveger seg SAMTIDIG etter signalet. Bruk hodetelefoner: siden lyden kommer fra, styrer oppgaven.', [
  V('Venstre øre: begge peker til venstre. Høyre øre: begge til høyre. Begge ører: begge opp.', pn({ venstre: 'Begge til venstre', høyre: 'Begge til høyre', begge: 'Begge opp' })),
  V('Hendene i ulik startposisjon, beveger seg likt.', pn({ venstre: 'Begge til venstre', høyre: 'Begge til høyre', begge: 'Begge opp' })),
  V('Hendene beveger seg motsatt vei.', pn({ venstre: 'Venstre ut, høyre inn', høyre: 'Høyre ut, venstre inn', begge: 'En opp, en ned' })),
  V('Ordet sier retning. Øret sier hvilken hånd som går motsatt vei.', pn({ venstre: 'Venstre hånd motsatt', høyre: 'Høyre hånd motsatt' }, { words: ['opp', 'ned', 'fram'] })),
  V('Tall: 1 opp, 2 ned, 3 fram, 4 ut. Øret sier hvilken hånd som starter.', pn({ venstre: 'Venstre starter', høyre: 'Høyre starter' }, { words: ['1', '2', '3', '4'] })),
  V('Svakt pip = alt motsatt.', pn({ venstre: 'Begge til venstre', høyre: 'Begge til høyre', begge: 'Begge opp' }, { vol: 1 })),
  V('Lukk øynene og bland alt.', pn({ venstre: 'Venstre hånd motsatt', høyre: 'Høyre hånd motsatt', begge: 'Begge opp' }, { words: ['opp', 'ned', 'fram'], vol: 1 }))
]),

X('M7', 'Svaiende Kombi', 'M', ['KP'], 31, 'Ingen',
  'Len overkroppen i retningen som annonseres, og gjør samtidig en ekstra oppgave med hendene.', [
  V('Len og klapp samtidig på låret.', an('dir4', { fram: 'Len fram + venstre hånd på venstre lår', bak: 'Len bak + høyre hånd på høyre lår', venstre: 'Len til venstre + høyre hånd på venstre lår', høyre: 'Len til høyre + venstre hånd på høyre lår' })),
  V('Bare lyd. Legg til en armsirkel med den ledige armen.', an('dir4', { fram: 'Len fram + venstre klapper', bak: 'Len bak + høyre klapper', venstre: 'Len venstre + høyre klapper', høyre: 'Len høyre + venstre klapper' }, { via: 'say' })),
  V('Himmelretninger.', an('dir4', { fram: 'Nord = fram', bak: 'Sør = bak', venstre: 'Vest = venstre', høyre: 'Øst = høyre' }, { via: 'say', alias: 'compass' })),
  V('Hodet vrir motsatt vei av lenet.', an('dir4', lean4)),
  V('Åtte retninger, vist med pil. Klapp på låret som før.', an('dir8', null, { via: 'show' })),
  V('Himmelretning og by samtidig. Byen gjelder.', an('dir4', lean4, { via: 'say', alias: 'clash' })),
  V('Stå på et sammenrullet håndkle, øynene lukket.', an('dir4', lean4, { via: 'say', alias: 'mix' }))
]),

X('M8', 'Svaiende Kombi med materiale', 'M', ['KP'], 32, '1 ball, hodetelefoner',
  'Len overkroppen og kast samtidig ballen opp. Her trenes retningshørsel: lyden i venstre eller høyre øre styrer.', [
  V('Lyd i venstre øre: len til venstre og kast med høyre. Høyre øre: len til høyre og kast med venstre.', pn({ venstre: 'Len venstre + kast med høyre', høyre: 'Len høyre + kast med venstre' })),
  V('Begge ører: len fram og kast med begge.', pn({ venstre: 'Len venstre + kast høyre', høyre: 'Len høyre + kast venstre', begge: 'Len fram + kast med begge' })),
  V('Ordet sier retning, øret sier kastehånd.', pn({ venstre: 'Kast med venstre', høyre: 'Kast med høyre' }, { words: ['fram', 'bak', 'venstre', 'høyre'] })),
  V('Kast bakfra over skulderen når lyden er svak.', pn({ venstre: 'Len venstre + kast høyre', høyre: 'Len høyre + kast venstre' }, { vol: 1 })),
  V('Sving et skjerf i stedet for å kaste.', pn({ venstre: 'Len venstre + sving høyre', høyre: 'Len høyre + sving venstre', begge: 'Len fram + sving begge' })),
  V('Lukk øynene mens du lener, åpne for å ta imot.', pn({ venstre: 'Kast med venstre', høyre: 'Kast med høyre' }, { words: ['fram', 'bak', 'venstre', 'høyre'], vol: 1 }))
]),

X('M10', 'Retningsløp Kombi med materiale', 'M', ['RB'], 33, '1 ball, fri gulvplass',
  'Gå og sprett en ball samtidig. Her trenes synsfelt: fargen ute i kanten av skjermen sier hvilken retning du går.', [
  V('Sprett ballen mens du går. Fargen sier retning.', pe({ rød: 'Gå til venstre', blå: 'Gå til høyre', gul: 'Gå bakover', grønn: 'Gå fram' }, { walk: 1, ms: 1400, iv: [4, 6] })),
  V('Kast ballen opp i stedet for å sprette.', pe({ rød: 'Gå til venstre', blå: 'Gå til høyre', gul: 'Gå bakover', grønn: 'Gå fram' }, { walk: 1, ms: 1200, iv: [4, 6] })),
  V('Drible ballen med føttene.', pe({ rød: 'Gå til venstre', blå: 'Gå til høyre', gul: 'Gå bakover', grønn: 'Gå fram' }, { walk: 1, ms: 1200, iv: [4, 6] })),
  V('Retningen bestemmer kastehånd: venstre/fram = kast med høyre, høyre/bak = kast med venstre.', pe({ rød: 'Venstre – kast høyre', blå: 'Høyre – kast venstre', gul: 'Bak – kast venstre', grønn: 'Fram – kast høyre' }, { walk: 1, ms: 1000, iv: [4, 6] })),
  V('Snu deg mot retningen før du går.', pe({ rød: 'Snu til venstre', blå: 'Snu til høyre', gul: 'Snu 180°', grønn: 'Fram' }, { walk: 1, ms: 900, iv: [4, 6] })),
  V('Tall i stedet for farger, vist kortere.', pe({ 1: 'Til venstre', 2: 'Bakover', 3: 'Til høyre', 4: 'Fram' }, { walk: 1, ms: 700, iv: [4, 6] }))
]),

X('M12', 'Liggende 8 Kombi med materiale', 'M', ['RB'], 34, '1 ball, 2 markører (f.eks. sko)',
  'Legg to markører 2–3 meter fra hverandre. Gå i et åttetall rundt dem mens du spretter en ball.', [
  V('Gå og sprett ballen. Snu på «snu».', cl(['Snu'], [10, 15])),
  V('Sprett med den indre hånden – du bytter hånd når du bytter sirkel.', cl(['Snu'], [10, 15])),
  V('Sprett med den ytre hånden.', cl(['Snu'], [10, 15])),
  V('Kast ballen opp i stedet for å sprette.', cl(['Snu', 'Bytt hånd'], [8, 12])),
  V('Gå baklengs.', cl(['Snu', 'Bytt hånd'], [8, 12])),
  V('Tallet sier: 1 = snu, 2 = bytt hånd, 3 = kast i stedet for sprett, 4 = gå baklengs.', an('num4', { 1: 'Snu', 2: 'Bytt hånd', 3: 'Bytt mellom kast og sprett', 4: 'Bytt mellom fram og baklengs' }, { iv: [7, 10] })),
  V('Jogg rolig.', an('num4', { 1: 'Snu', 2: 'Bytt hånd', 3: 'Bytt mellom kast og sprett', 4: 'Bytt mellom fram og baklengs' }, { iv: [6, 9], via: 'say' }))
]),

X('M16', 'Vinkle og bøy Kombi', 'M', ['UU'], 35, 'Ingen',
  'Stå på stedet og flytt begge føttene samtidig til posisjonen som annonseres. Siden føttene ikke står helt i gulvet, er det ustabilt underlag.', [
  V('Hvert tall er en fotstilling.', an('num4', { 1: 'Høyre på tå + venstre på hæl', 2: 'Venstre på tå + høyre på hæl', 3: 'Begge på utsiden av foten', 4: 'Høyre utside + venstre innside' })),
  V('Bare lyd.', an('num4', { 1: 'Høyre tå + venstre hæl', 2: 'Venstre tå + høyre hæl', 3: 'Begge utside', 4: 'Høyre utside + venstre innside' }, { via: 'say' })),
  V('Bare syn.', an('num4', { 1: 'Høyre tå + venstre hæl', 2: 'Venstre tå + høyre hæl', 3: 'Begge utside', 4: 'Høyre utside + venstre innside' }, { via: 'show' })),
  V('Vekten på venstre bein hele tiden.', an('num4', { 1: 'Høyre tå + venstre hæl', 2: 'Venstre tå + høyre hæl', 3: 'Begge utside', 4: 'Høyre utside + venstre innside' }, { via: 'mix' })),
  V('Farger i stedet for tall.', an('col4', { rød: 'Høyre tå + venstre hæl', blå: 'Venstre tå + høyre hæl', gul: 'Begge utside', grønn: 'Høyre utside + venstre innside' })),
  V('Regnestykker.', an('num4', { 1: 'Høyre tå + venstre hæl', 2: 'Venstre tå + høyre hæl', 3: 'Begge utside', 4: 'Høyre utside + venstre innside' }, { calc: 1 })),
  V('Lyd og syn sier ulikt. Det du ser, gjelder.', an('num4', { 1: 'Høyre tå + venstre hæl', 2: 'Venstre tå + høyre hæl', 3: 'Begge utside', 4: 'Høyre utside + venstre innside' }, { via: 'clash', prio: 'show' })),
  V('Lukk øynene.', an('col4', { rød: 'Høyre tå + venstre hæl', blå: 'Venstre tå + høyre hæl', gul: 'Begge utside', grønn: 'Høyre utside + venstre innside' }, { via: 'say' }))
]),

X('M18', 'Vri eller vinkle kroppsdeler Kombi', 'M', ['UU'], 36, 'Ingen',
  'Vri eller vinkle TO ledd samtidig etter signalet.', [
  V('Gå tilbake til normal stilling etter hver bevegelse.', an('num4', { 1: 'Rull skuldrene motsatt vei', 2: 'Tipp bekkenet fram + løft høyre hæl', 3: 'Begge knær innover', 4: 'Vipp begge føtter utover' })),
  V('Bli stående og gjør neste bevegelse derfra.', an('num4', { 1: 'Skuldrene motsatt vei', 2: 'Bekken fram + høyre hæl opp', 3: 'Begge knær inn', 4: 'Begge føtter utover' })),
  V('Bare lyd.', an('num4', { 1: 'Skuldrene motsatt vei', 2: 'Bekken fram + høyre hæl opp', 3: 'Begge knær inn', 4: 'Begge føtter utover' }, { via: 'say' })),
  V('Farger.', an('col4', { rød: 'Skuldrene motsatt vei', blå: 'Bekken fram + høyre hæl opp', gul: 'Begge knær inn', grønn: 'Begge føtter utover' })),
  V('Regnestykker.', an('num4', { 1: 'Skuldrene motsatt vei', 2: 'Bekken fram + høyre hæl opp', 3: 'Begge knær inn', 4: 'Begge føtter utover' }, { calc: 1 })),
  V('Lyd og syn sier ulikt. Det du hører, gjelder.', an('num4', { 1: 'Skuldrene motsatt vei', 2: 'Bekken fram + høyre hæl opp', 3: 'Begge knær inn', 4: 'Begge føtter utover' }, { via: 'clash', prio: 'say' })),
  V('Lukk øynene.', an('col4', { rød: 'Skuldrene motsatt vei', blå: 'Bekken fram + høyre hæl opp', gul: 'Begge knær inn', grønn: 'Begge føtter utover' }, { via: 'say' }))
]),

X('M19', 'Balldans Solo', 'M', [], 37, '2 baller (eller skjerf)',
  'En ball i hver hånd. Kast opp med hånden som annonseres, og ta SAMTIDIG et steg med en fot. Ikke hopp inn i steget. Signalene er toner (lydanalyse).', [
  V('Lav tone: venstre hånd kaster + høyre fot steg fram. Høy tone: høyre hånd + venstre fot fram.', tn('pitch', { L: 'Venstre hånd + høyre fot fram', H: 'Høyre hånd + venstre fot fram' })),
  V('Steget går til siden i stedet for fram.', tn('pitch', { L: 'Venstre hånd + høyre fot til siden', H: 'Høyre hånd + venstre fot til siden' })),
  V('Lang tone: venstre hånd + venstre fot bak. Kort tone: høyre hånd + høyre fot bak.', tn('len', { G: 'Venstre hånd + venstre fot bak', K: 'Høyre hånd + høyre fot bak' })),
  V('Tonerekker.', tn('seq', { LLH: 'Venstre hånd + høyre fot fram', HHL: 'Høyre hånd + venstre fot fram', HLH: 'Venstre hånd + venstre fot bak', LHL: 'Høyre hånd + høyre fot bak' })),
  V('Tall du hører: partall = venstre hånd + høyre fot, oddetall = høyre hånd + venstre fot.', an('nums10', { even: 'Partall: venstre hånd + høyre fot', odd: 'Oddetall: høyre hånd + venstre fot' }, { via: 'say', iv: [3, 4] })),
  V('Bokstaver: vokal = venstre hånd + høyre fot, konsonant = høyre hånd + venstre fot.', an('alpha', { vok: 'Vokal: venstre hånd + høyre fot', kon: 'Konsonant: høyre hånd + venstre fot' }, { via: 'say', iv: [3, 4] })),
  V('Bilder (permen: «farger eller bilder»): landdyr = venstre hånd + høyre fot, vanndyr = høyre hånd + venstre fot.', an('pic', { land: 'Venstre hånd + høyre fot', vann: 'Høyre hånd + venstre fot' }, { iv: [3, 4] })),
  V('Som før, og si et ord som begynner på bokstaven.', an('alpha', { vok: 'Vokal: venstre hånd + høyre fot', kon: 'Konsonant: høyre hånd + venstre fot' }, { via: 'say', iv: [4, 5] })),
  V('Mindre forskjell mellom tonene.', tn('pitch', { L: 'Venstre hånd + høyre fot fram', H: 'Høyre hånd + venstre fot fram' }, { close: 1 }))
]),

X('M22', 'Parallellball', 'M', [], 38, '2 baller (eller skjerf)',
  'En ball i hver hånd. Kast begge rett opp og fang med parallelle eller kryssede armer etter signalet. Kast først, kryss etterpå. Signalene er toner (lydanalyse).', [
  V('Lav tone: fang parallelt. Høy tone: fang med kryssede armer.', tn('pitch', { L: 'Fang parallelt', H: 'Fang med kryssede armer' })),
  V('Kryss beina når du krysser armene.', tn('pitch', { L: 'Parallelt', H: 'Kryss armer og bein' })),
  V('Lang tone: håndflatene ned når du fanger. Kort: opp.', tn('len', { K: 'Håndflater opp', G: 'Håndflater ned' })),
  V('Tonerekker.', tn('seq', { LLH: 'Parallelt', HHL: 'Kryss, høyre arm over', HLH: 'Kryss, venstre arm over', LHL: 'Parallelt, håndflater ned' })),
  V('Svak/sterk tone: svak = lavt kast, sterk = høyt kast. Kryss hver gang.', tn('vol', { S: 'Lavt kast', T: 'Høyt kast' })),
  V('Mindre forskjell mellom tonene.', tn('pitch', { L: 'Parallelt', H: 'Kryssede armer' }, { close: 1 })),
  V('Alle tonetyper om hverandre.', tn('mix', { L: 'Parallelt', H: 'Kryssede armer', K: 'Håndflater opp', G: 'Håndflater ned' }))
], { lydnote: 'Lydanalyse legges til via toner.' }),

X('M23', 'Ball – duk – kombinasjoner', 'M', [], 39, '1 skjerf, 1 ball, øyelapp eller rød-grønne briller',
  'Skjerf i én hånd, ball i den andre. Sving skjerfet hele tiden og kast eller sprett ballen nå og da. Ved signal endres BEGGE bevegelsene. Her trenes øyefokusering: ' + patchTxt, [
  V('Signalet sier hvilken hånd som har ballen.', an('lr', { venstre: 'Ball i venstre, skjerf i høyre', høyre: 'Ball i høyre, skjerf i venstre' }, { iv: [10, 14] })),
  V('Tallet sier skjerfbevegelse.', an('num3', { 1: 'Fram og tilbake', 2: 'Sirkel', 3: 'Høyre–venstre' }, { iv: [10, 14] })),
  V('Vekselvis kast og sprett.', an('num3', { 1: 'Fram og tilbake', 2: 'Sirkel', 3: 'Høyre–venstre' }, { iv: [10, 14] })),
  V('Flere figurer: 4 = åttetall, 5 = trekant, 6 = bølge.', an('num6', { 1: 'Fram og tilbake', 2: 'Sirkel', 3: 'Høyre–venstre', 4: 'Åttetall', 5: 'Trekant', 6: 'Bølge' }, { iv: [9, 12] })),
  V('Bare lyd.', an('num6', { 1: 'Fram og tilbake', 2: 'Sirkel', 3: 'Høyre–venstre', 4: 'Åttetall', 5: 'Trekant', 6: 'Bølge' }, { iv: [9, 12], via: 'say' })),
  V('Regnestykker.', an('num6', { 1: 'Fram og tilbake', 2: 'Sirkel', 3: 'Høyre–venstre', 4: 'Åttetall', 5: 'Trekant', 6: 'Bølge' }, { iv: [9, 12], calc: 1 }))
], { patch: 1 }),

X('M26', 'Stående rotasjoner med kast', 'M', ['RB'], 41, '1 ball',
  'Kast ballen opp, roter kroppen så mange grader som annonseres, og fang. Stå stille før du fanger.', [
  V('90° eller 180°.', an('deg2', { 90: 'Kvart omdreining', 180: 'Halv omdreining' })),
  V('Alle fire: 90°, 180°, 270°, 360°.', an('deg', null, { iv: [4, 6] })),
  V('Tall: 1 = 90°, 2 = 180°, 3 = 270°, 4 = 360°.', an('num4', { 1: '90°', 2: '180°', 3: '270°', 4: '360°' }, { iv: [4, 6] })),
  V('Kast med én hånd, fang med to.', an('deg', null, { via: 'say', iv: [4, 6] })),
  V('Kast med to hender, fang med hånden signalet sier – og roter 180° til den siden.', an('lr', { venstre: 'Roter til venstre, fang med venstre', høyre: 'Roter til høyre, fang med høyre' }, { iv: [4, 6] })),
  V('Farger: rød = 90° til høyre, blå = 90° til venstre, gul = 180°, grønn = 360°.', an('col4', { rød: '90° til høyre', blå: '90° til venstre', gul: '180°', grønn: '360°' }, { iv: [4, 6] })),
  V('Regnestykker.', an('num4', { 1: '90°', 2: '180°', 3: '270°', 4: '360°' }, { calc: 1, iv: [5, 7] })),
  V('Lyd og syn sier ulikt. Det du hører, gjelder.', an('num4', { 1: '90°', 2: '180°', 3: '270°', 4: '360°' }, { via: 'clash', prio: 'say', iv: [5, 7] }))
]),

X('M27', 'Ballkombinasjonskast', 'M', ['RB'], 41, '2 baller, øyelapp eller rød-grønne briller',
  'Én hånd kaster en ball i jevn rytme hele tiden. Den andre kaster eller spretter ball nr. 2 nå og da – når du vil. Ved signal byttes en hånd eller et bein. Her trenes øyefokusering: ' + patchTxt, [
  V('Ved «bytt» bytter hendene oppgave.', cl(['Bytt'], [10, 15])),
  V('Sprett den faste ballen i stedet for å kaste.', cl(['Bytt'], [10, 15])),
  V('Rull ball nr. 1 fram og tilbake med foten. Hånden på motsatt side kaster nå og da.', cl(['Bytt fot'], [10, 15])),
  V('Etter det frie kastet: roter 90° før du fanger.', cl(['Bytt'], [10, 14])),
  V('Fargen sier hva som byttes.', an('col3', { rød: 'Bytt hånd', blå: 'Bytt mellom kast og sprett', gul: 'Bytt til fot' }, { iv: [9, 13] })),
  V('Fang med håndflaten ned.', an('col3', { rød: 'Bytt hånd', blå: 'Bytt mellom kast og sprett', gul: 'Bytt til fot' }, { iv: [8, 12], via: 'say' }))
], { patch: 1 }),

X('M30', 'Øyeposisjoner Kombi', 'M', ['SO', 'SF'], 42, 'Ingen',
  'Se for deg en stor klokke foran deg. Flytt øynene (ikke hodet) til tallet. Samtidig gjør foten en bevegelse.', [
  V('Se til tallet. Tramp med foten på samme side (1–5 høyre, 7–11 venstre).', an('clock', null, { via: 'show', iv: [2.5, 3.5] })),
  V('Tallet sies. Pek på tallet med motsatt hånd.', an('clock', null, { via: 'say', iv: [2.5, 3.5] })),
  V('12 og 6 har byttet plass. Fortsett å trampe.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Klokka sett bakfra.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Klokka vridd 90° mot venstre.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Klokka opp ned. Tegn en sirkel med foten hver gang.', an('clock', null, { via: 'mix', iv: [3, 4] }))
]),

X('M31', 'Sporende øyebevegelser med ball i hånd Kombi', 'M', ['SO'], 43, '1 liten ball',
  'Før ballen i ulike retninger og følg den med øynene, hodet stille. Samtidig gjør beina en oppgave.', [
  V('Opp og ned. Tegn samtidig en sirkel med høyre fot.', cl(['Midten', 'Til høyre', 'Til venstre'], [12, 16])),
  V('Fra side til side. Vipp på tærne i takt.', cl(['Øverst', 'Midten', 'Nederst'], [12, 16])),
  V('Diagonalt med hodet vippet. Stå på ett bein.', cl(['Hodet mot høyre skulder', 'Hodet mot venstre skulder'], [15, 20])),
  V('Kast ballen opp med to hender og følg den. Bytt støttebein på «bytt».', cl(['Bytt'], [10, 14])),
  V('Varier avstand og fart. Løs regnestykkene.', ma(1)),
  V('Si fargen du ser i kanten av skjermen mens du følger ballen.', pe({ rød: 'Si «rød»', blå: 'Si «blå»', gul: 'Si «gul»', grønn: 'Si «grønn»' }, { ms: 900 }))
]),

X('M32', 'Sporende øyebevegelser – prikk Kombi', 'M', ['SO'], 43, 'Skjerm',
  'Følg prikken med øynene, hodet stille. Samtidig gjør beina eller hendene en oppgave.', [
  V('Prikken går opp og ned. Vipp på tærne samtidig.', dt('v')),
  V('Fra side til side. Tegn en sirkel med foten.', dt('h')),
  V('Diagonalt. Klapp hendene på lårene i takt.', dt('d')),
  V('Tall på prikken: si dem høyt og tramp ved partall.', dt('rand', { nums: 1 })),
  V('Raskere. Stå på ett bein.', dt('rand', { sp: 1.6 })),
  V('Sirkel. Legg sammen tallene.', dt('circle', { nums: 1, sp: 1.3 }))
]),

X('M37', 'Stavklapp Solo Kombi', 'M', ['RS'], 46, '1–2 skumgummistaver',
  'Slå staven i takt mot hånden eller låret. Samtidig gjør beina en bevegelse.', [
  V('Slå i takt. Tramp med høyre fot på hvert fjerde slag.', mt(80, { acc: 4 })),
  V('Fargen sier hvor du slår.', mt(75, { ann: { set: 'col3', map: { rød: 'Hånden', blå: 'Venstre lår', gul: 'Høyre lår' }, iv: [6, 9] } })),
  V('Tempoet endrer seg.', mt(80, { vary: 1, acc: 4 })),
  V('To staver vekselvis. Gå på stedet i takt.', mt(70)),
  V('Rytme: to lave, ett høyt slag.', mt(80, { acc: 3 })),
  V('Pauser i rytmen. Beina fortsetter.', mt(80, { gaps: 1 })),
  V('Lukk øynene. «Bytt» = staven over i den andre hånden.', mt(85, { vary: 1, ann: { keys: ['Bytt'], iv: [10, 14] } }))
]),

/* ================= BEVEGELSESFLYT ================= */
X('F1', 'Ballkombinasjonskast Forte', 'F', ['RB'], 49, '2 baller',
  'Én hånd kaster eller spretter en ball i jevn rytme HELE tiden. Den andre hånden kaster ball nr. 2 når signalet kommer (plutselig utfordring). Den faste bevegelsen byttes først etter minst tre signaler.', [
  V('Høyre hånd kaster jevnt. På «nå» kaster venstre ball nr. 2.', fl()),
  V('Sprett den faste ballen i stedet.', fl()),
  V('Etter det plutselige kastet: roter 90° før du fanger.', fl()),
  V('Fargen sier hva ball nr. 2 gjør: rød = kast, blå = sprett.', fl({ set: 'col2', map: { rød: 'Kast', blå: 'Sprett' } })),
  V('Rull én ball med foten fram og tilbake. Hånden på motsatt side kaster på signal.', fl()),
  V('Tall: partall = kast, oddetall = sprett.', fl({ set: 'nums10', map: { even: 'Partall: kast', odd: 'Oddetall: sprett' } })),
  V('Roter 180° etter det plutselige kastet.', fl())
]),

X('F1b', 'Ballkombinasjonskast Forte – øyefokus', 'F', ['RB'], 49, '2 baller, øyelapp eller rød-grønne briller',
  'Som Ballkombinasjonskast Forte. Her trenes øyefokusering: ' + patchTxt, [
  V('Jevne kast med én hånd, ball nr. 2 på «nå».', fl()),
  V('Fokuser bare på den røde ballen (briller) eller den kastede ballen (lapp).', fl()),
  V('Signalet sier kasthøyde.', fl({ keys: ['Høyt', 'Lavt'] })),
  V('Fargen sier hånd for den plutselige ballen.', fl({ set: 'col2', map: { rød: 'Høyre hånd', blå: 'Venstre hånd' } })),
  V('Ball nr. 1 rulles med foten.', fl()),
  V('Roter 90° etter det plutselige kastet.', fl())
], { patch: 1 }),

X('F3', 'Ball-svaiende duk Solo', 'F', [], 50, '1 skjerf, 1 ball, hodetelefoner',
  'Én hånd svinger et skjerf HELE tiden. Den andre kaster eller spretter ballen på signal. Her trenes retningshørsel: lyden i venstre eller høyre øre styrer.', [
  V('Lyd i øret på ballsiden = kast. Lyd i det andre øret = sprett.', fl({ pan: 1, map: { venstre: 'Venstre øre', høyre: 'Høyre øre' } })),
  V('Bytt skjerfhånd hver gang ballen kastes.', fl({ pan: 1 })),
  V('Gå rolig mens du gjør det.', fl({ pan: 1 })),
  V('Ordet sier kast eller sprett, øret sier hvilken hånd.', fl({ pan: 1, keys: ['Kast', 'Sprett'] })),
  V('Lyd i begge ører = bytt både hånd og skjerfbevegelse.', fl({ pan: 1, both: 1 })),
  V('Svak lyd = lavt kast, sterk lyd = høyt kast.', fl({ pan: 1, vol: 1 }))
]),

X('F5', 'Ballkombinasjon med racket Forte', 'F', ['RB'], 51, 'Badmintonracket, 2 softballer, øyelapp eller rød-grønne briller',
  'Sprett en softball på racketen HELE tiden. Den andre hånden kaster eller spretter en ball på signal. Her trenes øyefokusering: ' + patchTxt, [
  V('På «nå»: kast ball nr. 2 opp med den ledige hånden.', fl()),
  V('På «nå»: sprett ball nr. 2 i gulvet.', fl()),
  V('Fargen sier: rød = kast, blå = sprett.', fl({ set: 'col2', map: { rød: 'Kast', blå: 'Sprett' } })),
  V('Etter det plutselige kastet: roter 90° før du fanger.', fl()),
  V('Signalet sier kasthøyde.', fl({ keys: ['Høyt', 'Lavt'] })),
  V('Tall: partall = kast, oddetall = sprett.', fl({ set: 'nums10', map: { even: 'Partall: kast', odd: 'Oddetall: sprett' } }))
], { patch: 1 }),

X('F8', 'Linjehopp Forte', 'F', ['KP', 'RS'], 52, 'Teip eller tau på gulvet, 1 ball',
  'Hopp langs en linje i et fast mønster (det er den kontinuerlige bevegelsen). Signalet gir en plutselig tilleggsoppgave. Ved «begge» lander føttene samtidig.', [
  V('Mønster: venstre – høyre – begge. På «nå»: klapp over hodet.', fl()),
  V('Med kryss: venstre kryss – høyre kryss – begge.', fl()),
  V('Tell hver landing høyt (2, 4, 6 …). På «nå»: kast ballen opp og ta den.', fl()),
  V('Hopp fram og tilbake over linjen. Ordet sier kastehånd.', fl({ keys: ['Venstre', 'Høyre'] })),
  V('Tell med bokstaver (A, B, C …) på hver landing.', fl()),
  V('Fargen sier oppgave: rød = klapp, blå = kast ballen, gul = snu 90°.', fl({ set: 'col3', map: { rød: 'Klapp', blå: 'Kast ballen', gul: 'Snu 90°' } })),
  V('Metronomen gir takten. Hold rytmen når signalene kommer.', fl({ bpm: 100 }))
]),

X('F8b', 'Linjehopp Forte – nye mønstre', 'F', ['KP', 'RS'], 52, 'Teip eller tau på gulvet, 1 ball',
  'Som Linjehopp Forte, med nye mønstre og tilleggsoppgaver.', [
  V('Høyre – venstre – begge, så høyre kryss – venstre kryss – begge. På «nå»: kast ballen.', fl()),
  V('Hopp over linjen: venstre fram – høyre bak – begge fram. På «nå»: snu 90°.', fl()),
  V('Tall og bokstav vekselvis på hver landing: 1A, 2B, 3C …', fl()),
  V('Tallrekke 1, 4, 7, 10 … på hver landing.', fl({ bpm: 90 })),
  V('Signalet sier fangsthånd.', fl({ keys: ['Venstre', 'Høyre'], bpm: 95 })),
  V('Hopp i en firkant: bytt mønster ved hvert hjørne uten å stoppe.', fl())
]),

X('F9', 'Egg-shaker Forte', 'F', ['RS'], 53, '2 egg-shakere',
  'Ett egg i hver hånd. Den ene hånden holder samme rytme HELE tiden. Den andre bytter bevegelse på signal.', [
  V('Høyre rister opp–ned i takt. På signal bytter venstre retning.', fl({ bpm: 90, keys: ['Bytt'] })),
  V('Etter minst tre signaler tar den andre hånden over som «fast».', fl({ bpm: 90, keys: ['Bytt'] })),
  V('Tallet sier rytme for den frie hånden: 1 = hvert slag, 2 = annethvert, 3 = to raske og pause.', fl({ bpm: 90, set: 'num3', map: { 1: 'Hvert slag', 2: 'Annethvert', 3: 'To raske + pause' } })),
  V('Tempoet endrer seg.', fl({ bpm: 85, vary: 1, keys: ['Bytt'] })),
  V('Pauser i metronomen. Den faste hånden fortsetter.', fl({ bpm: 85, gaps: 1, keys: ['Bytt'] })),
  V('Fargen sier retning: rød = opp–ned, blå = fram–bak, gul = side–side.', fl({ bpm: 90, set: 'col3', map: { rød: 'Opp–ned', blå: 'Fram–bak', gul: 'Side–side' } }))
]),

X('F10', 'Øyeposisjoner Forte', 'F', ['SO', 'SF'], 53, '1 skjerf',
  'Gjør en kontinuerlig bevegelse (sving et skjerf eller gå uvanlig). Klokketallet som annonseres er den plutselige utfordringen: se dit med øynene og tilbake til midten.', [
  V('Sving skjerfet i sirkel. Se til tallet på klokka.', an('clock', null, { via: 'show', iv: [3, 4] })),
  V('Tallet sies.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Gå uvanlig: venstre – høyre – begge (små hopp). Tallet sies.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('12 og 6 har byttet plass.', an('clock', null, { via: 'say', iv: [3, 4] })),
  V('Klokka sett bakfra.', an('clock', null, { via: 'mix', iv: [3, 4] })),
  V('Klokka opp ned. Bytt skjerfhånd etter hvert tredje tall.', an('clock', null, { via: 'mix', iv: [3, 4] }))
]),

X('F11', 'Sporende øyebevegelser med ball i hånd Forte', 'F', ['SO'], 54, '1 liten ball, 1 skjerf',
  'Den ene hånden svinger et skjerf (kontinuerlig). Den andre fører en ball, og øynene følger den når signalet kommer.', [
  V('På signal: før ballen opp og ned og følg den med øynene. Skjerfet fortsetter.', fl({ keys: ['Opp–ned', 'Side–side'] })),
  V('Diagonalt med hodet vippet.', fl({ keys: ['Mot høyre skulder', 'Mot venstre skulder'] })),
  V('Gå uvanlig i stedet for skjerfet: venstre – høyre – begge.', fl({ keys: ['Opp–ned', 'Side–side', 'Diagonalt'] })),
  V('Kast ballen opp med to hender og følg den.', fl({ keys: ['Nå'] })),
  V('Øk utslag og fart.', fl({ keys: ['Opp–ned', 'Side–side', 'Diagonalt'] })),
  V('Prikken på skjermen erstatter ballen: følg den mens skjerfet går.', dt('rand', { sp: 1.2 }))
]),

X('F15', 'Svaiende duk Forte', 'F', [], 56, '2 skjerf, sammenrullet håndkle',
  'Stå på et sammenrullet håndkle (ustabilt underlag). Én hånd svinger et skjerf HELE tiden. Den andre gjør en figur når signalet kommer.', [
  V('Høyre svinger fram og tilbake. På «nå»: venstre tegner en sirkel.', fl()),
  V('Kontinuerlig sirkel. Plutselig: åttetall.', fl()),
  V('Tallet sier figur: 1 = sirkel, 2 = åttetall, 3 = trekant, 4 = bølge.', fl({ set: 'num4', map: { 1: 'Sirkel', 2: 'Åttetall', 3: 'Trekant', 4: 'Bølge' } })),
  V('Etter minst tre signaler: bytt hånd for den faste bevegelsen.', fl()),
  V('Lukk øynene. Signalet sies.', fl({ set: 'num4', map: { 1: 'Sirkel', 2: 'Åttetall', 3: 'Trekant', 4: 'Bølge' } })),
  V('Stå på ett bein på håndkleet.', fl()),
  V('Regnestykker: svaret sier figuren.', fl({ set: 'num4', map: { 1: 'Sirkel', 2: 'Åttetall', 3: 'Trekant', 4: 'Bølge' }, calc: 1 }))
], { uu: 1 }),

X('F15b', 'Svaiende duk Forte – toner', 'F', [], 56, '2 skjerf',
  'Én hånd svinger et skjerf HELE tiden. Den andre gjør en figur når tonen kommer (lydanalyse).', [
  V('Lav tone: sirkel. Høy tone: åttetall.', fl({ tone: 'pitch', map: { L: 'Sirkel', H: 'Åttetall' } })),
  V('Lang tone: trekant. Kort tone: bølge.', fl({ tone: 'len', map: { K: 'Bølge', G: 'Trekant' } })),
  V('Tonerekker.', fl({ tone: 'seq', map: { LLH: 'Sirkel', HHL: 'Åttetall', HLH: 'Trekant', LHL: 'Bølge' } })),
  V('Bytt fast hånd etter minst tre toner.', fl({ tone: 'pitch', map: { L: 'Sirkel', H: 'Åttetall' } })),
  V('Mindre forskjell mellom tonene.', fl({ tone: 'pitch', map: { L: 'Sirkel', H: 'Åttetall' }, close: 1 })),
  V('Svak tone: liten figur. Sterk tone: stor figur.', fl({ tone: 'vol', map: { S: 'Liten figur', T: 'Stor figur' } }))
]),

X('F16a', 'Kombinasjon: svaiing + håndkompass', 'F', [], 57, 'Ingen',
  'Len deg rolig fram og tilbake HELE tiden. Tonene gir en plutselig håndoppgave (lydanalyse).', [
  V('Lav tone: høyre hånd peker opp. Høy tone: venstre hånd peker fram.', fl({ tone: 'pitch', map: { L: 'Høyre hånd opp', H: 'Venstre hånd fram' } })),
  V('Lang tone: begge hender ut. Kort: begge ned.', fl({ tone: 'len', map: { K: 'Begge ned', G: 'Begge ut' } })),
  V('Sving fra side til side i stedet.', fl({ tone: 'pitch', map: { L: 'Høyre hånd opp', H: 'Venstre hånd fram' } })),
  V('Tonerekker.', fl({ tone: 'seq', map: { LLH: 'Høyre opp', HHL: 'Venstre fram', HLH: 'Begge ut', LHL: 'Begge ned' } })),
  V('Etter minst tre toner: bytt svaiing (fram–bak eller side–side).', fl({ tone: 'pitch', map: { L: 'Høyre hånd opp', H: 'Venstre hånd fram' } })),
  V('Lukk øynene. Svak/sterk tone.', fl({ tone: 'vol', map: { S: 'Høyre hånd opp', T: 'Venstre hånd fram' } }))
]),

X('F16b', 'Kombinasjon: stavklapp + plutselig kast', 'F', ['RS'], 57, '1 skumgummistav, 1 ball',
  'Slå staven mot låret i takt med metronomen HELE tiden. Ved signal kaster den ledige hånden ballen opp og tar den – uten å miste takten.', [
  V('Hold takten. Kast på «nå».', fl({ bpm: 70 })),
  V('Tempoet endrer seg.', fl({ bpm: 70, vary: 1 })),
  V('Fargen sier oppgave: rød = kast, blå = sprett, gul = klapp på skulderen.', fl({ bpm: 70, set: 'col3', map: { rød: 'Kast', blå: 'Sprett', gul: 'Klapp på skulderen' } })),
  V('Etter minst tre signaler: bytt stavhånd.', fl({ bpm: 75 })),
  V('Pauser i metronomen. Hold takten selv.', fl({ bpm: 75, gaps: 1 })),
  V('Regnestykker: partall = kast, oddetall = sprett.', fl({ bpm: 70, set: 'nums10', map: { even: 'Partall: kast', odd: 'Oddetall: sprett' }, calc: 1 }))
]),

X('F16c', 'Kombinasjon: åttetall + plutselig rotasjon', 'F', ['RB'], 57, '2 markører, 1 ball',
  'Gå HELE tiden i et åttetall rundt to markører. Signalet er den plutselige utfordringen.', [
  V('På «nå»: snu deg én hel runde og fortsett.', fl()),
  V('Tallet sier rotasjon: 1 = 90°, 2 = 180°, 3 = 360°.', fl({ set: 'num3', map: { 1: '90° og tilbake', 2: '180° og tilbake', 3: 'En hel runde' } })),
  V('Sprett en ball mens du går. Snu på signal.', fl()),
  V('Gå sidelengs i åttetallet.', fl({ set: 'num3', map: { 1: '90° og tilbake', 2: '180° og tilbake', 3: 'En hel runde' } })),
  V('Ordet sier rotasjonsretning.', fl({ keys: ['Venstre', 'Høyre'] })),
  V('Rolig jogg.', fl({ set: 'num3', map: { 1: '90° og tilbake', 2: '180° og tilbake', 3: 'En hel runde' } }))
]),

X('F16d', 'Kombinasjon: kast + skjerf – øyefokus', 'F', [], 57, '1 ball, 1 skjerf, øyelapp eller rød-grønne briller',
  'Kast ballen hånd til hånd HELE tiden. Ved signal kaster den ene hånden et skjerf i stedet. Her trenes øyefokusering: ' + patchTxt, [
  V('På «nå»: ett skjerfkast, så tilbake til ballen.', fl()),
  V('Fokuser bare på ballen.', fl()),
  V('Fokuser bare på skjerfet.', fl()),
  V('Ordet sier hånd for skjerfkastet.', fl({ keys: ['Venstre', 'Høyre'] })),
  V('Signalet sier høyde.', fl({ keys: ['Høyt', 'Lavt'] })),
  V('Gå rolig samtidig.', fl())
], { patch: 1 }),

X('F16e', 'Kombinasjon: uvanlig gange + synsfelt', 'F', ['SF'], 57, 'Fri gulvplass',
  'Gå uvanlig HELE tiden (venstre – høyre – begge, små hopp). Farger blinker ute i kanten av skjermen: de er den plutselige utfordringen.', [
  V('Si fargen høyt uten å stoppe.', pe({ rød: 'Si «rød»', blå: 'Si «blå»', gul: 'Si «gul»', grønn: 'Si «grønn»' }, { walk: 1, ms: 1000 })),
  V('Fargen sier oppgave.', pe({ rød: 'Klapp', blå: 'Snu 90°', gul: 'Tramp to ganger', grønn: 'Armsirkel' }, { walk: 1, ms: 1000 })),
  V('Kortere blink.', pe({ rød: 'Klapp', blå: 'Snu 90°', gul: 'Tramp to ganger', grønn: 'Armsirkel' }, { walk: 1, ms: 700 })),
  V('Tall i stedet for farger.', pe({ 1: 'Klapp', 2: 'Snu 90°', 3: 'Tramp to ganger', 4: 'Armsirkel' }, { walk: 1, ms: 800 })),
  V('Både farge og tall. Tallet gjelder.', pe({ 1: 'Klapp', 2: 'Snu 90°', 3: 'Tramp to ganger', 4: 'Armsirkel' }, { walk: 1, ms: 900, clash: 1 })),
  V('Sving et skjerf i stedet for å gå.', pe({ rød: 'Klapp', blå: 'Snu 90°', gul: 'Tramp to ganger', grønn: 'Armsirkel' }, { ms: 700 }))
])
];

/* ---------- planer (fra «Oversiktsplanlegging» i planleggingsheftet) ---------- */
// [basiskompleks, oppfatningskompleks, tyngdepunkt, [øvelse:subkompleks …]]
const PLANS = {
  12: [
    ['E', 'S', 'KP', ['E1:KP', 'E2:UU', 'E3:RB', 'E12:KP']],
    ['M', 'S', 'UU', ['M16:UU', 'M7:KP', 'M26:RB', 'M18:UU']],
    ['F', 'S', 'RB', ['F1:RB', 'F8:KP', 'F15:UU', 'F16c:RB']],
    ['E', 'A', 'RH', ['E7:RH', 'E5:LA', 'E41:RS', 'E4:RH']],
    ['M', 'A', 'LA', ['M19:LA', 'M2:RH', 'M37:RS', 'M22:LA']],
    ['F', 'A', 'RS', ['F9:RS', 'F3:RH', 'F16a:LA', 'F16b:RS']],
    ['E', 'V', 'SO', ['E29:SO', 'E11:SF', 'E36:OF', 'E27:SO']],
    ['M', 'V', 'SF', ['M30:SF', 'M31:SO', 'M27:OF', 'M10:SF']],
    ['F', 'V', 'OF', ['F5:OF', 'F11:SO', 'F10:SF', 'F16d:OF']],
    ['E', 'X', '', ['E20:UU', 'E43:RS', 'E15:SO', 'E24:OF']],
    ['M', 'X', '', ['M12:RB', 'M8:RH', 'M32:SO', 'M23:OF']],
    ['F', 'X', '', ['F8b:KP', 'F15b:LA', 'F16e:SF', 'F1b:OF']]
  ],
  8: [
    ['E', 'S', 'KP', ['E1:KP', 'E2:UU', 'E3:RB', 'E12:KP']],
    ['M', 'S', 'UU', ['M16:UU', 'M7:KP', 'M26:RB', 'M18:UU']],
    ['F', 'A', 'RS', ['F9:RS', 'F3:RH', 'F16a:LA', 'F16b:RS']],
    ['E', 'A', 'RH', ['E7:RH', 'E5:LA', 'E41:RS', 'E4:RH']],
    ['M', 'V', 'SO', ['M31:SO', 'M30:SF', 'M27:OF', 'M32:SO']],
    ['F', 'V', 'SF', ['F10:SF', 'F11:SO', 'F5:OF', 'F16e:SF']],
    ['E', 'X', '', ['E12:KP', 'E4:RH', 'E11:SF', 'E36:OF']],
    ['M', 'X', '', ['M26:RB', 'M37:RS', 'M32:SO', 'M23:OF']]
  ]
};
PLANS[6] = PLANS[8].slice(0, 6);

/* ---------- oppvarming og nedtrapping (permen s. 82–88) ---------- */
const WU = {
  1: { n: 'Briller', t: 'Strak arm, tommelen opp i nesehøyde. Tegn et liggende åttetall i lufta, rolig og sammenhengende: tre runder med venstre, tre med høyre, tre med begge.', eyes: 'Følg tommelen med øynene, hodet stille.' },
  2: { n: 'Hodevri', t: 'Senk haken mot brystet. Rull hodet rolig i en halvsirkel fra skulder til skulder. Ingen rykk, det skal ikke gjøre vondt.' },
  3: { n: 'X-tenkeren', t: 'Lukk øynene og se for deg en stor X. Legg merke til så mange detaljer du kan. Skift farge på X-en underveis.' },
  4: { n: 'Lateral påkobling', t: 'Høyre hånd på navlen. Venstre tommel og to fingre masserer lett punktene rett under kragebeina, på hver side av brystbeinet.', eyes: 'Flytt blikket rolig fra venstre til høyre mens du masserer.', sw: 1 },
  5: { n: 'Hender i pannen', t: 'Legg håndflatene lett på pannen og lukk øynene. Ikke trykk – bare hvil og pust rolig.' },
  6: { n: 'Siktet', t: 'Høyre øre inntil strak høyre arm, se over tommelen mot et punkt langt borte. Tegn store liggende åttetall med hele overkroppen, ca. tre runder.', sw: 1, swt: 'Bytt arm' },
  7: { n: 'Magepusting', t: 'Stå med lukkede øyne og hendene på magen. Pust dypt slik at magen går ut når du puster inn, og inn når du puster ut. Brystet er i ro.', breath: 1 },
  8: { n: 'Bremsen', t: 'Legg høyre legg over venstre kne. Bøy og strekk foten rolig helt ut mens hendene masserer leggen.', sw: 1, swt: 'Bytt bein' },
  9: { n: 'Tankepåkobling', t: 'To fingre gnir lett rett over overleppen. Den andre hånden holder på halebeinet. Pust dypt.', eyes: 'Skift blikket raskt mellom ting nær og langt borte.', sw: 1 },
  10: { n: 'Hæltrykk', t: 'Stå i steg med lett bøyde knær. Løft bakre hæl langsomt så høyt det går, og press den så tungt ned i gulvet. Ti ganger per bein.', sw: 1, swt: 'Bytt bein' },
  11: { n: 'Rekk opp hånden', t: 'Høyre arm rett opp, venstre hånd griper den. Venstre drar eller presser i fire retninger, seks sekunder hver. Høyre arm holder imot uten å bevege seg.', sw: 1, swt: 'Bytt side' },
  12: { n: 'Klemmen', t: 'Høyre hånd klemmer muskelen på toppen av venstre skulder. Pust ut og vri hodet mot venstre, pust inn tilbake, pust ut og senk hodet, pust inn opp, pust ut mot høyre. Tre runder.', sw: 1 },
  13: { n: 'Dyrkeren', t: 'Stå med kryssede bein og armene høyt opp. Bøy deg langsomt fram og før armene ned forbi beina og bakover-opp så langt det går. Rull tilbake. Ca. 30 sekunder per runde.' },
  14: { n: 'Fiksereren', t: 'Stå i steg med bakre bein strakt og vinklet ut. Bøy fremre kne og kjenn strekk i hoften, og strekk deg samtidig opp.', sw: 1, swt: 'Bytt bein' },
  15: { n: 'Følelsespåkobling', t: 'To fingre gnir lett rett under underleppen. Den andre hånden ligger på overkanten av skambeinet. Pust rolig.', eyes: 'Flytt blikket rolig opp og ned.', sw: 1 },
  16: { n: 'Øretrykk', t: 'Brett ut ørekantene mellom tommel og pekefinger, ovenfra og ned til øreflippen, tre ganger. Stryk så begge ørene ovenfra og ned.' },
  17: { n: 'Svimmelknapper', t: 'To fingre gnir lett i gropene bak på hodet, rett under skallekanten ved nakkemusklene. Den andre hånden ligger på navlen.', sw: 1 },
  18: { n: 'Koble sammen', t: 'Kryss venstre bein over høyre og venstre arm over høyre. Fold hendene og vri dem inn mot brystet. Lukk øynene og fordel vekten jevnt.', sw: 1, swt: 'Bytt kryss' }
};
// Tabell fig. 112 (teoridelen s. 52): [nr, A=aktiverende / P=passiv]
const WT = {
  E: {
    opp: { V: [[1, 'A'], [3, 'P'], [4, 'A'], [6, 'A'], [9, 'A'], [11, 'A'], [12, 'P'], [15, 'A'], [16, 'A'], [17, 'P']], A: [[2, 'P'], [3, 'P'], [6, 'A'], [8, 'A'], [10, 'A'], [12, 'P'], [16, 'A']], S: [[6, 'A'], [9, 'A'], [11, 'A'], [12, 'P'], [14, 'P'], [17, 'P']] },
    ned: { V: [[1, 'A'], [6, 'A'], [7, 'P'], [12, 'P'], [15, 'A'], [16, 'A'], [18, 'P']], A: [[2, 'P'], [6, 'A'], [12, 'P'], [16, 'A'], [18, 'P']], S: [[5, 'P'], [6, 'A'], [11, 'A'], [12, 'P'], [14, 'P'], [18, 'P']] }
  },
  M: {
    opp: { V: [[1, 'A'], [4, 'A'], [6, 'A'], [9, 'A'], [12, 'P'], [13, 'A'], [15, 'A'], [17, 'P']], A: [[2, 'P'], [6, 'A'], [8, 'A'], [10, 'A'], [12, 'P'], [16, 'A']], S: [[6, 'A'], [9, 'A'], [12, 'P'], [13, 'A'], [14, 'P'], [17, 'P']] },
    ned: { V: [[1, 'A'], [5, 'P'], [6, 'A'], [7, 'P'], [9, 'A'], [12, 'P'], [13, 'A'], [15, 'A'], [18, 'P']], A: [[2, 'P'], [6, 'A'], [12, 'P'], [16, 'A'], [18, 'P']], S: [[5, 'P'], [6, 'A'], [9, 'A'], [12, 'P'], [13, 'A'], [14, 'P'], [18, 'P']] }
  },
  F: {
    opp: { V: [[1, 'A'], [3, 'P'], [4, 'A'], [6, 'A'], [11, 'A'], [12, 'P'], [16, 'A'], [17, 'P']], A: [[2, 'P'], [3, 'P'], [6, 'A'], [8, 'A'], [10, 'A'], [12, 'P'], [16, 'A'], [17, 'P']], S: [[6, 'A'], [11, 'A'], [12, 'P'], [14, 'P']] },
    ned: { V: [[1, 'A'], [6, 'A'], [7, 'P'], [11, 'A'], [12, 'P'], [16, 'A'], [18, 'P']], A: [[2, 'P'], [5, 'P'], [6, 'A'], [12, 'P'], [16, 'A'], [18, 'P']], S: [[5, 'P'], [6, 'A'], [11, 'A'], [12, 'P'], [14, 'P'], [18, 'P']] }
  }
};

/* ---------- avslappingsleker for trening alene ---------- */
const LEK = [
  'Veggball: kast en ball mot veggen og ta den igjen. Hvor mange klarer du på rad?',
  'Racketsjonglering: hvor mange slag på rad klarer du med softballen på racketen?',
  'Treff målet: sett en bøtte eller kurv tre meter unna og kast ballene oppi.',
  'Ballsamling: sprett en ball rundt i rommet og samle de andre ballene på ett sted uten å miste sprettet.',
  'Skjerfhimmel: kast tre skjerf opp samtidig og prøv å ta alle før de lander.',
  'Rolig pause: legg et lite puslespill eller en kabal i fem minutter.'
];

/* ---------- øktoppsett for voksne (teoridelen s. 54) ---------- */
const STRUCT = {
  60: [['opp', 5], ['rep', 5], ['h', 10], ['h', 10], ['lek', 5], ['h', 10], ['h', 10], ['ned', 5]],
  45: [['opp', 4], ['rep', 4], ['h', 10], ['lek', 5], ['h', 10], ['h', 8], ['ned', 4]],
  30: [['opp', 3], ['rep', 3], ['h', 8], ['lek', 5], ['h', 8], ['ned', 3]],
  10: [['opp', 1], ['h', 9]]
};
