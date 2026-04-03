// import { useFinanceStore } from "../store/useFinanceStore";
// import { useState, useMemo } from "react";
// import AddModal from "./AddModal";

// export default function Transactions() {
//   const { transactions, filters, setFilters, role, deleteTransaction } = useFinanceStore();
//   const [open, setOpen] = useState(false);

//   const filtered = useMemo(() => {
//     return transactions.filter((t) =>
//       t.category.toLowerCase().includes(filters.search.toLowerCase())
//     );
//   }, [transactions, filters]);

//   return (
//     <div className="bg-white p-6 rounded-2xl shadow-sm border">
      
//       {/* HEADER */}
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="font-semibold text-lg">Transactions</h2>

//         {role === "admin" && (
//           <button
//             onClick={() => setOpen(true)}
//             className="bg-black text-white px-4 py-2 rounded-lg"
//           >
//             + Add
//           </button>
//         )}
//       </div>

//       {/* FILTERS */}
//       <div className="flex gap-3 mb-4 flex-wrap">
//         <input
//           placeholder="Search"
//           className="border px-3 py-2 rounded-lg"
//           onChange={(e) => setFilters({ ...filters, search: e.target.value })}
//         />

//         <select
//           className="border px-3 py-2 rounded-lg"
//           onChange={(e) => setFilters({ ...filters, type: e.target.value })}
//         >
//           <option value="all">All</option>
//           <option value="income">Income</option>
//           <option value="expense">Expense</option>
//         </select>

//         <select
//           className="border px-3 py-2 rounded-lg"
//           onChange={(e) => setFilters({ ...filters, category: e.target.value })}
//         >
//           <option value="all">All Categories</option>
//           <option value="Food">Food</option>
//           <option value="Travel">Travel</option>
//           <option value="Salary">Salary</option>
//           <option value="Freelance">Freelance</option>
//         </select>
//       </div>

//       {/* TABLE */}
//       <table className="w-full text-sm">
//         <thead>
//           <tr className="text-left text-gray-500 border-b">
//             <th className="py-2">Date</th>
//             <th>Category</th>
//             <th>Amount</th>
//             <th>Type</th>
//             {role === "admin" && <th>Action</th>}
//           </tr>
//         </thead>

//         <tbody>
//           {filtered.map((t) => (
//             <tr key={t.id} className="border-b hover:bg-gray-50">
//               <td className="py-2">{t.date}</td>
//               <td>{t.category}</td>
//               <td>₹{t.amount}</td>

//               <td
//                 className={
//                   t.type === "income"
//                     ? "text-green-600 font-medium"
//                     : "text-red-500 font-medium"
//                 }
//               >
//                 {t.type}
//               </td>

//               {role === "admin" && (
//                 <td>
//                   <button
//                     onClick={() => deleteTransaction(t.id)}
//                     className="text-red-500 hover:underline"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               )}
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {filtered.length === 0 && (
//         <p className="text-center mt-4 text-gray-500">
//           No transactions found
//         </p>
//       )}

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

  // ✅ Sorting state
  const [sort, setSort] = useState("latest");

  // ✅ NEW: Export CSV
  const exportCSV = () => {
    const rows = ["Date,Category,Amount,Type"];

    transactions.forEach((t) => {
      rows.push(`${t.date},${t.category},${t.amount},${t.type}`);
    });

    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  // ✅ FILTER + SORT LOGIC (UNCHANGED)
  const filtered = useMemo(() => {
    let data = transactions.filter((t) => {
      return (
        t.category.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.type === "all" || t.type === filters.type) &&
        (filters.category === "all" || t.category === filters.category)
      );
    });

    if (sort === "amount-high") data.sort((a, b) => b.amount - a.amount);
    if (sort === "amount-low") data.sort((a, b) => a.amount - b.amount);

    return data;
  }, [transactions, filters, sort]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border transition duration-300">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
        <h2 className="font-semibold text-lg">Transactions</h2>

        <div className="flex gap-2 flex-wrap">
          
          {/* ✅ Export Button */}
          <button
            onClick={exportCSV}
            className="border px-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Export
          </button>

          {/* Add Button */}
          {role === "admin" && (
            <button
              onClick={() => setOpen(true)}
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
            >
              + Add
            </button>
          )}
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          placeholder="Search"
          className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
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

        {/* SORT */}
        <select
          className="border px-3 py-2 rounded-lg"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="latest">Latest</option>
          <option value="amount-high">Amount High</option>
          <option value="amount-low">Amount Low</option>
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
            <tr
              key={t.id}
              className="border-b hover:bg-gray-50 transition duration-200"
            >
              <td className="py-2">{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount.toLocaleString("en-IN")}</td>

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

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <p className="text-center mt-4 text-gray-500">
          No transactions found
        </p>
      )}

      {/* MODAL */}
      {open && <AddModal close={() => setOpen(false)} />}
    </div>
  );
}