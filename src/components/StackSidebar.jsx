import React from "react";
import { Layers, X } from "lucide-react";
export default function StackSidebar({ stack, onRemove, onClear }) {
  return (
    <aside id="projects">
      <h3>
        <Layers size={20} /> Your Stack
      </h3>
      <p aria-live="polite">
        {stack.length} {stack.length === 1 ? "Technology" : "Technologies"}{" "}
        Selected
      </p>
      {stack.length === 0 ? (
        <div className="empty">
          <Layers size={40} />
          <h4>Your stack is empty</h4>
          <p>Add a technology to get started.</p>
        </div>
      ) : (
        <>
          {stack.map((item) => (
            <div key={item.id} className="row">
              <img width="30" src={item.icon} alt="" />
              <div>
                {item.name}
                <div className="meta">{item.category}</div>
              </div>
              <button
                aria-label={"Remove " + item.name}
                onClick={() => onRemove(item)}
              >
                <X size={18} />
              </button>
            </div>
          ))}
          <button onClick={onClear}>Remove All</button>
        </>
      )}
    </aside>
  );
}
