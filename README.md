# Smart Spend

Smart Spend is a personal finance dashboard built with React and Vite. It allows users to securely manage their personal income and expenses, monitor spending, set budgets, view analytics, and generate monthly financial reports.

## Features

### Authentication
- User signup and login
- Logout functionality
- Protected application routes
- User-specific financial data
- Dynamic user name and profile avatar

### Dashboard
- Total balance
- Total income
- Total expenses
- Total savings
- Recent transactions
- Expense-by-category visualization
- Income vs. expense visualization
- Monthly budget tracking
- Empty-state experience for new users
- Dynamic greeting based on the logged-in user's name

### Transactions
- Add income
- Add expenses
- Edit transactions
- Delete transactions
- Search transactions
- Filter by type
- Filter by category
- Sort by amount or newest transaction
- Persistent transaction data
- Transaction validation

### Analytics
- Spending by category
- Income vs. expenses
- Monthly spending
- Savings rate
- Average monthly spending
- Dynamic period comparisons
- Financial insights
- Interactive Recharts visualizations
- Handles accounts with limited or no historical data without displaying fabricated statistics

### Budget
- Set a monthly budget
- Track current-month expenses
- Budget progress indicator
- Budget percentage calculation
- Warning when spending reaches 80%
- Alert when the monthly budget is exceeded
- Budget notifications in the navbar
- User-specific budget persistence

### Reports
- Monthly financial summary
- Downloadable Excel report
- Transaction data included in reports
- Correct date formatting in exported spreadsheets

### Navigation & UI
- React Router navigation
- Functional global transaction search
- Notification dropdown
- Budget alerts through notifications
- Dynamic profile avatar
- User profile dropdown
- Sign out functionality
- Responsive and polished dashboard interface
- Lucide React icons

### Data Persistence
- Uses `localStorage`
- Financial data persists after page refresh
- Data is isolated per user
- New users start with an empty financial account
- No hardcoded demo transactions or budgets are assigned to new users

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- React Router
- Recharts
- Lucide React
- LocalStorage

## Project Structure

```text
smart_spend/
├── src/
│   ├── components/
│   │   ├── BudgetAlert.jsx
│   │   ├── BudgetSettings.jsx
│   │   ├── IncomeExpenseChart.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SpendingByCategory.jsx
│   │   ├── StatCard.jsx
│   │   ├── TransactionList.jsx
│   │   └── TransactionModal.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── TransactionContext.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   ├── Analytics.jsx
│   │   ├── Budget.jsx
│   │   ├── Reports.jsx
│   │   └── Login.jsx
│   │
│   ├── utils/
│   │   ├── financeUtils.js
│   │   └── budgetUtils.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

> The exact component/file names may differ slightly depending on the final project structure.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm

Check your installation:

```bash
node -v
npm -v
```

### Installation

Clone the repository and move into the project directory:

```bash
git clone <repository-url>
cd smart_spend
```

Install dependencies:

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will provide a local development URL, usually similar to:

```text
http://localhost:5173
```

Open it in your browser.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run preview
```

Previews the production build locally.

## Data Storage

Smart Spend currently uses browser `localStorage` for persistence.

Financial data is stored using user-specific keys so that different accounts do not share transactions or budgets.

A new account starts without predefined transactions or a predefined monthly budget.

This project does **not** use a backend database, so `localStorage` is intended for the current project/demo implementation rather than production-grade financial data storage.

## Budget Alert Logic

The budget system uses the following thresholds:

- Below 80% — no alert
- 80% to below 100% — approaching budget warning
- 100% or more — budget exceeded alert

Budget notifications are displayed through the navbar notification icon.

## Validation

The application validates financial form input including:

- Required fields
- Transaction amount
- Transaction type
- Category
- Date
- Budget amount

Invalid data is rejected before being stored.

## Report Export

The Reports page provides a downloadable monthly financial report.

The report includes transaction information and financial summary data and is exported as an Excel spreadsheet.

## Design Goals

Smart Spend was designed with the following principles:

- Simple personal finance tracking
- Clear financial summaries
- Minimal friction when adding transactions
- Data-driven analytics
- Meaningful empty states
- Dynamic user-specific content
- Persistent user data
- Clear budget warnings
- Useful downloadable reports




