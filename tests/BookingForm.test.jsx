import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "../src/components/BookingForm.jsx";

function openForm(props) {
  render(
    <BookingForm
      category="Flight"
      serviceName="IndiGo: Delhi to Goa"
      unitPrice={1000}
      defaultDate="2099-01-10"
      defaultTravelers={2}
      onClose={() => {}}
      {...props}
    />
  );
  return userEvent.setup();
}

async function fillDetails(user, { email = "a@b.com", phone = "9876543210" } = {}) {
  await user.type(screen.getByLabelText(/Full Name/), "Test User");
  await user.type(screen.getByLabelText(/Email/), email);
  await user.type(screen.getByLabelText(/Phone/), phone);
  await user.click(screen.getByRole("button", { name: "Confirm Booking" }));
}

describe("Booking form", () => {
  it("khali form par error dikhata hai", async () => {
    const user = openForm();
    await user.click(screen.getByRole("button", { name: "Confirm Booking" }));
    expect(screen.getByText("Please fill in all required fields.")).toBeInTheDocument();
  });

  it("galat email par error dikhata hai", async () => {
    const user = openForm();
    await fillDetails(user, { email: "test@abc" });
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
  });

  it("10 se kam digit ke phone par error dikhata hai", async () => {
    const user = openForm();
    await fillDetails(user, { phone: "12345" });
    expect(screen.getByText("Phone number must be exactly 10 digits.")).toBeInTheDocument();
  });

  it("sahi details par booking confirm karta hai", async () => {
    const user = openForm();
    await fillDetails(user);
    expect(await screen.findByText("Booking Confirmed (Demo)!")).toBeInTheDocument();
  });

  it("flight ka total price x travelers hota hai", () => {
    openForm();
    expect(screen.getByText("₹2,000")).toBeInTheDocument();
  });

  it("hotel ka total price x raatein hota hai", () => {
    openForm({ category: "Hotel", nights: 3 });
    expect(screen.getByText("₹3,000")).toBeInTheDocument();
  });
});
