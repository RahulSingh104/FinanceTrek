// import { useFinanceStore } from "../store/useFinanceStore"; 
// import {useMemo} from "react" ;

// export default function SummaryCards(){
//     const { transactions } = useFinanceStore();

//     const {income, expense,balance} = useMemo(() =>{
//         let income = 0, expense = 0;
//         transactions.forEach((t) =>t.type === 'income' ? income += t.amount : expense += t.amount);
//         return {income , expense,balance : income -expense};
//     } , [transactions]);

//     return (
//         <div className="grid md:grid-cols-3 gap-4">
//             <Card title ="Balance" amount={balance}/>
//             <Card title='Income' amount={income}/>
//             <Card title='Expense' amount={expense} />
//         </div>
//     )
// }

// function Card({title , amount}) {
//     return (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//             <h2 className="text-gray-500">{title} </h2>
//             <p className="text-xl font-semibold">₹{amount}</p>
//         </div>
//     );
// }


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
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-2">
        ₹{amount.toLocaleString()}
      </h2>
    </div>
  );
}