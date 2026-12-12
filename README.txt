NAAM JAP · MALA — install it as an app on your phone
=====================================================

This folder is the complete app. Put it on a free website once, then install it
from your phone. After the first visit it works offline, without claude.ai.

1) PUT IT ONLINE (free, about 2 minutes, on a computer)
   a. Go to  https://app.netlify.com/drop
   b. Drag this whole ZIP file (or the unzipped folder) onto the page.
   c. You get a web address like  https://something-123.netlify.app
   d. Sign up (free) and "claim" the site right away. Netlify deletes
      unclaimed sites within about an hour.
      Optional: in Site settings you can rename it, e.g. naamjap-yourname.netlify.app

2) INSTALL ON YOUR PHONE
   Android (Chrome): open your address → menu ⋮ → "Install app" (or "Add to Home screen").
   iPhone (Safari):  open your address → Share □↑ → "Add to Home Screen".
   The mala icon appears with your other apps. Open it once while online;
   after that it works without internet.

3) MOVE YOUR EXISTING COUNT (optional)
   In the old version: Settings → Backup → "Copy backup code".
   In the installed app: Settings → Backup → paste the code → "Restore".

GROUP JAP: to let a group see each other's jap, first follow SETUP-GUIDE.txt
(free Firebase database, about 20–30 minutes). Without it the app works fully
for personal jap; only the 👥 group screen asks for setup.

Files: index.html (the app), manifest.webmanifest + icons (install details),
sw.js (offline support), firebase-config.js (your group settings),
firestore.rules (database rules), SETUP-GUIDE.txt (group setup). To update later, drop the new folder onto your site
in Netlify (Deploys → drag and drop).

-----------------------------------------------------
हिंदी में संक्षेप में
1) कंप्यूटर पर https://app.netlify.com/drop खोलें और यह ZIP फ़ाइल वहाँ खींचकर छोड़ें।
   मुफ़्त खाता बनाकर साइट को तुरंत "claim" करें, वरना लगभग एक घंटे में वह हट जाती है।
2) फ़ोन पर वह पता खोलें → Android: ⋮ → "Install app"; iPhone: Share → "Add to Home Screen"।
3) एक बार इंटरनेट के साथ खोलने के बाद ऐप बिना इंटरनेट के भी चलेगा।

=====================================================
WHAT'S NEW (v2) — नया क्या है
-----------------------------------------------------
IMPORTANT, ONCE: the group creator must paste the new firestore.rules into
Firebase console → Firestore Database → Rules → Publish. Without it photos in
chat and "remove duplicate names" will not work. Everything else works anyway.
ज़रूरी, एक बार: समूह बनाने वाले को नई firestore.rules फ़ाइल Firebase में
Rules टैब में पेस्ट करके Publish करनी है, तभी चैट में फ़ोटो और डुप्लीकेट
नाम हटाना चलेगा।

• Group chat like WhatsApp: your own messages, emoji, photos, 🕓/✓ ticks
• Offline: group screen and chat keep working without internet; messages go
  when the internet returns
• Group creator can remove duplicate names; their count stays in the sankalp
• Family ranking: today / this week / this month, with a picture card for WhatsApp
• Month calendar in "Your sadhana", plus a year report card
• Vrat & tithi: Ekadashi, Purnima, Amavasya worked out on the phone, Ekadashi
  sankalp, and a calendar file for the next 12 months
• Festival decoration (Diwali, Holi, Janmashtami, Navratri, Shivratri…)
• New background sound: river and crickets (Settings → Background sound)
• Bead vibration now also tried on iPhone (works where the iPhone allows it)
• Aarti at each completed mala, night mode, big letters (Settings)
• Private (निजी) / Anushthan / Group: choose on the main screen which jap you are doing;
  each is counted separately, the group sees only group jap
• Pace: average time per mala and per naam in "Your sadhana" and in the group list
• Sanyam mode (Settings, off by default): a minimum time per naam set from the
  mantra; "gentle reminder" or "strict lock"; a 🪷 next to your name in the group
• Prarthana can now be a Shubh avsar: birthday, punyatithi, exam/job, with a date
  and who offered how many malas

To try without touching your real group: open your site address with ?demo=1
at the end.
