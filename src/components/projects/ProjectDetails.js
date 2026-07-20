if (id) {
      fetchProject(id);
      fetchUsers();
    }
  }, [id, fetchProject, fetchUsers]);

  const handleEditProject = async (projectData) => {
    try {
      setActionLoading(true);
      await updateProject(id, projectData);
      setIsEditModalOpen(false);
    } catch (err) {
      console.error('Failed to update project:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteProject = async () => {
    try {
      setActionLoading(true);
      await deleteProject(id);
      navigate('/projects');
    } catch (err) {
      console.error('Failed to delete project:', err);
      setActionLoading(false);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!selectedUserId || !memberRole) return;

    try {
      setActionLoading(true);
      await addProjectMember(id, selectedUserId, memberRole);
      setSelectedUserId('');
      setMemberRole('member');
    } catch (err) {
      console.error('Failed to add member:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemoveMember = async (userId) => {
    try {
      setActionLoading(true);
      await removeProjectMember(id, userId);
    } catch (err) {
      console.error('Failed to remove member:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case PROJECT_STATUS.ACTIVE:
        return 'bg-green-100 text-green-800';
      case PROJECT_STATUS.ON_HOLD:
        return 'bg-yellow-100 text-yellow-800';
      case PROJECT_STATUS.COMPLETED:
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressPercentage = () => {
    if (!currentProject || currentProject.tasksTotal === 0) return 0;
    return Math.round((currentProject.tasksCompleted / currentProject.tasksTotal) * 100);
  };

  const isProjectAdmin = () => {
    return currentProject && (
      currentProject.createdBy === user?.id ||
      currentProject.teamMembers?.some(member => 
        member.userId === user?.id && ['admin', 'manager'].includes(member.role)
      )
    );
  };

  const availableUsers = users?.filter(u => 
    !currentProject?.teamMembers?.some(member => member.userId === u.id)
  ) || [];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Project</h3>
        <p className="text-red-600">{error}</p>
        <Button 
          onClick={() => navigate('/projects')} 
          variant="outline" 
          className="mt-4"
        >
          Back to Projects
        </Button>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-800 mb-2">Project Not Found</h3>
        <p className="text-gray-600">The requested project could not be found.</p>
        <Button 
          onClick={() => navigate('/projects')} 
          variant="outline" 
          className="mt-4"
        >
          Back to Projects
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6">
        <span 
          onClick={() => navigate('/')} 
          className="cursor-pointer hover:text-blue-600"
        >
          Home
        </span>
        <span className="mx-2">›</span>
        <span 
          onClick={() => navigate('/projects')} 
          className="cursor-pointer hover:text-blue-600"
        >
          Projects
        </span>
        <span className="mx-2">›</span>
        <span className="text-gray-900 font-medium">{currentProject.name}</span>
      </nav>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{currentProject.name}</h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeClass(currentProject.status)}`}>
                {currentProject.status}
              </span>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">{currentProject.description}</p>
          </div>
          
          {isProjectAdmin() && (
            <div className="flex gap-2 ml-6">
              <Button 
                onClick={() => setIsEditModalOpen(true)}
                variant="outline"
                size="sm"
              >
                Edit Project
              </Button>
              <Button 
                onClick={() => setIsTeamModalOpen(true)}
                variant="outline"
                size="sm"
              >
                Manage Team
              </Button>
              <Button 
                onClick={() => setIsDeleteConfirmOpen(true)}
                variant="danger"
                size="sm"
              >
                Delete Project
              </Button>
            </div>
          )}
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Created</div>
            <div className="font-semibold">{formatDate(currentProject.createdAt)}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Deadline</div>
            <div className="font-semibold">{formatDate(currentProject.deadline)}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Team Size</div>
            <div className="font-semibold">{currentProject.teamMembers?.length || 0} members</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Progress</div>
            <div className="font-semibold">{getProgressPercentage()}% complete</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Task Progress</span>
            <span>{currentProject.tasksCompleted} of {currentProject.tasksTotal} tasks completed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Action Button */}
        <Button 
          onClick={() => navigate(`/projects/${id}/tasks`)}
          size="lg"
          className="w-full md:w-auto"
        >
          Go to Task Board
        </Button>
      </div>

      {/* Team Members */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Team Members</h2>
        
        {currentProject.teamMembers && currentProject.teamMembers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentProject.teamMembers.map((member) => (
              <div key={member.userId} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  {member.userName?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{member.userName}</div>
                  <div className="text-sm text-gray-600 capitalize">{member.role}</div>
                  <div className="text-xs text-gray-500">Joined {formatDate(member.joinedAt)}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No team members assigned to this project yet.</p>
        )}
      </div>

      {/* Edit Project Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Project"
      >
        <ProjectForm 
          project={currentProject}
          onSubmit={handleEditProject}
          onCancel={() => setIsEditModalOpen(false)}
          loading={actionLoading}
        />
      </Modal>

      {/* Team Management Modal */}
      <Modal 
        isOpen={isTeamModalOpen} 
        onClose={() => setIsTeamModalOpen(false)}
        title="Manage Team"
        size="large"
      >
        <div className="space-y-6">
          {/* Add Member Form */}
          {availableUsers.length > 0 && (
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Team Member</h3>
              <form onSubmit={handleAddMember} className="flex gap-3">
                <select 
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a user...</option>
                  {availableUsers.map(user => (
                    <option key={user.id} value={user.id}>{user.name}</option>
                  ))}
                </select>
                <select 
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="member">Member</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
                <Button type="submit" disabled={actionLoading || !selectedUserId}>
                  Add
                </Button>
              </form>
            </div>
          )}

          {/* Current Members */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Current Members</h3>
            {currentProject.teamMembers && currentProject.teamMembers.length > 0 ? (
              <div className="space-y-3">
                {currentProject.teamMembers.map((member) => (
                  <div key={member.userId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3 text-sm">
                        {member.userName?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{member.userName}</div>
                        <div className="text-sm text-gray-600 capitalize">{member.role}</div>
                      </div>
                    </div>
                    {member.userId !== currentProject.createdBy && (
                      <Button 
                        variant="danger" 
                        size="sm"
                        onClick={() => handleRemoveMember(member.userId)}
                        disabled={actionLoading}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No team members assigned.</p>
            )}
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        isOpen={isDeleteConfirmOpen} 
        onClose={() => setIsDeleteConfirmOpen(false)}
        title="Delete Project"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete "{currentProject.name}"? This action cannot be undone 
            and will permanently remove all associated tasks and data.
          </p>
          <div className="flex gap-3 justify-end">
            <Button 
              variant="outline" 
              onClick={() => setIsDeleteConfirmOpen(false)}
              disabled={actionLoading}
            >
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={handleDeleteProject}
              disabled={actionLoading}
            >
              {actionLoading ? 'Deleting...' : 'Delete Project'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProjectDetails;