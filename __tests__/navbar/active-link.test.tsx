// Feature: portfolio-core-finalization
import * as fc from "fast-check";
import { render, screen } from "@testing-library/react";
import React from "react";

// Mock next/navigation
const mockUsePathname = jest.fn();
jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

// Mock next/link
jest.mock("next/link", () => {
  const Link = ({
    href,
    children,
    "data-active": dataActive,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    "data-active"?: string;
    [key: string]: unknown;
  }) =>
    React.createElement("a", { href, "data-active": dataActive, ...props }, children);
  Link.displayName = "Link";
  return Link;
});

// Mock IDENTITY
jest.mock("@/lib/data", () => ({
  IDENTITY: { name: "Test User", email: "test@example.com", github: "", linkedin: "", whatsapp: "", role: "", tagline: "", location: "", positioning: "" },
}));

const NAV_HREFS = ["/", "/projects", "/blog", "/resume", "/cli"];

import Navbar from "@/components/layout/Navbar";

describe("Navbar active link — unit tests", () => {
  beforeEach(() => {
    // Mock scrollY
    Object.defineProperty(window, "scrollY", { value: 0, writable: true });
  });

  NAV_HREFS.forEach((href) => {
    it(`exactly one link is active when pathname is "${href}"`, () => {
      mockUsePathname.mockReturnValue(href);
      render(React.createElement(Navbar));
      const activeLinks = document.querySelectorAll("a[data-active='true']");
      expect(activeLinks).toHaveLength(1);
      expect(activeLinks[0].getAttribute("href")).toBe(href);
      document.body.innerHTML = "";
    });
  });

  it("no link is active for an unmatched pathname", () => {
    mockUsePathname.mockReturnValue("/unknown-route");
    render(React.createElement(Navbar));
    const activeLinks = document.querySelectorAll("a[data-active='true']");
    expect(activeLinks).toHaveLength(0);
    document.body.innerHTML = "";
  });
});

// Feature: portfolio-core-finalization, Property 11: Navbar active style is applied to exactly the link matching the current pathname
describe("PBT — Property 11: exactly one active link per matching pathname", () => {
  it("for any nav pathname, exactly one link receives the active attribute", () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...NAV_HREFS),
        (href) => {
          mockUsePathname.mockReturnValue(href);
          const { container } = render(React.createElement(Navbar));
          const activeLinks = container.querySelectorAll("a[data-active='true']");
          const result = activeLinks.length === 1 && activeLinks[0].getAttribute("href") === href;
          document.body.innerHTML = "";
          return result;
        }
      ),
      { numRuns: 100 }
    );
  });

  it("for any non-nav pathname, no link is active", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 2 }).filter(
          (s) => s.startsWith("/") && !NAV_HREFS.includes(s)
        ),
        (pathname) => {
          mockUsePathname.mockReturnValue(pathname);
          const { container } = render(React.createElement(Navbar));
          const activeLinks = container.querySelectorAll("a[data-active='true']");
          const result = activeLinks.length === 0;
          document.body.innerHTML = "";
          return result;
        }
      ),
      { numRuns: 100 }
    );
  });
});
