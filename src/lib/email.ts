import { Resend } from "resend";
import type { QuoteFormData } from "./validators";
import { company } from "@/data/company";

const serviceLabels: Record<string, string> = {
  "waste-management": "Waste Collection & Removal",
  "field-cleanup-staffing": "On-Site Cleanup Staffing",
  "setup-teardown": "Set-Up & Tear-Down",
  "pressure-washing": "Pressure Washing & Interior",
};

export async function sendQuoteNotification(
  data: QuoteFormData
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY not configured");
    return false;
  }

  const resend = new Resend(apiKey);

  const servicesText = data.services
    .map((s) => serviceLabels[s] ?? s)
    .join(", ");

  const rows = [
    ["Name", data.name],
    ["Phone", `<a href="tel:${data.phone}">${data.phone}</a>`],
    ["Email", `<a href="mailto:${data.email}">${data.email}</a>`],
    ["Services", servicesText],
    ["Event Address", data.event_address],
    ["Start Date", data.start_date],
    ["End Date", data.end_date],
  ];

  if (data.time_frame) rows.push(["Time Frame", data.time_frame]);
  if (data.message) rows.push(["Message", data.message]);

  const html = `
    <h2>New Quote Request</h2>
    <table style="border-collapse:collapse;width:100%;max-width:500px">
      ${rows
        .map(
          ([label, val]) =>
            `<tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${val}</td></tr>`
        )
        .join("")}
    </table>
  `;

  try {
    await resend.emails.send({
      from: `No Ka Oi Quotes <quotes@${process.env.RESEND_DOMAIN || "resend.dev"}>`,
      to: company.email,
      subject: `New Quote — ${data.name} — ${servicesText}`,
      html,
    });
    return true;
  } catch (error) {
    console.error("Failed to send quote notification:", error);
    return false;
  }
}
