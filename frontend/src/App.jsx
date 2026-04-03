import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
   <div className="min-h-screen bg-gray-100 px-4 sm:px-6 md:px-8 py-6">
      <Navbar />
      <Dashboard />

    </div>
  )
}

// export default function App(){
//   return <h1>Helllo FinanceTrek</h1>
// }
