import React from 'react';

const ActivityLog = ({ userActivity }) => {
  if (!userActivity || userActivity.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-500">No activity to display.</p>
      </div>
    );
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="activity-log bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-medium">Recent Activity</h3>
        <p className="text-gray-600 text-sm">Your actions across projects and tasks</p>
      </div>

      <div className="divide-y divide-gray-200">
        {userActivity.map((activity) => (
          <div key={activity.id} className="p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-medium">
                    {activity.action.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  {activity.action}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {activity.description}
                </p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-400">
                  {activity.projectName && (
                    <span>Project: {activity.projectName}</span>
                  )}
                  {activity.taskName && (
                    <span>Task: {activity.taskName}</span>
                  )}
                  <span>{formatTimestamp(activity.timestamp)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityLog;
