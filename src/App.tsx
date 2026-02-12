import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";
import { ModulesProvider } from "@/context/ModulesContext";
import Dashboard from "./pages/Dashboard";
import UsersPage from "./pages/UsersPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import ModulesPage from "./pages/ModulesPage";
import ModuleDetailsPage from "./pages/ModuleDetailsPage";
import ModuleFormPage from "./pages/ModuleFormPage";
import ContentLibraryPage from "./pages/ContentLibraryPage";
import ContentDetailsPage from "./pages/ContentDetailsPage";
import OnboardingPage from "./pages/OnboardingPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ModulesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/*" element={
              <DashboardLayout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/users" element={<UsersPage />} />
                  <Route path="/users/:id" element={<UserDetailsPage />} />
                  <Route path="/modules" element={<ModulesPage />} />
                  <Route path="/modules/new" element={<ModuleFormPage />} />
                  <Route path="/modules/:id" element={<ModuleDetailsPage />} />
                  <Route path="/modules/:id/edit" element={<ModuleFormPage />} />
                  <Route path="/content-library" element={<ContentLibraryPage />} />
                  <Route path="/content-library/:id" element={<ContentDetailsPage />} />
                  <Route path="/onboarding" element={<OnboardingPage />} />
                  <Route path="/reports" element={<ReportsPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </DashboardLayout>
            } />
          </Routes>
        </BrowserRouter>
      </ModulesProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
