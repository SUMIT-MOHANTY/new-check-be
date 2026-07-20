if (projects) {
      const filtered = projects.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProjects(filtered);
    }
  }, [projects, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleCreateProject = async (projectData) => {
    try {
      await createProject(projectData);
      setShowCreateModal(false);
    } catch (err) {
      console.error('Failed to create project:', err);
    }
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    clearError();
  };

  if (isLoading) {
    return (
      <div className="project-list-container">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="project-list-container">
        <div className="error-message">
          <h3>Error loading projects</h3>
          <p>{error}</p>
          <Button onClick={() => fetchProjects()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="project-list-container">
      <div className="project-list-header">
        <h1>All Projects</h1>
        <Button
          variant="primary"
          onClick={() => setShowCreateModal(true)}
          className="new-project-btn"
        >
          + New Project
        </Button>
      </div>

      <div className="project-list-controls">
        <Input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>

      {filteredProjects.length === 0 && !isLoading ? (
        <div className="empty-state">
          {searchTerm ? (
            <div>
              <h3>No projects found</h3>
              <p>No projects match your search criteria "{searchTerm}"</p>
            </div>
          ) : (
            <div>
              <h3>No projects yet</h3>
              <p>Create your first project to get started</p>
              <Button
                variant="primary"
                onClick={() => setShowCreateModal(true)}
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
              onClick={() => handleProjectClick(project.id)}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={showCreateModal}
        onClose={handleCloseModal}
        title="Create New Project"
        size="large"
      >
        <ProjectForm
          onSubmit={handleCreateProject}
          onCancel={handleCloseModal}
          isLoading={isLoading}
          error={error}
        />
      </Modal>
    </div>
  );
};

export default ProjectList;