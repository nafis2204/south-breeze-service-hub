import { describe, expect, it, vi } from "vitest";

import { buildMailto, recipientFor, sendRequest, type ContactRequest } from "@/lib/contact";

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

  it("posts the request to the footer email address", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{"success":"true"}'));
    vi.stubGlobal("fetch", fetchMock);
    await sendRequest(base);
    expect(fetchMock.mock.calls[0]?.[0]).toBe(
      "https://formsubmit.co/ajax/partnership@southbreezeus.com",
    );
    vi.unstubAllGlobals();
  });

  it("reports a rejected submission as a failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response('{"success":"false"}')));
    await expect(sendRequest(base)).rejects.toThrow();
    vi.unstubAllGlobals();
  });
});
