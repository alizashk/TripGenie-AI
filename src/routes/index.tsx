
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  CalendarDays,
  Wallet,
  ListChecks,
  Compass,
  ArrowUpRight,
  Search,
  Plane,
  Bookmark,
  Check,
  Globe2,
} from "lucide-react";
import { useState } from "react";
import { destinations, pageHead } from "@/lib/travel";
import { PageHeading } from "@/components/travel/shell";
import { DestinationCard } from "@/components/travel/destination-card";
import { useTravel } from "@/components/travel/travel-context";

const mountainImage = "/images/mountain-lake.jpg";

export const Route = createFileRoute("/")({
  head: () => pageHead("Your next adventure starts here"),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { saved } = useTravel();

  return (
    <div className="page dashboard">
      <PageHeading
        eyebrow="A WORLD OF POSSIBILITIES"
        title="Where will your next story begin?"
        subtitle="Dream it. Plan it. Live it. Your next adventure is just a plan away."
        action={
          <Link to="/planner" className="button primary">
            <Sparkles size={17} /> Plan a new trip
          </Link>
        }
      />

      <section className="hero">
        <img
          src={mountainImage}
          alt="Turquoise alpine lake surrounded by spectacular mountains"
          width={1904}
          height={816}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-label">
            <Sparkles size={14} /> A LITTLE INSPIRATION. ENDLESS POSSIBILITIES.
          </span>
          <h2>
            Big dreams.
            <br />
            Beautiful journeys.
          </h2>
          <p>
            Your Smart Companion for Every Journey.
            <br />
            Let’s turn your travel wishlist into your next great adventure.
          </p>
          <Link to="/planner" className="button hero-button">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
        <span className="hero-location">
          <MapPin size={14} /> Inspired by the Himalayas
        </span>
        <div className="hero-counter">
          <span /> <span /> <span />
        </div>
      </section>

      <form
        className="search-panel"
        onSubmit={(e) => {
          e.preventDefault();
          void navigate({ to: "/destinations", search: { q: query } });
        }}
      >
        <div className="search-field">
          <span className="search-icon">
            <MapPin size={22} />
          </span>
          <label>
            YOUR NEXT DESTINATION
            <input
              placeholder="Where do you want to go?"
              aria-label="Search destinations"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="search-hint">
          <Globe2 size={18} />
          <span>
            Somewhere new.
            <br />
            <strong>Something unforgettable.</strong>
          </span>
        </div>
        <button className="button primary" type="submit">
          <Search size={17} /> Explore destinations
        </button>
      </form>

      <section className="quick-stats">
        <div>
          <span className="stat-icon stat-blue">
            <Plane size={21} />
          </span>
          <span>
            <strong>Your travel, simplified</strong>
            <small>Everything you need, in one place</small>
          </span>
        </div>
        <Link to="/saved">
          <span className="stat-icon stat-violet">
            <Bookmark size={21} />
          </span>
          <span>
            <strong>{saved.length} saved trips</strong>
            <small>Your adventures in the making</small>
          </span>
          <ArrowUpRight size={16} />
        </Link>
        <Link to="/packing">
          <span className="stat-icon stat-teal">
            <Check size={21} />
          </span>
          <span>
            <strong>Ready, set, explore</strong>
            <small>Leave the planning stress behind</small>
          </span>
          <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="destinations-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR KIND OF GETAWAY</span>
            <h2>
              Places you’ll fall in love with <span className="heading-spark">✦</span>
            </h2>
            <p>A little inspiration for your next big adventure.</p>
          </div>
          <Link to="/destinations" className="text-link">
            View all destinations <ArrowRight size={16} />
          </Link>
        </div>
        <div className="destination-grid">
          {destinations.map((d) => (
            <DestinationCard key={d.name} destination={d} />
          ))}
        </div>
      </section>

      <section className="planning-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LESS EFFORT. MORE ADVENTURE.</span>
            <h2>A great trip starts with a smart plan.</h2>
          </div>
        </div>
        <div className="feature-grid">
          {[
            {
              to: "/itinerary",
              icon: CalendarDays,
              title: "Your days, beautifully planned",
              text: "Discover day-by-day sample itineraries, from the first coffee to the last sunset.",
              color: "blue",
            },
            {
              to: "/budget",
              icon: Wallet,
              title: "Big memories. Smart budgets.",
              text: "Keep your travel expenses organized and make every rupee count.",
              color: "violet",
            },
            {
              to: "/packing",
              icon: ListChecks,
              title: "Pack light. Travel right.",
              text: "A handy checklist so the only thing you leave behind is your worries.",
              color: "teal",
            },
          ].map(({ to, icon: Icon, title, text, color }) => (
            <Link to={to} key={to} className="feature-card">
              <span className={`stat-icon stat-${color}`}>
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="feature-link">
                Let’s explore <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bottom-banner">
        <div className="banner-compass">
          <Compass size={37} strokeWidth={1.3} />
        </div>
        <div>
          <h3>The world is waiting. Your plan shouldn’t.</h3>
          <p>A thoughtful journey starts with a little curiosity.</p>
        </div>
        <Link to="/planner" className="button secondary">
          Start planning <ArrowUpRight size={17} />
        </Link>
      </section>

      <div className="dashboard-note">
        <Sparkles size={13} /> You’re exploring a frontend preview. Destination prices and
        itineraries are labeled samples, not live AI or booking offers.
      </div>
    </div>
  );
}
