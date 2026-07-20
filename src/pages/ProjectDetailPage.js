if (!foundProject) {
          setError('Project not found');
          return;
        }
        
        setProject(foundProject);
      } catch (err) {
        setError('Failed to load project details');
        console.error('Error fetching project:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProject();
    }
  }, [id]);

  const handleDeleteProject = async () => {
    try {
      setDeleting(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate back to projects list
      navigate('/projects');
    } catch (err) {
      setError('Failed to delete project');
      console.error('Error deleting project:', err);
    } finally {
      setDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const handleEditProject = (updatedProject) => {
    setProject(updatedProject);
    setShowEditModal(false);
  };

  const handleTeamUpdate = (updatedTeamMembers) => {
    setProject(prev => ({
      ...prev,
      teamMembers: updatedTeamMembers
    }));
    setShowTeamModal(false);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'On Hold':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateProgress = () => {
    if (!project || project.tasksTotal === 0) return 0;
    return Math.round((project.tasksCompleted / project.tasksTotal) * 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h2>
          <Link 
            to="/projects" 
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const progress = calculateProgress();
  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-4">
            <li>
              <Link to="/" className="text-gray-400 hover:text-gray-500">
                Home
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <svg className="flex-shrink-0 h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <Link to="/projects" className="ml-4 text-gray-400 hover:text-gray-500">
                  Projects
                </Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <svg className="flex-shrink-0 h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <span className="ml-4 text-sm font-medium text-gray-500">
                  {project.name}
                </span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate('/projects')}
                  className="flex items-center text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeftIcon className="h-5 w-5 mr-2" />
                  Back to Projects
                </button>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(project.status)}`}>
                  {project.status}
                </span>
                {isAdmin && (
                  <>
                    <button
                      onClick={() => setShowEditModal(true)}
                      className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <PencilIcon className="h-4 w-4 mr-2" />
                      Edit Project
                    </button>
                    <button
                      onClick={() => setShowTeamModal(true)}
                      className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <UserPlusIcon className="h-4 w-4 mr-2" />
                      Manage Team
                    </button>
                    <button
                      onClick={() => setShowDeleteDialog(true)}
                      className="inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <TrashIcon className="h-4 w-4 mr-2" />
                      Delete Project
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="px-6 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {project.name}
                </h1>
                
                <div className="prose max-w-none mb-8">
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Progress Section */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-medium text-gray-900">Progress</h3>
                    <span className="text-sm text-gray-600">
                      {project.tasksCompleted} of {project.tasksTotal} tasks completed
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <div className="mt-1 text-right">
                    <span className="text-sm font-medium text-indigo-600">
                      {progress}%
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mb-8">
                  <Link
                    to={`/projects/${project.id}/tasks`}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    <ChartBarIcon className="h-5 w-5 mr-2" />
                    Go to Task Board
                  </Link>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6">
                  {/* Project Info */}
                  <div className="mb-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Project Information</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center text-sm">
                        <CalendarIcon className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <span className="font-medium text-gray-900">Deadline:</span>
                          <span className="ml-2 text-gray-600">
                            {formatDate(project.deadline)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <CalendarIcon className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <span className="font-medium text-gray-900">Created:</span>
                          <span className="ml-2 text-gray-600">
                            {formatDate(project.createdAt)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm">
                        <UserGroupIcon className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <span className="font-medium text-gray-900">Created by:</span>
                          <span className="ml-2 text-gray-600">
                            {project.createdBy}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Team Members */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Team Members</h3>
                      <span className="text-sm text-gray-600">
                        {project.teamMembers.length} members
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      {project.teamMembers.map((member) => (
                        <div key={member.userId} className="flex items-center">
                          <img
                            src={member.avatar}
                            alt={member.userName}
                            className="h-8 w-8 rounded-full"
                          />
                          <div className="ml-3 flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {member.userName}
                            </p>
                            <p className="text-xs text-gray-500">
                              {member.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals and Dialogs */}
      {showDeleteDialog && (
        <ConfirmDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={handleDeleteProject}
          title="Delete Project"
          message="Are you sure you want to delete this project? This action cannot be undone."
          confirmText="Delete"
          confirmButtonClass="bg-red-600 hover:bg-red-700"
          loading={deleting}
        />
      )}

      {showEditModal && (
        <ProjectEditModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          project={project}
          onSave={handleEditProject}
        />
      )}

      {showTeamModal && (
        <TeamManageModal
          isOpen={showTeamModal}
          onClose={() => setShowTeamModal(false)}
          project={project}
          onUpdate={handleTeamUpdate}
        />
      )}
    </div>
  );
};

export default ProjectDetailPage;