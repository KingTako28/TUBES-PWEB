import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Payment() {
  const location = useLocation();

  // 1. Daftar data fotografer (sama dengan yang ada di Home/Booking)
  const photographers = [
    { name: "Dang Ndu Studio", price: 1000000 },
    { name: "Dang Alfi Photo", price: 800000 },
    { name: "Dang Habibi Lens", price: 1500000 },
    { name: "Lesta Okta Pict", price: 1200000 },
  ];

  // 2. State untuk fotografer yang terpilih dan total harga
  const [selectedName, setSelectedName] = useState(photographers[0].name);
  const [totalPrice, setTotalPrice] = useState(photographers[0].price);

  // 3. Efek untuk menangkap data jika user datang dari halaman Booking (opsional)
  useEffect(() => {
    if (location.state?.selectedPhotographer) {
      setSelectedName(location.state.selectedPhotographer.name);
      setTotalPrice(location.state.selectedPhotographer.price);
    }
  }, [location.state]);

  // 4. Fungsi saat pilihan fotografer diubah di menu Payment
  const handlePhotographerChange = (e) => {
    const name = e.target.value;
    const data = photographers.find((p) => p.name === name);
    setSelectedName(name);
    setTotalPrice(data.price);
  };

  const handlePay = () => {
    alert(`Pembayaran untuk ${selectedName} sebesar Rp ${totalPrice.toLocaleString("id-ID")} berhasil!`);
  };

  return (
    <div className="page-container">
      <h2 style={{ textAlign: "center", color: "white", marginBottom: "30px" }}>Detail Pembayaran</h2>

      <div className="card" style={{ maxWidth: "450px", margin: "0 auto", padding: "30px" }}>
        
        {/* DROPDOWN PILIH FOTOGRAFER */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#94a3b8" }}>Pilih Fotografer</label>
          <select 
            value={selectedName} 
            onChange={handlePhotographerChange}
            style={{ width: "100%", padding: "10px", borderRadius: "6px" }}
          >
            {photographers.map((p, i) => (
              <option key={i} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* RINGKASAN TAGIHAN */}
        <div style={{ backgroundColor: "#1e293b", padding: "15px", borderRadius: "8px", marginBottom: "25px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
            <span style={{ color: "#94a3b8" }}>Fotografer:</span>
            <span style={{ fontWeight: "bold" }}>{selectedName}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #334155", paddingTop: "10px" }}>
            <span style={{ color: "#94a3b8" }}>Total Tagihan:</span>
            <span style={{ color: "#10b981", fontWeight: "bold", fontSize: "1.2rem" }}>
              Rp {totalPrice.toLocaleString("id-ID")}
            </span>
          </div>
        </div>

        {/* METODE PEMBAYARAN SIMULASI */}
        <label style={{ display: "block", marginBottom: "8px", color: "#94a3b8" }}>Metode Pembayaran</label>
        <select style={{ width: "100%", marginBottom: "20px" }}>
          <option>Transfer Bank (VA)</option>
          <option>E-Wallet (Gopay/OVO)</option>
          <option>Kartu Kredit</option>
        </select>

        <button 
          onClick={handlePay}
          style={{ width: "100%", padding: "12px", fontWeight: "bold" }}
        >
          Konfirmasi & Bayar
        </button>
      </div>
    </div>
  );
}