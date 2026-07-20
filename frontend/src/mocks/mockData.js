if (!project) return [];
    return project.teamMembers.map(memberId => 
      mockUsers.find(user => user.id === memberId)
    ).filter(Boolean);
  }
};

// Export all mock data arrays as default
export default {
  users: mockUsers,
  projects: mockProjects,
  tasks: mockTasks,
  teams: mockTeams,
  notifications: mockNotifications,
  activityEntries: mockActivityEntries,
  helpers: mockDataHelpers
};