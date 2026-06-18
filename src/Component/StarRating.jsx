import React from "react";

function StarRating() {
  const rating = 4;

  return (
    <div className="card p-3 text-center mb-4">
      <h3>Star Rating</h3>

      {[...Array(5)].map((_, index) => (
        <span
          key={index}
          style={{
            fontSize: "30px",
            color: index < rating ? "gold" : "#ccc"
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;