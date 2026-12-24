// Lager innlest tale med Google Cloud Text-to-Speech.
// Kjøres av GitHub Actions (.github/workflows/tale.yml) med nøkkelen i secret GOOGLE_TTS_KEY.
import fs from 'node:fs';
const KEY = process.env.GOOGLE_TTS_KEY;
if (!KEY) { console.error('Mangler GOOGLE_TTS_KEY'); process.exit(1); }
const API = 'https://texttospeech.googleapis.com/v1';
const H = { 'X-Goog-Api-Key': KEY, 'Content-Type': 'application/json' };
const cfg = JSON.parse(fs.readFileSync('tts/config.json', 'utf8'));

// rett uttale: «fire» og tallet 4 leses ellers som engelsk «fire» (brann). Skrivemåten «Fiire» ble valgt ved lytting.
export function uttale(t) { let r = t.replace(/(?<![\d,.])4(?![\d,.]\d)/g, 'fiire').replace(/(?<![\p{L}])fire(?![\p{L}])/giu, 'fiire'); return /^fiire/.test(r) ? 'F' + r.slice(1) : r; }
export function fnv(s) { let h = 0x811c9dc5; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }

async function voices() {
  const r = await fetch(`${API}/voices?languageCode=nb-NO`, { headers: H });
  if (!r.ok) throw new Error('voices ' + r.status + ' ' + await r.text());
  return (await r.json()).voices.filter(v => v.languageCodes.some(l => /^(nb|no)/i.test(l)));
}
async function synth(text, voice, rate = 1, cp) {
  text = uttale(text);
  const body = { input: cp ? { text, customPronunciations: { pronunciations: cp } } : { text }, voice: { languageCode: 'nb-NO', name: voice }, audioConfig: { audioEncoding: 'MP3', sampleRateHertz: 24000 } };
  if (rate !== 1) body.audioConfig.speakingRate = rate;
  for (let i = 0; i < 8; i++) {
    const r = await fetch(`${API}/text:synthesize`, { method: 'POST', headers: H, body: JSON.stringify(body) });
    if (r.ok) return Buffer.from((await r.json()).audioContent, 'base64');
    const t = await r.text();
    if (r.status === 429 || r.status >= 500) { await new Promise(s => setTimeout(s, 3000 * (i + 1))); continue; }
    throw new Error(`synth ${voice} ${r.status} ${t}`);
  }
  throw new Error('for mange forsøk');
}

if (cfg.mode === 'samples') {
  const vs = await voices();
  fs.writeFileSync('tts/voices.json', JSON.stringify(vs, null, 1));
  fs.mkdirSync('tts/samples', { recursive: true });
  for (const v of vs) {
    try { fs.writeFileSync(`tts/samples/${v.name}.mp3`, await synth(cfg.sample, v.name)); console.log('ok', v.name); }
    catch (e) { console.log('feil', v.name, e.message); }
  }
} else if (cfg.mode === 'build') {
  const lines = JSON.parse(fs.readFileSync('tts/lines.json', 'utf8'));
  fs.mkdirSync('audio', { recursive: true });
  const todo = lines.filter(t => !fs.existsSync(`audio/${fnv(t)}.mp3`));
  let made = 0, fail = 0, i = 0;
  const worker = async () => { while (i < todo.length) { const t = todo[i++];
    try { fs.writeFileSync(`audio/${fnv(t)}.mp3`, await synth(t, cfg.voice, cfg.rate || 1)); if (++made % 200 === 0) console.log('laget', made); }
    catch (e) { fail++; console.log('feil:', JSON.stringify(t), e.message.slice(0, 200)); } } };
  await Promise.all(Array.from({ length: 6 }, worker));
  const have = lines.map(fnv).filter(h => fs.existsSync(`audio/${h}.mp3`));
  fs.writeFileSync('audio/index.json', JSON.stringify({ voice: cfg.voice, n: have.length, h: [...new Set(have)].sort() }));
  console.log('ferdig: laget', made, 'feil', fail, 'totalt', have.length, 'av', lines.length);
}

// prøveklipp for uttale: tts/test.json = [{id, text, cp?}]
if (fs.existsSync('tts/test.json')) {
  fs.mkdirSync('tts/test', { recursive: true });
  for (const t of JSON.parse(fs.readFileSync('tts/test.json', 'utf8'))) {
    const f = `tts/test/${t.id}.mp3`; if (fs.existsSync(f)) continue;
    try { fs.writeFileSync(f, await synth(t.text, cfg.voice, cfg.rate || 1, t.cp)); console.log('test ok', t.id); }
    catch (e) { console.log('test feil', t.id, e.message.slice(0, 300)); }
  }
}
