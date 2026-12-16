import { describe, it, expect, vi } from "vitest";
import { searchFlights, searchHotels } from "../src/api/travel.js";
import { createBooking, getBookings, deleteBooking } from "../src/api/bookings.js";
import { getWeather } from "../src/api/weather.js";

describe("Flights aur Hotels API", () => {
  it("sirf chune hue route ki flights deta hai", async () => {
    const result = await searchFlights("Delhi", "Goa");
    expect(result).toHaveLength(2);
    expect(result.every((f) => f.from === "Delhi" && f.to === "Goa")).toBe(true);
  });

  it("galat route par khali list deta hai", async () => {
    expect(await searchFlights("Goa", "Amritsar")).toEqual([]);
  });

  it("sirf chune hue shehar ke hotels deta hai", async () => {
    const result = await searchHotels("Shimla");
    expect(result).toHaveLength(2);
  });
});

describe("Bookings API", () => {
  it("booking banata, dikhata aur hatata hai", async () => {
    const booking = await createBooking({ name: "Test User" });
    expect(booking.reference).toMatch(/^MT\d{7}$/);
    expect(await getBookings()).toHaveLength(1);

    await deleteBooking(booking.reference);
    expect(await getBookings()).toEqual([]);
  });

  it("LocalStorage kharab ho to crash nahi hota", async () => {
    localStorage.setItem("majhaBookings", "kharab data");
    expect(await getBookings()).toEqual([]);
  });
});

describe("Weather API", () => {
  // Asli server ko call nahi karte, nakli (mock) jawab dete hain
  it("jawab ko padhne layak mausam me badalta hai", async () => {
    const list = Array(8).fill({ current: { temperature_2m: 21.4, weather_code: 0 } });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => list }));

    const weather = await getWeather();
    expect(weather.Goa).toBe("☀️ Clear, 21°C");
  });

  it("server error par error deta hai", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(getWeather()).rejects.toThrow("Weather is not available");
  });
});
