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

export function composeEmail(req: ContactRequest): { subject: string; text: string } {
  const { subject, fields } = compose(req);
  const lines = [...fields.map(([label, value]) => `${label}: ${value}`), "", req.message];
  return { subject, text: lines.join("\n") };
}

export function buildMailto(req: ContactRequest): string {
  const { subject, text } = composeEmail(req);
  return `mailto:${recipientFor(req.audience)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}
