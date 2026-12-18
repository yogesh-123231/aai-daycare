import { validateContact } from "@/lib/contact";

const failure = (status) => Response.json({ success: false }, { status });

export async function POST(request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return failure(415);
  }

  let input;
  try {
    // Bound streamed requests too, even when Content-Length is absent.
    let size = 0;
    const chunks = [];
    for await (const chunk of request.body) {
      size += chunk.byteLength;
      if (size > 32768) return failure(413);
      chunks.push(chunk);
    }
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return failure(400);
  }

  const { fields } = validateContact(input);
  if (!fields) return failure(400);
  const key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!key) return failure(503);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        access_key: key,
        from_name: "Aai Daycare Website",
        subject: "New Website Enquiry - Aai Daycare | " + (fields.subject || "General enquiry"),
        replyto: fields.email,
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        "Enquiry subject": fields.subject || "General enquiry",
        message: fields.message,
        "Privacy policy accepted": "Yes",
        botcheck: false,
      }),
    });
    if (!response.ok || (await response.json()).success !== true) return failure(502);
    return Response.json({ success: true });
  } catch {
    return failure(502);
  }
}
