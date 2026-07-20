if (isLoading) {
    return (
      <div className="app-loading">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginForm />} />
          <Route path="register" element={<RegisterForm />} />
          <Route index element={<Navigate to="/auth/login" replace />} />
        </Route>

        {/* Protected Routes */}
        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ProjectList />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute>
              <AppLayout>
                <ProjectDetails />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/projects/:id/tasks"
          element={
            <ProtectedRoute>
              <AppLayout>
                <TaskBoard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <div className="dashboard-placeholder">
                  <h1>Dashboard</h1>
                  <p>Welcome to your project management dashboard.</p>
                </div>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Teams Route */}
        <Route
          path="/teams"
          element={
            <ProtectedRoute>
              <AppLayout>
                <div className="teams-placeholder">
                  <h1>Teams</h1>
                  <p>Team management coming soon.</p>
                </div>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Notifications Route */}
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <AppLayout>
                <div className="notifications-placeholder">
                  <h1>Notifications</h1>
                  <p>Your notifications will appear here.</p>
                </div>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Default redirects */}
        <Route path="/" element={<Navigate to="/projects" replace />} />
        <Route path="*" element={<Navigate to="/projects" replace />} />
      </Routes>
    </Router>
  );
};

// Root App component
const App = () => {
  return (
    <div className="app">
      <AuthProvider>
        <NotificationProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </NotificationProvider>
      </AuthProvider>
    </div>
  );
};

export default App;