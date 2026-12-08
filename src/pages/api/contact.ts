export const prerender = false;

import type { APIRoute } from "astro";
import { appendFile, mkdir } from "node:fs/promises";
import { createHash, randomBytes } from "node:crypto";
import path from "node:path";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const reference = () => {
  const day = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `MER-${day}-${randomBytes(3).toString("hex").toUpperCase()}`;
};

const allowedTypes = new Set(["Law firm", "Business", "Other"]);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const contentType = request.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const origin = request.headers.get("origin");
  const siteOrigin = (process.env.PUBLIC_SITE_ORIGIN ?? "https://mericloud.tech").replace(/\/$/, "");

  const localPreview = origin?.startsWith("http://localhost") || origin?.startsWith("http://127.0.0.1");
  if (origin && origin !== siteOrigin && !localPreview) {
    return json({ ok: false, error: "This request could not be accepted." }, 403);
  }

  let payload: Record<string, unknown>;
  if (isJson) {
    try {
      const parsed = await request.json();
      payload = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
    } catch {
      return json({ ok: false, error: "The request could not be read." }, 400);
    }
  } else {
    try {
      const data = await request.formData();
      payload = Object.fromEntries(
        Array.from(data.entries()).map(([key, value]) => [key, typeof value === "string" ? value : ""])
      );
    } catch {
      return json({ ok: false, error: "The request could not be read." }, 400);
    }
  }

  const redirect = (target: string) =>
    new Response(null, {
      status: 303,
      headers: { Location: new URL(target, request.url).href },
    });

  const fail = (error: string, fields?: Record<string, string>) => {
    if (!isJson) return redirect("/contact?error=validation#enquiry");
    return json({ ok: false, error, ...(fields ? { fields } : {}) }, 400);
  };

  const honeypot = text(payload.merit_hp, 120);
  if (honeypot) {
    const fakeReference = reference();
    if (!isJson) return redirect("/contact/thanks");
    return json({ ok: true, reference: fakeReference });
  }

  const name = text(payload.name, 120);
  const organisation = text(payload.organisation, 160);
  const email = text(payload.email, 200);
  const phone = text(payload.phone, 40);
  const organisationType = text(payload.organisationType, 40);
  const service = text(payload.service, 160);
  const message = text(payload.message, 4000);
  const consent = payload.consent === true || payload.consent === "on" || payload.consent === "yes";

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!allowedTypes.has(organisationType)) fieldErrors.organisationType = "Please select an organisation type.";
  if (message.length < 20) fieldErrors.message = "Please provide a little more detail (at least 20 characters).";
  if (!consent) fieldErrors.consent = "Please confirm you agree to Merit using your details to respond.";

  if (Object.keys(fieldErrors).length > 0) {
    return fail("Please check the highlighted fields.", fieldErrors);
  }

  const key = clientAddress || "unknown";
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    if (!isJson) return redirect("/contact?error=rate#enquiry");
    return json({ ok: false, error: "Too many enquiries from this connection. Please try again later." }, 429);
  }
  recent.push(now);
  hits.set(key, recent);

  const ref = reference();
  const receivedAt = new Date().toISOString();
  const ipHash = createHash("sha256").update(key).digest("hex").slice(0, 20);

  const record = {
    receivedAt,
    reference: ref,
    name,
    organisation,
    email,
    phone,
    organisationType,
    service,
    message,
    source: "website",
    ipHash,
  };

  let stored = false;
  try {
    const directory = path.join(process.cwd(), "data", "enquiries");
    await mkdir(directory, { recursive: true });
    const file = path.join(directory, `${receivedAt.slice(0, 7)}.jsonl`);
    await appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
    stored = true;
  } catch (error) {
    console.error("Merit contact: could not persist enquiry", error);
  }

  let emailed = false;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, CONTACT_FROM, CONTACT_TO } = process.env;

  if (SMTP_HOST && CONTACT_FROM && CONTACT_TO) {
    try {
      const nodemailer = (await import("nodemailer")).default;
      const transport = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT ?? 587),
        secure: SMTP_SECURE === "true" || Number(SMTP_PORT) === 465,
        auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      });

      const safeMessage = message.replace(/\r\n/g, "\n");
      const body = [
        "New enquiry from the Merit website",
        "",
        `Reference: ${ref}`,
        `Received: ${receivedAt}`,
        "",
        `Name: ${name}`,
        `Organisation: ${organisation || "—"}`,
        `Email: ${email}`,
        `Telephone: ${phone || "—"}`,
        `Organisation type: ${organisationType}`,
        `Service interest: ${service || "—"}`,
        "",
        "Message:",
        safeMessage,
        "",
        "—",
        "Submitted through the contact form at mericloud.tech",
      ].join("\n");

      const html = `<p>New enquiry from the Merit website</p>
<p><strong>Reference:</strong> ${escapeHtml(ref)}<br />
<strong>Name:</strong> ${escapeHtml(name)}<br />
<strong>Organisation:</strong> ${escapeHtml(organisation || "—")}<br />
<strong>Email:</strong> ${escapeHtml(email)}<br />
<strong>Telephone:</strong> ${escapeHtml(phone || "—")}<br />
<strong>Organisation type:</strong> ${escapeHtml(organisationType)}<br />
<strong>Service interest:</strong> ${escapeHtml(service || "—")}</p>
<p><strong>Message</strong></p>
<p>${escapeHtml(safeMessage).replace(/\n/g, "<br />")}</p>`;

      await transport.sendMail({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        replyTo: email,
        subject: `Merit enquiry ${ref} — ${organisation || name}`,
        text: body,
        html,
      });
      emailed = true;
    } catch (error) {
      console.error("Merit contact: could not send email", error);
    }
  }

  if (!stored && !emailed) {
    if (!isJson) return redirect("/contact?error=validation#enquiry");
    return json(
      { ok: false, error: "Your enquiry could not be recorded. Please email hello@mericloud.tech directly." },
      500
    );
  }

  if (!isJson) return redirect("/contact/thanks");
  return json({ ok: true, reference: ref });
};
