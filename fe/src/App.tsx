import { Navigate, Route, Routes } from "react-router";
import AppShell from "./components/layouts/AppShell";
import DashboardPage from "./pages/DashboardPage";
import HistoryPage from "./pages/HistoryPage";

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="history" element={<HistoryPage />} />
      </Routes>
    </AppShell>
  );
}

export default App;
