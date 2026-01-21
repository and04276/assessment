import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import Providers from "./Providers";


const mockProviders = [
  { id: 1, name: "Provider One", isOnboarded: false, portalLocation: null },
  { id: 2, name: "Provider Two", isOnboarded: true, portalLocation: "Provider2Portal" },
];

function LocationTracker() {
    const location = useLocation();
    return <div data-testid="location">{location.pathname}</div>;
  }


beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockProviders),
    } as Response)
  ));
});

describe("Providers", () => {
  it("fetches and displays providers", async () => {
    render(
      <MemoryRouter>
        <Providers />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Provider One")).to.exist;
      expect(screen.getByText("Provider Two")).to.exist;
    });
  });

  it("calls navigate with /eligibility when link is clicked", async () => {    
    render(
        <MemoryRouter>
          <Providers />
          <LocationTracker />
        </MemoryRouter>
      );

    const links = await screen.findAllByRole("link", {
        name: /check eligibility/i,
      });

    await fireEvent.click(links[0]);

    expect(screen.getByTestId("location").textContent).toBe("/eligibility");
  });


  it("renders portal if isOnboarded is true", async () => {
    render(
        <MemoryRouter>
          <Providers />
          <LocationTracker />
        </MemoryRouter>
      );

    const links = await screen.findAllByRole("link", {
        name: /link to portal/i,
      });

    await fireEvent.click(links[0]);

    expect(screen.getByTestId("location").textContent).toBe("/Provider2Portal");
  });

});