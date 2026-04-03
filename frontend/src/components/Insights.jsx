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

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="font-semibold text-lg mb-2">Insights</h2>
      <p>{message}</p>
    </div>
  );
}