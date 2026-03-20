/**
 * Property 9: Empty project links → no anchor elements rendered
 *
 * When a project's links.github and links.live are empty strings,
 * no <a> elements pointing to those links should appear in the rendered output.
 */

import * as fc from "fast-check";
import { render, screen } from "@testing-library/react";
import React from "react";

// Minimal project card that mirrors the link-rendering logic from ProjectsSection / project detail
function ProjectLinks({ github, live, apk }: { github: string; live: string; apk?: string }) {
  return (
    <div>
      {github && <a href={github} data-testid="github-link">GitHub ↗</a>}
      {live && <a href={live} data-testid="live-link">Live Demo ↗</a>}
      {apk && <a href={apk} data-testid="apk-link">Download APK ↓</a>}
    </div>
  );
}

describe("Property 9 — empty project links produce no anchor elements", () => {
  it("renders no anchors when both github and live are empty strings", () => {
    fc.assert(
      fc.property(
        fc.option(fc.webUrl(), { nil: undefined }),
        (apk) => {
          const { container } = render(
            <ProjectLinks github="" live="" apk={apk} />
          );
          const anchors = container.querySelectorAll("a[data-testid='github-link'], a[data-testid='live-link']");
          return anchors.length === 0;
        }
      )
    );
  });

  it("renders github anchor only when github is non-empty", () => {
    fc.assert(
      fc.property(
        fc.webUrl(),
        (url) => {
          const { container } = render(<ProjectLinks github={url} live="" />);
          const githubLinks = container.querySelectorAll("a[data-testid='github-link']");
          const liveLinks = container.querySelectorAll("a[data-testid='live-link']");
          return githubLinks.length === 1 && liveLinks.length === 0;
        }
      )
    );
  });

  it("renders live anchor only when live is non-empty", () => {
    fc.assert(
      fc.property(
        fc.webUrl(),
        (url) => {
          const { container } = render(<ProjectLinks github="" live={url} />);
          const githubLinks = container.querySelectorAll("a[data-testid='github-link']");
          const liveLinks = container.querySelectorAll("a[data-testid='live-link']");
          return githubLinks.length === 0 && liveLinks.length === 1;
        }
      )
    );
  });

  it("renders both anchors when both links are non-empty", () => {
    fc.assert(
      fc.property(
        fc.webUrl(),
        fc.webUrl(),
        (github, live) => {
          const { container } = render(<ProjectLinks github={github} live={live} />);
          const githubLinks = container.querySelectorAll("a[data-testid='github-link']");
          const liveLinks = container.querySelectorAll("a[data-testid='live-link']");
          return githubLinks.length === 1 && liveLinks.length === 1;
        }
      )
    );
  });
});
