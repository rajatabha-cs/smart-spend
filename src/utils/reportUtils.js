export function downloadMonthlyReport(
  transactions,
  year,
  month
) {
  const monthlyTransactions = transactions.filter(
    (transaction) => {
      const date = new Date(transaction.date);

      if (Number.isNaN(date.getTime())) {
        return false;
      }

      return (
        date.getFullYear() === year &&
        date.getMonth() === month
      );
    }
  );

  const income = monthlyTransactions
    .filter(
      (transaction) => transaction.type === "income"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  const expenses = monthlyTransactions
    .filter(
      (transaction) => transaction.type === "expense"
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  const savings = income - expenses;

  const savingsRate =
    income > 0
      ? ((savings / income) * 100).toFixed(1)
      : "0.0";

  const monthName = new Date(
    year,
    month
  ).toLocaleString("en-US", {
    month: "long",
  });

  const rows = [];

  rows.push([
    "SMART SPEND MONTHLY REPORT",
  ]);

  rows.push([
    "Month",
    `${monthName} ${year}`,
  ]);

  rows.push([]);

  rows.push([
    "SUMMARY",
  ]);

  rows.push([
    "Total Income",
    income,
  ]);

  rows.push([
    "Total Expenses",
    expenses,
  ]);

  rows.push([
    "Savings",
    savings,
  ]);

  rows.push([
    "Savings Rate",
    `${savingsRate}%`,
  ]);

  rows.push([]);

  rows.push([
    "TRANSACTIONS",
  ]);

  rows.push([
    "Date",
    "Title",
    "Category",
    "Type",
    "Amount",
  ]);

  monthlyTransactions.forEach(
    (transaction) => {
      rows.push([
        transaction.date,
        transaction.title,
        transaction.category,
        transaction.type,
        transaction.amount,
      ]);
    }
  );

  const csv = rows
    .map((row) =>
      row
        .map((value) => {
          const text = String(value ?? "");

          return `"${text.replaceAll(
            '"',
            '""'
          )}"`;
        })
        .join(",")
    )
    .join("\n");

  const blob = new Blob(
    [csv],
    {
      type: "text/csv;charset=utf-8;",
    }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = `Smart-Spend-${monthName}-${year}.csv`;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}