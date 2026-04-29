import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "client",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // cek email sudah terdaftar
    const exist = users.find((u) => u.email === form.email);
    if (exist) {
      alert("Email sudah terdaftar");
      return;
    }

    // simpan user
    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registrasi berhasil!");

    // ❗ redirect ke login
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-xl font-bold mb-4 text-center">Register</h2>

        <input
          name="name"
          placeholder="Nama"
          className="w-full p-2 border mb-2 rounded"
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-2 rounded"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-2 rounded"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full p-2 border mb-3 rounded"
          onChange={handleChange}
        >
          <option value="client">Client</option>
          <option value="photographer">Photographer</option>
        </select>

        <button
          onClick={handleRegister}
          className="bg-green-500 text-white w-full p-2 rounded-lg hover:bg-green-600"
        >
          Register
        </button>

        {/* Link ke login */}
        <p className="text-sm mt-4 text-center">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}