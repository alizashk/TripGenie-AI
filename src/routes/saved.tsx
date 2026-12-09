import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, ArrowRight, Trash2, MapPin, CalendarDays, Users } from "lucide-react";
import { useTravel } from "@/components/travel/travel-context";
import { PageHeading } from "@/components/travel/shell";
import { destinations, inr, pageHead } from "@/lib/travel";
export const Route = createFileRoute("/saved")({
  head: () => pageHead("Saved Trips"),
  component: Saved,
});
function Saved() {
  const { saved, setTrip, removeTrip } = useTravel();
  const navigate = useNavigate();
  return (
    <div className="page">
      <PageHeading
        eyebrow="YOUR ADVENTURES IN THE MAKING"
        title="Good plans deserve a place."
        subtitle="All your saved sample trips, ready when inspiration strikes."
        action={
          <Link to="/planner" className="button primary">
            Plan a new trip <ArrowRight size={17} />
          </Link>
        }
      />
      <p className="sample-notice">
        <Bookmark size={16} /> Saved trips are available in this preview session only. Persistent
        saving awaits the Python backend.
      </p>
      {!saved.length ? (
        <div className="empty-state">
          <span className="empty-icon">
            <Bookmark size={36} />
          </span>
          <h2>Your next story is yet to be written.</h2>
          <p>
            Create a sample trip and save it from the itinerary page.
            <br />
            Your adventures will appear here.
          </p>
          <Link to="/planner" className="button primary">
            Plan your first trip <ArrowRight size={17} />
          </Link>
        </div>
      ) : (
        <div className="saved-grid">
          {saved.map((trip) => (
            <article key={trip.id} className="panel saved-card">
              <img
                src={destinations.find((d) => d.name === trip.destination)?.image}
                width={700}
                height={500}
                alt={trip.destination}
                loading="lazy"
              />
              <div className="saved-card-content">
                <span className="eyebrow">SAMPLE TRIP</span>
                <h2>
                  <MapPin size={20} />
                  {trip.destination}
                </h2>
                <p>
                  <CalendarDays size={15} />
                  {trip.departure} · {trip.days} days
                </p>
                <p>
                  <Users size={15} />
                  {trip.travellers} travellers · {inr(trip.budget)}
                </p>
                <div>
                  <button
                    className="button primary"
                    onClick={() => {
                      setTrip(trip);
                      void navigate({ to: "/itinerary" });
                    }}
                  >
                    View trip <ArrowRight size={16} />
                  </button>
                  <button
                    className="icon-button"
                    aria-label={`Remove ${trip.destination} trip`}
                    onClick={() => removeTrip(trip.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
