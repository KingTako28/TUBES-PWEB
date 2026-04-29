import { useNavigate } from "react-router-dom";
import "./PhotographerCard.css";

export default function PhotographerCard({ data }) {
  const navigate = useNavigate();
  const DEFAULT_AVATAR = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

  const handlePilih = () => {
    navigate("/payment", { state: { selectedPhotographer: data } });
  };

  const waLink = `https://wa.me/${data.whatsapp}?text=Halo%20${data.name},%20saya%20tertarik%20dengan%20jasa%20foto%20Anda.`;
  const emailLink = `mailto:${data.email}?subject=Tanya%20Jasa%20Fotografi`;

  return (
    <div className="photographer-card">
      <div className="profile-image-container" onClick={handlePilih}>
        <img 
          src={data.image || DEFAULT_AVATAR} 
          alt={data.name} 
          className="profile-image"
        />
      </div>

      <h3 className="photographer-name" onClick={handlePilih}>{data.name}</h3>
      
      <p className="photographer-rating">
        ⭐ {data.rating} 
        <span className="review-count"> ({data.reviews} ulasan)</span>
      </p>

      <div className="contact-actions">
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="contact-btn wa">
          WhatsApp
        </a>
        <a href={emailLink} className="contact-btn mail">
          Email
        </a>
      </div>
      
      {/* BAGIAN HARGA SUDAH DIHAPUS DI SINI */}

      <button className="select-btn" onClick={handlePilih}>
        Pilih Fotografer
      </button>
    </div>
  );
}