// import { useState } from "react";
// import { useFinanceStore } from "../store/useFinanceStore";

// export default function AddModal({ close }) {
//   const { addTransaction } = useFinanceStore();
  

//   const [form, setForm] = useState({
//     amount: "",
//     category: "",
//     type: "income",
//     date: "",
//   });

//   const submit = () => {
//     if (!form.amount || !form.category || !form.date) {
//       alert("Fill all fields");
//       return;
//     }

//     addTransaction({
//       ...form,
//       amount: Number(form.amount),
//     });

//     close();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      
//       {/* MODAL BOX */}
//       <div className="bg-white p-6 rounded-2xl w-[350px] shadow-lg">

//         {/* TITLE */}
//         <h2 className="text-lg font-semibold mb-4">
//           Add Transaction
//         </h2>

//         {/* INPUTS */}
//         <div className="flex flex-col gap-3">

//           <input
//             placeholder="Amount"
//             className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             onChange={(e) =>
//               setForm({ ...form, amount: e.target.value })
//             }
//           />

//           <input
//             placeholder="Category"
//             className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             onChange={(e) =>
//               setForm({ ...form, category: e.target.value })
//             }
//           />

//           <select
//             className="border px-3 py-2 rounded-md"
//             onChange={(e) =>
//               setForm({ ...form, type: e.target.value })
//             }
//           >
//             <option value="income">Income</option>
//             <option value="expense">Expense</option>
//           </select>

//           <input
//             type="date"
//             className="border px-3 py-2 rounded-md"
//             onChange={(e) =>
//               setForm({ ...form, date: e.target.value })
//             }
//           />
//         </div>

//         {/* BUTTONS (IMPORTANT FIX) */}
//         <div className="flex justify-between items-center mt-5">

//           {/* Cancel LEFT */}
//           <button
//             onClick={close}
//             className="text-gray-600 hover:text-black"
//           >
//             Cancel
//           </button>

//           {/* Add RIGHT */}
//           <button
//             onClick={submit}
//             className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
//           >
//             Add
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { useFinanceStore } from "../store/useFinanceStore";

export default function AddModal({ close }) {
  const { addTransaction } = useFinanceStore();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "income",
    date: "",
  });

  // ✅ NEW: error state
  const [error, setError] = useState("");

  // ✅ UPDATED submit logic
  const submit = () => {
    if (!form.amount || !form.category || !form.date) {
      setError("All fields are required");
      return;
    }

    // clear error if valid
    setError("");

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    close();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      
      {/* MODAL BOX */}
      <div className="bg-white p-6 rounded-2xl w-[350px] shadow-lg">

        {/* TITLE */}
        <h2 className="text-lg font-semibold mb-4">
          Add Transaction
        </h2>

        {/* INPUTS */}
        <div className="flex flex-col gap-3">

          <input
            placeholder="Amount"
            className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <input
            placeholder="Category"
            className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <select
            className="border px-3 py-2 rounded-md"
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            type="date"
            className="border px-3 py-2 rounded-md"
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />
        </div>

        {/* ✅ ERROR MESSAGE */}
        {error && (
          <p className="text-red-500 text-sm mt-3">
            {error}
          </p>
        )}

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-5">

          {/* Cancel */}
          <button
            onClick={close}
            className="text-gray-600 hover:text-black"
          >
            Cancel
          </button>

          {/* ✅ UPDATED Add Button */}
          <button
            onClick={submit}
            disabled={!form.amount || !form.category || !form.date}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
