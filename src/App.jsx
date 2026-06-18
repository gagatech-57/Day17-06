import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: darkMode ? "#222" : "#fff",
          color: darkMode ? "#fff" : "#000",
          minHeight: "100vh",
          padding: "20px",
         
        }}
      >
        <nav>
          <Link to="/home">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{ marginLeft: "20px" ,borderRadius:"50%" , width:"30px"}}
          >
            {darkMode ? "☀ " : "🌙 "}
          </button>
        </nav>

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;