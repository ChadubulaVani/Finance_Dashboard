# 📊 Finance Dashboard UI

## 🔹 Overview

A responsive and interactive finance dashboard built using React and Tailwind CSS.
This application helps users track financial activities, analyze spending patterns and manage transactions efficiently.

---

## 🔹 Features

### 📈 Dashboard

- Displays Total Balance, Income, Expenses and Savings Rate
- Monthly financial trend visualization using charts
- Category-wise expense breakdown

### 💳 Transactions

- Search transactions easily
- Filter by type (Income/Expense) and category
- Sort by date or amount
- Add, edit, and delete transactions (Admin role only)

### 📊 Insights

- Highest spending category
- Largest expense
- Monthly comparison (increase/decrease)
- Average expense
- Total number of transactions

### 🔐 Role-Based Access

- **Viewer** → Can only view data
- **Admin** → Full access (CRUD operations)

---

## 🔹 Tech Stack

- React (Vite)
- Tailwind CSS
- Recharts (for charts)
- LocalStorage (for data persistence)

---

## 🔹 State Management

- useState for managing UI state
- useMemo for optimized calculations
- Derived data for charts and insights

---

## 🔹 UI/UX Highlights

- Clean and modern dashboard design
- Responsive layout (mobile + desktop)
- Smooth hover effects and transitions
- User-friendly filters and controls

---

## 🔹 How to Run the Project

```bash
npm install
npm run dev
```

---

## 🔹 Deployment

- Frontend deployed using Vercel

👉 Live Link: (Add your Vercel link here)
👉 GitHub Repo: (Add your GitHub repo link here)

---

## 🔹 Project Structure
FINANCE-DASHBOARD/
│
├── node_modules/
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── BalanceTrendChart.jsx
│   │   ├── DashboardHeader.jsx
│   │   ├── EmptyState.jsx
|   |   ├── Footer.jsx
│   │   ├── InsightCard.jsx
│   │   ├── InsightsPanel.jsx
│   │   ├── Navbar.jsx
│   │   ├── SpendingBreakdownChart.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── TransactionFilters.jsx
│   │   ├── TransactionFormModal.jsx
│   │   └── TransactionTable.jsx
│   │
│   ├── data/
│   │   └── mocktransactions.js
│   │
│   ├── utils/
│   │   ├── chartHelpers.js
│   │   ├── financeHelpers.js
│   │   └── insightHelper.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js

- components → UI components (cards, charts, tables)
- utils → helper functions and calculations
- data → mock transaction data
- App.jsx → main dashboard logic

---

## 🔹 Notes

- Uses mock data for demonstration
- Focus is on frontend UI, UX, and logic
- Designed as an assignment-ready project

---

## 🔹 Future Enhancements

- Backend integration (Node.js + MongoDB)
- User authentication system
- Export reports (PDF/Excel)
- Dark mode support
- Real-time data updates

---

## 🏁 Conclusion

This project demonstrates strong frontend development skills including UI design, data handling, and state management.
It reflects real-world dashboard development practices and focuses on delivering a clean and user-friendly experience.

---

## 🙌 Thank You

“Design with clarity, build with logic.”
“Good UI is not just seen, it is felt.”

---
## Author

CHADUBULA VANI [ASPIRING FULL STACK DEVELOPER]
📩 chadubula.vani@gmail.com
