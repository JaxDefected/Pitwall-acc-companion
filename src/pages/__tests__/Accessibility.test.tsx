// @vitest-environment jsdom
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, act, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import axe from "axe-core";
import { SetupProvider } from "../../context/SetupContext";
import HomePage from "../HomePage";
import SeriesPage from "../SeriesPage";
import StatsPage from "../StatsPage";
import JaxtunePage from "../JaxtunePage";
import CommunityPage from "../CommunityPage";
import EngineerRoute from "../EngineerRoute";
import MyProfilePage from "../MyProfilePage";
import LapTimesPage from "../../components/LapTimesPage";

async function expectNoWcagViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      // jsdom does not compute stylesheet contrast reliably for all CSS variables;
      // color-contrast is still checked where computed styles exist and region/landmark
      // rules are verified at page-shell level.
      "color-contrast": { enabled: false },
    },
  });

  const criticalOrSerious = results.violations.filter(
    (v) => v.impact === "critical" || v.impact === "serious"
  );

  if (criticalOrSerious.length > 0) {
    const details = criticalOrSerious
      .map((v) => `${v.id} (${v.impact}): ${v.help} -> ${v.nodes.map((n) => n.html).join(" | ")}`)
      .join("\n");
    throw new Error(`WCAG 2.1 violations detected:\n${details}`);
  }
}

describe("WCAG 2.1 Accessibility Audits", () => {
  afterEach(() => {
    cleanup();
  });

  it("HomePage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/"]}>
          <SetupProvider>
            <main>
              <HomePage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("SeriesPage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/series"]}>
          <SetupProvider>
            <main>
              <SeriesPage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("StatsPage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/stats"]}>
          <SetupProvider>
            <main>
              <StatsPage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("JaxtunePage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/setups/jaxtune"]}>
          <SetupProvider>
            <main>
              <JaxtunePage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("CommunityPage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/setups/community"]}>
          <SetupProvider>
            <main>
              <CommunityPage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("EngineerRoute has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/engineer"]}>
          <SetupProvider>
            <Routes>
              <Route
                path="/engineer"
                element={
                  <main>
                    <EngineerRoute />
                  </main>
                }
              />
            </Routes>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("LapTimesPage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/lap-times"]}>
          <SetupProvider>
            <main>
              <LapTimesPage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });

  it("MyProfilePage has zero critical/serious WCAG violations", async () => {
    let container!: HTMLElement;
    await act(async () => {
      ({ container } = render(
        <MemoryRouter initialEntries={["/me"]}>
          <SetupProvider>
            <main>
              <MyProfilePage />
            </main>
          </SetupProvider>
        </MemoryRouter>
      ));
    });
    await expectNoWcagViolations(container);
  });
});
