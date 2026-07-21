if (!searchTerm.trim()) {
      return projects;
    }
    
    return projects.filter(project =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [projects, searchTerm]);

  // Get single project for detail view
  const currentProject = useMemo(() => {
    if (!id) return null;
    return projects.find(project => project.id === parseInt(id));
  }, [id, projects]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <Circle className="w-4 h-4 text-blue-500" />;
      case 'Completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'On Hold':
        return <Pause className="w-4 h-4 text-orange-500" />;
      default:
        return <Circle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'On Hold':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const calculateProgress = (completed, total) => {
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleNewProject = () => {
    // TODO: Open ProjectCreateModal
    console.log('Open new project modal');
  };

  const handleEditProject = () => {
    // TODO: Open ProjectEditModal
    console.log('Open edit project modal');
  };

  const handleManageTeam = () => {
    // TODO: Open TeamManageModal
    console.log('Open team management modal');
  };

  const handleDeleteProject = () => {
    // TODO: Show confirmation dialog
    console.log('Delete project confirmation');
  };

  const handleGoToTaskBoard = () => {
    if (currentProject) {
      navigate(`/projects/${currentProject.id}/tasks`);
    }
  };

  // Project List View
  if (!id) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
    <button className="btn-primary">+ New Project</button>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
    <button className="btn-primary">+ New Project</button>
          <div>
    <button className="btn-primary">+ New Project</button>
            <h1 className="text-3xl font-bold text-gray-900">All Projects</h1>
            <p className="text-gray-600 mt-2">Manage and track your team's projects</p>
          </div>
          <button
            onClick={handleNewProject}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Project
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
    <button className="btn-primary">+ New Project</button>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
    <button className="btn-primary">+ New Project</button>
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <button className="btn-primary">+ New Project</button>
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
    <button className="btn-primary">+ New Project</button>
                <div className="h-6 bg-gray-200 rounded mb-3"></div>
    <button className="btn-primary">+ New Project</button>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
    <button className="btn-primary">+ New Project</button>
                <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
    <button className="btn-primary">+ New Project</button>
                <div className="h-2 bg-gray-200 rounded mb-4"></div>
    <button className="btn-primary">+ New Project</button>
                <div className="flex justify-between items-center">
    <button className="btn-primary">+ New Project</button>
                  <div className="flex -space-x-2">
    <button className="btn-primary">+ New Project</button>
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-8 h-8 bg-gray-200 rounded-full"></div>
    <button className="btn-primary">+ New Project</button>
                    ))}
                  </div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
    <button className="btn-primary">+ New Project</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <button className="btn-primary">+ New Project</button>
        <ProjectList projects={filteredProjects} />
                {filteredProjects.map((project) => (
                  <div
    <button className="btn-primary">+ New Project</button>
                    key={project.id}
                    onClick={() => handleProjectClick(project.id)}
                    className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 p-6 cursor-pointer transition-all hover:shadow-md"
                  >
                    {/* Project Header */}
                    <div className="flex justify-between items-start mb-3">
    <button className="btn-primary">+ New Project</button>
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {project.name}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(project.status)}`}>
                        {getStatusIcon(project.status)}
                        {project.status}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mb-4">
    <button className="btn-primary">+ New Project</button>
                      <div className="flex justify-between items-center mb-2">
    <button className="btn-primary">+ New Project</button>
                        <span className="text-sm font-medium text-gray-700">Progress</span>
                        <span className="text-sm text-gray-500">
                          {project.tasksCompleted}/{project.tasksTotal} tasks
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
    <button className="btn-primary">+ New Project</button>
                        <div
    <button className="btn-primary">+ New Project</button>
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${calculateProgress(project.tasksCompleted, project.tasksTotal)}%` }}
                        ></div>
                      </div>
                      <div className="text-right mt-1">
    <button className="btn-primary">+ New Project</button>
                        <span className="text-sm font-medium text-blue-600">
                          {calculateProgress(project.tasksCompleted, project.tasksTotal)}%
                        </span>
                      </div>
                    </div>

                    {/* Team Members and Deadline */}
                    <div className="flex justify-between items-center">
    <button className="btn-primary">+ New Project</button>
                      {/* Team Avatars */}
                      <div className="flex -space-x-2">
    <button className="btn-primary">+ New Project</button>
                        {project.teamMembers.slice(0, 3).map((member, index) => (
                          <img
                            key={member.userId}
                            src={member.avatar}
                            alt={member.userName}
                            className="w-8 h-8 rounded-full border-2 border-white"
                            title={member.userName}
                          />
                        ))}
                        {project.teamMembers.length > 3 && (
                          <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center">
    <button className="btn-primary">+ New Project</button>
                            <span className="text-xs font-medium text-gray-600">
                              +{project.teamMembers.length - 3}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Deadline */}
                      <div className="flex items-center text-sm text-gray-500">
    <button className="btn-primary">+ New Project</button>
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(project.deadline)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* No Results */
              <div className="text-center py-12">
    <button className="btn-primary">+ New Project</button>
                <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
    <button className="btn-primary">+ New Project</button>
                  <BarChart3 className="w-full h-full" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm ? 'No projects found' : 'No projects yet'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm 
                    ? 'Try adjusting your search terms or filters.'
                    : 'Get started by creating your first project.'
                  }
                </p>
                {!searchTerm && (
                  <button
                    onClick={handleNewProject}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 mx-auto transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    Create Project
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  // Project Detail View
  if (!currentProject) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
    <button className="btn-primary">+ New Project</button>
        <div className="text-center py-12">
    <button className="btn-primary">+ New Project</button>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
          <p className="text-gray-600 mb-4">The project you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/projects')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
    <button className="btn-primary">+ New Project</button>
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
        <button onClick={() => navigate('/dashboard')} className="hover:text-gray-700">
          Home
        </button>
        <ArrowRight className="w-4 h-4" />
        <button onClick={() => navigate('/projects')} className="hover:text-gray-700">
          Projects
        </button>
        <ArrowRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{currentProject.name}</span>
      </nav>

      {/* Project Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
    <button className="btn-primary">+ New Project</button>
        <div className="flex justify-between items-start mb-6">
    <button className="btn-primary">+ New Project</button>
          <div className="flex-1">
    <button className="btn-primary">+ New Project</button>
            <div className="flex items-center gap-4 mb-4">
    <button className="btn-primary">+ New Project</button>
              <h1 className="text-3xl font-bold text-gray-900">{currentProject.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(currentProject.status)}`}>
                {getStatusIcon(currentProject.status)}
                {currentProject.status}
              </span>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {currentProject.description}
            </p>
          </div>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
    <button className="btn-primary">+ New Project</button>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
    <button className="btn-primary">+ New Project</button>
            <div className="flex items-center justify-center mb-2">
    <button className="btn-primary">+ New Project</button>
              <Calendar className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-sm text-gray-600">Deadline</div>
    <button className="btn-primary">+ New Project</button>
            <div className="font-semibold text-gray-900">{formatDate(currentProject.deadline)}</div>
    <button className="btn-primary">+ New Project</button>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
    <button className="btn-primary">+ New Project</button>
            <div className="flex items-center justify-center mb-2">
    <button className="btn-primary">+ New Project</button>
              <Clock className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-sm text-gray-600">Created</div>
    <button className="btn-primary">+ New Project</button>
            <div className="font-semibold text-gray-900">{formatDate(currentProject.createdAt)}</div>
    <button className="btn-primary">+ New Project</button>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
    <button className="btn-primary">+ New Project</button>
            <div className="flex items-center justify-center mb-2">
    <button className="btn-primary">+ New Project</button>
              <Users className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-sm text-gray-600">Team Size</div>
    <button className="btn-primary">+ New Project</button>
            <div className="font-semibold text-gray-900">{currentProject.teamMembers.length} members</div>
    <button className="btn-primary">+ New Project</button>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
    <button className="btn-primary">+ New Project</button>
            <div className="flex items-center justify-center mb-2">
    <button className="btn-primary">+ New Project</button>
              <BarChart3 className="w-5 h-5 text-gray-600" />
            </div>
            <div className="text-sm text-gray-600">Progress</div>
    <button className="btn-primary">+ New Project</button>
            <div className="font-semibold text-gray-900">
    <button className="btn-primary">+ New Project</button>
              {calculateProgress(currentProject.tasksCompleted, currentProject.tasksTotal)}%
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
    <button className="btn-primary">+ New Project</button>
          <div className="flex justify-between items-center mb-3">
    <button className="btn-primary">+ New Project</button>
            <h3 className="text-lg font-semibold text-gray-900">Task Progress</h3>
            <span className="text-sm text-gray-600">
              {currentProject.tasksCompleted} of {currentProject.tasksTotal} tasks completed
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
    <button className="btn-primary">+ New Project</button>
            <div
    <button className="btn-primary">+ New Project</button>
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${calculateProgress(currentProject.tasksCompleted, currentProject.tasksTotal)}%` }}
            ></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
    <button className="btn-primary">+ New Project</button>
          <button
            onClick={handleGoToTaskBoard}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition-colors"
          >
            <BarChart3 className="w-5 h-5" />
            Go to Task Board
          </button>

          <button
            onClick={handleEditProject}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit Project
          </button>

          <button
            onClick={handleManageTeam}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Settings className="w-4 h-4" />
            Manage Team
          </button>

          <button
            onClick={handleDeleteProject}
            className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete Project
          </button>
        </div>
      </div>

      {/* Team Members */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
    <button className="btn-primary">+ New Project</button>
        <div className="flex justify-between items-center mb-6">
    <button className="btn-primary">+ New Project</button>
          <h2 className="text-xl font-semibold text-gray-900">Team Members</h2>
          <span className="text-sm text-gray-500">{currentProject.teamMembers.length} members</span>
        </div>

        <div className="space-y-4">
    <button className="btn-primary">+ New Project</button>
          {currentProject.teamMembers.map((member) => (
            <div key={member.userId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
    <button className="btn-primary">+ New Project</button>
              <div className="flex items-center space-x-4">
    <button className="btn-primary">+ New Project</button>
                <img
                  src={member.avatar}
                  alt={member.userName}
                  className="w-12 h-12 rounded-full"
                />
                <div>
    <button className="btn-primary">+ New Project</button>
                  <h3 className="font-medium text-gray-900">{member.userName}</h3>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
              </div>
              <div className="text-right">
    <button className="btn-primary">+ New Project</button>
                <div className="text-sm text-gray-500">Joined</div>
    <button className="btn-primary">+ New Project</button>
                <div className="text-sm font-medium text-gray-900">{formatDate(member.joinedAt)}</div>
    <button className="btn-primary">+ New Project</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;