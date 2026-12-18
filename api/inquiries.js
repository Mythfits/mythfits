import { Resend } from "resend";
import { MAX_BODY, helpLabel, validateInquiry } from "../server/validate-inquiry.js";

const resend = new Resend(process.env.RESEND_API_KEY);

function reply(status, body) {
  return Response.json(body, { status });
}

export async function POST(request) {
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) {
    return reply(413, { ok: false, error: "That message is too long to send." });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return reply(400, { ok: false, error: "We could not read that submission." });
  }

  if (String(body?.company || "").trim()) return reply(201, { ok: true });

  const { inquiry, errors } = validateInquiry(body ?? {});
  if (Object.keys(errors).length) return reply(400, { ok: false, errors });

  // The environment variable names predate the inquiry form and are kept so
  // the existing Vercel configuration continues to work.
  const { error } = await resend.emails.send({
    from: process.env.IDEAS_FROM,
    to: process.env.IDEAS_TO.split(",").map((address) => address.trim()),
    replyTo: inquiry.email,
    subject: `New inquiry from ${inquiry.name}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Business or organization: ${inquiry.organization || "Not shared"}`,
      `Type of help: ${helpLabel(inquiry.help) || "Not chosen"}`,
      "",
      "What they are trying to accomplish:",
      inquiry.message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend failed to send inquiry", error);
    return reply(502, { ok: false, error: "We could not send your message. Please try again." });
  }

  return reply(201, { ok: true });
}
