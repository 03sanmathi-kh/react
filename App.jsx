import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";

function App() {

  const [query, setQuery] = useState("");

  const searchMovie = () => {
    if (!query.trim()) {
      alert("Please enter a movie name");
      return;
    }

    alert(`Searching for: ${query}`);
  };

  return (
    <div className="app">

      {/* Dashboard */}
      <Dashboard />

      {/* Search Section */}
      <div className="search-section">

        <h2>🔍 Search Movies</h2>

        <p className="subtitle">
          Search your favorite movies instantly
        </p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Enter movie name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                searchMovie();
              }
            }}
          />

          <button onClick={searchMovie}>
            Search
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;