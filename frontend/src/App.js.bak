if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Header />
      <div className="app-content">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
      <NotificationPanel />
    </div>
  );
};

// App component with routing configuration
function App() {
  return (
    <div className="App">
      <AuthProvider>
        <NotificationProvider>
          <Router>
            <Routes>
              {/* Public authentication routes */}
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

              {/* Protected application routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <MainLayout>
                    <DashboardPage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              <Route path="/projects" element={
                <ProtectedRoute>
                  <MainLayout>
                    <ProjectsPage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              <Route path="/projects/:projectId" element={
                <ProtectedRoute>
                  <MainLayout>
                    <ProjectDetailsPage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              <Route path="/tasks" element={
                <ProtectedRoute>
                  <MainLayout>
                    <TasksPage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              <Route path="/teams" element={
                <ProtectedRoute>
                  <MainLayout>
                    <TeamsPage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              <Route path="/profile" element={
                <ProtectedRoute>
                  <MainLayout>
                    <ProfilePage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              <Route path="/notifications" element={
                <ProtectedRoute>
                  <MainLayout>
                    <NotificationsPage />
                  </MainLayout>
                </ProtectedRoute>
              } />

              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              {/* Catch-all route for 404 */}
              <Route path="*" element={
                <ProtectedRoute>
                  <MainLayout>
                    <div className="error-page">
                      <h1>404 - Page Not Found</h1>
                      <p>The page you're looking for doesn't exist.</p>
                    </div>
                  </MainLayout>
                </ProtectedRoute>
              } />
            </Routes>
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </div>
  );
}

export default App;