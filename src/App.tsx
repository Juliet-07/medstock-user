import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PublicRoute from "./components/routes/PublicRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";
// PUBLIC ROUTES
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import SignupRequest from "./pages/SignupRequest";
// STAFF ROUTES
import StaffDashboard from "./pages/Staff/Dashboard";
import Inventory from "./pages/Staff/Inventory";
import StaffAlerts from "./pages/Staff/Alerts";
// MANAGER ROUTES
import ManagerDashboard from "./pages/Manager/Dashboard";
import PendingMedicines from "./pages/Manager/PendingMedicines";
import Analytics from "./pages/Manager/Analytics";
import Forecast from "./pages/Manager/Forecast";
import StaffManagement from "./pages/Manager/StaffManagement";
import ManagerAlerts from "./pages/Manager/Alerts";
import ManagerMedicines from "./pages/Manager/Medicines";

import NotFound from "./pages/NotFound";
import Branches from "./pages/Manager/Branches";
import Billing from "./pages/Manager/Billing";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/*PUBLIC ROUTES */}
            <Route element={<PublicRoute />}>
              <Route path="/" element={<Welcome />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignupRequest />} />
            </Route>

            {/* MANAGER ROUTES */}
            <Route element={<ProtectedRoute allowedRole="MANAGER" />}>
              <Route path="/manager/dashboard" element={<ManagerDashboard />} />
              <Route path="/manager/pending" element={<PendingMedicines />} />
              <Route path="/manager/analytics" element={<Analytics />} />
              <Route path="/manager/forecast" element={<Forecast />} />
              <Route path="/manager/staff" element={<StaffManagement />} />
              <Route path="/manager/alerts" element={<ManagerAlerts />} />
              <Route path="/manager/medicines" element={<ManagerMedicines />} />
              <Route path="/manager/branches" element={<Branches />} />
              <Route path="/manager/billing" element={<Billing />} />
            </Route>

            {/* STAFF ROUTES */}
            <Route element={<ProtectedRoute allowedRole="STAFF" />}>
              <Route path="/staff/dashboard" element={<StaffDashboard />} />
              <Route path="/staff/inventory" element={<Inventory />} />
              <Route path="/staff/alerts" element={<StaffAlerts />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
