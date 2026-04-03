// import { useFinanceStore } from "../store/useFinanceStore";

// export default function Insights() {
//   const { transactions } = useFinanceStore();

//   const totalExpense = transactions.reduce((sum, t) => t.type === "expense" ? sum + t.amount : sum, 0);

//   return (
//     <div className="bg-white p-4 rounded-xl shadow">
//       <p>{totalExpense > 20000 ? "⚠️ High Spending" : "✅ Good Control"}</p>
//     </div>
//   );
// }

import { useFinanceStore } from "../store/useFinanceStore";
import { useMemo } from "react";

export default function Insights() {
  const { transactions } = useFinanceStore();

  const message = useMemo(() => {
    let total = 0;
    transactions.forEach((t) => t.type === "expense" && (total += t.amount));
    return total > 0 ? "Good Control" : "No data";
  }, [transactions]);

  // ✅ Top Spending Category
  const topSpending = useMemo(() => {
    const map = {};

    transactions.forEach((t) => {
      if (t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });

    let topCategory = null;
    let maxAmount = 0;

    Object.keys(map).forEach((key) => {
      if (map[key] > maxAmount) {
        maxAmount = map[key];
        topCategory = key;
      }
    });

    return {
      category: topCategory,
      amount: maxAmount,
    };
  }, [transactions]);

  // ✅ NEW: Monthly Comparison
  const monthlyComparison = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const lastMonth = currentMonth - 1;

    let currentTotal = 0;
    let lastTotal = 0;

    transactions.forEach((t) => {
      if (t.type === "expense") {
        const month = new Date(t.date).getMonth();

        if (month === currentMonth) {
          currentTotal += t.amount;
        } else if (month === lastMonth) {
          lastTotal += t.amount;
        }
      }
    });

    if (lastTotal === 0) return null;

    const diff = currentTotal - lastTotal;
    const percent = ((diff / lastTotal) * 100).toFixed(1);

    return {
      currentTotal,
      lastTotal,
      percent,
      trend: diff > 0 ? "increase" : "decrease",
    };
  }, [transactions]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="font-semibold text-lg mb-4">Insights</h2>

      {/* Existing Message */}
      <p className="text-gray-600 mb-4">{message}</p>

      {/* Top Spending */}
      {topSpending.category ? (
        <div className="bg-gray-50 p-3 rounded-lg mb-4">
          <p className="text-sm text-gray-500">Top Spending Category</p>
          <p className="font-semibold text-gray-800">
            {topSpending.category} — ₹
            {topSpending.amount.toLocaleString("en-IN")}
          </p>
        </div>
      ) : (
        <p className="text-sm text-gray-400 mb-4">
          No expense data available
        </p>
      )}

      {/* Monthly Comparison */}
      {monthlyComparison && (
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500">Monthly Comparison</p>

          <p className="font-semibold text-gray-800">
            ₹{monthlyComparison.currentTotal.toLocaleString("en-IN")} vs ₹
            {monthlyComparison.lastTotal.toLocaleString("en-IN")}
          </p>

          <p
            className={
              monthlyComparison.trend === "increase"
                ? "text-red-500 text-sm"
                : "text-green-600 text-sm"
            }
          >
            {monthlyComparison.trend === "increase" ? "↑" : "↓"}{" "}
            {Math.abs(monthlyComparison.percent)}%
          </p>
        </div>
      )}
    </div>
  );
}