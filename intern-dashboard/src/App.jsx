



import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./auth/Login.jsx";
import Signup from "./auth/Signup.jsx";
import Profile from "./components/Profile";
import Settings from "./auth/Settings.jsx";
import Dashboard from "./pages/Dashboard";
import Task from "./pages/Task.jsx";
import Analytics from "./pages/Analytics.jsx";
// import Calendar from "./pages/Calendar.jsx";

import MyProfile from "./pages/MyProfile.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";

import Layout from "./components/Layout";

import { Toaster } from "react-hot-toast";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (

      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: { background: "#333", color: "#fff", fontSize: "14px" },
          }}
        />

        <Routes>
          {/* Public Routes */}

          <Route path="/" element={
            
            <PublicRoute>

            <Login />
            </PublicRoute>
            
            }
            
            
             />
          <Route path="/signup" element={
            
            <PublicRoute>
            <Signup />

            </PublicRoute>
            
            } />

      
          <Route element={<Layout />}>
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Task />
                </ProtectedRoute>
              }
            />
            <Route
              path="/calendar"
              element={
                <ProtectedRoute>
                  {/* <Calendar /> */}
                  <CalendarPage/>
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-profile"
              element={
                <ProtectedRoute>
                  <MyProfile />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
   
  );
}

export default App;