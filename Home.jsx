import PhotographerCard from "../components/PhotographerCard";

export default function Home() {
  const photographers = [
    { 
      name: "Dang Ndu Studio", 
      rating: 4.8, 
      reviews: 142, 
      price: 1000000,
      whatsapp: "628123456789", 
      email: "ndustudio@email.com",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
      // Link gambar aesthetic untuk galeri
      portfolioImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800" 
    },
    { 
      name: "Dang Habibi Photo", 
      rating: 4.5, 
      reviews: 98,
      price: 800000,
      whatsapp: "628987654321",
      email: "habibi.photo@email.com",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      portfolioImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800"
    },
    { 
      name: "Dang Alfi Lens", 
      rating: 5.0, 
      reviews: 210,
      price: 1500000,
      whatsapp: "628112233445",
      email: "alfielens@email.com",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      portfolioImage: "https://images.unsplash.com/photo-1492691523567-61723c275df1?w=800"
    },
    { 
      name: "Lesta Okta Pict", 
      rating: 4.7, 
      reviews: 56,
      price: 1200000,
      whatsapp: "628556677889",
      email: "lesta.okta@email.com",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
      portfolioImage: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800"
    },
  ];

  return (
    <div className="page-container" style={{ padding: "60px 20px" }}>
      <header style={{ textAlign: "center", marginBottom: "50px" }}>
        <h2 style={{ color: "white", fontSize: "2.5rem", fontWeight: "800", letterSpacing: "1px" }}>
          Inspirational Portfolios
        </h2>
        <p style={{ color: "#94a3b8", marginTop: "10px" }}>
          Klik pada gambar untuk memilih fotografer favorit Anda.
        </p>
      </header>

      {/* Grid Portfolio tanpa teks yang mengganggu visual */}
      <div className="portfolio-only-grid" style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
        gap: "15px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {photographers.map((p, i) => (
          <PhotographerCard key={i} data={p} />
        ))}
      </div>
    </div>
  );
}