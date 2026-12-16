// @vitest-environment jsdom
import React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { SetupProvider } from "../../context/SetupContext";
import JaxtunePage from "../JaxtunePage";
import CommunityPage from "../CommunityPage";
import DesktopNav from "../../components/navigation/DesktopNav";

describe("Setups pages render & navigation", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders JaxtunePage with JaxTune Library and allows inspecting cloud setups across all 6 tabs", async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={["/setups/jaxtune"]}>
          <SetupProvider>
            <Routes>
              <Route path="/setups/jaxtune" element={<JaxtunePage />} />
              <Route path="/setups/jaxtune/:setupId" element={<JaxtunePage />} />
            </Routes>
          </SetupProvider>
        </MemoryRouter>
      );
    });

    expect(screen.getByText(/ACC SETUP LAB/i)).toBeTruthy();
    expect(screen.getByText(/JaxTune Library Overview/i)).toBeTruthy();
    expect(screen.getAllByText(/Qualifying Hotlap/i).length).toBeGreaterThan(0);

    // Click cloud setup card to switch right pane to SetupInspector
    fireEvent.click(screen.getAllByText(/Qualifying Hotlap/i)[0]);

    for (const tabLabel of [
      "Electronics",
      "Fuel & Strategy",
      "Mechanical Grip",
      "Aero & Ducts",
      "Dampers",
      "Tyres & Alignment",
    ]) {
      fireEvent.click(screen.getByRole("button", { name: tabLabel }));
    }
    expect(screen.getByText(/Steering Ratio:/i)).toBeTruthy();
  });

  it("renders CommunityPage and supports tab switching without crashing", async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={["/setups/community"]}>
          <SetupProvider>
            <Routes>
              <Route path="/setups/community" element={<CommunityPage />} />
              <Route path="/setups/community/:setupId" element={<CommunityPage />} />
            </Routes>
          </SetupProvider>
        </MemoryRouter>
      );
    });

    expect(screen.getByText(/ACC SETUP LAB/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /GitHub/i }));
    expect(screen.getByText(/GitHub Repository Syncer/i)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Upload/i }));
    expect(screen.getByText(/Upload ACC Setup/i)).toBeTruthy();
  });

  it("reads ?track= query param on JaxtunePage and allows clearing filters", async () => {
    await act(async () => {
      render(
        <MemoryRouter initialEntries={["/setups/jaxtune?track=silverstone"]}>
          <SetupProvider>
            <Routes>
              <Route path="/setups/jaxtune" element={<JaxtunePage />} />
            </Routes>
          </SetupProvider>
        </MemoryRouter>
      );
    });

    const clearBtn = screen.getByRole("button", { name: /Clear Filters/i });
    expect(clearBtn).toBeTruthy();
    fireEvent.click(clearBtn);
    expect(screen.getAllByText(/Qualifying Hotlap/i).length).toBeGreaterThan(0);
  });

  it("DesktopNav Setups link targets /setups/jaxtune directly", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <DesktopNav />
      </MemoryRouter>
    );

    const setupsLink = screen.getByRole("link", { name: "Setups" });
    expect(setupsLink.getAttribute("href")).toBe("/setups/jaxtune");
  });
});
