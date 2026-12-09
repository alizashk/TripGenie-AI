import { describe, expect, it } from "vitest";
import { allocateBudget, initialTrip, packingItems, tripDays, validateTrip } from "@/lib/travel";
describe("Trip planning rules", () => {
  it("rejects a return date before departure", () => {
    expect(validateTrip({ ...initialTrip, returnDate: "2027-01-14" })).toBe(
      "Return date must be on or after your departure date.",
    );
  });
  it("requires a positive INR budget", () => {
    expect(validateTrip({ ...initialTrip, budget: 0 })).toBe(
      "Please enter a budget greater than ₹0.",
    );
  });
  it("requires at least one traveller", () => {
    expect(validateTrip({ ...initialTrip, travellers: 0 })).toBe(
      "Choose between 1 and 20 travellers.",
    );
  });
  it("counts departure and return days", () => {
    expect(tripDays(initialTrip)).toBe(5);
  });
  it("keeps the expense allocation equal to the entered budget", () => {
    expect(allocateBudget(10001).reduce((total, c) => total + c.amount, 0)).toBe(10001);
    expect(allocateBudget(60000).find((c) => c.name === "Accommodation")?.amount).toBe(24000);
  });
  it("suggests beach essentials for Bali", () => {
    expect(packingItems(initialTrip)).toContain("Swimwear");
    expect(packingItems({ ...initialTrip, destination: "Jaipur" })).not.toContain("Swimwear");
  });
  it("suggests hiking essentials for adventure interests", () => {
    expect(
      packingItems({ ...initialTrip, destination: "Jaipur", interests: ["Adventure"] }),
    ).toContain("Hiking shoes");
  });
});
