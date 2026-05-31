import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Tickets from "./Pages/Tickets";

function App() {
  const [backendMessage, setBackendMessage] = useState("");

  const handleClick = () => {
    fetch("http://localhost:3000/api/data")
      .then((res) => res.json())
      .then((data) => setBackendMessage(data.message))
      .catch((err) => {
        console.error(err);
        setBackendMessage("Could not connect to backend.");
      });
  };

  return (
    <Router>
      <div>
        <nav>
          <h1>Boxing for Justice</h1>
          <Link to="/">Home</Link> {" | "}
          <Link to="/about">About Us</Link> {" | "}
          <Link to="/tickets">Ticketing</Link>
        </nav>

        <button onClick={handleClick}>
          Access Backend
        </button>

        {backendMessage && <p>{backendMessage}</p>}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/tickets" element={<Tickets />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;