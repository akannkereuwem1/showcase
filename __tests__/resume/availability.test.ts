// Feature: portfolio-core-finalization
import path from "path";
import * as fc from "fast-check";

// Mock fs before importing anything that uses it
jest.mock("fs");
import fs from "fs";

const mockExistsSync = fs.existsSync as jest.MockedFunction<typeof fs.existsSync>;

// The availability mapping logic extracted for testing
function computeAvailability(
  variants: Array<{ filename: string }>,
  existsFn: (p: string) => boolean
) {
  return variants.map((v) => ({
    ...v,
    available: existsFn(path.join(process.cwd(), "public", "resumes", v.filename)),
  }));
}

const MOCK_VARIANTS = [
  { id: "academic", filename: "resume-academic.pdf", title: "Academic" },
  { id: "backend", filename: "resume-backend.pdf", title: "Backend" },
  { id: "fullstack", filename: "resume-fullstack.pdf", title: "Full Stack" },
  { id: "ai", filename: "resume-ai.pdf", title: "AI" },
];

describe("Resume availability mapping", () => {
  beforeEach(() => {
    mockExistsSync.mockReset();
  });

  it("marks variant as available when file exists", () => {
    mockExistsSync.mockReturnValue(true);
    const result = computeAvailability(MOCK_VARIANTS, mockExistsSync);
    expect(result.every((v) => v.available)).toBe(true);
  });

  it("marks variant as unavailable when file does not exist", () => {
    mockExistsSync.mockReturnValue(false);
    const result = computeAvailability(MOCK_VARIANTS, mockExistsSync);
    expect(result.every((v) => !v.available)).toBe(true);
  });

  it("maps availability per-variant independently", () => {
    // Only the backend PDF exists
    mockExistsSync.mockImplementation((p) =>
      String(p).includes("resume-backend.pdf")
    );
    const result = computeAvailability(MOCK_VARIANTS, mockExistsSync);
    expect(result.find((v) => v.id === "backend")?.available).toBe(true);
    expect(result.find((v) => v.id === "academic")?.available).toBe(false);
    expect(result.find((v) => v.id === "fullstack")?.available).toBe(false);
    expect(result.find((v) => v.id === "ai")?.available).toBe(false);
  });

  it("always returns the same number of variants as input", () => {
    mockExistsSync.mockReturnValue(false);
    const result = computeAvailability(MOCK_VARIANTS, mockExistsSync);
    expect(result).toHaveLength(MOCK_VARIANTS.length);
  });

  it("checks the correct path for each variant", () => {
    mockExistsSync.mockReturnValue(false);
    computeAvailability(MOCK_VARIANTS, mockExistsSync);
    MOCK_VARIANTS.forEach((v) => {
      expect(mockExistsSync).toHaveBeenCalledWith(
        path.join(process.cwd(), "public", "resumes", v.filename)
      );
    });
  });

  // Feature: portfolio-core-finalization, Property 3: Resume availability flag mirrors filesystem state
  it("PBT — availability flag mirrors filesystem for any subset of present files", () => {
    fc.assert(
      fc.property(
        fc.array(fc.boolean(), { minLength: 4, maxLength: 4 }),
        (presentFlags) => {
          const existsFn = (p: string) => {
            const idx = MOCK_VARIANTS.findIndex((v) => String(p).includes(v.filename));
            return idx >= 0 ? presentFlags[idx] : false;
          };
          const result = computeAvailability(MOCK_VARIANTS, existsFn);
          return result.every((v, i) => v.available === presentFlags[i]);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: portfolio-core-finalization, Property 4: All cards render regardless of availability
  it("PBT — all variants are returned regardless of availability combination", () => {
    fc.assert(
      fc.property(
        fc.array(fc.boolean(), { minLength: 4, maxLength: 4 }),
        (presentFlags) => {
          const existsFn = (_p: string) => presentFlags[Math.floor(Math.random() * presentFlags.length)];
          const result = computeAvailability(MOCK_VARIANTS, existsFn);
          return result.length === MOCK_VARIANTS.length;
        }
      ),
      { numRuns: 100 }
    );
  });
});
