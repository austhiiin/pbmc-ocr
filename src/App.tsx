import { Route, Routes, BrowserRouter, Navigate } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import AuditLogPage from "./pages/AuditLogPage" 
import DashboardPage from "./pages/DashboardPage"
import CompaniesPage from "./pages/CompaniesPage"
import CompanyReceiptsPage from "./pages/CompanyReceiptsPage"
import ReceiptReviewPage from "./pages/ReceiptReviewPage"
import { isAuthenticated } from "./utils/storage"

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  if (!isAuthenticated()) return <Navigate to="/" replace />
  return <>{children}</>
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/receipts/:id" element={<ProtectedRoute><ReceiptReviewPage /></ProtectedRoute>} />
          <Route path="/companies" element={<ProtectedRoute><CompaniesPage /></ProtectedRoute>} />
            <Route path="/companies/:id/receipts" element={<ProtectedRoute><CompanyReceiptsPage /></ProtectedRoute>} />
          <Route path="/audit-log" element={<ProtectedRoute><AuditLogPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App