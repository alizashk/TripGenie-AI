
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  MapPin,
  Wallet,
  Users,
  CalendarDays,
  Sparkles,
  Loader2,
  Compass,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/recommendations")({
  component: RecommendationsPage,
});

function RecommendationsPage() {
  const [startingCity, setStartingCity] = useState("Pune");
  const [budget, setBudget] = useState("15000");
  const [travelers, setTravelers] = useState("2");
  const [travelStyle, setTravelStyle] = useState("Budget-friendly");
  const [interests, setInterests] = useState(
    "Beaches, adventure, nature"
  );
  const [duration, setDuration] = useState("5");

  const [recommendations, setRecommendations] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function findDestinations(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setRecommendations("");

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

      const response = await fetch(`${apiUrl}/recommend-destinations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          starting_city: startingCity,
          budget_inr: Number(budget),
          travelers: Number(travelers),
          travel_style: travelStyle,
          interests: interests,
          duration_days: Number(duration),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to generate recommendations.");
      }

      setRecommendations(data.recommendations || "");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
            <Sparkles size={16} />
            Powered by Gemini AI
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Discover Your Next Adventure
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Tell us your budget and travel interests. TripGenie AI will
            recommend destinations that match your travel preferences.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                <Compass size={23} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Your Travel Preferences</h2>
                <p className="text-sm text-slate-500">
                  Customize your dream trip
                </p>
              </div>
            </div>

            <form onSubmit={findDestinations} className="space-y-5">
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <MapPin size={16} /> Starting City
                </label>
                <input
                  required
                  value={startingCity}
                  onChange={(e) => setStartingCity(e.target.value)}
                  placeholder="Enter starting city"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Wallet size={16} /> Total Budget (₹)
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Users size={16} /> Travellers
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="20"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-3 outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <CalendarDays size={16} /> Days
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="30"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-3 outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Travel Style
                </label>
                <select
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-violet-500"
                >
                  <option>Budget-friendly</option>
                  <option>Balanced</option>
                  <option>Luxury</option>
                  <option>Adventure</option>
                  <option>Relaxation</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Interests
                </label>
                <textarea
                  required
                  rows={3}
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="Example: Beaches, mountains, food, adventure"
                  className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-4 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Finding Destinations...
                  </>
                ) : (
                  <>
                    <Sparkles size={19} />
                    Find My Destinations
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </section>

          <section className="min-h-[420px] rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {loading ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <div className="mb-5 rounded-2xl bg-violet-100 p-5 text-violet-700">
                  <Loader2 size={35} className="animate-spin" />
                </div>
                <h2 className="text-xl font-bold">Planning your adventure...</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Gemini AI is finding destinations for your preferences.
                </p>
              </div>
            ) : error ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <h2 className="text-xl font-bold text-red-600">
                  Unable to generate recommendations
                </h2>
                <p className="mt-3 text-sm text-slate-600">{error}</p>
                <p className="mt-3 text-xs text-slate-500">
                  Check that your backend server is running and try again.
                </p>
              </div>
            ) : recommendations ? (
              <div className="recommendation-content">
                <div className="mb-6 flex items-center gap-2 border-b border-slate-200 pb-4">
                  <Sparkles className="text-violet-600" size={21} />
                  <h2 className="text-xl font-bold">
                    Your AI Recommendations
                  </h2>
                </div>

                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h1 className="mb-4 mt-6 text-2xl font-bold">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="mb-3 mt-6 text-xl font-bold text-violet-800">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="mb-2 mt-5 text-lg font-bold">
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="mb-3 leading-7 text-slate-700">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="mb-4 ml-6 list-disc space-y-2 text-slate-700">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="mb-4 ml-6 list-decimal space-y-2 text-slate-700">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => <li>{children}</li>,
                    strong: ({ children }) => (
                      <strong className="font-bold text-slate-900">
                        {children}
                      </strong>
                    ),
                    hr: () => <hr className="my-6 border-slate-200" />,
                  }}
                >
                  {recommendations}
                </ReactMarkdown>

                <div className="mt-8 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                  <strong>Travel note:</strong> Costs are AI-generated
                  estimates, not live booking prices. Confirm transport,
                  accommodation, and activity costs before booking.
                </div>
              </div>
            ) : (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <div className="mb-5 rounded-2xl bg-violet-100 p-5 text-violet-700">
                  <Compass size={38} />
                </div>
                <h2 className="text-xl font-bold">
                  Your Journey Starts Here
                </h2>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                  Enter your travel preferences and let TripGenie AI discover
                  destinations that fit your budget and interests.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
