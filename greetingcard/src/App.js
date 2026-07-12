import { useState } from "react";
import "./App.css";
import GreetingCard from "./components/GreetingCard";

function App() {
  const [name, setName] = useState("");
  const [profession, setProfession] = useState("");
  const [showCard, setShowCard] = useState(false);
  const [error, setError] = useState("");

  const handleGreeting = () => {
    if (name.trim() === "" || profession.trim() === "") {
      setError("⚠ Please enter both your name and profession.");
      setShowCard(false);
      return;
    }

    setError("");
    setShowCard(true);
  };

  const handleReset = () => {
    setName("");
    setProfession("");
    setShowCard(false);
    setError("");
  };

  return (
    <div className="container">

      <div className="glass-card">

        <h1>✨ Personal Greeting Card</h1>

        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Your Profession"
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
        />

        <div className="btn-container">
          <button onClick={handleGreeting}>
            Generate Greeting
          </button>

          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>
        </div>

        {error && <p className="error">{error}</p>}

      </div>

      {showCard && (
        <GreetingCard
          name={name}
          profession={profession}
        />
      )}

    </div>
  );
}

export default App;