// Booking banana, dekhna aur hatana.
// Sample mode me bookings browser ke LocalStorage me rehti hain.
import { request, sample, USE_SAMPLE_DATA } from "./client.js";

const STORAGE_KEY = "majhaBookings"; // pehle wali bookings bhi dikhti rahengi

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return []; // data kharab ho to page crash na ho
  }
}

function writeSaved(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export function getBookings() {
  return USE_SAMPLE_DATA ? sample(readSaved()) : request("/bookings");
}

export async function createBooking(details) {
  if (!USE_SAMPLE_DATA) {
    return request("/bookings", { method: "POST", body: details });
  }
  const booking = await sample({
    ...details,
    reference: "MT" + Date.now().toString().slice(-7),
    status: "Demo Confirmed",
  });
  writeSaved([...readSaved(), booking]);
  return booking;
}

export async function deleteBooking(reference) {
  if (!USE_SAMPLE_DATA) {
    return request(`/bookings/${encodeURIComponent(reference)}`, { method: "DELETE" });
  }
  await sample(null);
  writeSaved(readSaved().filter((b) => b.reference !== reference));
}
