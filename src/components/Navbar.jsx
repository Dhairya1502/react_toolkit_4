import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Navbar() {

  const { toggleTheme } = useContext(AppContext);

  return (
    <nav className="navbar">

      <h2>Task Manager</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/reports">Reports</Link>
      </div>

      <button className="btn" onClick={toggleTheme}>
        Toggle Theme
      </button>

    </nav>
  );
}

export default Navbar;