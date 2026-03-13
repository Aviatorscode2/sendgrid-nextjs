import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(request) {
  try {
    const { to, subject, text, html } = await request.json();

    if (!to || !subject || (!text && !html)) {
      return Response.json(
        { error: "Missing required fields: to, subject, and text or html" },
        { status: 400 }
      );
    }

    const message = {
      to,
      from: process.env.SENDGRID_FROM_EMAIL,
      subject,
      ...(text && { text }),
      ...(html && { html }),
    };

    await sgMail.send(message);

    return Response.json({ success: true, message: "Email sent" });
  } catch (error) {
    console.error("SendGrid error:", error?.response?.body || error.message);

    return Response.json(
      { error: "Failed to send email" },
      { status: error?.code || 500 }
    );
  }
}
