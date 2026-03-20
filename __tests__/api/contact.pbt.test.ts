/**
 * @jest-environment node
 */
// Feature: portfolio-core-finalization, Property 1: Contact API rejects all invalid input
// Feature: portfolio-core-finalization, Property 2: Contact API accepts valid input and returns 200
import * as fc from "fast-check";
import { NextRequest } from "next/server";
import { POST } from "@/app/api/contact/route";

const mockSend = jest.fn();
jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: { send: mockSend },
  })),
}));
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

// Arbitrary for a valid email address (simple local@domain.tld form)
const validEmail = fc
  .tuple(
    fc.stringMatching(/^[a-z]{1,10}$/),
    fc.stringMatching(/^[a-z]{2,8}$/),
    fc.stringMatching(/^[a-z]{2,4}$/)
  )
  .map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

// Arbitrary for a non-empty string (trimmed)
const nonEmptyString = fc.string({ minLength: 1 }).filter((s) => s.trim().length > 0);

beforeEach(() => {
  mockSend.mockReset();
});

describe("PBT — Property 1: arbitrary invalid inputs → 400", () => {
  it("missing or empty name always returns 400", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.oneof(
          fc.constant(undefined),
          fc.constant(""),
          fc.constant("   ")
        ),
        validEmail,
        nonEmptyString,
        async (name, email, message) => {
          const body = name === undefined
            ? { email, message }
            : { name, email, message };
          const res = await POST(makeRequest(body));
          expect(res.status).toBe(400);
          const json = await res.json();
          expect(json).toEqual({ error: "Invalid input" });
        }
      ),
      { numRuns: 100 }
    );
  });

  it("missing or invalid email always returns 400", async () => {
    await fc.assert(
      fc.asyncProperty(
        nonEmptyString,
        fc.oneof(
          fc.constant(undefined),
          fc.constant(""),
          fc.constant("notanemail"),
          fc.constant("missing@"),
          fc.constant("@nodomain.com"),
          fc.string({ minLength: 1 }).filter((s) => !s.includes("@"))
        ),
        nonEmptyString,
        async (name, email, message) => {
          const body = email === undefined
            ? { name, message }
            : { name, email, message };
          const res = await POST(makeRequest(body));
          expect(res.status).toBe(400);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("missing or empty message always returns 400", async () => {
    await fc.assert(
      fc.asyncProperty(
        nonEmptyString,
        validEmail,
        fc.oneof(
          fc.constant(undefined),
          fc.constant(""),
          fc.constant("   ")
        ),
        async (name, email, message) => {
          const body = message === undefined
            ? { name, email }
            : { name, email, message };
          const res = await POST(makeRequest(body));
          expect(res.status).toBe(400);
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe("PBT — Property 2: arbitrary valid inputs → 200 with correct to address", () => {
  it("valid name/email/message always returns 200 and sends to IDENTITY.email", async () => {
    mockSend.mockResolvedValue({ id: "mocked-id" });
    await fc.assert(
      fc.asyncProperty(
        nonEmptyString,
        validEmail,
        nonEmptyString,
        async (name, email, message) => {
          mockSend.mockClear();
          const res = await POST(makeRequest({ name, email, message }));
          expect(res.status).toBe(200);
          const json = await res.json();
          expect(json).toEqual({ ok: true });
          expect(mockSend).toHaveBeenCalledWith(
            expect.objectContaining({ to: "owner@example.com" })
          );
        }
      ),
      { numRuns: 100 }
    );
  });
});
