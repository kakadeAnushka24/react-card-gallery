import { useState } from "react";
import "./App.css";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="app">
      <h1>React Card Gallery 🌼</h1>

      {/* Navbar */}
      <div className="navbar">
        <span onClick={() => setPage("home")}>Home</span>
        <span onClick={() => setPage("about")}>About</span>
        <span onClick={() => setPage("contact")}>Contact</span>
      </div>

      <hr />

      {/* Pages */}
      {page === "home" && <Home />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}
    </div>
  );
}

export default App;