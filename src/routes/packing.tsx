import { createFileRoute } from "@tanstack/react-router";
import { Check, Luggage, ListChecks } from "lucide-react";
import { PageHeading } from "@/components/travel/shell";
import { useTravel } from "@/components/travel/travel-context";
import { packingItems, pageHead } from "@/lib/travel";
export const Route = createFileRoute("/packing")({
  head: () => pageHead("Packing Checklist"),
  component: Packing,
});
function Packing() {
  const { trip, checked, toggleItem } = useTravel();
  const items = packingItems(trip);
  const done = items.filter((i) => checked.includes(i)).length;
  return (
    <div className="page">
      <PageHeading
        eyebrow="TAKE THE ESSENTIALS. LEAVE THE WORRIES."
        title="Ready, set, packed."
        subtitle={`Your handy packing checklist for ${trip.destination}. One less thing to think about.`}
      />
      <div className="packing-layout">
        <section className="panel">
          <div className="panel-heading">
            <span className="stat-icon stat-blue">
              <ListChecks />
            </span>
            <div>
              <h2>Your travel essentials</h2>
              <p>Suggested from your destination and interests, not AI generated.</p>
            </div>
          </div>
          <div className="packing-progress">
            <span>
              {done} of {items.length} packed
            </span>
            <strong>{Math.round((done / items.length) * 100)}%</strong>
          </div>
          <div className="budget-track">
            <span
              style={{ width: `${(done / items.length) * 100}%`, background: "var(--primary)" }}
            />
          </div>
          <div className="checklist">
            {items.map((item) => (
              <label key={item} className={checked.includes(item) ? "item-checked" : ""}>
                <input
                  type="checkbox"
                  checked={checked.includes(item)}
                  onChange={() => toggleItem(item)}
                />
                <span>{item}</span>
                {checked.includes(item) && <Check size={16} />}
              </label>
            ))}
          </div>
        </section>
        <aside className="panel packing-aside">
          <span className="stat-icon stat-teal">
            <Luggage size={27} />
          </span>
          <h2>Pack for the memories.</h2>
          <p>
            For {trip.days} days in {trip.destination}, choose layers and versatile outfits. Check
            the forecast before you leave.
          </p>
          <div className="packing-tip">
            <h3>Before you head out</h3>
            <p>
              Check passport validity, visa requirements and travel insurance. Keep copies of
              important documents somewhere safe.
            </p>
          </div>
          <small>Checkboxes are kept for this preview session only.</small>
          {done === items.length && (
            <p className="packing-complete">
              <Check size={18} /> All packed. Adventure awaits!
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
