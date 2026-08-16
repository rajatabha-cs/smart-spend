import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { useTransactions } from "../context/TransactionContext";
import {
  getTotalIncome,
  getTotalExpenses,
  getBalance,
  formatCurrency,
} from "../utils/financeUtils";

import Navbar from "../components/Navbar";


const COLORS = [
  "#7c5cff",
  "#52d99b",
  "#54c7dd",
  "#ff7388",
  "#f5b94c",
];





function Analytics() {
    const [period, setPeriod] = useState("Last 6 months");
    const { transactions } = useTransactions();

    function getFilteredTransactions() {
        const now = new Date();

        if (period === "All time") {
            return transactions;
        }

        return transactions.filter((transaction) => {
            const transactionDate = new Date(transaction.date);

            if (Number.isNaN(transactionDate.getTime())) {
            return false;
            }

            if (period === "This year") {
            return (
                transactionDate.getFullYear() ===
                now.getFullYear()
            );
            }

            const monthsBack =
            period === "Last 3 months" ? 3 : 6;

            const startDate = new Date(now);

            startDate.setMonth(
            startDate.getMonth() - monthsBack
            );

            return transactionDate >= startDate;
        });
    }

    const filteredTransactions = getFilteredTransactions();
   

    const totalIncome = getTotalIncome(
    filteredTransactions
    );

    const totalExpenses = getTotalExpenses(
    filteredTransactions
    );

    const balance = getBalance(
    filteredTransactions
    );

    const categoryTotals = filteredTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((categories, transaction) => {
            const category = transaction.category;

            categories[category] =
            (categories[category] || 0) +
            Number(transaction.amount);

            return categories;
    }, {});

    const categoryData = Object.entries(categoryTotals).map(
        ([name, value]) => ({
            name,
            value,
        })
    );

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthTransactions = filteredTransactions.filter(
    (transaction) => {
        const date = new Date(transaction.date);

        return (
        !Number.isNaN(date.getTime()) &&
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
        );
    }
    );

    const previousMonthDate = new Date(
    currentYear,
    currentMonth - 1,
    1
    );

    const previousMonth = previousMonthDate.getMonth();
    const previousMonthYear =
    previousMonthDate.getFullYear();

    const previousMonthTransactions = filteredTransactions.filter(
    (transaction) => {
        const date = new Date(transaction.date);

        return (
        !Number.isNaN(date.getTime()) &&
        date.getMonth() === previousMonth &&
        date.getFullYear() === previousMonthYear
        );
    }
    );

    const currentMonthIncome =
    currentMonthTransactions
        .filter(
        (transaction) => transaction.type === "income"
        )
        .reduce(
        (total, transaction) =>
            total + Number(transaction.amount),
        0
        );

    const previousMonthIncome =
    previousMonthTransactions
        .filter(
        (transaction) => transaction.type === "income"
        )
        .reduce(
        (total, transaction) =>
            total + Number(transaction.amount),
        0
    );

    const currentMonthExpenses =
    currentMonthTransactions
        .filter(
        (transaction) => transaction.type === "expense"
        )
        .reduce(
        (total, transaction) =>
            total + Number(transaction.amount),
        0
        );

    const previousMonthExpenses =
    previousMonthTransactions
        .filter(
        (transaction) => transaction.type === "expense"
        )
        .reduce(
        (total, transaction) =>
            total + Number(transaction.amount),
        0
    );
    function getPercentageChange(current, previous) {
        if (previous === 0) {
            return null;
        }

        return ((current - previous) / previous) * 100;
    }
    
    const incomeChange = getPercentageChange(
    currentMonthIncome,
    previousMonthIncome
    );

    const expenseChange = getPercentageChange(
    currentMonthExpenses,
    previousMonthExpenses
    );
    const sortedCategories = [...categoryData].sort(
    (a, b) => b.value - a.value
    );

    const largestCategory = sortedCategories[0];

    const largestCategoryPercentage =
    totalExpenses > 0 && largestCategory
        ? Math.round(
            (largestCategory.value / totalExpenses) * 100
        )
        : 0;

    const secondLargestCategory = sortedCategories[1];
    const monthlyTotals = {};

    filteredTransactions.forEach((transaction) => {
    const date = new Date(transaction.date);

    if (Number.isNaN(date.getTime())) {
        return;
    }

    const month = date.toLocaleString("en-US", {
        month: "short",
    });

    if (!monthlyTotals[month]) {
        monthlyTotals[month] = {
        month,
        income: 0,
        expenses: 0,
        };
    }

    if (transaction.type === "income") {
        monthlyTotals[month].income += Number(
        transaction.amount
        );
    } else {
        monthlyTotals[month].expenses += Number(
        transaction.amount
        );
    }
    });

    const monthlyData = Object.values(monthlyTotals);

    const savingsData = monthlyData.map((month) => ({
    month: month.month,
    savings: month.income - month.expenses,
    }));

    const averageMonthlySpend =
    monthlyData.length > 0
        ? totalExpenses / monthlyData.length
        : 0;

    const savingsRate =
        totalIncome > 0
            ? (balance / totalIncome) * 100
            : 0;

    let savingsStatus = "No data yet";
    let savingsClass = "";

    if (totalIncome > 0) {
    if (savingsRate >= 30) {
        savingsStatus = "Excellent";
        savingsClass = "positive";
    } else if (savingsRate >= 20) {
        savingsStatus = "Good";
        savingsClass = "positive";
    } else if (savingsRate >= 10) {
        savingsStatus = "Moderate";
        savingsClass = "";
    } else {
        savingsStatus = "Needs attention";
        savingsClass = "negative";
    }
    }

  return (
    <div className="app-layout">
      
      <div className="main-area">

     
        <Navbar />
        <div className="analytics-page">
        {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Understand where your money goes.</p>
        </div>

        <select
            className="analytics-period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
        >
            <option>Last 6 months</option>
            <option>Last 3 months</option>
            <option>This year</option>
            <option>All time</option>
        </select>
      </div>

      {/* Summary */}

      <div className="analytics-summary">
        <div className="analytics-stat">
          <span>Total Income</span>
          <strong>{formatCurrency(totalIncome)}</strong>
            <small
                className={
                    incomeChange !== null && incomeChange >= 0
                    ? "positive"
                    : "negative"
                }
                >
                {incomeChange === null
                    ? "No previous period data"
                    : `${incomeChange >= 0 ? "↑" : "↓"} ${Math.abs(
                        incomeChange
                    ).toFixed(1)}% from previous month`}
            </small>
        </div>

        <div className="analytics-stat">
          <span>Total Expenses</span>
          <strong>{formatCurrency(totalExpenses)}</strong>
          <small
            className={
                expenseChange !== null && expenseChange <= 0
                ? "positive"
                : "negative"
            }
            >
            {expenseChange === null
                ? "No previous period data"
                : `${expenseChange >= 0 ? "↑" : "↓"} ${Math.abs(
                    expenseChange
                ).toFixed(1)}% from previous month`}
            </small>
        </div>

        <div className="analytics-stat">
            <span>Average Monthly Spend</span>
            <strong>{formatCurrency(averageMonthlySpend)}</strong>
            <small>
                Across {monthlyData.length}{" "}
                {monthlyData.length === 1 ? "month" : "months"}
            </small>
        </div>
        <div className="analytics-stat">
          <span>Savings Rate</span>
          <strong>{savingsRate.toFixed(1)}%</strong>
          <small className={savingsClass}>
            {savingsStatus}
           </small>
        </div>
      </div>

      {/* Charts */}

      <div className="analytics-grid">
        {/* Spending by Category */}

        <div className="chart-card analytics-card">
          <div className="section-header">
            <div>
              <h2>Spending by Category</h2>
              <p>Where your money went this period</p>
            </div>
          </div>

          <div className="category-chart">
            <div className="donut-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={105}
                    paddingAngle={3}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="donut-center">
                <span>Total spent</span>
                <strong>{formatCurrency(totalExpenses)}</strong>
              </div>
            </div>

            <div className="category-legend">
              {categoryData.map((item, index) => (
                <div className="category-item" key={item.name}>
                  <div className="category-name">
                    <span
                      className="category-dot"
                      style={{
                        backgroundColor:
                          COLORS[index % COLORS.length],
                      }}
                    />

                    <span>{item.name}</span>
                  </div>

                  <strong>{formatCurrency(item.value)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Overview */}

        <div className="chart-card analytics-card">
          <div className="section-header">
            <div>
              <h2>Income vs Expenses</h2>
              <p>Monthly financial overview</p>
            </div>
          </div>

          <div className="chart-container">
            {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="month" />

                    <YAxis
                    tickFormatter={(value) =>
                        `₹${value / 1000}k`
                    }
                    />

                    <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    />

                    <Bar
                    dataKey="income"
                    name="Income"
                    fill="#52d99b"
                    radius={[5, 5, 0, 0]}
                    />

                    <Bar
                    dataKey="expenses"
                    name="Expenses"
                    fill="#ff7388"
                    radius={[5, 5, 0, 0]}
                    />
                </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className="empty-chart">
                No transaction data available
                </div>
            )}
            </div>
        </div>
      </div>
      {/* Savings Trends */}
      <div className="chart-card analytics-card savings-trend-card">
        <div className="section-header">
            <div>
            <h2>Savings Trend</h2>
            <p>How your savings have changed over time</p>
            </div>
        </div>

        <div className="chart-container">
            {savingsData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis
                    tickFormatter={(value) =>
                    `₹${value / 1000}k`
                    }
                />

                <Tooltip
                    formatter={(value) => [
                    formatCurrency(value),
                    "Savings",
                    ]}
                />

                <Line
                    type="monotone"
                    dataKey="savings"
                    name="Savings"
                    stroke="#7c5cff"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                />
                </LineChart>
            </ResponsiveContainer>
            ) : (
            <div className="empty-chart">
                No savings data available
            </div>
            )}
        </div>
        </div>
      {/* Financial Insights */}

      <div className="insights-card">
        <div className="section-header">
          <div>
            <h2>Financial Insights</h2>
            <p>Quick observations from your spending</p>
          </div>
        </div>

        <div className="insights-grid">
          <div className="insight">
            <div className="insight-icon">💡</div>

            <div>
              <strong>
                {largestCategory
                    ? `${largestCategory.name} is your largest expense`
                    : "No spending data yet"}
                </strong>

                <p>
                    {largestCategory ? (
                        <>
                        {largestCategory.name} accounts for{" "}
                        <strong>{largestCategoryPercentage}%</strong>{" "}
                        of your total spending.
                        </>
                    ) : (
                        "Add some expense transactions to see your spending insights."
                    )}
                </p>
            </div>
          </div>

          <div className="insight">
            <div className="insight-icon">📈</div>

            <div>
              <strong>
                {savingsRate >= 50
                    ? "Your savings rate is strong"
                    : savingsRate >= 20
                    ? "Your savings rate is healthy"
                    : "Your savings rate needs attention"}
                </strong>

                <p>
                    You are currently saving{" "}
                    <strong>{savingsRate.toFixed(1)}%</strong> of your income.
                </p>
            </div>
          </div>

          <div className="insight">
            <div className="insight-icon">🎯</div>

            <div>
              <strong>
                {secondLargestCategory
                    ? `Watch your ${secondLargestCategory.name.toLowerCase()} spending`
                    : "Track your spending"}
                </strong>

                <p>
                    {secondLargestCategory ? (
                        <>
                        {secondLargestCategory.name} is your second-largest
                        spending category at{" "}
                        <strong>
                            {formatCurrency(secondLargestCategory.value)}
                        </strong>
                        .
                        </>
                    ) : (
                        "Add more transactions to get personalized insights."
                    )}
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
    </div>
  );
}

export default Analytics;