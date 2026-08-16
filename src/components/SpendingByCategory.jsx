import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import {
  getCategoryTotals,
  formatCurrency,
} from "../utils/financeUtils";

function SpendingByCategory({ transactions }) {
  const expenses = transactions.filter(
    (transaction) => transaction.type === "expense"
  );

  const categoryTotals = getCategoryTotals(transactions);

  const chartData = Object.entries(categoryTotals).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const totalExpenses = expenses.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  return (
    <section className="chart-card category-card">
      <div className="section-header">
        <div>
          <h2>Spending by Category</h2>
          <p>Where your money is going</p>
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="empty-chart">
          <p>No expenses recorded yet.</p>
        </div>
      ) : (
        <div className="category-chart">
          <div className="donut-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={75}
                  outerRadius={105}
                  paddingAngle={3}
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={`hsl(${260 + index * 45}, 70%, 65%)`}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) =>
                    `₹${value.toLocaleString("en-IN")}`
                  }
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="donut-center">
              <span>Total</span>
              <strong>
                ₹{totalExpenses.toLocaleString("en-IN")}
              </strong>
            </div>
          </div>

          <div className="category-legend">
            {chartData.map((category, index) => (
              <div
                className="category-item"
                key={category.name}
              >
                <div className="category-name">
                  <span
                    className="category-dot"
                    style={{
                      backgroundColor: `hsl(${
                        260 + index * 45
                      }, 70%, 65%)`,
                    }}
                  />

                  <span>{category.name}</span>
                </div>

                <strong>
                  ₹{category.value.toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default SpendingByCategory;