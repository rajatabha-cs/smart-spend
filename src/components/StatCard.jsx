import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

const icons = {
  balance: Wallet,
  income: TrendingUp,
  expense: TrendingDown,
  savings: PiggyBank,
};

function StatCard({ title, amount, type, change }) {
  const Icon = icons[type];

  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <div className={`stat-icon ${type}`}>
          <Icon size={20} />
        </div>

        <span className="stat-change">
          {change}
        </span>
      </div>

      <p>{title}</p>

      <h2>{amount}</h2>
    </div>
  );
}

export default StatCard;