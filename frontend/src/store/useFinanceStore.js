// import {create} from 'zustand';

// export const useFinanceStore = create((set, get) => ({
//     role:"viewer",
//     filters :{search:"",type:"all",category:"all"},
//     transactions:JSON.parse(localStorage.getItem("ts")) || [],

//     setRole : (role) =>set({role}),
//     setFilters : (filters) =>set({filters}),

//     addTransaction:(tx)=>{
//         const updated = [...get().transactions,{...tx,id:Date.now()}];
//         localStorage.setItem("tx",JSON.stringify(updated));
//         set({transactions:updated});
//     },

//     deleteTransaction:(id) =>{
//         const updated = get().transactions.filter((t)=> t.id !== id);
//         localStorage.setItem("tx",JSON.stringify(updated));
//         set({transactions:updated});
//     },
// }))


import { create } from "zustand";

const getData = () => {
  const data = localStorage.getItem("tx");
  return data
    ? JSON.parse(data)
    : [
        { id: 1, date: "2026-04-01", amount: 50000, category: "Salary", type: "income" },
        { id: 2, date: "2026-04-02", amount: 5000, category: "Food", type: "expense" },
      ];
};

export const useFinanceStore = create((set, get) => ({
  role: "viewer",
  filters: { search: "", type: "all", category: "all" },
  transactions: getData(),

  setRole: (role) => set({ role }),

  setFilters: (filters) => set({ filters }),

  addTransaction: (tx) => {
    const updated = [...get().transactions, { ...tx, id: Date.now() }];
    localStorage.setItem("tx", JSON.stringify(updated));
    set({ transactions: updated });
  },

  deleteTransaction: (id) => {
    const updated = get().transactions.filter((t) => t.id !== id);
    localStorage.setItem("tx", JSON.stringify(updated));
    set({ transactions: updated });
  },
}));