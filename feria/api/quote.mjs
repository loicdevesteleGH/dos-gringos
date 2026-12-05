// Offerteformulier: stuurt de aanvraag naar Dos Gringos en een bevestiging naar de bezoeker, via Resend.
// Nodig in Vercel: RESEND_API_KEY. Optioneel: QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL.

const TO = process.env.QUOTE_TO_EMAIL || 'info@dos-gringos.be';
const FROM = process.env.QUOTE_FROM_EMAIL || 'Dos Gringos <offerte@dos-gringos.be>';
const REPLY_TO_DOS_GRINGOS = 'info@dos-gringos.be';

const MAX_BODY = 12000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map(); // per instantie, best effort

const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const line = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '');
const block = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, max) : '');
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (body, status = 200) => Response.json(body, { status });

function limited(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter(t => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

function table(rows) {
  return `<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#5b6766;padding-right:16px;vertical-align:top">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`)
    .join('')}</table>`;
}

const wrap = inner => `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#16201f">${inner}</div>`;

async function sendMail(payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try {
    if (!origin || new URL(origin).host !== host) return json({ ok: false }, 403);
  } catch {
    return json({ ok: false }, 403);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ ok: false }, 413);

  let body;
  try { body = JSON.parse(raw); } catch { return json({ ok: false }, 400); }

  // Honeypot: mensen vullen dit nooit in. Doe alsof het gelukt is.
  if (line(body.company, 200)) return json({ ok: true });

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json({ ok: false }, 429);

  const name = line(body.name, 120);
  const email = line(body.email, 200);
  const phone = line(body.phone, 40);
  const message = block(body.message, 3000);
  const details = Array.isArray(body.details)
    ? body.details.slice(0, 12).map(r => [line(r && r.k, 40), line(r && r.v, 300)]).filter(([k, v]) => k && v)
    : [];

  const errors = [];
  if (!name) errors.push('name');
  if (!emailOk(email)) errors.push('email');
  if (phone.replace(/\D/g, '').length < 8) errors.push('phone');
  if (errors.length) return json({ ok: false, errors }, 422);

  if (!process.env.RESEND_API_KEY) {
    console.error('quote: RESEND_API_KEY ontbreekt');
    return json({ ok: false }, 500);
  }

  const get = k => (details.find(([key]) => key === k) || [])[1] || '';
  const subject = line(`Offerte-aanvraag: ${get('Feest') || 'feest'}, ${get('Gasten') || '?'} gasten`, 150);
  const contactRows = [['Naam', name], ['E-mail', email], ['Telefoon', phone]];

  const notify = {
    from: FROM,
    to: [TO],
    reply_to: email,
    subject,
    text: [
      'Nieuwe offerte-aanvraag via dos-gringos.be',
      '',
      ...[...contactRows, ...details].map(([k, v]) => `${k}: ${v}`),
      '',
      'Bericht:',
      message || '-',
      '',
      'Antwoorden op deze mail gaat rechtstreeks naar de klant.'
    ].join('\n'),
    html: wrap(
      `<p style="margin:0 0 16px"><strong>Nieuwe offerte-aanvraag via dos-gringos.be</strong></p>${table([...contactRows, ...details])}` +
        `<p style="margin:20px 0 4px;color:#5b6766">Bericht</p><p style="margin:0;white-space:pre-wrap">${esc(message || '-')}</p>` +
        `<p style="margin:24px 0 0;color:#5b6766;font-size:13px">Antwoorden op deze mail gaat rechtstreeks naar de klant.</p>`
    )
  };

  // Bevestiging bevat alleen vaste tekst en het overzicht, geen vrij bericht: zo is ze nutteloos voor spammers.
  const intro = 'Bedankt voor je aanvraag bij Dos Gringos! We hebben ze goed ontvangen. Kristof en Ann nemen zo snel mogelijk contact met je op.';
  const outro = 'Iets aanpassen of een vraag? Antwoord gewoon op deze mail, of bel 0476 79 99 87. Tot snel!';
  const confirm = {
    from: FROM,
    to: [email],
    reply_to: REPLY_TO_DOS_GRINGOS,
    subject: 'We hebben je aanvraag goed ontvangen',
    text: [intro, '', 'Je aanvraag:', ...details.map(([k, v]) => `${k}: ${v}`), '', outro, '', 'Dos Gringos'].join('\n'),
    html: wrap(
      `<p style="margin:0 0 16px">${esc(intro)}</p><p style="margin:0 0 8px;color:#5b6766">Je aanvraag</p>${table(details)}` +
        `<p style="margin:20px 0 0">${esc(outro)}</p><p style="margin:16px 0 0">Dos Gringos</p>`
    )
  };

  try {
    await sendMail(notify);
  } catch (err) {
    console.error('quote: melding mislukt', err.message);
    return json({ ok: false }, 502);
  }

  try {
    await sendMail(confirm);
  } catch (err) {
    // De aanvraag is binnen; een mislukte bevestiging mag de bezoeker niet blokkeren.
    console.error('quote: bevestiging mislukt', err.message);
  }

  return json({ ok: true });
}
