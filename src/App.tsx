import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { AppLayout } from "@/components/layout/AppLayout";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import EnvironmentWizard from "./pages/EnvironmentWizard";
import Feedback from "./pages/Feedback";
import Analytics from "./pages/Analytics";
import Integrations from "./pages/Integrations";
import APIDocs from "./pages/APIDocs";
import Mobile from "./pages/Mobile";
import Performance from "./pages/Performance";
import AI from "./pages/AI";
import Collaboration from "./pages/Collaboration";
import Audit from "./pages/Audit";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Teams from "./pages/Teams";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/*" element={<AppLayout />}>
              <Route index element={<Index />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="wizard" element={<EnvironmentWizard />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="integrations" element={<Integrations />} />
              <Route path="api-docs" element={<APIDocs />} />
              <Route path="mobile/*" element={<Mobile />} />
              <Route path="performance" element={<Performance />} />
              <Route path="ai" element={<AI />} />
              <Route path="collaboration" element={<Collaboration />} />
              <Route path="audit" element={<Audit />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
              <Route path="teams" element={<Teams />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
