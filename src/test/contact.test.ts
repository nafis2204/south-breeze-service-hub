import { describe, expect, it } from "vitest";

import { buildMailto, recipientFor, type ContactRequest } from "@/lib/contact";
import { contactSchema } from "@/lib/send-contact.functions";

const base: ContactRequest = {
  audience: "client",
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "555-0100",
  location: "Columbus, OH",
  service: "Plumbing",
  contactMethod: "Email",
  message: "Leaking sink & pipe",
};

describe("contact form routing", () => {
  it("sends client requests to the partnership address", () => {
    expect(recipientFor("client")).toBe("partnership@southbreezeus.com");
    expect(buildMailto(base).startsWith("mailto:partnership@southbreezeus.com?")).toBe(true);
  });

  it("sends vendor requests to the vendor address", () => {
    expect(recipientFor("vendor")).toBe("vendor@southbreezeus.com");
    expect(
      buildMailto({ ...base, audience: "vendor" }).startsWith("mailto:vendor@southbreezeus.com?"),
    ).toBe(true);
  });

  it("carries the message through intact", () => {
    const body = new URL(buildMailto(base)).searchParams.get("body");
    expect(body).toContain("Leaking sink & pipe");
    expect(body).toContain("Service needed: Plumbing");
  });

  it("rejects line breaks in header fields and bad email addresses", () => {
    expect(contactSchema.safeParse(base).success).toBe(true);
    expect(contactSchema.safeParse({ ...base, name: "a\r\nBcc: x@y.com" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
  });
});
