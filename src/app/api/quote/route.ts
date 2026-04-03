import { NextRequest, NextResponse } from "next/server";
import { quoteSchema } from "@/lib/validators";
import { sendQuoteNotification } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = quoteSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: result.error.flatten() },
        { status: 400 }
      );
    }

    // Send email notification (non-blocking failure — still return success to user)
    const emailSent = await sendQuoteNotification(result.data);
    if (!emailSent) {
      console.error("Email notification failed for:", result.data.email);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Quote form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again." },
      { status: 500 }
    );
  }
}
