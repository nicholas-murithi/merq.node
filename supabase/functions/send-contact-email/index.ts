// supabase/functions/send-contact-email/index.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const NOTIFY_EMAIL = "nicholas960murithi@gmail.com";// where YOU want to receive messages

Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const record = payload.record; // the new row from contact_messages

    const emailBody = `
      New contact form submission on MERQ.node:

      Name: ${record.name}
      Email: ${record.email}
      What they need: ${record.track || "Not specified"}

      Message:
      ${record.message}
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "MERQ.node <onboarding@resend.dev>",
        to: NOTIFY_EMAIL,
        subject: `New project inquiry from ${record.name}`,
        text: emailBody,
      }),
    });

    const data = await res.json();

    return new Response(JSON.stringify({ success: true, data }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: String(error) }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
});