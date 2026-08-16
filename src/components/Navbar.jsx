import { useEffect, useRef, useState } from "react";
import { Bell, Search, X, LogOut} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useTransactions } from "../context/TransactionContext";
import { useAuth } from "../context/AuthContext";
import {
  getMonthlyBudget,
  getCurrentMonthExpenses,
  getBudgetPercentage,
} from "../utils/budgetUtils";
import { formatCurrency } from "../utils/financeUtils";


function Navbar() {
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const { transactions } = useTransactions();
  const { logout } = useAuth();
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [monthlyBudget, setMonthlyBudgetState] =
    useState(getMonthlyBudget());

  const notificationRef = useRef(null);

  /*
   * Listen for budget changes
   */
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

  /*
   * Close notification dropdown
   * when clicking outside
   */
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  function handleLogout() {
    setShowProfile(false);
    logout();
    navigate("/login");
  }
  /*
   * Budget calculations
   */
  const monthlyExpenses =
    getCurrentMonthExpenses(transactions);

  const budgetPercentage = getBudgetPercentage(
    monthlyExpenses,
    monthlyBudget
  );

  const isBudgetWarning =
    budgetPercentage >= 80 &&
    budgetPercentage < 100;

  const isBudgetExceeded =
    budgetPercentage >= 100;

  const hasBudgetAlert =
    isBudgetWarning || isBudgetExceeded;

  const remaining =
    monthlyBudget - monthlyExpenses;

  /*
   * Search
   */
  function handleSearch(event) {
    event.preventDefault();

    const search = searchTerm.trim();

    if (!search) {
      navigate("/transactions");
      return;
    }

    navigate(
      `/transactions?search=${encodeURIComponent(search)}`
    );
  }

  function handleClearSearch() {
    setSearchTerm("");
  }

  /*
   * Notification
   */
  function handleNotificationClick() {
    setShowNotifications(
      (previous) => !previous
    );
  }

  function handleBudgetNotificationClick() {
    setShowNotifications(false);
    navigate("/budgets");
  }

  return (
    <header className="navbar">

      {/* Search */}

      <form
        className="search-box"
        onSubmit={handleSearch}
      >
        <Search size={18} />

        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
        />

        {searchTerm && (
          <button
            type="button"
            className="search-clear-button"
            onClick={handleClearSearch}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </form>

      {/* Navbar Actions */}

      <div className="navbar-actions">

        {/* Notification */}

        <div
          className="notification-wrapper"
          ref={notificationRef}
        >
          <button
            className="icon-button notification-button"
            aria-label="Notifications"
            onClick={handleNotificationClick}
          >
            <Bell size={20} />

            {hasBudgetAlert && (
              <span className="notification-badge" />
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">

              <div className="notification-header">
                <div>
                  <strong>
                    Notifications
                  </strong>

                  <span>
                    {hasBudgetAlert
                      ? "1 alert"
                      : "All caught up"}
                  </span>
                </div>
              </div>

              {hasBudgetAlert ? (
                <button
                  className="notification-item"
                  onClick={
                    handleBudgetNotificationClick
                  }
                >
                  <div
                    className={`notification-icon ${
                      isBudgetExceeded
                        ? "notification-danger"
                        : "notification-warning"
                    }`}
                  >
                    {isBudgetExceeded
                      ? "🚨"
                      : "⚠️"}
                  </div>

                  <div className="notification-content">

                    <strong>
                      {isBudgetExceeded
                        ? "Monthly budget exceeded"
                        : "You're approaching your monthly budget"}
                    </strong>

                    <p>
                      You've spent{" "}
                      {formatCurrency(
                        monthlyExpenses
                      )}{" "}
                      of{" "}
                      {formatCurrency(
                        monthlyBudget
                      )}{" "}
                      this month.
                    </p>

                    <div className="notification-progress">
                      <div
                        className="notification-progress-bar"
                        style={{
                          width: `${Math.min(
                            budgetPercentage,
                            100
                          )}%`,
                        }}
                      />
                    </div>

                    <small>
                      {isBudgetExceeded
                        ? `Exceeded by ${formatCurrency(
                            Math.abs(remaining)
                          )}`
                        : `${formatCurrency(
                            remaining
                          )} remaining`}
                    </small>

                  </div>
                </button>
              ) : (
                <div className="notification-empty">
                  <Bell size={24} />

                  <p>
                    No new notifications
                  </p>

                  <span>
                    Your finances are looking good.
                  </span>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Avatar */}

        <div className="profile-wrapper" ref={profileRef}>
          <button
            className="navbar-avatar"
            onClick={() =>
              setShowProfile((previous) => !previous)
            }
            aria-label="Profile"
          >
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </button>

          {showProfile && (
              <div className="profile-dropdown">
                <div className="profile-info">
                  <strong>{user?.name}</strong>
                  <span>{user?.email}</span>
                </div>

                <button
                  className="profile-signout"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  <span>Sign out</span>
                </button>
              </div>
            )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;