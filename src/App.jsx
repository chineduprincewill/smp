import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./public/login"
import ThemeToggle from "./components/theme-toggle"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProtectedRoute from "./auth-pages/layout/protected-route";
import Dashboard from "./auth-pages/dashboard/Dashboard";
import { TooltipProvider } from './components/ui/tooltip';
import { Toaster as Sonner, Toaster } from "./components/ui/sonner"; 
import DefaultLayout from "./auth-pages/layout/DefaultLayout";
//import Requests from "./auth-pages/forms/manage-forms";
import AppContextProvider from "./context/AppContext";
import { setupAxiosInterceptors } from "./utils/axiosConfig";
import { useEffect } from "react";
import SignUp from "./public/sign-up";
import Clientids from "./auth-pages/clientids/clientids";
import Settings from "./auth-pages/settings/settings";
import Configuration from "./auth-pages/system-configuration/configuration";
import ManageTemplates from "./auth-pages/appraisal/manage-templates";
import Schedule from "./auth-pages/schedule/schedule";
import Appraisal from "./auth-pages/appraisal/appraisal";

function App() {

  
  const queryClient = new QueryClient();
  
  useEffect(() => {
      setupAxiosInterceptors(() => {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
          window.location.href = '/';
          //alert('Your session has expired. Please log in again.');
      });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppContextProvider>
        <ThemeToggle />
        <div className='w-full'>
            <TooltipProvider>
              <Router>
              <Routes>
                    <Route exact path="/" element={<Login />} />
                    <Route exact path="/signup" element={<SignUp />} />
                    <Route element={<ProtectedRoute><DefaultLayout /></ProtectedRoute>}>
                        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                        <Route path="/clientids" element={<ProtectedRoute><Clientids /></ProtectedRoute>} />
                        <Route path="/profile-settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                        <Route path="/system-configuration" element={<ProtectedRoute><Configuration /></ProtectedRoute>} />
                        <Route path="/templates" element={<ProtectedRoute><ManageTemplates /></ProtectedRoute>} />
                        <Route path="/schedule" element={<ProtectedRoute><Schedule /></ProtectedRoute>} />
                        <Route path="/appraisal" element={<ProtectedRoute><Appraisal /></ProtectedRoute>} />
                      </Route>
                  </Routes>
              </Router>
              <Sonner position="top-right" />
            </TooltipProvider>
        </div>
      </AppContextProvider>
    </QueryClientProvider>
  )
}

export default App
