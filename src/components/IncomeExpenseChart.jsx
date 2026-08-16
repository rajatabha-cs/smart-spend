import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function IncomeExpenseChart({ transactions }) {
  const chartData = [
    {
      month: "Aug",
      income: transactions
        .filter((transaction) => transaction.type === "income")
        .reduce(
          (total, transaction) => total + transaction.amount,
          0
        ),
      expenses: transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce(
          (total, transaction) => total + transaction.amount,
          0
        ),
    },
  ];

  return (
    <section className="chart-card">
      <div className="section-header">
        <div>
          <h2>Income vs Expenses</h2>
          <p>Your financial activity this month</p>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              formatter={(value) =>
                `₹${value.toLocaleString("en-IN")}`
              }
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
      </div>
    </section>
  );
}

export default IncomeExpenseChart;