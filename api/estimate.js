function sendJson(response, status, payload) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(payload));
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  if (!request.headers["content-type"]?.includes("application/json")) {
    return sendJson(response, 415, { error: "Expected a JSON request." });
  }

  let body = request.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return sendJson(response, 400, { error: "Invalid request." });
    }
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return sendJson(response, 400, { error: "Invalid request." });
  }

  if (typeof body.company === "string" && body.company.trim()) {
    return sendJson(response, 200, { ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "";
  const details = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > 120 ||
    contact.length < 3 ||
    contact.length > 180 ||
    service.length < 2 ||
    service.length > 100 ||
    details.length > 2000
  ) {
    return sendJson(response, 400, { error: "Please check the form and try again." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.ESTIMATE_TO_EMAIL;
  const sender = process.env.ESTIMATE_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    return sendJson(response, 503, {
      error: "Estimate requests are not configured yet. Please call 516-902-2161.",
    });
  }

  const emailText = [
    "A new estimate request was submitted on the Long Lawn Care website.",
    "",
    `Name: ${name}`,
    `Contact: ${contact}`,
    `Service: ${service}`,
    `Details: ${details || "Not provided"}`,
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        subject: "New Long Lawn Care estimate request",
        text: emailText,
      }),
    });

    if (!resendResponse.ok) {
      console.error("Resend rejected an estimate email.", resendResponse.status);
      return sendJson(response, 502, {
        error: "We couldn’t send your request right now. Please try again later.",
      });
    }

    return sendJson(response, 200, { ok: true });
  } catch (error) {
    console.error("Estimate email request failed.", error);
    return sendJson(response, 502, {
      error: "We couldn’t send your request right now. Please try again later.",
    });
  }
}