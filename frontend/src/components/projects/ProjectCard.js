if (!project) {
    // *** placeholder for project name ***
    <h3>{/* project name */}</h3>
    return null;
  }

  const {
    id,
    name = 'Untitled Project',
    description = '',
    deadline,
    status = 'Active',
    teamMembers = [],
    tasksTotal = 0,
    tasksCompleted = 0,
    createdAt
  } = project;

  const progressPercentage = tasksTotal > 0 ? Math.round((tasksCompleted / tasksTotal) * 100) : 0;
  const truncatedDescription = description.length > 100 ? 
    `${description.substring(0, 100)}...` : description;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'on hold':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const handleCardClick = (e) => {
    e.preventDefault();
    if (onClick) {
      onClick(project);
    } else {
      navigate(`/projects/${id}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(e);
    }
  };

  const formatDeadline = (deadline) => {
    if (!deadline) return 'No deadline';
    try {
      const deadlineDate = new Date(deadline);
      const now = new Date();
      const isOverdue = deadlineDate < now && status?.toLowerCase() !== 'completed';
      
      return (
        <span className={isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}>
          {formatDate(deadline)}
          {isOverdue && ' (Overdue)'}
        </span>
      );
    } catch (error) {
      return 'Invalid date';
    }
  };

  const renderTeamAvatars = () => {
    const maxVisible = 3;
    const visibleMembers = teamMembers.slice(0, maxVisible);
    const remainingCount = Math.max(0, teamMembers.length - maxVisible);

    return (
      <div className="flex items-center space-x-1">
        <div className="flex -space-x-2">
          {visibleMembers.map((member, index) => (
            <div
              key={member.userId || index}
              className="relative"
              title={member.userName || 'Team Member'}
            >
              {member.avatar ? (
                <img
                  src={member.avatar}
                  alt={member.userName || 'Team Member'}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div
                className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-xs font-medium text-gray-700"
                style={{ display: member.avatar ? 'none' : 'flex' }}
              >
                {member.userName ? member.userName.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
          ))}
        </div>
        {remainingCount > 0 && (
          <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
            +{remainingCount}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Open ${name} project details`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate mb-1">
            {name}
          </h3>
          <div className="flex items-center space-x-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(status)}`}
            >
              {status}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {truncatedDescription && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {truncatedDescription}
        </p>
      )}

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-700 font-medium">Progress</span>
          <span className="text-sm text-gray-600">
            {tasksCompleted}/{tasksTotal} tasks
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(progressPercentage)}`}
            style={{ width: `${progressPercentage}%` }}
            aria-label={`${progressPercentage}% complete`}
          />
        </div>
        <div className="text-right mt-1">
          <span className="text-xs text-gray-500">{progressPercentage}% complete</span>
        </div>
      </div>

      {/* Team Members */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700 font-medium">Team</span>
          {teamMembers.length > 0 ? (
            <div className="flex items-center space-x-2">
              {renderTeamAvatars()}
              <span className="text-xs text-gray-500">
                {teamMembers.length} member{teamMembers.length !== 1 ? 's' : ''}
              </span>
            </div>
          ) : (
            <span className="text-xs text-gray-500">No team members</span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-500">
            Deadline: {formatDeadline(deadline)}
          </div>
          {createdAt && (
            <div className="text-gray-400 text-xs">
              Created {formatDate(createdAt)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;