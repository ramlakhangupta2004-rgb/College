import React, { useState, useEffect } from "react";

function DigitalClock({ showProfile, setShowProfile }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card">
      <h1>Digital Clock</h1>
      <h2>{time.toLocaleTimeString()}</h2>

      <button onClick={() => setShowProfile(!showProfile)}>
        {showProfile ? "Hide Profile" : "Show Profile"}
      </button>
    </div>
  );
}

export default DigitalClock;