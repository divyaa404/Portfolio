import { NextResponse } from "next/server";

// ─── POST handler ────────────────────────────────────────────────────────────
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

    // Format timestamp in IST
    const now = new Date();
    const timestamp = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    // ── Save to Google Sheets via Apps Script Web App ─────────────────────
    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const isValidScriptUrl = scriptUrl && scriptUrl.startsWith("https://script.google.com");

    if (!isValidScriptUrl) {
      console.warn("GOOGLE_SCRIPT_URL not configured yet — skipping Google Sheets.");
    } else {
      try {
        const sheetRes = await fetch(scriptUrl!, {
          method: "POST",
          headers: { "Content-Type": "text/plain" }, // Apps Script requires text/plain to avoid CORS preflight
          body: JSON.stringify({
            timestamp,
            name,
            email,
            phone,
            subject,
            description,
            referenceLink: referenceLink || "—",
          }),
          redirect: "follow",
        });

        const resText = await sheetRes.text();
        console.log("Google Sheets response:", resText);
      } catch (sheetErr: any) {
        console.error("Google Sheets fetch error:", sheetErr.message);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Details saved successfully!",
    });
  } catch (error: any) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
