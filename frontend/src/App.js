path="/*"
                element={
                  <ProtectedRoute>
                    <div className="app-container">
                      <Header />
                      <div className="app-body">
                        <Sidebar />
                        <main className="main-content">
                          <Routes>
                            <Route path="/" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            
                            {/* Projects */}
                            <Route path="/projects" element={<ProjectList />} />
                            <Route path="/projects/:id" element={<ProjectDetails />} />
                            
                            {/* Tasks */}
                            <Route path="/tasks" element={<TaskBoard />} />
                            <Route path="/tasks/:id" element={<TaskDetails />} />
                            
                            {/* Activity History */}
                            <Route path="/activity" element={<ActivityHistory />} />
                            
                            {/* Teams */}
                            <Route path="/teams" element={<Teams />} />
                            
                            {/* Profile */}
                            <Route path="/profile" element={<Profile />} />
                            
                            {/* Catch all - redirect to dashboard */}
                            <Route path="*" element={<Navigate to="/dashboard" replace />} />
                          </Routes>
                        </main>
                      </div>
                      <NotificationPanel />
                    </div>
                  </ProtectedRoute>
                }
              />

              {/* Default redirect */}
              <Route path="*" element={<Navigate to="/auth/login" replace />} />
            </Routes>
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </div>
  );
}

export default App;