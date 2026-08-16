import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import TransactionList from "../components/TransactionList";
import TransactionModal from "../components/TransactionModal";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import SpendingByCategory from "../components/SpendingByCategory";
import { useTransactions } from "../context/TransactionContext";
import BudgetAlert from "../components/BudgetAlert";
import BudgetSettings from "../components/BudgetSettings";
import { useAuth } from "../context/AuthContext";
import {
  getTotalIncome,
  getTotalExpenses,
  getBalance,
  formatCurrency,
} from "../utils/financeUtils";

function Dashboard() {
    const [showModal, setShowModal] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const { user } = useAuth();
    const {
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
    } = useTransactions();
    

    function handleAddTransaction(transaction) {
      addTransaction(transaction);
    }
    function handleUpdateTransaction(updatedTransaction) {
      updateTransaction(updatedTransaction);
    }

    function handleDeleteTransaction(transactionId) {
      const confirmed = window.confirm(
        "Are you sure you want to delete this transaction?"
      );

      if (!confirmed) {
        return;
      }

      deleteTransaction(transactionId);
    }
    function handleEditTransaction(transaction) {
      setEditingTransaction(transaction);
      setShowModal(true);
    }
    const totalIncome = getTotalIncome(transactions);

    const totalExpenses = getTotalExpenses(transactions);

    const totalBalance = getBalance(transactions);

    const totalSavings = totalBalance;

    const hasTransactions = transactions.length > 0;

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Navbar />

        <main className="dashboard">
          <div className="page-heading">
            <div>
              <h1>
                Hello, {user?.name || "there"} 👋
              </h1>

              <p>
                Here's what's happening with your finances.
              </p>
            </div>

            <button
            className="primary-button"
            onClick={() => {
              setEditingTransaction(null);
              setShowModal(true);
            }}
            >
            + Add Transaction
            </button>
          </div>

            <BudgetAlert />
            
          <section className="stats-grid">
            <StatCard
                title="Total Balance"
                amount={formatCurrency(totalBalance)}
                type="balance"
                change="Current"
            />

            <StatCard
                title="Total Income"
                amount={formatCurrency(totalIncome)}
                type="income"
                change="This month"
            />

            <StatCard
                title="Total Expenses"
                amount={formatCurrency(totalExpenses)}
                type="expense"
                change="This month"
            />

            <StatCard
                title="Total Savings"
                amount={formatCurrency(totalSavings)}
                type="savings"
                change="Available"
            />
            </section>
            {!hasTransactions ? (
            <section className="dashboard-empty-state">
              <div className="dashboard-empty-icon">
                +
              </div>

              <div className="dashboard-empty-content">
                <h2>Start your financial journey</h2>

                <p>
                  Your dashboard is ready. Add your first income
                  or expense to start tracking your finances.
                </p>

                <button
                  className="primary-button"
                  onClick={() => {
                    setEditingTransaction(null);
                    setShowModal(true);
                  }}
                >
                  + Add Your First Transaction
                </button>
              </div>
            </section>
          ) : (
            <>
              <TransactionList
                transactions={transactions}
                onEditTransaction={handleEditTransaction}
                onDeleteTransaction={handleDeleteTransaction}
              />

              <IncomeExpenseChart
                transactions={transactions}
              />

              <SpendingByCategory
                transactions={transactions}
              />
            </>
          )}
         
        </main>
        {showModal && (
          <TransactionModal
            onClose={() => {
              setShowModal(false);
              setEditingTransaction(null);
            }}
            onAddTransaction={handleAddTransaction}
            onUpdateTransaction={handleUpdateTransaction}
            editingTransaction={editingTransaction}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;