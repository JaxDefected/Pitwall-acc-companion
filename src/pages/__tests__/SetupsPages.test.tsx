// @vitest-environment jsdom
import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { SetupProvider } from "../../context/SetupContext";
import JaxtunePage from "../JaxtunePage";
import CommunityPage from "../CommunityPage";

describe("Setups pages render & navigation", () => {
  it("renders JaxtunePage without crashing", async () => {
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
  });

  it("renders CommunityPage without crashing", async () => {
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
  });
});
