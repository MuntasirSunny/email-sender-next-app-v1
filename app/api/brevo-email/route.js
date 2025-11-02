export async function POST(req) {
  try {
    const { email, subject, body } = await req.json();

    if (!email || !subject || !body) {
      return Response.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Send email using Brevo API
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: "Toofan Games", email: "info.orbitdsl@gmail.com" },
        to: [{ email: email }],
        subject,
        htmlContent: body,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      return Response.json(
        { success: false, message: result?.message || "Failed to send email" },
        { status: response.status }
      );
    }

    return Response.json({ success: true, data: result }, { status: 200 });
  } catch (error) {
    console.error("Email sending failed:", error);
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}