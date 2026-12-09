
import type { Trip, TripInput } from "./travel";

interface GeminiResponse {
  success: boolean;
  destination: string;
  trip_plan: string;
}

export interface TravelApi {
  createItinerary(input: TripInput, signal?: AbortSignal): Promise<Trip>;
  listTrips(signal?: AbortSignal): Promise<Trip[]>;
  saveTrip(trip: Trip, signal?: AbortSignal): Promise<Trip>;
}

export function createFastApiClient(baseUrl: string): TravelApi {
  return {
    async createItinerary(input, signal) {
      const response = await fetch(
        `${baseUrl.replace(/\/$/, "")}/generate-trip`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            destination: input.destination,
            starting_city: input.startingCity,
            start_date: input.departure,
            end_date: input.returnDate,
            travelers: input.travellers,
            budget_inr: input.budget,
            travel_style: input.style,
            interests: input.interests.join(", "),
          }),
          signal,
        },
      );

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.detail || "Unable to generate your trip.");
      }

      const data: GeminiResponse = await response.json();

      if (!data.success || !data.trip_plan) {
        throw new Error("The AI did not return a valid itinerary.");
      }

      return {
        ...input,
        id: crypto.randomUUID(),
        days:
          Math.round(
            (Date.parse(input.returnDate) - Date.parse(input.departure)) /
              86400000,
          ) + 1,
        tripPlan: data.trip_plan,
      } as Trip;
    },

    async listTrips() {
      return [];
    },

    async saveTrip(trip) {
      return trip;
    },
  };
}
