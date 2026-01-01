import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";

// Manager
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import VendorAllocationPage from "./pages/manager/VendorAllocationPage";
import MonitoringPage from "./pages/manager/MonitoringPage";
import ManagerReportsPage from "./pages/manager/ManagerReportsPage";

// Vendor
import VendorDashboard from "./pages/vendor/VendorDashboard";
import CreateBatchPage from "./pages/vendor/CreateBatchPage";
import UploadPage from "./pages/vendor/UploadPage";
import VendorHistoryPage from "./pages/vendor/VendorHistoryPage";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllocateQCPage from "./pages/admin/AllocateQCPage";
import AllocationHistoryPage from "./pages/admin/AllocationHistoryPage";
import UserManagementPage from "./pages/admin/UserManagementPage";
import QCReportsPage from "./pages/admin/QCReportsPage";

// QC
import QCDashboard from "./pages/qc/QCDashboard";
import QCTasksPage from "./pages/qc/QCTasksPage";
import QCViewerPage from "./pages/qc/QCViewerPage";
import QCHistoryPage from "./pages/qc/QCHistoryPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Manager Portal */}
            <Route element={<DashboardLayout allowedRoles={['manager']} />}>
              <Route path="/manager" element={<ManagerDashboard />} />
              <Route path="/manager/vendor-allocation" element={<VendorAllocationPage />} />
              <Route path="/manager/monitoring" element={<MonitoringPage />} />
              <Route path="/manager/reports" element={<ManagerReportsPage />} />
            </Route>

            {/* Vendor Portal */}
            <Route element={<DashboardLayout allowedRoles={['vendor']} />}>
              <Route path="/vendor" element={<VendorDashboard />} />
              <Route path="/vendor/create-batch" element={<CreateBatchPage />} />
              <Route path="/vendor/upload" element={<UploadPage />} />
              <Route path="/vendor/history" element={<VendorHistoryPage />} />
            </Route>

            {/* Admin Portal */}
            <Route element={<DashboardLayout allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/allocate" element={<AllocateQCPage />} />
              <Route path="/admin/allocation-history" element={<AllocationHistoryPage />} />
              <Route path="/admin/users" element={<UserManagementPage />} />
              <Route path="/admin/reports" element={<QCReportsPage />} />
            </Route>

            {/* QC Portal */}
            <Route element={<DashboardLayout allowedRoles={['qc']} />}>
              <Route path="/qc" element={<QCDashboard />} />
              <Route path="/qc/tasks" element={<QCTasksPage />} />
              <Route path="/qc/viewer" element={<QCViewerPage />} />
              <Route path="/qc/history" element={<QCHistoryPage />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
