import { Navigate, Route, createRoutesFromElements } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import OverviewPage from "./pages/OverviewPage";
import DevicesPage from "./pages/DevicesPage";
import DeviceDetailPage from "./pages/DeviceDetailPage";
import AlertsPage from "./pages/AlertsPage";
import MaintenancePage from "./pages/MaintenancePage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";

// Route config pre data router (createHashRouter) — data router je
// podmienka pre View Transitions (viewTransition prop + useViewTransitionState).
export const routes = createRoutesFromElements(
  <Route element={<AppLayout />}>
    <Route index element={<OverviewPage />} />
    <Route path="devices" element={<DevicesPage />} />
    <Route path="devices/:id" element={<DeviceDetailPage />} />
    <Route path="alerts" element={<AlertsPage />} />
    <Route path="maintenance" element={<MaintenancePage />} />
    <Route path="reports" element={<ReportsPage />} />
    <Route path="settings" element={<SettingsPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route>,
);
