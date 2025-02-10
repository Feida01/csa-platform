import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import AuthLayout from "./layouts/AuthLayout.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import DashboardLayout from "./layouts/DashboardLayout.tsx";
import MetricsPage from "./pages/dashboard/MetricsPage.tsx";
import "./index.css";
import MembersPage from "@/pages/dashboard/MembersPage.tsx";
import EventsPage from "@/pages/dashboard/EventsPage.tsx";
import PartnersPage from "@/pages/dashboard/PartnersPage.tsx";
import AccountPage from "@/pages/dashboard/AccountPage.tsx";
import ScanQrPage from "@/pages/dashboard/ScanQrPage.tsx";
import MyQrPage from "@/pages/dashboard/MyQrPage.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
      </Route>
      <Route path="dashboard" element={<DashboardLayout />}>
        <Route path="metrics" element={<MetricsPage />} />
        <Route path="members" element={<MembersPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="partners" element={<PartnersPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="scan-qr" element={<ScanQrPage />} />
        <Route path="my-qr" element={<MyQrPage />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
