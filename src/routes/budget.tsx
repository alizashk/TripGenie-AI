import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Wallet, ArrowUpRight, Users, CalendarDays } from "lucide-react";
import { PageHeading, SampleNotice } from "@/components/travel/shell";
import { useTravel } from "@/components/travel/travel-context";
import { allocateBudget, inr, pageHead } from "@/lib/travel";
export const Route = createFileRoute("/budget")({
  head: () => pageHead("Budget Planner"),
  component: Budget,
});
function Budget() {
  const { trip } = useTravel();
  const [active, setActive] = useState<string | null>(null);
  const values = allocateBudget(trip.budget);
  let position = 0;
  const gradient = values
    .map((v) => {
      const start = position;
      position += v.percent;
      return `var(--${v.token}) ${start}% ${position}%`;
    })
    .join(", ");
  return (
    <div className="page">
      <PageHeading
        eyebrow="MORE MEMORIES. LESS GUESSWORK."
        title="Make every rupee count."
        subtitle={`A clear, thoughtful budget for your ${trip.destination} journey.`}
      />
      <SampleNotice />
      <div className="budget-stats">
        <div className="panel">
          <Wallet className="text-primary" />
          <small>TOTAL TRIP BUDGET</small>
          <h2>{inr(trip.budget)}</h2>
          <span>For the whole journey</span>
        </div>
        <div className="panel">
          <Users className="text-primary" />
          <small>PER TRAVELLER</small>
          <h2>{inr(Math.round(trip.budget / trip.travellers))}</h2>
          <span>Shared across {trip.travellers} travellers</span>
        </div>
        <div className="panel">
          <CalendarDays className="text-primary" />
          <small>DAILY ALLOWANCE</small>
          <h2>{inr(Math.round(trip.budget / trip.days))}</h2>
          <span>Across {trip.days} memorable days</span>
        </div>
      </div>
      <div className="budget-layout">
        <section className="panel">
          <h2>Where your budget goes</h2>
          <p className="subtle">Select a category to see its allocation.</p>
          <div
            className="donut"
            role="img"
            aria-label="Sample budget: accommodation 40%, food 20%, transportation 20%, activities 12%, shopping 8%"
            style={{ background: `conic-gradient(${gradient})` }}
          >
            <div>
              <small>{active ?? "TOTAL BUDGET"}</small>
              <strong>{inr(values.find((v) => v.name === active)?.amount ?? trip.budget)}</strong>
              <span>Sample allocation</span>
            </div>
          </div>
          <div className="chart-legend">
            {values.map((v) => (
              <button
                key={v.name}
                onClick={() => setActive(active === v.name ? null : v.name)}
                aria-pressed={active === v.name}
              >
                <span style={{ background: `var(--${v.token})` }} />
                {v.name}
              </button>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>The expense breakdown</h2>
          <p className="subtle">Illustrative estimates, not live prices or quotes.</p>
          <div className="budget-rows">
            {values.map((v) => (
              <button
                key={v.name}
                className={`budget-row ${active === v.name ? "budget-row-active" : ""}`}
                onClick={() => setActive(active === v.name ? null : v.name)}
              >
                <span className="budget-row-title">
                  <span style={{ background: `var(--${v.token})` }} />
                  <strong>{v.name}</strong>
                  <span>{inr(v.amount)}</span>
                </span>
                <span className="budget-track">
                  <span style={{ width: `${v.percent}%`, background: `var(--${v.token})` }} />
                </span>
                <small>
                  {v.percent}% of your total budget <ArrowUpRight size={13} />
                </small>
              </button>
            ))}
          </div>
          <div className="budget-total">
            <strong>Total estimated expenses</strong>
            <strong>{inr(trip.budget)}</strong>
          </div>
        </section>
      </div>
      <div className="tip-card">
        <Wallet size={22} />
        <div>
          <h3>A little buffer goes a long way.</h3>
          <p>
            Consider keeping a separate emergency reserve for unexpected expenses. These sample
            allocations divide your entered budget; they don’t include live fares or hotel rates.
          </p>
        </div>
      </div>
    </div>
  );
}
