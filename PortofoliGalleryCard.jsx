import { useNavigate } from "react-router-dom";
import "./PortfolioGalleryCard.css";

export default function PortfolioGalleryCard({ data }) {
  const navigate = useNavigate();

  const handlePilih = () => {
    // Mengarahkan ke payment dengan membawa data fotografer terkait
    navigate("/payment", { state: { selectedPhotographer: data } });
  };

  return (
    <div className="portfolio-gallery-card" onClick={handlePilih}>
      <img 
        src={data.portfolioImage} 
        alt="Photography Portfolio" 
        className="gallery-img" 
      />
      <div className="gallery-overlay">
        <div className="gallery-info">
          <h3>{data.name}</h3>
          <span>Klik untuk Booking</span>
        </div>
      </div>
    </div>
  );
}