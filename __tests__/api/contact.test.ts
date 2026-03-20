/**
 * @jest-environment node
 */
// Feature: portfolio-core-finalization
import { NextRequest } from "next/server";
import { POST } from "@/app/api/contact/route";

// Mock Resend
const mockSend = jest.fn();
jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: { send: mockSend },
  })),
}));

// Mock IDENTITY
jest.mock("@/lib/data", () => ({
  IDENTITY: { email: "owner@example.com" },
}));

function makeRequest(body: unknown): NextRequest {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  mockSend.mockReset();
});

describe("POST /api/contact", () => {
  it("returns 200 with { ok: true } for valid input", async () => {
    mockSend.mockResolvedValueOnce({ id: "email-id" });
    const res = await POST(makeRequest({ name: "Alice", email: "alice@example.com", message: "Hello" }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({ ok: true });
  });

  it("calls Resend with the correct to address", async () => {
    mockSend.mockResolvedValueOnce({ id: "email-id" });
    await POST(makeRequest({ name: "Alice", email: "alice@example.com", message: "Hello" }));
    expect(mockSend).toHaveBeenCalledWith(
      expect.objectContaining({ to: "owner@example.com" })
    );
  });

  it("returns 400 when name is missing", async () => {
    const res = await POST(makeRequest({ email: "alice@example.com", message: "Hello" }));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json).toEqual({ error: "Invalid input" });
  });

  it("returns 400 when name is empty string", async () => {
    const res = await POST(makeRequest({ name: "", email: "alice@example.com", message: "Hello" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 when email is missing", async () => {
    const res = await POST(makeRequest({ name: "Alice", message: "Hello" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 when email is invalid", async () => {
    const res = await POST(makeRequest({ name: "Alice", email: "not-an-email", message: "Hello" }));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json).toEqual({ error: "Invalid input" });
  });

  it("returns 400 when message is missing", async () => {
    const res = await POST(makeRequest({ name: "Alice", email: "alice@example.com" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 when message is empty string", async () => {
    const res = await POST(makeRequest({ name: "Alice", email: "alice@example.com", message: "" }));
    expect(res.status).toBe(400);
  });

  it("returns 500 when Resend throws", async () => {
    mockSend.mockRejectedValueOnce(new Error("Resend API error"));
    const res = await POST(makeRequest({ name: "Alice", email: "alice@example.com", message: "Hello" }));
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json).toEqual({ error: "Failed to send message" });
  });

  it("returns 400 for malformed JSON body", async () => {
    const req = new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "not-json{{{",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
