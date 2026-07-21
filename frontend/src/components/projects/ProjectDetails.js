if (id) {
      fetchProject(id);
    }

    return () => {
      clearCurrentProject();
    };
  }, [id, fetchProject, clearCurrentProject]);

  const handleEdit = () => {
    setShowEditModal(true);
  };

  const handleManageTeam = () => {
    setShowTeamModal(true);
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteProject(id);
      navigate('/projects');
    } catch (err) {
      console.error('Failed to delete project:', err);
    } finally {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleGoToTaskBoard = () => {
    navigate(`/projects/${id}/tasks`);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-badge status-active';
      case 'On Hold':
        return 'status-badge status-on-hold';
      case 'Completed':
        return 'status-badge status-completed';
      default:
        return 'status-badge';
    }
  };

  const getProgressPercentage = () => {
    if (!currentProject || currentProject.tasksTotal === 0) return 0;
    return Math.round((currentProject.tasksCompleted / currentProject.tasksTotal) * 100);
  };

  const isProjectOwner = () => {
    return user && currentProject && currentProject.createdBy === user.id;
  };

  const isAdmin = () => {
    return user && (user.role === 'admin' || isProjectOwner());
  };

  if (loading) {
    return (
      <div className="project-details-loading">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="project-details-error">
        <div className="error-content">
          <h2>Error Loading Project</h2>
          <p>{error}</p>
          <Button onClick={() => navigate('/projects')} variant="primary">
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="project-details-not-found">
        <div className="not-found-content">
          <h2>Project Not Found</h2>
          <p>The project you're looking for doesn't exist or you don't have access to it.</p>
          <Button onClick={() => navigate('/projects')} variant="primary">
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  const progressPercentage = getProgressPercentage();
  const timeRemaining = getTimeRemaining(currentProject.deadline);

  return (
    <div className="project-details">
      <div className="project-details-header">
        <div className="breadcrumb">
          <span onClick={() => navigate('/')} className="breadcrumb-link">Home</span>
          <span className="breadcrumb-separator">›</span>
          <span onClick={() => navigate('/projects')} className="breadcrumb-link">Projects</span>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{currentProject.name}</span>
        </div>

        <div className="project-header-content">
          <div className="project-title-section">
            <h1 className="project-title">{currentProject.name}</h1>
            <span className={getStatusBadgeClass(currentProject.status)}>
              {currentProject.status}
            </span>
          </div>

          {isAdmin() && (
            <div className="project-actions">
              <Button onClick={handleEdit} variant="outline" size="small">
                Edit Project
              </Button>
              <Button onClick={handleManageTeam} variant="outline" size="small">
                Manage Team
              </Button>
              <Button 
                onClick={() => setShowDeleteConfirm(true)} 
                variant="danger" 
                size="small"
              >
                Delete Project
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="project-details-content">
        <div className="project-main-info">
          <div className="project-description-section">
            <h3>Description</h3>
            <p className="project-description">{currentProject.description}</p>
          </div>

          <div className="project-progress-section">
            <h3>Progress</h3>
            <div className="progress-info">
              <div className="progress-bar-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <span className="progress-text">
                  {currentProject.tasksCompleted} of {currentProject.tasksTotal} tasks completed ({progressPercentage}%)
                </span>
              </div>
            </div>
          </div>

          <div className="project-task-board-section">
            <Button onClick={handleGoToTaskBoard} variant="primary" size="large">
              Go to Task Board
            </Button>
          </div>
        </div>

        <div className="project-sidebar-info">
          <div className="project-info-card">
            <h3>Project Information</h3>
            <div className="info-item">
              <label>Deadline</label>
              <span>{formatDate(currentProject.deadline)}</span>
              {timeRemaining && (
                <span className={`time-remaining ${timeRemaining.isOverdue ? 'overdue' : ''}`}>
                  {timeRemaining.isOverdue ? 'Overdue by' : 'Time remaining:'} {timeRemaining.text}
                </span>
              )}
            </div>
            <div className="info-item">
              <label>Created</label>
              <span>{formatDate(currentProject.createdAt)}</span>
            </div>
            <div className="info-item">
              <label>Created by</label>
              <span>{currentProject.createdByName || 'Unknown'}</span>
            </div>
          </div>

          <div className="project-team-card">
            <h3>Team Members ({currentProject.teamMembers?.length || 0})</h3>
            {currentProject.teamMembers && currentProject.teamMembers.length > 0 ? (
              <div className="team-members-list">
                {currentProject.teamMembers.map((member) => (
                  <div key={member.userId} className="team-member-item">
                    <div className="member-avatar">
                      {member.avatar ? (
                        <img src={member.avatar} alt={member.userName} />
                      ) : (
                        <div className="avatar-placeholder">
                          {member.userName.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="member-info">
                      <div className="member-name">{member.userName}</div>
                      <div className="member-role">{member.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-team-members">No team members assigned</p>
            )}
            {isAdmin() && (
              <Button 
                onClick={handleManageTeam} 
                variant="outline" 
                size="small" 
                className="manage-team-btn"
              >
                Manage Team
              </Button>
            )}
          </div>
        </div>
      </div>

      {showEditModal && (
        <Modal
          title="Edit Project"
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
        >
          <ProjectForm
            project={currentProject}
            onClose={() => setShowEditModal(false)}
            mode="edit"
          />
        </Modal>
      )}

      {showTeamModal && (
        <TeamManageModal
          project={currentProject}
          isOpen={showTeamModal}
          onClose={() => setShowTeamModal(false)}
        />
      )}

      {showDeleteConfirm && (
        <Modal
          title="Delete Project"
          isOpen={showDeleteConfirm}
          onClose={() => setShowDeleteConfirm(false)}
        >
          <div className="delete-confirm-content">
            <p>Are you sure you want to delete this project? This action cannot be undone.</p>
            <p><strong>Project:</strong> {currentProject.name}</p>
            <div className="delete-confirm-actions">
              <Button 
                onClick={() => setShowDeleteConfirm(false)}
                variant="outline"
                disabled={deleting}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleDelete}
                variant="danger"
                loading={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Project'}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

    // *** placeholder for full description ***
    <p>{/* full description */}</p>
export default ProjectDetails;