import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Search, X } from "lucide-react";
import { destinations, pageHead } from "@/lib/travel";
import { PageHeading } from "@/components/travel/shell";
import { DestinationCard } from "@/components/travel/destination-card";
export const Route = createFileRoute("/destinations")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => pageHead("Explore Destinations"),
  component: Destinations,
});
function Destinations() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/destinations" });
  const filtered = destinations.filter((d) =>
    `${d.name} ${d.country} ${d.label}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="page">
      <PageHeading
        eyebrow="GO SOMEWHERE THAT MOVES YOU"
        title="Find your next favorite place."
        subtitle="From mountain mornings to ocean sunsets. There’s a journey for everyone."
      />
      <div className="browse-search">
        <Search size={20} />
        <input
          aria-label="Filter destinations"
          placeholder="Search a destination, country or travel style…"
          value={q}
          onChange={(e) => {
            void navigate({ search: { q: e.target.value } });
          }}
        />
        {q && (
          <button
            className="icon-button"
            aria-label="Clear destination search"
            onClick={() => {
              void navigate({ search: {} });
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>
      <p className="results-label">
        {filtered.length} destinations to inspire your next adventure · sample starting prices
      </p>
      <div className="destination-grid browse-grid">
        {filtered.map((d) => (
          <DestinationCard key={d.name} destination={d} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          <Search size={32} />
          <h2>No destinations found</h2>
          <p>Try Bali, Manali, Goa or Jaipur.</p>
        </div>
      )}
    </div>
  );
}
