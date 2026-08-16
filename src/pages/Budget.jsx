import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";
import {
  getMonthlyBudget,
  setMonthlyBudget,
  getCurrentMonthExpenses,
  getBudgetPercentage,
} from "../utils/budgetUtils";
import { formatCurrency } from "../utils/financeUtils";
import Navbar from "../components/Navbar";

function Budget() {
  const { transactions } = useTransactions();

  const [monthlyBudget, setMonthlyBudgetState] = useState(
    getMonthlyBudget()
  );

  const [inputValue, setInputValue] = useState(
    String(monthlyBudget)
  );

  const [message, setMessage] = useState("");

  const monthlyExpenses =
    getCurrentMonthExpenses(transactions);

  const percentage = getBudgetPercentage(
    monthlyExpenses,
    monthlyBudget
  );

  const remaining = monthlyBudget - monthlyExpenses;

  const isExceeded = percentage >= 100;

  function handleSaveBudget() {
    const amount = Number(inputValue);

    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Please enter a valid budget amount.");
      return;
    }

    setMonthlyBudget(amount);
    setMonthlyBudgetState(amount);

    window.dispatchEvent(
      new Event("smartSpendBudgetUpdated")
    );

    setMessage("Monthly budget updated successfully.");
  }

  return (
    <div className="app-layout">
          
    <div className="main-area">
    
         
    <Navbar />
    <div className="budget-page">

      {/* Header */}

      <div className="page-header">
        <div>
          <h1>Budget</h1>
          <p>
            Set and monitor your monthly spending limit.
          </p>
        </div>
      </div>

      {/* Budget setup */}

      <section className="budget-settings-card">

        <div>
          <h2>Monthly Budget</h2>

          <p>
            Set the maximum amount you want to spend
            this month.
          </p>
        </div>

        <div className="budget-form">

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
            />
          </div>

          <button
            className="primary-button"
            onClick={handleSaveBudget}
          >
            Save Budget
          </button>

        </div>

        {message && (
          <p className="budget-message">
            {message}
          </p>
        )}

      </section>

      {/* Budget overview */}

      <section className="budget-overview">

        <div className="budget-overview-header">
          <div>
            <h2>Budget Overview</h2>

            <p>
              Your spending this month
            </p>
          </div>

          <strong>
            {Math.min(percentage, 100).toFixed(1)}%
          </strong>
        </div>

        <div className="budget-large-progress">
          <div
            className={`budget-large-progress-bar ${
              isExceeded
                ? "budget-progress-danger"
                : ""
            }`}
            style={{
              width: `${Math.min(percentage, 100)}%`,
            }}
          />
        </div>

        <div className="budget-numbers">

          <div>
            <span>Spent</span>

            <strong>
              {formatCurrency(monthlyExpenses)}
            </strong>
          </div>

          <div>
            <span>Budget</span>

            <strong>
              {formatCurrency(monthlyBudget)}
            </strong>
          </div>

          <div>
            <span>
              {isExceeded ? "Exceeded" : "Remaining"}
            </span>

            <strong
              className={
                isExceeded
                  ? "expense-value"
                  : "income-value"
              }
            >
              {formatCurrency(
                Math.abs(remaining)
              )}
            </strong>
          </div>

        </div>

      </section>

      {/* Alert */}

      {isExceeded && (
        <div className="budget-page-alert budget-page-alert-danger">
          <span>🚨</span>

          <div>
            <strong>
              Budget exceeded
            </strong>

            <p>
              You have exceeded your monthly budget by{" "}
              {formatCurrency(
                Math.abs(remaining)
              )}
              .
            </p>
          </div>
        </div>
      )}

      {!isExceeded && percentage >= 80 && (
        <div className="budget-page-alert budget-page-alert-warning">
          <span>⚠️</span>

          <div>
            <strong>
              You're approaching your budget
            </strong>

            <p>
              You have used{" "}
              {percentage.toFixed(1)}% of your
              monthly budget.
            </p>
          </div>
        </div>
      )}

    </div>
    </div>
    </div>
  );
}

export default Budget;