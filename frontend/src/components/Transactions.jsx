// import { useFinanceStore } from "../store/useFinanceStore";
// import { useMemo, useState } from "react";
// import AddModal from "./AddModal";

// export default function Transactions() {
//   const { transactions, role, deleteTransaction, filters, setFilters } = useFinanceStore();
//   const [open, setOpen] = useState(false);

//   const filtered = useMemo(() => {
//     return transactions.filter((t) =>
//       t.category.toLowerCase().includes(filters.search.toLowerCase()) &&
//       (filters.type === "all" || t.type === filters.type)
//     );
//   }, [transactions, filters]);

//   return (
//     <div className="bg-white p-4 md:p-5 rounded-2xl shadow border overflow-x-auto">
//       <div className="flex justify-between mb-3">
//         <h2 className="font-semibold">Transactions</h2>
//         {role === "admin" && <button onClick={() => setOpen(true)}>+ Add</button>}
//       </div>

//       <input placeholder="Search" className="border p-1 mb-2" onChange={(e) => setFilters({ ...filters, search: e.target.value })} />

//       {filtered.map((t) => (
//         <div key={t.id} className="flex justify-between border-b py-1">
//           <span>{t.category}</span>
//           <span>₹{t.amount}</span>
//           {role === "admin" && <button onClick={() => deleteTransaction(t.id)}>X</button>}
//         </div>
//       ))}

//       {open && <AddModal close={() => setOpen(false)} />}
//     </div>
//   );
// }


import { useFinanceStore } from "../store/useFinanceStore";
import { useState, useMemo } from "react";
import AddModal from "./AddModal";

export default function Transactions() {
  const { transactions, filters, setFilters, role, deleteTransaction } = useFinanceStore();
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    return transactions.filter((t) =>
      t.category.toLowerCase().includes(filters.search.toLowerCase())
    );
  }, [transactions, filters]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Transactions</h2>

        {role === "admin" && (
          <button
            onClick={() => setOpen(true)}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            + Add
          </button>
        )}
      </div>

      {/* FILTERS */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          placeholder="Search"
          className="border px-3 py-2 rounded-lg"
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          className="border px-3 py-2 rounded-lg"
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border px-3 py-2 rounded-lg"
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="all">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Salary">Salary</option>
          <option value="Freelance">Freelance</option>
        </select>
      </div>

      {/* TABLE */}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="py-2">Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="border-b hover:bg-gray-50">
              <td className="py-2">{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount}</td>

              <td
                className={
                  t.type === "income"
                    ? "text-green-600 font-medium"
                    : "text-red-500 font-medium"
                }
              >
                {t.type}
              </td>

              {role === "admin" && (
                <td>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {filtered.length === 0 && (
        <p className="text-center mt-4 text-gray-500">
          No transactions found
        </p>
      )}

      {open && <AddModal close={() => setOpen(false)} />}
    </div>
  );
}