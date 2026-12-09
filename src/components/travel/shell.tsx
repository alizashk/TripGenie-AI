import { Link, useRouterState } from "@tanstack/react-router";
import {
  Compass,
  LayoutDashboard,
  Map,
  Sparkles,
  Wallet,
  ListChecks,
  Bookmark,
  ArrowUpRight,
  Menu,
  X,
  Plane,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/planner", label: "Trip Planner", icon: Map },
  { to: "/itinerary", label: "AI Itinerary", icon: Sparkles },
  { to: "/budget", label: "Budget Planner", icon: Wallet },
  { to: "/packing", label: "Packing Checklist", icon: ListChecks },
  { to: "/saved", label: "Saved Trips", icon: Bookmark },
] as const;
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-icon">
        <Compass size={27} strokeWidth={1.7} />
      </span>
      <span>
        TripGenie <span className="brand-ai">AI</span>
        <small>YOUR JOURNEY, REIMAGINED</small>
      </span>
    </span>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <Link to="/" aria-label="TripGenie AI home">
          <Brand />
        </Link>
        <button
          className="mobile-close icon-button"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        >
          <X />
        </button>
        <div className="nav-caption">YOUR TRAVEL SPACE</div>
        <nav aria-label="Main navigation">
          {navigation.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`nav-item ${path === to ? "nav-active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {to === "/itinerary" && <span className="mini-badge">AI</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="adventure-card">
            <div className="adventure-icon">
              <Plane size={23} />
            </div>
            <h3>
              Your next adventure
              <br />
              starts here.
            </h3>
            <p>Less planning. More exploring.</p>
            <Link to="/planner">
              Plan a new trip <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="sidebar-footer">
            <span className="status-dot" /> Frontend preview <span>v1.0</span>
          </div>
        </div>
      </aside>
      {open && (
        <button
          className="nav-backdrop"
          aria-label="Dismiss navigation"
          onClick={() => setOpen(false)}
        />
      )}
      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-left">
            <button
              aria-label="Open navigation"
              className="mobile-menu icon-button"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </button>
            <span className="breadcrumb">
              Your travel space <span>/</span>{" "}
              <strong>
                {navigation.find((n) => n.to === path)?.label ?? "Explore Destinations"}
              </strong>
            </span>
          </div>
          <div className="topbar-right">
            <span className="preview-pill">
              <span className="status-dot" /> Sample mode
            </span>
            <div className="profile">
              <span className="avatar">T</span>
              <span>
                Traveler<small>Let’s go somewhere</small>
              </span>
              <ChevronDown size={14} />
            </div>
          </div>
        </header>
        <main data-testid={ready ? "app-ready" : "app-loading"}>{children}</main>
        <footer className="main-footer">
          <span>© 2026 TripGenie AI</span>
          <span>
            Made for the journey, not just the destination. <Compass size={13} />
          </span>
        </footer>
      </div>
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
export function SampleNotice() {
  return (
    <div className="sample-notice">
      <Sparkles size={16} />
      <span>
        <strong>Sample experience.</strong> Itineraries and estimates are illustrative, not live AI
        results. Python backend not connected.
      </span>
    </div>
  );
}
