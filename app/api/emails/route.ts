import Welcome, { welcomeSubject } from "@/emails/Welcome";
import schema from "./schema";
import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const validation = schema.safeParse(await req.json());

  if (!validation.success)
    return NextResponse.json(
      { message: "Invalid Request, validation failed!" },
      { status: 400 }
    );

  // Only validated values go into the mail; the confirmation is written in
  // the language of the page the form was sent from.
  const { firstname, email, lang } = validation.data;

  const { data, error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: [email],
    subject: welcomeSubject(firstname, lang),
    react: Welcome({ firstname, lang }),
  });

  if (error)
    return NextResponse.json(
      { "Internal server error: ": error },
      { status: 500 }
    );

  return NextResponse.json({ "Success, data: ": data }, { status: 200 });
}
