import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, description, referenceLink } = body;

    // Server-side validation
    if (!name || !email || !phone || !subject || !description) {
      return NextResponse.json(
        { error: "All fields except reference link are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY is not defined. Simulating email send in development.");
      // Simulate success in development if key is not configured yet
      return NextResponse.json({
        success: true,
        message: "Simulated submission (RESEND_API_KEY environment variable is not set).",
      });
    }

    const resend = new Resend(apiKey);
    const toEmail = process.env.TEAM_INBOX_EMAIL || "divya@example.com";

    // Send email using Resend
    // By default, Resend's free tier can send to the owner's verified address.
    // The "from" address must be verified or "onboarding@resend.dev" for testing.
    const emailResult = await resend.emails.send({
      from: "Agency Portfolio <onboarding@resend.dev>",
      to: toEmail,
      subject: `New Lead: [${subject}] from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 8px; background-color: #fafafa;">
          <h2 style="color: #f97316; margin-top: 0;">New Portfolio Inquiry</h2>
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 20px 0;" />
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 150px; color: #71717a;">Name:</td>
              <td style="padding: 6px 0; color: #18181b; font-size: 16px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #71717a;">Email:</td>
              <td style="padding: 6px 0; color: #18181b; font-size: 16px;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #71717a;">Phone:</td>
              <td style="padding: 6px 0; color: #18181b; font-size: 16px;"><a href="tel:${phone}">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #71717a;">Subject:</td>
              <td style="padding: 6px 0;"><span style="background-color: #ffedd5; color: #ea580c; padding: 4px 8px; border-radius: 4px; font-size: 0.875rem; font-weight: 600;">${subject}</span></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; font-weight: bold; color: #71717a;">Reference Link:</td>
              <td style="padding: 6px 0; font-size: 16px;">${referenceLink ? `<a href="${referenceLink}" target="_blank" rel="noopener noreferrer">${referenceLink}</a>` : "Not provided"}</td>
            </tr>
          </table>

          <div style="background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 6px; padding: 16px; margin-top: 10px;">
            <strong style="display: block; margin-bottom: 8px; color: #52525b;">Message / Description:</strong>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.5; color: #18181b; font-size: 15px;">${description}</p>
          </div>
        </div>
      `,
    });

    if (emailResult.error) {
      console.error("Resend API error:", emailResult.error);
      return NextResponse.json({ error: emailResult.error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data: emailResult.data });
  } catch (error: any) {
    console.error("Inquiry route error:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
