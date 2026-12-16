// Flights, hotels, packages aur destinations ka data yahan se aata hai.
import { request, sample, USE_SAMPLE_DATA } from "./client.js";
import { flights } from "../data/flights.js";
import { hotels } from "../data/hotels.js";
import { packages } from "../data/packages.js";
import { destinations } from "../data/destinations.js";

export function searchFlights(from, to) {
  if (USE_SAMPLE_DATA) {
    return sample(flights.filter((f) => f.from === from && f.to === to));
  }
  return request(`/flights?${new URLSearchParams({ from, to })}`);
}

export function searchHotels(city) {
  if (USE_SAMPLE_DATA) {
    return sample(hotels.filter((h) => h.city === city));
  }
  return request(`/hotels?${new URLSearchParams({ city })}`);
}

export function getPackages() {
  return USE_SAMPLE_DATA ? sample(packages) : request("/packages");
}

export function getDestinations() {
  return USE_SAMPLE_DATA ? sample(destinations) : request("/destinations");
}
