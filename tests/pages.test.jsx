import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App.jsx";

// App ko diye gaye address par kholo
function openPage(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
  return userEvent.setup();
}

describe("Pages", () => {
  it("galat address par 404 dikhata hai", () => {
    openPage("/kuch-bhi");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("flight search karne par results dikhata hai", async () => {
    const user = openPage("/flights");
    fireEvent.change(screen.getByLabelText("Departure Date"), { target: { value: "2099-01-10" } });
    await user.click(screen.getByRole("button", { name: "Search Flights" }));
    expect(await screen.findByText("2 sample flight(s) from Delhi to Goa")).toBeInTheDocument();
  });

  it("date ke bina flight search par error dikhata hai", async () => {
    const user = openPage("/flights");
    await user.click(screen.getByRole("button", { name: "Search Flights" }));
    expect(screen.getByText("Please fill in From, To and Departure Date.")).toBeInTheDocument();
  });

  it("booking na ho to My Bookings khali message dikhata hai", async () => {
    openPage("/my-bookings");
    expect(await screen.findByText(/haven't made any bookings/)).toBeInTheDocument();
  });

  it("weather API band ho tab bhi destinations dikhte hain", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    openPage("/destinations");
    expect(await screen.findByRole("heading", { name: "Dubai" })).toBeInTheDocument();
    expect(screen.getAllByText("Not available")).toHaveLength(8);
  });
});
