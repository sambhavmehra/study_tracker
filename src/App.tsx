import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import DashboardPage from '@/pages/DashboardPage'
import NotFoundPage from "@/pages/NotFoundPage";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Chatbot from "@/components/Chatbot";

function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <DashboardPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        {/* <ProtectedRoute>
          <Chatbot />
        </ProtectedRoute> */}
      </BrowserRouter>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
