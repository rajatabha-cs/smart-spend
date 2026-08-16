import { X } from "lucide-react";
import { useState } from "react";

function TransactionModal({
  onClose,
  onAddTransaction,
  onUpdateTransaction,
  editingTransaction,
}) {
  const [formData, setFormData] = useState({
    title: editingTransaction?.title || "",
    category: editingTransaction?.category || "Food",
    amount: editingTransaction?.amount || "",
    type: editingTransaction?.type || "expense",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim() || !formData.amount) {
      return;
    }

    if (editingTransaction) {
      const updatedTransaction = {
        ...editingTransaction,
        title: formData.title.trim(),
        category: formData.category,
        amount: Number(formData.amount),
        type: formData.type,
      };

      onUpdateTransaction(updatedTransaction);
    } else {
      const newTransaction = {
        id: Date.now(),
        title: formData.title.trim(),
        category: formData.category,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        amount: Number(formData.amount),
        type: formData.type,
      };

      onAddTransaction(newTransaction);
    }

    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="transaction-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>
              {editingTransaction
                ? "Edit Transaction"
                : "Add Transaction"}
            </h2>

            <p>
              {editingTransaction
                ? "Update your transaction details."
                : "Record a new income or expense."}
            </p>
          </div>

          <button
            className="close-button"
            onClick={onClose}
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Transaction Name</label>

            <input
              type="text"
              name="title"
              placeholder="e.g. Grocery Shopping"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Type</label>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Food">Food</option>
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
          </div>

          <div className="form-group">
            <label>Amount</label>

            <div className="amount-input">
              <span>₹</span>

              <input
                type="number"
                name="amount"
                placeholder="0"
                min="0"
                value={formData.amount}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
            >
              {editingTransaction
                ? "Save Changes"
                : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionModal;