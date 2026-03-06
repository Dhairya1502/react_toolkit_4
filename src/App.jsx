import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useContext } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";

import { AppContext } from "./context/AppContext";

function App() {
  const { theme } = useContext(AppContext);

  return (
    <Router>
      <div className={theme}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;