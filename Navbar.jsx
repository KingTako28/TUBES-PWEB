import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ setUser }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>FotoMarket</h1>
        </div>

        <div className="navbar-menu">
          <Link to="/">Home</Link>
          <Link to="/booking">Booking</Link>
          <Link to="/calculator">Kalkulator</Link>
          <Link to="/payment">Payment</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="navbar-right">
          <div className="user-info">
            <span className="user-name">{user?.name || user?.email}</span>
            <span className="user-role">{user?.role || "Member"}</span>
          </div>
          <div className="user-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>
    </nav>
  );
}