import React from "react";

function TravelCard({ place, country, image }) {
  return (
    <div className="card travel-card">
      <img src={image} className="card-img-top" alt={place} />

      <div className="card-body">
        <h5>{place}</h5>
        <p>{country}</p>
      </div>
    </div>
  );
}

export default TravelCard;