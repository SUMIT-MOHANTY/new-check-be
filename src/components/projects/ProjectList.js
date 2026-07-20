if (!projects) {
      setFilteredProjects([]);
      return;
    }

    const filtered = projects.filter(project => {
      if (!searchTerm) return true;
      
      const searchLower = searchTerm.toLowerCase();
      return (
        project.name.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.status.toLowerCase().includes(searchLower)
      );
    });
    
    setFilteredProjects(filtered);
  }, [projects, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCreateProject = async (projectData) => {
    try {
      await createProject(projectData);
      setShowCreateModal(false);
    } catch (err) {
      console.error('Failed to create project:', err);
    }
  };

  const handleCreateModalClose = () => {
    setShowCreateModal(false);
  };

  const getProjectStats = () => {
    if (!projects || projects.length === 0) {
      return {
        total: 0,
        active: 0,
        completed: 0,
        onHold: 0
      };
    }

    return {
      total: projects.length,
      active: projects.filter(p => p.status === 'Active').length,
      completed: projects.filter(p => p.status === 'Completed').length,
      onHold: projects.filter(p => p.status === 'On Hold').length
    };
  };

  if (loading && (!projects || projects.length === 0)) {
    return (
      <div className="project-list-container">
        <div className="project-list-header">
          <h1>All Projects</h1>
        </div>
        <div className="loading-container">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="project-list-container">
        <div className="project-list-header">
          <h1>All Projects</h1>
        </div>
        <div className="error-container">
          <p className="error-message">
            Failed to load projects: {error}
          </p>
          <Button 
            onClick={() => fetchProjects()} 
            variant="primary"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const stats = getProjectStats();

  return (
    <div className="project-list-container">
      <div className="project-list-header">
        <div className="header-top">
          <h1>All Projects</h1>
          <Button
            onClick={() => setShowCreateModal(true)}
            variant="primary"
            className="new-project-btn"
          >
            + New Project
          </Button>
        </div>
        
        <div className="project-stats">
          <div className="stat-item">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.onHold}</span>
            <span className="stat-label">On Hold</span>
          </div>
        </div>

        <div className="search-container">
          <Input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
            icon="search"
          />
        </div>
      </div>

      <div className="project-list-content">
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            {searchTerm ? (
              <div className="no-results">
                <h3>No projects found</h3>
                <p>No projects match your search criteria "{searchTerm}"</p>
                <Button
                  onClick={() => setSearchTerm('')}
                  variant="secondary"
                >
                  Clear Search
                </Button>
              </div>
            ) : (
              <div className="no-projects">
                <h3>No projects yet</h3>
                <p>Get started by creating your first project</p>
                <Button
                  onClick={() => setShowCreateModal(true)}
                  variant="primary"
                >
                  Create Project
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                currentUser={user}
              />
            ))}
          </div>
        )}
      </div>

      {showCreateModal && (
        <Modal
          title="Create New Project"
          isOpen={showCreateModal}
          onClose={handleCreateModalClose}
          size="large"
        >
          <ProjectForm
            onSubmit={handleCreateProject}
            onCancel={handleCreateModalClose}
            submitLabel="Create Project"
          />
        </Modal>
      )}
    </div>
  );
};

export default ProjectList;