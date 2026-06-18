import React, { useState } from "react";
import "./App.css";

import ProfileCard from "./Component/ProfileCard";
import StarRating from "./Component/StarRating";
import ExpenseBar from "./Component/ExpenseBar";
import DigitalClock from "./Component/DigitalClock";

function App() {
  const [active, setActive] = useState("clock");

  return (
    <div className="container">
      <div className="buttons">
        <button onClick={() => setActive("profile")}>
          Profile
        </button>

        <button onClick={() => setActive("rating")}>
          Star Rating
        </button>

        <button onClick={() => setActive("expense")}>
          Expense Progress
        </button>
      </div>

      <div className="content-box">
        <DigitalClock />

        {active === "profile" && <ProfileCard />}
        {active === "rating" && <StarRating />}
        {active === "expense" && <ExpenseBar />}
      </div>
    </div>
  );
}

export default App;