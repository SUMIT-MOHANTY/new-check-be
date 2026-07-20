if (!project) {
    return null;
  }

  const handleCardClick = (e) => {
    // Prevent navigation when clicking on action buttons
    if (e.target.closest('.project-card-actions')) {
      return;
    }
    navigate(`/projects/${project.id}`);
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(project);
    }
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (onDelete && window.confirm('Are you sure you want to delete this project?')) {
      onDelete(project.id);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case PROJECT_STATUS.ACTIVE:
        return 'project-status-badge project-status-active';
      case PROJECT_STATUS.ON_HOLD:
        return 'project-status-badge project-status-on-hold';
      case PROJECT_STATUS.COMPLETED:
        return 'project-status-badge project-status-completed';
      default:
        return 'project-status-badge';
    }
  };

  const getProgressPercentage = () => {
    if (!project.tasksTotal || project.tasksTotal === 0) {
      return 0;
    }
    return Math.round((project.tasksCompleted / project.tasksTotal) * 100);
  };

  const truncateDescription = (description, maxLength = 100) => {
    if (!description) return '';
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength) + '...';
  };

  const renderTeamAvatars = () => {
    const teamMembers = project.teamMembers || [];
    const maxVisible = 3;
    const visibleMembers = teamMembers.slice(0, maxVisible);
    const remainingCount = teamMembers.length - maxVisible;

    return (
      <div className="project-team-avatars">
        {visibleMembers.map((member) => (
          <div
            key={member.userId}
            className="project-avatar"
            title={member.userName}
          >
            {member.avatar ? (
              <img
                src={member.avatar}
                alt={member.userName}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div
              className="project-avatar-fallback"
              style={{ display: member.avatar ? 'none' : 'flex' }}
            >
              {member.userName ? member.userName.charAt(0).toUpperCase() : '?'}
            </div>
          </div>
        ))}
        {remainingCount > 0 && (
          <div className="project-avatar project-avatar-more">
            +{remainingCount}
          </div>
        )}
      </div>
    );
  };

  const isOverdue = () => {
    if (!project.deadline) return false;
    return new Date(project.deadline) < new Date() && project.status !== PROJECT_STATUS.COMPLETED;
  };

  return (
    <div
      className={`project-card ${isOverdue() ? 'project-card-overdue' : ''}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick(e);
        }
      }}
    >
      <div className="project-card-header">
        <div className="project-card-title-section">
          <h3 className="project-card-title">{project.name}</h3>
          <span className={getStatusBadgeClass(project.status)}>
            {project.status}
          </span>
        </div>
        {isAdmin && (
          <div className="project-card-actions">
            <button
              className="project-action-btn project-edit-btn"
              onClick={handleEditClick}
              title="Edit project"
              aria-label="Edit project"
            >
              ✏️
            </button>
            <button
              className="project-action-btn project-delete-btn"
              onClick={handleDeleteClick}
              title="Delete project"
              aria-label="Delete project"
            >
              🗑️
            </button>
          </div>
        )}
      </div>

      <div className="project-card-description">
        {truncateDescription(project.description)}
      </div>

      <div className="project-card-progress">
        <div className="project-progress-info">
          <span className="project-progress-text">
            Progress: {project.tasksCompleted || 0}/{project.tasksTotal || 0} tasks
          </span>
          <span className="project-progress-percentage">
            {getProgressPercentage()}%
          </span>
        </div>
        <div className="project-progress-bar">
          <div
            className="project-progress-fill"
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      </div>

      <div className="project-card-team">
        <div className="project-team-label">Team:</div>
        {renderTeamAvatars()}
      </div>

      <div className="project-card-footer">
        <div className="project-deadline">
          {project.deadline ? (
            <span className={isOverdue() ? 'project-deadline-overdue' : ''}>
              Due: {formatDate(project.deadline)}
            </span>
          ) : (
            <span className="project-deadline-none">No deadline set</span>
          )}
        </div>
        <div className="project-created">
          Created: {formatDate(project.createdAt)}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;