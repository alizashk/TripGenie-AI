
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Sparkles, ArrowRight, Check, Plane } from "lucide-react";
import { z } from "zod";
import { PageHeading } from "@/components/travel/shell";
import { useTravel } from "@/components/travel/travel-context";
import {
  destinations,
  pageHead,
  tripDays,
  validateTrip,
  type TripInput,
} from "@/lib/travel";
import { createFastApiClient } from "@/lib/travel-api";

const travelApi = createFastApiClient(
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
);

export const Route = createFileRoute("/planner")({
  validateSearch: z.object({ destination: z.string().optional() }),
  head: () => pageHead("Trip Planner"),
  component: Planner,
});

function Planner() {
  const search = Route.useSearch();
  const { trip, setTrip } = useTravel();
  const navigate = useNavigate();

  const [form, setForm] = useState<TripInput>({
    ...trip,
    destination: search.destination ?? trip.destination,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = <K extends keyof TripInput>(
    key: K,
    value: TripInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const problem = validateTrip(form);

    if (problem) {
      setError(problem);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const generatedTrip = await travelApi.createItinerary(form);

      setTrip({
        ...generatedTrip,
        days: tripDays(form),
      });

      await navigate({ to: "/itinerary" });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <PageHeading
        eyebrow="MAKE ROOM FOR NEW MEMORIES"
        title="Let’s plan your next adventure."
        subtitle="Tell us a little about your journey. Make it entirely yours."
      />

      <div className="planner-layout">
        <form
          className="panel planner-form"
          onSubmit={handleSubmit}
        >
          <div className="panel-heading">
            <span className="stat-icon stat-blue">
              <MapPin size={22} />
            </span>

            <div>
              <h2>The journey starts here</h2>
              <p>A few details. A world of possibilities.</p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Destination

              <input
                list="destination-options"
                required
                placeholder="Choose or type a destination"
                value={form.destination}
                onChange={(e) => update("destination", e.target.value)}
              />

              <datalist id="destination-options">
                {destinations.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.country}
                  </option>
                ))}
              </datalist>
            </label>

            <label>
              Starting city

              <input
                required
                placeholder="e.g. Mumbai"
                value={form.startingCity}
                onChange={(e) => update("startingCity", e.target.value)}
              />
            </label>

            <label>
              Departure date

              <input
                type="date"
                required
                min={new Date().toISOString().split("T")[0]}
                value={form.departure}
                onChange={(e) => update("departure", e.target.value)}
              />
            </label>

            <label>
              Return date

              <input
                type="date"
                required
                min={form.departure}
                value={form.returnDate}
                onChange={(e) => update("returnDate", e.target.value)}
              />
            </label>

            <label>
              Number of travellers

              <input
                type="number"
                min="1"
                max="20"
                required
                value={form.travellers}
                onChange={(e) =>
                  update("travellers", Number(e.target.value))
                }
              />
            </label>

            <label>
              Total budget (INR)

              <input
                type="number"
                min="1"
                required
                value={form.budget}
                onChange={(e) =>
                  update("budget", Number(e.target.value))
                }
              />
            </label>
          </div>

          <fieldset>
            <legend>Your travel style</legend>

            <div className="choice-row">
              {["Budget-friendly", "Balanced", "Luxury"].map((s) => (
                <button
                  type="button"
                  key={s}
                  className={`choice ${form.style === s ? "selected" : ""}`}
                  aria-pressed={form.style === s}
                  onClick={() => update("style", s)}
                >
                  {form.style === s && <Check size={14} />}
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              What do you love? <span>Pick your interests</span>
            </legend>

            <div className="choice-row">
              {[
                "Nature",
                "Adventure",
                "Food & culture",
                "Beaches",
                "Shopping",
                "Relaxation",
              ].map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`choice ${
                    form.interests.includes(s) ? "selected" : ""
                  }`}
                  aria-pressed={form.interests.includes(s)}
                  onClick={() =>
                    update(
                      "interests",
                      form.interests.includes(s)
                        ? form.interests.filter((i) => i !== s)
                        : [...form.interests, s],
                    )
                  }
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}

          <div className="form-footer">
            <p>
              <Sparkles size={14} />
              Powered by Gemini AI
            </p>

            <button
              className="button primary"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Sparkles size={17} />
                  Generating your trip...
                </>
              ) : (
                <>
                  Generate AI Trip
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>
        </form>

        <aside className="planner-aside">
          <div className="planner-image">
            <img
              src={
                destinations.find((d) => d.name === form.destination)?.image ??
                destinations[0].image
              }
              alt={`${form.destination} inspiration`}
              width={700}
              height={500}
            />

            <span>
              <MapPin size={15} />
              {form.destination}
            </span>
          </div>

          <div className="panel">
            <Plane size={27} className="text-primary" />

            <h3>A trip that feels like you.</h3>

            <p>
              Let Gemini create your personalized itinerary based on
              your destination, budget and interests.
            </p>

            <ul>
              <li>
                <Check size={16} /> Personalized day-by-day itinerary
              </li>
              <li>
                <Check size={16} /> Estimated travel budget
              </li>
              <li>
                <Check size={16} /> Destination-aware packing suggestions
              </li>
            </ul>

            <small>
              Travel costs and suggestions are estimates. Verify
              bookings and local information before travelling.
            </small>
          </div>
        </aside>
      </div>
    </div>
  );
}
