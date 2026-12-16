// Saari server requests isi file se hoti hain.
export const API_URL = import.meta.env.VITE_API_URL || "";

// Jab tak API_URL khali hai, sample data use hota hai.
export const USE_SAMPLE_DATA = !API_URL;

// Sample data ko thoda late bhejte hain, taaki loading asli server jaisi dikhe.
export function sample(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data), 400));
}

export async function request(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(10000), // 10 second se zyada wait nahi
    });
  } catch {
    throw new Error("Could not reach the server. Please check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error(`Request failed (error ${response.status}). Please try again.`);
  }

  // Delete jaisi request me jawab khali ho sakta hai
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}
