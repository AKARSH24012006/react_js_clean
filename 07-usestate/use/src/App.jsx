import { useState } from "react";

function App() {

  // ── State 1: a number ──────────────────────────
  const [count,  setCount]  = useState(0);

  // ── State 2: a string ──────────────────────────
  const [name,   setName]   = useState("Dennis");

  // ── State 3: a boolean ─────────────────────────
  const [isOn,   setIsOn]   = useState(false);

  // ── Handlers ───────────────────────────────────
  function handleIncrement() {
    setCount(count + 1);   // only count changes
  }

  function handleDecrement() {
    setCount(count - 1);   // only count changes
  }

  function handleNameChange() {
    setName("Akarsh");       // only name changes
  }

  function handleToggle() {
    setIsOn(!isOn);          // flips true→false→true
  }

  // ── JSX (the UI) ───────────────────────────────
  return (
    <div>

      {/* --- count section --- */}
      <h2>Count: {count}</h2>
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>

      {/* --- name section --- */}
      <h2>Name: {name}</h2>
      <button onClick={handleNameChange}>Change Name</button>

      {/* --- isOn section --- */}
      <h2>Light: {isOn ? "ON" : "OFF"}</h2>
      <button onClick={handleToggle}>Toggle</button>

    </div>
  );
}

export default App;