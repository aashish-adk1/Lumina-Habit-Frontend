import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./features/landing/pages/LandingPage";
import FeaturesPage from "./features/landing/pages/FeaturesPage";
import MethodologyPage from "./features/landing/pages/MethodologyPage";
import TestimonialsPage from "./features/landing/pages/TestimonialsPage";
import PricingPage from "./features/landing/pages/PricingPage";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./features/dashboard/pages/DashboardPage";
import StatsPage from "./features/stats/pages/StatsPage";
import HabitsPage from "./features/habits/pages/HabitsPage";
import HabitDetailPage from "./features/habits/pages/HabitDetailPage";
import FocusTimerPage from "./features/focus/pages/FocusTimerPage";
import SettingsPage from "./features/settings/pages/SettingsPage";
import Login from "./features/auth/pages/LoginPage";
import Signup from "./features/auth/pages/SignupPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/methodology" element={<MethodologyPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/pricing" element={<PricingPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="habits" element={<HabitsPage />} />
          <Route path="habits/:id" element={<HabitDetailPage />} />
          <Route path="focus" element={<FocusTimerPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
