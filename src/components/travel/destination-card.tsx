import { Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight, Heart } from "lucide-react";
import { useState } from "react";
import { inr, type destinations } from "@/lib/travel";
export function DestinationCard({
  destination: d,
}: {
  destination: (typeof destinations)[number];
}) {
  const [liked, setLiked] = useState(false);
  return (
    <article className="destination-card">
      <div className="destination-photo">
        <img
          src={d.image}
          alt={`${d.name} travel destination`}
          width={700}
          height={500}
          loading="lazy"
        />
        <span className={`destination-tag tag-${d.tag.toLowerCase()}`}>{d.tag}</span>
        <button
          className={`heart-button ${liked ? "liked" : ""}`}
          aria-label={`${liked ? "Unfavorite" : "Favorite"} ${d.name}`}
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="destination-info">
        <div className="destination-name">
          <h3>{d.name}</h3>
          <span>
            4.8 <span className="star">★</span>
          </span>
        </div>
        <p>
          <MapPin size={12} />
          {d.country}
        </p>
        <div className="destination-bottom">
          <span>
            From <strong>{inr(d.price)}</strong>
            <small>/ person · sample</small>
          </span>
          <Link
            to="/planner"
            search={{ destination: d.name }}
            aria-label={`Plan a trip to ${d.name}`}
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
