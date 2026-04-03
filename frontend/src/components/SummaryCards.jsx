import { useFinanceStore } from "../store/useFinanceStore";
import { useMemo } from "react";

export default function SummaryCards() {
  const { transactions } = useFinanceStore();

  const { income, expense, balance } = useMemo(() => {
    let income = 0, expense = 0;

    transactions.forEach((t) =>
      t.type === "income"
        ? (income += t.amount)
        : (expense += t.amount)
    );

    return { income, expense, balance: income - expense };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <Card title="Total Balance" amount={balance} />
      <Card title="Income" amount={income} />
      <Card title="Expenses" amount={expense} />
    </div>
  );
}

function Card({ title, amount }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition duration-300 transform hover:-translate-y-1">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-2">
        ₹{amount.toLocaleString("en-IN")}
      </h2>
    </div>
  );
}