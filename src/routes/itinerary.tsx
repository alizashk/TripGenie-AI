
import { createFileRoute, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Bookmark,
  Check,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { PageHeading } from "@/components/travel/shell";
import { useTravel } from "@/components/travel/travel-context";
import { destinations, inr, pageHead } from "@/lib/travel";

export const Route = createFileRoute("/itinerary")({
  head: () => pageHead("Your AI Itinerary"),
  component: Itinerary,
});

function Itinerary() {
  const { trip, saved, saveTrip } = useTravel();

  const isSaved = saved.some((t) => t.id === trip.id);

  const destinationImage = destinations.find(
    (d) => d.name.toLowerCase() === trip.destination.toLowerCase(),
  )?.image;

  return (
    <div className="page">
      <PageHeading
        eyebrow="YOUR JOURNEY, DAY BY DAY"
        title={`Your ${trip.destination} adventure.`}
        subtitle="Your personalized travel itinerary, powered by Gemini AI."
        action={
          <button className="button primary" onClick={saveTrip}>
            {isSaved ? <Check size={17} /> : <Bookmark size={17} />}
            {isSaved ? "Saved for this session" : "Save this trip"}
          </button>
        }
      />

      <div className="trip-summary">
        <div>
          <MapPin />
          <span>
            <small>DESTINATION</small>
            <strong>{trip.destination}</strong>
          </span>
        </div>

        <div>
          <CalendarDays />
          <span>
            <small>YOUR DATES</small>
            <strong>{trip.departure} — {trip.returnDate}</strong>
          </span>
        </div>

        <div>
          <Users />
          <span>
            <small>TRAVELLERS</small>
            <strong>{trip.travellers} people · {trip.days} days</strong>
          </span>
        </div>

        <div>
          <Wallet />
          <span>
            <small>TOTAL BUDGET</small>
            <strong>{inr(trip.budget)}</strong>
          </span>
        </div>
      </div>

      <div className="itinerary-layout">
        <section className="day-list">
          <div className="panel">
            <div className="panel-heading">
              <span className="stat-icon stat-blue">
                <Sparkles size={22} />
              </span>

              <div>
                <h2>Your AI-generated travel plan</h2>
                <p>
                  Created especially for your journey using Gemini AI.
                </p>
              </div>
            </div>

            {trip.tripPlan ? (
              <div className="ai-itinerary-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {trip.tripPlan}
                </ReactMarkdown>
              </div>
            ) : (
              <div>
                <p>No AI itinerary has been generated yet.</p>

                <Link
                  className="button primary"
                  to="/planner"
                  search={{ destination: trip.destination }}
                >
                  Generate your AI trip <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>

          <p className="sample-notice">
            Travel costs and activities are AI-generated estimates.
            Verify local information, opening hours and bookings before travelling.
          </p>
        </section>

        <aside className="itinerary-aside">
          <div className="planner-image">
            {destinationImage && (
              <img
                src={destinationImage}
                width={700}
                height={500}
                alt={`${trip.destination} inspiration`}
              />
            )}
          </div>

          <div className="panel">
            <h3>Travel your way</h3>

            <p>
              {trip.style} travel ·{" "}
              {trip.interests.join(", ") || "Open to discovery"}
            </p>

            <p>
              Your travel plan is personalized according to your
              destination, dates, budget and interests.
            </p>

            <Link
              className="text-link"
              to="/planner"
              search={{ destination: trip.destination }}
            >
              Adjust trip details <ArrowRight size={16} />
            </Link>
          </div>

          <Link to="/budget" className="button secondary">
            Explore your budget <ArrowRight size={16} />
          </Link>
        </aside>
      </div>

      <style>{`
        .ai-itinerary-content {
          margin-top: 28px;
          color: var(--foreground);
          line-height: 1.8;
          overflow-wrap: anywhere;
          font-size: 15px;
        }

        .ai-itinerary-content h1 {
          font-size: 27px;
          line-height: 1.35;
          margin: 28px 0 16px;
          font-weight: 750;
        }

        .ai-itinerary-content h2 {
          font-size: 23px;
          line-height: 1.4;
          margin: 30px 0 14px;
          font-weight: 700;
        }

        .ai-itinerary-content h3 {
          font-size: 19px;
          line-height: 1.5;
          margin: 24px 0 12px;
          font-weight: 650;
        }

        .ai-itinerary-content p {
          margin: 12px 0;
        }

        .ai-itinerary-content strong {
          font-weight: 700;
        }

        .ai-itinerary-content ul,
        .ai-itinerary-content ol {
          padding-left: 26px;
          margin: 12px 0 20px;
        }

        .ai-itinerary-content li {
          padding-left: 5px;
          margin: 7px 0;
        }

        .ai-itinerary-content hr {
          border: 0;
          border-top: 1px solid var(--border);
          margin: 25px 0;
        }

        .ai-itinerary-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
          font-size: 14px;
        }

        .ai-itinerary-content th,
        .ai-itinerary-content td {
          border: 1px solid var(--border);
          padding: 12px;
          text-align: left;
        }

        .ai-itinerary-content th {
          background: var(--muted);
          font-weight: 700;
        }

        .ai-itinerary-content tr:nth-child(even) {
          background: var(--muted);
        }

        .ai-itinerary-content pre {
          padding: 16px;
          border-radius: 10px;
          overflow-x: auto;
          background: var(--muted);
        }

        .ai-itinerary-content code {
          font-size: 0.9em;
          overflow-wrap: anywhere;
        }

        @media (max-width: 640px) {
          .ai-itinerary-content h1 {
            font-size: 23px;
          }

          .ai-itinerary-content h2 {
            font-size: 20px;
          }

          .ai-itinerary-content table {
            display: block;
            overflow-x: auto;
            white-space: nowrap;
          }
        }
      `}</style>
    </div>
  );
}
