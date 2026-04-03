# 🚀 FinanceTrek — Finance Dashboard UI

A clean, responsive, and interactive **Finance Dashboard** built using React and Zustand.
This project demonstrates modern frontend development practices including state management, component-based architecture, and data visualization.

---

## 📌 Objective

The goal of this project is to design and build a user-friendly interface that allows users to:

* Track financial activity
* Analyze spending patterns
* Manage transactions efficiently

This project focuses purely on **frontend development**, UI/UX design, and state handling.

---

## 🧠 Key Features

### 📊 Dashboard Overview

* Summary cards for:

  * Total Balance
  * Total Income
  * Total Expenses
* Time-based visualization (Balance Trend - Line Chart)
* Category-based visualization (Spending Breakdown - Pie Chart)

---

### 💳 Transactions Management

* View all transactions with:

  * Date
  * Category
  * Amount
  * Type (Income / Expense)
* Add new transactions (Admin only)
* Delete transactions (Admin only)
* Search functionality
* Filter by type and category

---

### 🔐 Role-Based UI

* Viewer:

  * Can only view data
* Admin:

  * Can add and delete transactions

Role switching is implemented using a dropdown to simulate RBAC behavior.

---

### 📈 Insights Section

* Displays useful insights like:

  * Highest spending category
  * Spending behavior summary

---

### 💾 Data Persistence

* Uses **LocalStorage** to store transactions
* Data remains saved even after page refresh

---

## ⚙️ Tech Stack

* **React.js** — UI Development
* **Zustand** — State Management
* **Recharts** — Data Visualization
* **Tailwind CSS** — Styling
* **Vite** — Build Tool

---

## 📁 Project Structure

```
src/
 ├── components/
 │   ├── Navbar.jsx
 │   ├── SummaryCards.jsx
 │   ├── Charts.jsx
 │   ├── Transactions.jsx
 │   ├── AddModal.jsx
 │   ├── Insights.jsx
 │
 ├── pages/
 │   └── Dashboard.jsx
 │
 ├── store/
 │   └── useFinanceStore.js
 │
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

---

## 🧩 State Management

Zustand is used to manage:

* Transactions data
* Filters (search, category, type)
* Role (admin/viewer)

---

## 🎨 UI & UX Highlights

* Clean and minimal design
* Fully responsive layout
* Card-based UI
* Smooth modal interactions
* Graceful handling of empty states

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/financetrek.git
cd financetrek
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Run the project

```
npm run dev
```

---

## 📌 Assumptions

* Data is handled locally (no backend)
* Role-based behavior is simulated
* Charts use mock/derived data

---

## ✨ Optional Enhancements (Future Scope)

* Edit transactions
* Advanced filtering & sorting
* Backend integration (API)
* Authentication system
* Export as PDF/Excel

---

## 📊 Evaluation Criteria Covered

✅ Clean UI Design
✅ Responsive Layout
✅ Functional Dashboard Features
✅ Role-Based UI
✅ State Management (Zustand)
✅ Data Persistence (LocalStorage)
✅ Component-Based Architecture

---

## 🙌 Conclusion

This project demonstrates the ability to:

* Build scalable frontend applications
* Manage state efficiently
* Design intuitive user interfaces
* Implement real-world dashboard features

---

## 👨‍💻 Author

**Rahul Kumar**
Frontend Developer (MERN Stack)

---

⭐ If you like this project, consider giving it a star!
