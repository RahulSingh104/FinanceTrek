// import { useFinanceStore } from "../store/useFinanceStore";
// import {LineChart , Line , XAxis,YAxis,Tooltip,ResponsiveContainer, PieChart,Pie} from 'recharts';
// import { useMemo } from "react";

// export default function Charts () {
//     const {transactions} = useFinanceStore();

//     const lineData = transactions.map((t) =>({
//         date:t.date,
//         amount : t.type === 'income' ? t.amount : -t.amount,
//     }));

//     const pieData = useMemo(()=>{
//         const map = {};
//         transactions.forEach((t)=> {
//             if(t.type === "expense") map[t.category] = (map[t.category] || 0) +t.amount;
//         });
//         return Object.keys(map).map((k)=>({name:k, value : map[k]}));
//     },[transactions])

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="bg-white p-4 rounded-xl shadow h-64">
//                 <ResponsiveContainer width='100%' height='100%'>
//                     <LineChart data ={lineData}>
//                         <XAxis dataKey="date" />
//                             <YAxis />
//                             <Tooltip />
//                             <Line dataKey='amount' />
//                     </LineChart>
//                 </ResponsiveContainer>
//             </div>

//             <div className="bg-white p-4 rounded-xl shadow h-64">
//                 <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                         <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} />
//                     </PieChart>
//                 </ResponsiveContainer>
//             </div>
//         </div>
//     );
// }

import { useFinanceStore } from "../store/useFinanceStore";
import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Charts() {
  const { transactions } = useFinanceStore();

  const lineData = transactions.map((t) => ({
    date: t.date,
    amount: t.type === "income" ? t.amount : -t.amount,
  }));

  const pieData = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (t.type === "expense")
        map[t.category] = (map[t.category] || 0) + t.amount;
    });

    return Object.keys(map).map((k) => ({ name: k, value: map[k] }));
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ChartCard title="Balance Trend">
        <LineChart data={lineData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="amount" stroke="#2563eb" />
        </LineChart>
      </ChartCard>
      <ChartCard title="Spending Breakdown">
        {pieData.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            No expense data
          </div>
        ) : (
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              label
            >
              {pieData.map((_, i) => (
                <Cell
                  key={i}
                  fill={["#2563eb", "#22c55e", "#f59e0b", "#ef4444"][i % 4]}
                />
              ))}
            </Pie>
          </PieChart>
        )}
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border h-72">
      <h3 className="mb-4 font-semibold">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}
