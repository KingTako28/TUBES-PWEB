import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"; // Hubungkan ke file CSS yang baru dibuat

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // Mencegah halaman reload saat form di-submit
    
    // Simulasi Login (Karena backend belum tersambung sepenuhnya)
    if (email && password) {
      const userData = { email: email, name: email.split("@")[0] };
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      navigate("/"); // Arahkan ke halaman Home setelah login
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        
        <h2>Login</h2>
        
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

        <div className="register-link">
          Belum punya akun? <Link to="/register">Daftar</Link>
        </div>

      </div>
    </div>
  );
}