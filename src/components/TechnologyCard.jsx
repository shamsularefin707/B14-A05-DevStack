import React from "react";
import { Star, Check, Plus } from "lucide-react";
export default function TechnologyCard({ item, added, onAdd }) {
  return (
    <article>
      <div className="row">
        <img src={item.icon} alt="" />
        <small>{item.badge}</small>
      </div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="meta">
        {item.category} · {item.difficulty}
      </div>
      <b>
        <Star size={15} color="#ec970b" fill="#ec970b" /> {item.rating} / 5
      </b>
      <span onClick={() => onAdd(item)}>
        <button className="btn" disabled={added}>
          {added ? (
            <>
              <Check size={16} /> Added to Stack
            </>
          ) : (
            <>
              <Plus size={16} /> Add to Stack
            </>
          )}
        </button>
      </span>
    </article>
  );
}
