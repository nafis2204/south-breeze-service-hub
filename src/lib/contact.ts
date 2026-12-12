import { company } from "./site";

export type Audience = "client" | "vendor";

export type ContactRequest = {
  audience: Audience;
  name: string;
  email: string;
  phone: string;
  location: string;
  service: string;
  contactMethod: string;
  message: string;
};

/** Clients write to the partnership address, vendors to the vendor address. */
export function recipientFor(audience: Audience): string {
  return audience === "vendor" ? company.vendorEmail : company.clientEmail;
}

function compose(req: ContactRequest) {
  const subject =
    req.audience === "vendor"
      ? `Vendor inquiry from ${req.name}`
      : `Quote request from ${req.name}${req.service ? `: ${req.service}` : ""}`;
  const fields: [string, string][] = [
    ["Name", req.name],
    ["Email", req.email],
    ["Phone", req.phone],
    [req.audience === "vendor" ? "Service area" : "Property location", req.location],
    [req.audience === "vendor" ? "Trade" : "Service needed", req.service],
    ["Preferred contact method", req.contactMethod],
  ];
  return { subject, fields };
}

export function buildMailto(req: ContactRequest): string {
  const { subject, fields } = compose(req);
  const lines = [...fields.map(([label, value]) => `${label}: ${value}`), "", req.message];
  return `mailto:${recipientFor(req.audience)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/** Emails the request to the recipient through FormSubmit. Throws if it was not accepted. */
export async function sendRequest(req: ContactRequest): Promise<void> {
  const { subject, fields } = compose(req);
  const response = await fetch(`https://formsubmit.co/ajax/${recipientFor(req.audience)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...Object.fromEntries(fields),
      Message: req.message,
      // Lets "Reply" in the inbox go to the person who filled in the form.
      _replyto: req.email,
      _subject: subject,
      _template: "table",
    }),
    signal: AbortSignal.timeout(15_000),
  });
  const result = (await response.json()) as { success?: boolean | string };
  if (!response.ok || String(result.success) !== "true") {
    throw new Error("The request was not accepted");
  }
}
