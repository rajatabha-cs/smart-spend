import {
  ShoppingBag,
  Utensils,
  Car,
  Home,
  BriefcaseBusiness,
  Search,
  Pencil,
  Trash2,
} from "lucide-react";

import { useState } from "react";

const iconMap = {
  Income: BriefcaseBusiness,
  Food: Utensils,
  "Food & Dining": Utensils,
  Transport: Car,
  Housing: Home,
  Shopping: ShoppingBag,
};

function TransactionList({
  transactions,
  onEditTransaction,
  onDeleteTransaction,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");

  const filteredTransactions = transactions.filter(
    (transaction) => {
      const matchesSearch = transaction.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        transaction.category === categoryFilter;

      return matchesSearch && matchesCategory;
    }
  );
  return (
    <section className="transactions-section">
      <div className="section-header">
        <div>
          <h2>Recent Transactions</h2>
          <p>Your latest financial activity</p>
        </div>

        <button className="view-all-button">
          View all
        </button>
      </div>

      <div className="transaction-filters">
        <div className="search-box">
          <Search size={16} />

          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(event) =>
            setCategoryFilter(event.target.value)
          }
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Food & Dining">
            Food & Dining
          </option>
          <option value="Transport">Transport</option>
          <option value="Housing">Housing</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">
            Entertainment
          </option>
          <option value="Bills">Bills</option>
          <option value="Health">Health</option>
          <option value="Salary">Salary</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="transaction-list">
        {filteredTransactions.map((transaction) => {
          const Icon =
            iconMap[transaction.category] ||
            (transaction.type === "income"
              ? BriefcaseBusiness
              : ShoppingBag);

          return (
            <div
              className="transaction-item"
              key={transaction.id}
            >
              <div
                className={`transaction-icon ${transaction.type}`}
              >
                <Icon size={19} />
              </div>

              <div className="transaction-details">
                <strong>{transaction.title}</strong>

                <span>
                  {transaction.category} · {transaction.date}
                </span>
              </div>

              <div className="transaction-right">
                <div
                  className={`transaction-amount ${transaction.type}`}
                >
                  {transaction.type === "income" ? "+" : "-"}₹
                  {transaction.amount.toLocaleString("en-IN")}
                </div>

                <div className="transaction-actions">
                  <button
                    type="button"
                    className="transaction-action edit"
                    title="Edit transaction"
                    onClick={() => onEditTransaction(transaction)}
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    className="transaction-action delete"
                    title="Delete transaction"
                    onClick={() => onDeleteTransaction(transaction.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TransactionList;