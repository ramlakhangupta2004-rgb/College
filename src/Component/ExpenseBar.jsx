import React from "react";

function ExpenseBar() {
  const expense = 75;

  return (
    <div className="card p-3 mb-4">
      <h2>Expense Progress</h2>

      <div className="progress">
        <div
          className="progress-bar"
          style={{ width: `${expense}%` }}
        >
          {expense}%
        </div>
      </div>
    </div>
  );
}

export default ExpenseBar;