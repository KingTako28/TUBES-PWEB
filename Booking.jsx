import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";

export default function Booking() {
  const navigate = useNavigate();

  // Data statis fotografer lengkap dengan gambar untuk preview visual
  const photographers = [
    { 
      name: "Dang Ndu Studio", 
      rating: 4.8, 
      price: 1000000, 
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500" 
    },
    { 
      name: "Dang Habibi Photo", 
      rating: 4.5, 
      price: 800000, 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500" 
    },
    { 
      name: "Dang Alfi Lens", 
      rating: 5.0, 
      price: 1500000, 
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500" 
    },
    { 
      name: "Lesta Okta Pict", 
      rating: 4.7, 
      price: 1200000, 
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500" 
    },
  ];

  // State menggunakan index agar mudah mengganti gambar preview secara real-time
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [category, setCategory] = useState("Prewedding");
  const [date, setDate] = useState("");

  const activeUser = photographers[selectedIdx];

  const handleBooking = (e) => {
    e.preventDefault();

    if (!date) {
      alert("Silakan pilih tanggal booking terlebih dahulu!");
      return;
    }

    // Mengirim data ke halaman Payment termasuk kategori dan tanggal yang dipilih
    navigate("/payment", { 
      state: { 
        selectedPhotographer: activeUser,
        category: category,
        date: date 
      } 
    });
  };

  return (
    <div className="page-container">
      <div className="booking-wrapper">
        
        {/* SISI KIRI: VISUAL PREVIEW (Meningkatkan kesan profesional) */}
        <div className="booking-visual">
          <img src={activeUser.image} alt="Preview Fotografer" />
          <div className="visual-overlay">
            <h3>{activeUser.name}</h3>
            <p>Siap mengabadikan momen {category} Anda</p>
            <span className="visual-rating">⭐ {activeUser.rating}</span>
          </div>
        </div>

        {/* SISI KANAN: FORM BOOKING */}
        <div className="booking-form-side">
          <h2>Booking Jasa</h2>
          
          <form onSubmit={handleBooking}>
            {/* Pemilih Fotografer Visual (Avatar Bulat) */}
            <label>Pilih Fotografer</label>
            <div className="photographer-picker">
              {photographers.map((p, i) => (
                <img 
                  key={i}
                  src={p.image} 
                  className={selectedIdx === i ? "active" : ""}
                  onClick={() => setSelectedIdx(i)}
                  title={p.name}
                  alt={p.name}
                />
              ))}
            </div>

            <label>Kategori Layanan</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Prewedding">Prewedding</option>
              <option value="Event">Event / Dokumentasi</option>
              <option value="Produk">Foto Produk</option>
            </select>

            <label>Tanggal Pelaksanaan</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            {/* Ringkasan Biaya Statis */}
            <div className="price-summary">
              <span>Estimasi Biaya</span>
              <strong>Rp {activeUser.price.toLocaleString("id-ID")}</strong>
            </div>

            <button type="submit" className="btn-confirm">
              Booking Sekarang
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}