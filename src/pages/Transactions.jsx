import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Pencil,
  Trash2,
  Search,
  Plus,
} from "lucide-react";



import { useTransactions } from "../context/TransactionContext";
import TransactionModal from "../components/TransactionModal";
import { formatCurrency } from "../utils/financeUtils";
import Navbar from "../components/Navbar";

function Transactions() {
    const [searchParams, setSearchParams] = useSearchParams();
  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
    );

    useEffect(() => {
    const urlSearch = searchParams.get("search") || "";

    setSearchTerm(urlSearch);
    }, [searchParams]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] =
    useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [showModal, setShowModal] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState(null);

  const categories = useMemo(() => {
    return [
      ...new Set(
        transactions.map(
          (transaction) => transaction.category
        )
      ),
    ];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      result = result.filter((transaction) =>
        transaction.title
            .toLowerCase()
            .includes(search) ||
        transaction.category
            .toLowerCase()
            .includes(search)
        );
    }

    if (typeFilter !== "all") {
      result = result.filter(
        (transaction) => transaction.type === typeFilter
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter(
        (transaction) =>
          transaction.category === categoryFilter
      );
    }

    result.sort((a, b) => {
      if (sortBy === "amount-high") {
        return b.amount - a.amount;
      }

      if (sortBy === "amount-low") {
        return a.amount - b.amount;
      }

      return b.id - a.id;
    });

    return result;
  }, [
    transactions,
    searchTerm,
    typeFilter,
    categoryFilter,
    sortBy,
  ]);

  function handleEdit(transaction) {
    setEditingTransaction(transaction);
    setShowModal(true);
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmed) {
      deleteTransaction(id);
    }
  }

  function handleAdd() {
    setEditingTransaction(null);
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
    setEditingTransaction(null);
  }

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    );

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce(
      (total, transaction) => total + transaction.amount,
      0
    );

  return (
    <div className="app-layout">
      
    <div className="main-area">

     
    <Navbar />
    <main className="transactions-page">
      <div className="page-header">
        <div>
          <h1>Transactions</h1>
          <p>
            Manage and review all your financial activity.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={handleAdd}
        >
          <Plus size={17} />
          Add Transaction
        </button>
      </div>

      <div className="transaction-summary">
        <div>
          <span>Total Transactions</span>
          <strong>{transactions.length}</strong>
        </div>

        <div>
          <span>Total Income</span>
          <strong className="income-text">
            {formatCurrency(totalIncome)}
          </strong>
        </div>

        <div>
          <span>Total Expenses</span>
          <strong className="expense-text">
            {formatCurrency(totalExpenses)}
          </strong>
        </div>
      </div>

      <section className="all-transactions-card">
        <div className="transaction-filters">
          <div className="search-box">
            <Search size={16} />

            <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(event) => {
                const value = event.target.value;

                setSearchTerm(value);

                if (value.trim()) {
                setSearchParams({ search: value });
                } else {
                setSearchParams({});
                }
            }}
            />
          </div>

          <select
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expenses</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value)
            }
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option
                value={category}
                key={category}
              >
                {category}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value)
            }
          >
            <option value="newest">Newest</option>
            <option value="amount-high">
              Highest Amount
            </option>
            <option value="amount-low">
              Lowest Amount
            </option>
          </select>
        </div>

        <div className="all-transactions-list">
          {filteredTransactions.length === 0 ? (
            <div className="no-transactions">
              <p>No transactions found.</p>
            </div>
          ) : (
            filteredTransactions.map((transaction) => (
              <div
                className="all-transaction-row"
                key={transaction.id}
              >
                <div>
                  <strong>{transaction.title}</strong>

                  <span>
                    {transaction.category} ·{" "}
                    {transaction.date}
                  </span>
                </div>

                <span
                  className={`transaction-amount ${transaction.type}`}
                >
                  {transaction.type === "income"
                    ? "+"
                    : "-"}
                  {formatCurrency(transaction.amount)}
                </span>

                <div className="transaction-actions">
                  <button
                    className="transaction-action edit"
                    onClick={() =>
                      handleEdit(transaction)
                    }
                    title="Edit"
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    className="transaction-action delete"
                    onClick={() =>
                      handleDelete(transaction.id)
                    }
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {showModal && (
        <TransactionModal
          onClose={handleCloseModal}
          onAddTransaction={addTransaction}
          onUpdateTransaction={updateTransaction}
          editingTransaction={editingTransaction}
        />
      )}
    </main>
    </div>
    </div>
  );
}

export default Transactions;