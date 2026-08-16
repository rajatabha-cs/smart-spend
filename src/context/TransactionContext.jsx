import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

const TransactionContext = createContext(null);


function migrateOldTransactionData(userId) {
  const newKey = `smartSpendTransactions_${userId}`;

  // New user-specific data already exists
  if (localStorage.getItem(newKey)) {
    return null;
  }

  const oldData = localStorage.getItem(
    "smartSpendTransactions"
  );

  if (!oldData) {
    return null;
  }

  try {
    const transactions = JSON.parse(oldData);

    if (!Array.isArray(transactions)) {
      return null;
    }

    localStorage.setItem(
      newKey,
      JSON.stringify(transactions)
    );

    return transactions;
  } catch {
    return null;
  }
}
export function TransactionProvider({ children }) {
  const { user } = useAuth();

  const [transactions, setTransactions] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  /*
   * Load transactions whenever the
   * logged-in user changes.
   */
  useEffect(() => {
    if (!user) {
        setTransactions([]);
        setIsLoaded(false);
        return;
    }

    const storageKey = `smartSpendTransactions_${user.id}`;

    const savedTransactions = localStorage.getItem(storageKey);

    if (savedTransactions) {
        setTransactions(JSON.parse(savedTransactions));
    } else {
        // Brand-new user starts empty
        setTransactions([]);
    }

    setIsLoaded(true);
    }, [user]);

  /*
   * Save only after the user's transactions
   * have finished loading.
   */
  useEffect(() => {
    if (!user || !isLoaded) {
        return;
    }

    const storageKey = `smartSpendTransactions_${user.id}`;

    localStorage.setItem(
        storageKey,
        JSON.stringify(transactions)
    );
    }, [transactions, user, isLoaded]);

  function addTransaction(transaction) {
    setTransactions(
      (previousTransactions) => [
        transaction,
        ...previousTransactions,
      ]
    );
  }

  function updateTransaction(updatedTransaction) {
    setTransactions(
      (previousTransactions) =>
        previousTransactions.map(
          (transaction) =>
            transaction.id === updatedTransaction.id
              ? updatedTransaction
              : transaction
        )
    );
  }

  function deleteTransaction(transactionId) {
    setTransactions(
      (previousTransactions) =>
        previousTransactions.filter(
          (transaction) =>
            transaction.id !== transactionId
        )
    );
  }

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      "useTransactions must be used inside TransactionProvider"
    );
  }

  return context;
}