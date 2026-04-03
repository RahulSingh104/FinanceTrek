// import SummaryCards from "../components/SummaryCards";
// import Charts from "../components/Charts";
// import Transactions from "../components/Transactions";
// import Insights from "../components/Insights";

// export default function Dashboard() {
//     return (
//         <div className="grid gap-6">
//             <SummaryCards />
//             <Charts />
//             <Transactions />
//             <Insights />
//         </div>
//     )
// }

import SummaryCards from "../components/SummaryCards";
import Charts from "../components/Charts";
import Transactions from "../components/Transactions";
import Insights from "../components/Insights";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <Charts />
      <Transactions />
      <Insights />
    </div>
  );
}