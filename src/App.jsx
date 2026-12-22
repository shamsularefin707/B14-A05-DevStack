import Footer from "./components/Footer";
import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechnologyCard from "./components/TechnologyCard";
import StackSidebar from "./components/StackSidebar";
export default function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(items.map((t) => t.category))];
  const visible = items.filter(
    (t) =>
      (category === "All" || category === t.category) &&
      t.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const [stack, setStack] = useState([]);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    fetch("technologies.json")
      .then((response) => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);
  function selected(item) {
    return stack.some((t) => t.id === item.id);
  }
  function add(item) {
    if (selected(item)) {
      toast.warning(item.name + " is already in your stack");
      return;
    }
    setStack([...stack, item]);
    toast.success(item.name + " added to your stack");
  }
  function remove(item) {
    setStack(stack.filter((t) => t.id !== item.id));
    toast.info(item.name + " removed");
  }
  function clear() {
    setStack([]);
    toast.info("All technologies removed");
  }
  return (
    <div id="home">
      <Navbar />
      <Hero />
      <main className="wrap" id="technologies">
        <h2>Discover technologies</h2>
        <div className="layout">
          <section>
            <div className="filters">
              <input
                type="search"
                aria-label="Search technologies"
                placeholder="Search technologies…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <select
                aria-label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === "All" ? "All categories" : c}
                  </option>
                ))}
              </select>
              <a href="#projects">Stack ({stack.length})</a>
            </div>
            {status === "ready" && !visible.length && (
              <p>
                No matches.{" "}
                <button
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Reset filters
                </button>
              </p>
            )}
            {status === "loading" ? (
              <p role="status">Loading technologies…</p>
            ) : status === "error" ? (
              <p role="alert">
                Unable to load technologies.{" "}
                <button onClick={() => location.reload()}>Retry</button>
              </p>
            ) : (
              <div className="grid">
                {visible.map((item) => (
                  <TechnologyCard
                    key={item.id}
                    item={item}
                    added={selected(item)}
                    onAdd={add}
                  />
                ))}
              </div>
            )}
          </section>
          <StackSidebar stack={stack} onRemove={remove} onClear={clear} />
        </div>
      </main>
      <Footer />
      <ToastContainer autoClose={2000} position="bottom-right" />
    </div>
  );
}
