import { useState } from "react";

export default function Calculator() {
  const [type, setType] = useState("prewedding");
  const [hours, setHours] = useState(1);

  const calculatePrice = () => {
    let base = 0;
    if (type === "prewedding") base = 500000;
    if (type === "event") base = 300000;
    if (type === "produk") base = 200000;
    return base * hours;
  };

  return (
    <div className="page-container">
      <h2 style={{ textAlign: "center", color: "white", marginBottom: "30px" }}>Kalkulator Estimasi Harga</h2>
      
      <div className="card" style={{ maxWidth: "400px", margin: "0 auto", padding: "30px" }}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#94a3b8" }}>Jenis Layanan</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="prewedding">Prewedding (Rp 500rb/jam)</option>
            <option value="event">Event (Rp 300rb/jam)</option>
            <option value="produk">Produk (Rp 200rb/jam)</option>
          </select>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#94a3b8" }}>Durasi (Jam)</label>
          <input
            type="number"
            min="1"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </div>

        <div style={{ borderTop: "1px solid #334155", paddingTop: "20px", textAlign: "center" }}>
          <p style={{ color: "#94a3b8", margin: "0" }}>Estimasi Total:</p>
          <h2 style={{ color: "#10b981", margin: "10px 0" }}>
            Rp {calculatePrice().toLocaleString("id-ID")}
          </h2>
        </div>
      </div>
    </div>
  );
}