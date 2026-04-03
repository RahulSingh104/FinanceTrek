import { useFinanceStore } from "../store/useFinanceStore";

export default function Navbar() {
  const { role, setRole } = useFinanceStore();

  return (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold text-gray-800">FinanceTrek</h1>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border px-3 py-2 rounded-md shadow-sm"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}