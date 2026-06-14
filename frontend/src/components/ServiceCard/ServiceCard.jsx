import './ServiceCard.css';

const ServiceCard = ({ icon, title, description, price }) => {
  return (
    <div className="service-card">
      <div className="service-card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {price && <span className="service-card-price">Desde ${price}</span>}
    </div>
  );
};

export default ServiceCard;