import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AuthLayout from './components/auth/AuthLayout';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import TasksPage from './pages/TasksPage';
import TeamsPage from './pages/TeamsPage';
import ProfilePage from './pages/ProfilePage';
import NotificationPanel from './components/notifications/NotificationPanel';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <div className="app">
            <Routes>
              {/* Public Auth Routes */}
              <Route path="/login" element={
                <AuthLayout>
                  <LoginForm />
                </AuthLayout>
              } />
              <Route path="/register" element={
                <AuthLayout>
                  <RegisterForm />
                </AuthLayout>
              } />
              
              {/* Protected App Routes */}
              <Route path="/*" element={
                <ProtectedRoute>
                  <div className="app-layout">
                    <Sidebar />
                    <div className="main-content">
                      <Header />
                      <NotificationPanel />
                      <div className="page-content">
                        <Routes>
                          <Route path="/dashboard" element={<DashboardPage />} />
                          <Route path="/projects" element={<ProjectsPage />} />
                          <Route path="/projects/:id" element={<ProjectsPage />} />
                          <Route path="/tasks" element={<TasksPage />} />
                          <Route path="/tasks/:id" element={<TasksPage />} />
                          <Route path="/teams" element={<TeamsPage />} />
                          <Route path="/profile" element={<ProfilePage />} />
                          <Route path="/profile/:id" element={<ProfilePage />} />
                          <Route path="/" element={<Navigate to="/dashboard" replace />} />
                          <Route path="*" element={<Navigate to="/dashboard" replace />} />
                        </Routes>
                      </div>
                    </div>
                  </div>
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;