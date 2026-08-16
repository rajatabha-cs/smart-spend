import { useEffect, useState } from "react";
import { useTransactions } from "../context/TransactionContext";
import {
  getMonthlyBudget,
  getCurrentMonthExpenses,
  getBudgetPercentage,
} from "../utils/budgetUtils";
import { formatCurrency } from "../utils/financeUtils";

function BudgetAlert() {
  const { transactions } = useTransactions();

  const [monthlyBudget, setMonthlyBudgetState] =
    useState(getMonthlyBudget());

  // Listen for budget changes
  useEffect(() => {
    function handleBudgetUpdate() {
      setMonthlyBudgetState(getMonthlyBudget());
    }

    window.addEventListener(
      "smartSpendBudgetUpdated",
      handleBudgetUpdate
    );

    return () => {
      window.removeEventListener(
        "smartSpendBudgetUpdated",
        handleBudgetUpdate
      );
    };
  }, []);

  const monthlyExpenses =
    getCurrentMonthExpenses(transactions);

  const percentage = getBudgetPercentage(
    monthlyExpenses,
    monthlyBudget
  );

  // Don't show alert below 80%
  if (monthlyBudget <= 0) {
    return null;
  }

    if (percentage < 80) {
        return null;
    }

  const isExceeded = percentage >= 100;

  const remaining =
    monthlyBudget - monthlyExpenses;

  return (
    <div
      className={`budget-alert ${
        isExceeded
          ? "budget-alert-danger"
          : "budget-alert-warning"
      }`}
    >
      <div className="budget-alert-icon">
        {isExceeded ? "🚨" : "⚠️"}
      </div>

      <div className="budget-alert-content">
        <strong>
          {isExceeded
            ? "Monthly budget exceeded"
            : "You're approaching your monthly budget"}
        </strong>

        <p>
          You've spent{" "}
          <strong>
            {formatCurrency(monthlyExpenses)}
          </strong>{" "}
          of your{" "}
          <strong>
            {formatCurrency(monthlyBudget)}
          </strong>{" "}
          monthly budget.
        </p>

        <div className="budget-progress">
          <div
            className="budget-progress-bar"
            style={{
              width: `${Math.min(percentage, 100)}%`,
            }}
          />
        </div>

        <small>
          {isExceeded
            ? `Exceeded by ${formatCurrency(
                Math.abs(remaining)
              )}`
            : `${formatCurrency(
                remaining
              )} remaining`}
        </small>
      </div>
    </div>
  );
}

export default BudgetAlert;