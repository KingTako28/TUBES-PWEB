export default function Contact() {
  return (
    <div className="page-container">
      <h2 style={{ textAlign: "center", color: "white", marginBottom: "30px" }}>Hubungi Kami</h2>
      
      <div className="card" style={{ maxWidth: "600px", margin: "0 auto", padding: "30px", color: "white" }}>
        <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
          Punya pertanyaan seputar layanan FotoMarket? Silakan hubungi kami melalui saluran di bawah ini:
        </p>
        
        <div style={{ marginBottom: "15px" }}>
          <strong>📍 Alamat:</strong>
          <p style={{ margin: "5px 0", color: "#cbd5e1" }}>Jl. Fotografi No. 47, Kota Bengkulu</p>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <strong>📧 Email:</strong>
          <p style={{ margin: "5px 0", color: "#cbd5e1" }}>support@fotomarket.com</p>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <strong>📞 WhatsApp:</strong>
          <p style={{ margin: "5px 0", color: "#cbd5e1" }}>+62 812-3456-7890</p>
        </div>

        <button style={{ marginTop: "20px", width: "100%" }}>Kirim Pesan Langsung</button>
      </div>
    </div>
  );
}