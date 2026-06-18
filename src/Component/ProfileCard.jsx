import React from "react";

function ProfileCard() {
  return (
    <div className="card p-4 mt-3">
      <h3>Profile</h3>
      <img
        src="https://via.placeholder.com/120"
        alt="profile"
        className="img-fluid rounded-circle mb-3"
      />
      <h5>Ramlakhan Gupta</h5>
      <p>B.Tech Student</p>
    </div>
  );
}

export default ProfileCard;