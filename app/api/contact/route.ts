// app/api/contact/route.ts
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const receiverEmail = process.env.LEO_EMAIL || "leo@example.com";

const ContactSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email(),
  occasion: z.string(),
  eventDate: z.string(),
  budget: z.string(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid form data details" }, { status: 400 });
    }

    const { name, phone, email, occasion, eventDate, budget, message } = parsed.data;

    console.log("Received custom order request details:", parsed.data);

    if (resend) {
      await resend.emails.send({
        from: "Bake with Leo Orders <orders@bakewithleo.com>",
        to: receiverEmail,
        replyTo: email,
        subject: `New Cake Request — ${occasion} — ${name}`,
        html: `
          <h2>New Cake Request from ${name}</h2>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Occasion:</strong> ${occasion}</p>
          <p><strong>Event Date:</strong> ${eventDate}</p>
          <p><strong>Budget:</strong> ${budget}</p>
          <p><strong>Design details:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
        `,
      });
      return NextResponse.json({ success: true, via: "resend" });
    } else {
      console.warn("RESEND_API_KEY is not defined. Simulating successful form submission.");
      return NextResponse.json({ success: true, via: "mock" });
    }
  } catch (error: any) {
    console.error("API error submitting order form:", error);
    return NextResponse.json({ error: error.message || "Failed to process request" }, { status: 500 });
  }
}
