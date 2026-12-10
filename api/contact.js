// Vercel serverless function: sends contact form messages via Resend.
// Needs these environment variables in Vercel (Settings > Environment Variables):
//   RESEND_API_KEY  - your Resend API key
//   CONTACT_TO      - where messages go (e.g. chris@christophereccles.co.uk)
//   CONTACT_FROM    - optional; e.g. "Website <website@christophereccles.co.uk>" once the domain is verified in Resend.
//                     Until then the default onboarding@resend.dev sender is used (it can only send to your own Resend account email).

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

module.exports = async (req, res) => {
  // Health check: shows only whether the settings exist, never their values.
  if (req.method === "GET") {
    return res.status(200).json({ ok: true, configured: Boolean((process.env.RESEND_API_KEY || process.env.RESEND_API) && process.env.CONTACT_TO), customSender: Boolean(process.env.CONTACT_FROM) });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Use POST." });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 200);
  const village = String(body.village || "").trim().slice(0, 50);
  const message = String(body.message || "").trim().slice(0, 5000);

  // Honeypot: real people never fill this hidden field.
  if (body.website) return res.status(200).json({ ok: true });

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: "Please add your name, a valid email address and a message." });
  }

  const key = process.env.RESEND_API_KEY || process.env.RESEND_API;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    return res.status(500).json({ ok: false, error: "The message service isn't set up yet. Please email chris@christophereccles.co.uk instead." });
  }

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Website message from ${name}${village ? " (" + village + ")" : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nArea: ${village || "Not given"}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Area:</b> ${esc(village || "Not given")}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!r.ok) {
    return res.status(502).json({ ok: false, error: "Your message couldn't be sent. Please email chris@christophereccles.co.uk instead." });
  }
  return res.status(200).json({ ok: true });
};
