// Sends one "yaad dilao" push to one group member. Called by the app when someone taps the button.
const webpush = require('web-push');

const HOSTS = ['fcm.googleapis.com', 'updates.push.services.mozilla.com', 'web.push.apple.com', 'push.apple.com', 'wns2-par02p.notify.windows.com'];
const ok = h => HOSTS.some(x => h === x || h.endsWith('.' + x) || h.endsWith('.notify.windows.com'));

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ ok: false, e: 'POST only' }); return; }
  try {
    const pub = process.env.VAPID_PUBLIC_KEY, pri = process.env.VAPID_PRIVATE_KEY;
    if (!pub || !pri) { res.status(500).json({ ok: false, e: 'keys missing' }); return; }
    let b = req.body;
    if (typeof b === 'string') b = JSON.parse(b);
    const sub = b && b.sub;
    if (!sub || typeof sub.endpoint !== 'string' || !sub.keys) { res.status(400).json({ ok: false, e: 'bad sub' }); return; }
    const u = new URL(sub.endpoint);
    if (u.protocol !== 'https:' || !ok(u.hostname)) { res.status(400).json({ ok: false, e: 'bad host' }); return; }
    const from = String(b.from || '').replace(/[<>]/g, '').slice(0, 30).trim();
    const hi = b.lang !== 'en';
    const title = hi ? 'नाम जप' : 'Naam Jap';
    const body = hi
      ? (from ? from + ' ने याद दिलाया 🙏' : 'याद दिलाया 🙏') + ' आज का जप अभी बाकी है। राधे राधे 🌼'
      : (from ? from + ' sent a reminder 🙏' : 'A reminder 🙏') + " Today's jap is still pending. Radhe Radhe 🌼";
    webpush.setVapidDetails('mailto:naamjap@example.com', pub, pri);
    await webpush.sendNotification(sub, JSON.stringify({ title, body, tag: 'nudge' }), { TTL: 6 * 3600, urgency: 'high' });
    res.status(200).json({ ok: true });
  } catch (e) {
    const gone = e && (e.statusCode === 404 || e.statusCode === 410);
    res.status(gone ? 410 : 500).json({ ok: false, e: String((e && e.message) || e).slice(0, 120) });
  }
};
