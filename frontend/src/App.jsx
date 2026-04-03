import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
   <div className="min-h-screen bg-gray-100 p-4 md:p-6">
    

      <Navbar />
      <Dashboard />

    </div>
  )
}

// export default function App(){
//   return <h1>Helllo FinanceTrek</h1>
// }
