import { getCloudflareContext } from "@opennextjs/cloudflare";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_REQUEST_SIZE = 10_000;
const MAX_DISCORD_FIELD_LENGTH = 1000;

function isValidWebhookUrl(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === "discord.com" &&
      !url.port &&
      !url.username &&
      !url.password &&
      !url.search &&
      !url.hash &&
      /^\/api\/webhooks\/\d+\/[A-Za-z0-9._-]+\/?$/.test(url.pathname)
    );
  } catch {
    return false;
  }
}

function splitMessage(message) {
  const characters = Array.from(message);
  const parts = [];

  for (let index = 0; index < characters.length; index += MAX_DISCORD_FIELD_LENGTH) {
    parts.push(characters.slice(index, index + MAX_DISCORD_FIELD_LENGTH).join(""));
  }

  return parts;
}

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_SIZE) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  let bodyText;
  try {
    const reader = request.body?.getReader();
    if (!reader) {
      return Response.json({ error: "Invalid request body." }, { status: 400 });
    }

    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      size += value.byteLength;
      if (size > MAX_REQUEST_SIZE) {
        await reader.cancel();
        return Response.json({ error: "Request is too large." }, { status: 413 });
      }

      chunks.push(value);
    }

    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    bodyText = new TextDecoder().decode(bytes);
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  let body;
  try {
    body = JSON.parse(bodyText);
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ status: "success" });
  }

  if (body.website !== undefined && typeof body.website !== "string") {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    !name ||
    name.length > 100 ||
    !EMAIL_PATTERN.test(email) ||
    email.length > 254 ||
    !message ||
    message.length > 5000
  ) {
    return Response.json({ error: "Please provide a valid name, email, and message." }, { status: 400 });
  }

  const webhookUrl = getCloudflareContext().env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl || webhookUrl.length > 300 || !isValidWebhookUrl(webhookUrl)) {
    console.error("Contact form is not configured with a valid Discord webhook URL.");
    return Response.json({ error: "Message delivery is not configured." }, { status: 503 });
  }

  const messageParts = splitMessage(message);
  const fields = [
    { name: "Name", value: name },
    { name: "Email", value: email },
    ...messageParts.map((part, index) => ({
      name: messageParts.length > 1 ? `Message (${index + 1}/${messageParts.length})` : "Message",
      value: part,
    })),
  ];

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        embeds: [{ title: "New portfolio contact message", color: 0x7c9a6e, fields }],
        allowed_mentions: { parse: [] },
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Discord rejected a contact form message with status:", response.status);
      return Response.json({ error: "Unable to send your message right now." }, { status: 502 });
    }

    return Response.json({ status: "success" });
  } catch {
    console.error("Contact form Discord webhook request failed.");
    return Response.json({ error: "Unable to send your message right now." }, { status: 502 });
  }
}
