import { useState } from "react";
import {
  getMonthlyBudget,
  setMonthlyBudget,
} from "../utils/budgetUtils";
import { formatCurrency } from "../utils/financeUtils";

function BudgetSettings() {
  const [budget, setBudget] = useState(
    getMonthlyBudget()
  );

  const [inputValue, setInputValue] = useState(
    String(budget)
  );

  const [message, setMessage] = useState("");

  function handleSave() {
    const success = setMonthlyBudget(inputValue);

    if (!success) {
        setMessage("Please enter a valid budget amount.");
        return;
    }

    const newBudget = Number(inputValue);

    setBudget(newBudget);

    // Tell other components that the budget changed
    window.dispatchEvent(
        new Event("smartSpendBudgetUpdated")
    );

    setMessage(
        `Monthly budget updated to ${formatCurrency(
        newBudget
        )}.`
    );
    }

  return (
    <div className="budget-settings">

      <div className="budget-settings-header">
        <div>
          <h3>Monthly Budget</h3>

          <p>
            Set the spending limit used by your
            budget alerts.
          </p>
        </div>

        <strong>
          {formatCurrency(budget)}
        </strong>
      </div>

      <div className="budget-settings-form">

        <div className="budget-input-wrapper">
          <span>₹</span>

          <input
            type="number"
            min="1"
            value={inputValue}
            onChange={(event) => {
              setInputValue(event.target.value);
              setMessage("");
            }}
            placeholder="Enter monthly budget"
          />
        </div>

        <button
          className="primary-button"
          onClick={handleSave}
        >
          Save Budget
        </button>

      </div>

      {message && (
        <p className="budget-settings-message">
          {message}
        </p>
      )}

    </div>
  );
}

export default BudgetSettings;