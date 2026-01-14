
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider, useData } from './store/DataContext';
import Navbar from './components/Navbar';
import PublicDashboard from './pages/PublicDashboard';
import ResultsPage from './pages/ResultsPage';
import LeaderboardsPage from './pages/LeaderboardsPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminEvents from './pages/AdminEvents';
import AdminResults from './pages/AdminResults';
import ChangePassword from './pages/ChangePassword';

const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ children, adminOnly }) => {
  const { state } = useData();
  if (!state.currentUser) return <Navigate to="/admin/login" />;
  if (state.currentUser.mustChangePassword) return <Navigate to="/admin/change-password" />;
  if (adminOnly && state.currentUser.role !== 'Admin') return <Navigate to="/admin" />;
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<PublicDashboard />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/leaderboards" element={<LeaderboardsPage />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              
              {/* Force Password Change Route */}
              <Route path="/admin/change-password" element={<ChangePassword />} />

              {/* Admin Protected Routes */}
              <Route path="/admin" element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute adminOnly>
                  <AdminUsers />
                </ProtectedRoute>
              } />
              <Route path="/admin/events" element={
                <ProtectedRoute>
                  <AdminEvents />
                </ProtectedRoute>
              } />
              <Route path="/admin/results-entry" element={
                <ProtectedRoute>
                  <AdminResults />
                </ProtectedRoute>
              } />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <footer className="bg-slate-900 text-white py-8 text-center">
            <div className="container mx-auto px-4">
              <p className="font-bold text-lg mb-2">Abu Dhabi Indian School, Branch 1, Al Wathba</p>
              <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Sports Portal. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </HashRouter>
    </DataProvider>
  );
};

export default App;
