// Feature: portfolio-core-finalization, Property 8: Fetch failure in blog components always shows an error message
import * as fc from "fast-check";
import { render, screen, waitFor } from "@testing-library/react";
import React from "react";

// Mock next/navigation (used by Link internally)
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/blog",
}));

// Mock next/link to a simple anchor
jest.mock("next/link", () => {
  const Link = ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) =>
    React.createElement("a", { href, ...props }, children);
  Link.displayName = "Link";
  return Link;
});

// Helper to mock global fetch
function mockFetchReject() {
  global.fetch = jest.fn().mockRejectedValue(new Error("Network error"));
}

function mockFetchNonOk(status: number) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    status,
    json: async () => ({ error: "Server error" }),
  } as Response);
}

afterEach(() => {
  jest.restoreAllMocks();
});

describe("PBT — Property 8: fetch failure shows error message in BlogSection", () => {
  it("network rejection always renders an error message", async () => {
    await fc.assert(
      fc.asyncProperty(fc.constant(null), async () => {
        mockFetchReject();
        const { default: BlogSection } = await import(
          "@/components/sections/BlogSection"
        );
        const { unmount } = render(React.createElement(BlogSection));
        await waitFor(() => {
          expect(
            screen.getByText(/failed to load posts/i)
          ).toBeInTheDocument();
        });
        unmount();
      }),
      { numRuns: 5 }
    );
  });

  it("non-2xx response always renders an error message", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.integer({ min: 400, max: 599 }),
        async (status) => {
          mockFetchNonOk(status);
          const { default: BlogSection } = await import(
            "@/components/sections/BlogSection"
          );
          const { unmount } = render(React.createElement(BlogSection));
          await waitFor(() => {
            expect(
              screen.getByText(/failed to load posts/i)
            ).toBeInTheDocument();
          });
          unmount();
        }
      ),
      { numRuns: 10 }
    );
  });
});

describe("PBT — Property 8: fetch failure shows error message in BlogPage", () => {
  it("network rejection always renders an error message", async () => {
    await fc.assert(
      fc.asyncProperty(fc.constant(null), async () => {
        mockFetchReject();
        const { default: BlogPage } = await import("@/app/blog/page");
        const { unmount } = render(React.createElement(BlogPage));
        await waitFor(() => {
          expect(
            screen.getByText(/failed to load posts/i)
          ).toBeInTheDocument();
        });
        unmount();
      }),
      { numRuns: 5 }
    );
  });

  it("non-2xx response always renders an error message", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.integer({ min: 400, max: 599 }),
        async (status) => {
          mockFetchNonOk(status);
          const { default: BlogPage } = await import("@/app/blog/page");
          const { unmount } = render(React.createElement(BlogPage));
          await waitFor(() => {
            expect(
              screen.getByText(/failed to load posts/i)
            ).toBeInTheDocument();
          });
          unmount();
        }
      ),
      { numRuns: 10 }
    );
  });
});
