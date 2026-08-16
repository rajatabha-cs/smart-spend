import { useState } from "react";
import { useTransactions } from "../context/TransactionContext";
import { formatCurrency } from "../utils/financeUtils";
import { downloadMonthlyReport } from "../utils/reportUtils";
import Navbar from "../components/Navbar";

function Reports() {
  const { transactions } = useTransactions();

  const now = new Date();

  const [selectedMonth, setSelectedMonth] = useState(
    now.getMonth()
  );

  const [selectedYear, setSelectedYear] = useState(
    now.getFullYear()
  );

  const monthlyTransactions = transactions.filter(
    (transaction) => {
      const date = new Date(transaction.date);

      if (Number.isNaN(date.getTime())) {
        return false;
      }

      return (
        date.getMonth() === selectedMonth &&
        date.getFullYear() === selectedYear
      );
    }
  );

  const totalIncome = monthlyTransactions
    .filter(
      (transaction) => transaction.type === "income"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  const totalExpenses = monthlyTransactions
    .filter(
      (transaction) => transaction.type === "expense"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  const savings = totalIncome - totalExpenses;

  const savingsRate =
    totalIncome > 0
      ? (savings / totalIncome) * 100
      : 0;

  const monthName = new Date(
    selectedYear,
    selectedMonth
  ).toLocaleString("en-US", {
    month: "long",
  });

  function handleDownload() {
    downloadMonthlyReport(
      transactions,
      selectedYear,
      selectedMonth
    );
  }

  return (
    <div className="app-layout">
      
    <div className="main-area">

     
    <Navbar />
    <div className="reports-page">

      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>
            Review and download your monthly financial
            summary.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={handleDownload}
        >
          ↓ Download Report
        </button>
      </div>

      <div className="report-controls">
        <div>
          <label htmlFor="report-month">
            Month
          </label>

          <select
            id="report-month"
            value={selectedMonth}
            onChange={(event) =>
              setSelectedMonth(
                Number(event.target.value)
              )
            }
          >
            {Array.from(
              { length: 12 },
              (_, index) => (
                <option
                  key={index}
                  value={index}
                >
                  {new Date(
                    2000,
                    index
                  ).toLocaleString("en-US", {
                    month: "long",
                  })}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="report-year">
            Year
          </label>

          <select
            id="report-year"
            value={selectedYear}
            onChange={(event) =>
              setSelectedYear(
                Number(event.target.value)
              )
            }
          >
            <option value={2026}>2026</option>
            <option value={2025}>2025</option>
            <option value={2024}>2024</option>
          </select>
        </div>
      </div>

      <div className="report-card">

        <div className="report-card-header">
          <div>
            <h2>
              {monthName} {selectedYear}
            </h2>

            <p>
              Monthly Financial Summary
            </p>
          </div>

          <span className="report-status">
            {monthlyTransactions.length} transactions
          </span>
        </div>

        <div className="report-summary-grid">

          <div className="report-summary-item">
            <span>Total Income</span>

            <strong className="income-value">
              {formatCurrency(totalIncome)}
            </strong>
          </div>

          <div className="report-summary-item">
            <span>Total Expenses</span>

            <strong className="expense-value">
              {formatCurrency(totalExpenses)}
            </strong>
          </div>

          <div className="report-summary-item">
            <span>Savings</span>

            <strong>
              {formatCurrency(savings)}
            </strong>
          </div>

          <div className="report-summary-item">
            <span>Savings Rate</span>

            <strong>
              {savingsRate.toFixed(1)}%
            </strong>
          </div>

        </div>

        <div className="report-download-section">

          <div>
            <strong>
              Download monthly report
            </strong>

            <p>
              Export your income, expenses and
              transaction details as a CSV file.
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={handleDownload}
          >
            Download CSV
          </button>

        </div>

      </div>

    </div>
    </div>
    </div>
  );
}

export default Reports;