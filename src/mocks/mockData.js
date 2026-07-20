/**
 * Mock data store for development and testing
 * Contains realistic sample data for all application entities
 */

// User profiles and authentication data
export const users = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Project Manager',
    joinDate: '2023-01-15',
    avatar: '/avatars/sarah-johnson.jpg',
    projectsCount: 8,
    tasksCompleted: 47,
    lastLogin: '2024-01-15T14:30:00Z',
    isActive: true
  },
  {
    id: 2,
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@company.com',
    role: 'Senior Developer',
    joinDate: '2022-08-20',
    avatar: '/avatars/michael-chen.jpg',
    projectsCount: 12,
    tasksCompleted: 89,
    lastLogin: '2024-01-15T16:45:00Z',
    isActive: true
  },
  {
    id: 3,
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@company.com',
    role: 'UX Designer',
    joinDate: '2023-03-10',
    avatar: '/avatars/emily-rodriguez.jpg',
    projectsCount: 6,
    tasksCompleted: 34,
    lastLogin: '2024-01-15T12:15:00Z',
    isActive: true
  },
  {
    id: 4,
    firstName: 'David',
    lastName: 'Park',
    email: 'david.park@company.com',
    role: 'Developer',
    joinDate: '2023-06-05',
    avatar: '/avatars/david-park.jpg',
    projectsCount: 4,
    tasksCompleted: 28,
    lastLogin: '2024-01-15T10:20:00Z',
    isActive: true
  },
  {
    id: 5,
    firstName: 'Lisa',
    lastName: 'Thompson',
    email: 'lisa.thompson@company.com',
    role: 'QA Engineer',
    joinDate: '2022-11-12',
    avatar: '/avatars/lisa-thompson.jpg',
    projectsCount: 7,
    tasksCompleted: 52,
    lastLogin: '2024-01-15T13:00:00Z',
    isActive: true
  }
];

// Teams and organizational data
export const teams = [
  {
    id: 1,
    name: 'Frontend Development',
    description: 'Responsible for user interface development and user experience',
    memberCount: 8,
    projectCount: 5,
    leadId: 2,
    createdAt: '2023-01-10',
    isActive: true,
    members: [1, 2, 3, 4]
  },
  {
    id: 2,
    name: 'Backend Development',
    description: 'Server-side development and API management',
    memberCount: 6,
    projectCount: 7,
    leadId: 1,
    createdAt: '2023-01-10',
    isActive: true,
    members: [2, 5]
  },
  {
    id: 3,
    name: 'Quality Assurance',
    description: 'Testing and quality control processes',
    memberCount: 4,
    projectCount: 9,
    leadId: 5,
    createdAt: '2023-02-15',
    isActive: true,
    members: [5, 1]
  },
  {
    id: 4,
    name: 'Design Team',
    description: 'User experience and visual design',
    memberCount: 5,
    projectCount: 6,
    leadId: 3,
    createdAt: '2023-01-20',
    isActive: true,
    members: [3, 1]
  }
];

// Projects data
export const projects = [
  {
    id: 1,
    name: 'E-Commerce Platform Redesign',
    description: 'Complete overhaul of the customer-facing e-commerce website with modern UI/UX and improved performance',
    status: 'In Progress',
    priority: 'High',
    startDate: '2023-11-01',
    endDate: '2024-03-15',
    progress: 68,
    teamId: 1,
    managerId: 1,
    memberCount: 6,
    taskCount: 24,
    completedTasks: 16,
    budget: 125000,
    tags: ['frontend', 'ui/ux', 'performance']
  },
  {
    id: 2,
    name: 'Mobile API Integration',
    description: 'Develop and integrate RESTful APIs for the new mobile application',
    status: 'Planning',
    priority: 'Medium',
    startDate: '2024-01-20',
    endDate: '2024-04-30',
    progress: 15,
    teamId: 2,
    managerId: 2,
    memberCount: 4,
    taskCount: 18,
    completedTasks: 3,
    budget: 85000,
    tags: ['backend', 'api', 'mobile']
  },
  {
    id: 3,
    name: 'Security Audit Implementation',
    description: 'Implement security improvements and compliance measures based on recent audit findings',
    status: 'In Progress',
    priority: 'Critical',
    startDate: '2023-12-01',
    endDate: '2024-02-28',
    progress: 45,
    teamId: 2,
    managerId: 1,
    memberCount: 5,
    taskCount: 12,
    completedTasks: 5,
    budget: 95000,
    tags: ['security', 'compliance', 'backend']
  },
  {
    id: 4,
    name: 'Customer Analytics Dashboard',
    description: 'Build comprehensive analytics dashboard for customer behavior insights',
    status: 'Completed',
    priority: 'Medium',
    startDate: '2023-08-15',
    endDate: '2023-12-20',
    progress: 100,
    teamId: 1,
    managerId: 3,
    memberCount: 7,
    taskCount: 20,
    completedTasks: 20,
    budget: 110000,
    tags: ['analytics', 'dashboard', 'frontend']
  },
  {
    id: 5,
    name: 'Performance Optimization',
    description: 'Optimize application performance and reduce load times across all platforms',
    status: 'In Progress',
    priority: 'High',
    startDate: '2024-01-08',
    endDate: '2024-03-22',
    progress: 30,
    teamId: 2,
    managerId: 2,
    memberCount: 3,
    taskCount: 15,
    completedTasks: 4,
    budget: 65000,
    tags: ['performance', 'optimization', 'full-stack']
  }
];

// Tasks data
export const tasks = [
  {
    id: 1,
    title: 'Design new checkout flow wireframes',
    description: 'Create detailed wireframes for the improved checkout process including mobile responsiveness',
    status: 'In Progress',
    priority: 'High',
    projectId: 1,
    assigneeId: 3,
    createdById: 1,
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-14T15:30:00Z',
    dueDate: '2024-01-18T17:00:00Z',
    estimatedHours: 16,
    actualHours: 12,
    tags: ['design', 'wireframes', 'checkout']
  },
  {
    id: 2,
    title: 'Implement user authentication API',
    description: 'Build secure authentication endpoints with JWT token management and password reset functionality',
    status: 'Completed',
    priority: 'Critical',
    projectId: 2,
    assigneeId: 2,
    createdById: 1,
    createdAt: '2024-01-05T14:20:00Z',
    updatedAt: '2024-01-12T11:45:00Z',
    dueDate: '2024-01-15T18:00:00Z',
    estimatedHours: 24,
    actualHours: 28,
    tags: ['backend', 'authentication', 'api']
  },
  {
    id: 3,
    title: 'Set up automated testing pipeline',
    description: 'Configure CI/CD pipeline with automated unit and integration tests',
    status: 'Todo',
    priority: 'Medium',
    projectId: 3,
    assigneeId: 5,
    createdById: 2,
    createdAt: '2024-01-12T10:15:00Z',
    updatedAt: '2024-01-12T10:15:00Z',
    dueDate: '2024-01-25T16:00:00Z',
    estimatedHours: 20,
    actualHours: 0,
    tags: ['testing', 'automation', 'ci/cd']
  },
  {
    id: 4,
    title: 'Optimize database queries',
    description: 'Identify and optimize slow database queries to improve application performance',
    status: 'In Progress',
    priority: 'High',
    projectId: 5,
    assigneeId: 2,
    createdById: 1,
    createdAt: '2024-01-08T13:30:00Z',
    updatedAt: '2024-01-15T09:20:00Z',
    dueDate: '2024-01-22T17:00:00Z',
    estimatedHours: 18,
    actualHours: 8,
    tags: ['database', 'optimization', 'performance']
  },
  {
    id: 5,
    title: 'Create responsive navigation component',
    description: 'Build reusable navigation component that works across desktop and mobile devices',
    status: 'In Progress',
    priority: 'Medium',
    projectId: 1,
    assigneeId: 4,
    createdById: 1,
    createdAt: '2024-01-11T16:00:00Z',
    updatedAt: '2024-01-15T14:10:00Z',
    dueDate: '2024-01-20T18:00:00Z',
    estimatedHours: 12,
    actualHours: 6,
    tags: ['frontend', 'component', 'responsive']
  },
  {
    id: 6,
    title: 'Security vulnerability assessment',
    description: 'Conduct thorough security assessment of all API endpoints and implement fixes',
    status: 'Todo',
    priority: 'Critical',
    projectId: 3,
    assigneeId: 2,
    createdById: 1,
    createdAt: '2024-01-13T11:45:00Z',
    updatedAt: '2024-01-13T11:45:00Z',
    dueDate: '2024-01-30T17:00:00Z',
    estimatedHours: 32,
    actualHours: 0,
    tags: ['security', 'assessment', 'api']
  }
];

// Notifications data
export const notifications = [
  {
    id: 1,
    type: 'task_assigned',
    title: 'New task assigned',
    message: 'You have been assigned to "Design new checkout flow wireframes"',
    userId: 3,
    isRead: false,
    createdAt: '2024-01-15T14:30:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 1
  },
  {
    id: 2,
    type: 'task_completed',
    title: 'Task completed',
    message: 'Michael Chen completed "Implement user authentication API"',
    userId: 1,
    isRead: true,
    createdAt: '2024-01-12T11:45:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 2
  },
  {
    id: 3,
    type: 'project_update',
    title: 'Project milestone reached',
    message: 'E-Commerce Platform Redesign has reached 68% completion',
    userId: 1,
    isRead: false,
    createdAt: '2024-01-14T16:20:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 1
  },
  {
    id: 4,
    type: 'deadline_reminder',
    title: 'Upcoming deadline',
    message: 'Task "Design new checkout flow wireframes" is due in 2 days',
    userId: 3,
    isRead: false,
    createdAt: '2024-01-16T09:00:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 1
  },
  {
    id: 5,
    type: 'team_invitation',
    title: 'Team invitation',
    message: 'You have been invited to join the Frontend Development team',
    userId: 4,
    isRead: true,
    createdAt: '2024-01-10T13:15:00Z',
    relatedEntityType: 'team',
    relatedEntityId: 1
  }
];

// User activity logs
export const userActivities = [
  {
    id: 1,
    userId: 1,
    action: 'created_task',
    description: 'Created task "Design new checkout flow wireframes"',
    timestamp: '2024-01-10T09:00:00Z',
    projectName: 'E-Commerce Platform Redesign',
    taskName: 'Design new checkout flow wireframes',
    entityType: 'task',
    entityId: 1
  },
  {
    id: 2,
    userId: 2,
    action: 'completed_task',
    description: 'Completed task "Implement user authentication API"',
    timestamp: '2024-01-12T11:45:00Z',
    projectName: 'Mobile API Integration',
    taskName: 'Implement user authentication API',
    entityType: 'task',
    entityId: 2
  },
  {
    id: 3,
    userId: 3,
    action: 'updated_task',
    description: 'Updated progress on "Design new checkout flow wireframes"',
    timestamp: '2024-01-14T15:30:00Z',
    projectName: 'E-Commerce Platform Redesign',
    taskName: 'Design new checkout flow wireframes',
    entityType: 'task',
    entityId: 1
  },
  {
    id: 4,
    userId: 1,
    action: 'created_project',
    description: 'Created project "Performance Optimization"',
    timestamp: '2024-01-08T10:20:00Z',
    projectName: 'Performance Optimization',
    taskName: null,
    entityType: 'project',
    entityId: 5
  },
  {
    id: 5,
    userId: 4,
    action: 'commented_task',
    description: 'Added comment to "Create responsive navigation component"',
    timestamp: '2024-01-15T14:10:00Z',
    projectName: 'E-Commerce Platform Redesign',
    taskName: 'Create responsive navigation component',
    entityType: 'task',
    entityId: 5
  },
  {
    id: 6,
    userId: 5,
    action: 'joined_team',
    description: 'Joined team "Quality Assurance"',
    timestamp: '2024-01-15T12:00:00Z',
    projectName: null,
    taskName: null,
    entityType: 'team',
    entityId: 3
  },
  {
    id: 7,
    userId: 2,
    action: 'updated_project',
    description: 'Updated project status for "Security Audit Implementation"',
    timestamp: '2024-01-13T16:45:00Z',
    projectName: 'Security Audit Implementation',
    taskName: null,
    entityType: 'project',
    entityId: 3
  },
  {
    id: 8,
    userId: 3,
    action: 'uploaded_file',
    description: 'Uploaded wireframe mockups for checkout flow',
    timestamp: '2024-01-15T11:30:00Z',
    projectName: 'E-Commerce Platform Redesign',
    taskName: 'Design new checkout flow wireframes',
    entityType: 'task',
    entityId: 1
  },
  {
    id: 9,
    userId: 1,
    action: 'assigned_task',
    description: 'Assigned "Security vulnerability assessment" to Michael Chen',
    timestamp: '2024-01-13T11:45:00Z',
    projectName: 'Security Audit Implementation',
    taskName: 'Security vulnerability assessment',
    entityType: 'task',
    entityId: 6
  },
  {
    id: 10,
    userId: 4,
    action: 'started_task',
    description: 'Started working on "Create responsive navigation component"',
    timestamp: '2024-01-11T16:00:00Z',
    projectName: 'E-Commerce Platform Redesign',
    taskName: 'Create responsive navigation component',
    entityType: 'task',
    entityId: 5
  }
];

// Notification settings for users
export const notificationSettings = [
  {
    userId: 1,
    emailTaskAssigned: true,
    emailStatusUpdates: true,
    emailProjectUpdates: true,
    emailDeadlineReminders: true,
    inAppNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
    instantMessages: true
  },
  {
    userId: 2,
    emailTaskAssigned: true,
    emailStatusUpdates: false,
    emailProjectUpdates: true,
    emailDeadlineReminders: true,
    inAppNotifications: true,
    pushNotifications: true,
    weeklyDigest: false,
    instantMessages: true
  },
  {
    userId: 3,
    emailTaskAssigned: true,
    emailStatusUpdates: true,
    emailProjectUpdates: false,
    emailDeadlineReminders: true,
    inAppNotifications: true,
    pushNotifications: true,
    weeklyDigest: true,
    instantMessages: false
  },
  {
    userId: 4,
    emailTaskAssigned: true,
    emailStatusUpdates: true,
    emailProjectUpdates: true,
    emailDeadlineReminders: false,
    inAppNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
    instantMessages: true
  },
  {
    userId: 5,
    emailTaskAssigned: false,
    emailStatusUpdates: true,
    emailProjectUpdates: true,
    emailDeadlineReminders: true,
    inAppNotifications: true,
    pushNotifications: true,
    weeklyDigest: false,
    instantMessages: true
  }
];

// Dashboard statistics and metrics
export const dashboardStats = {
  totalProjects: 5,
  activeProjects: 4,
  completedProjects: 1,
  totalTasks: 24,
  completedTasks: 8,
  inProgressTasks: 12,
  todoTasks: 4,
  totalTeamMembers: 15,
  activeTeamMembers: 15,
  upcomingDeadlines: 3,
  overdueTasks: 1,
  recentActivity: userActivities.slice(0, 5)
};

// Project status options
export const projectStatuses = [
  { value: 'Planning', label: 'Planning', color: 'blue' },
  { value: 'In Progress', label: 'In Progress', color: 'yellow' },
  { value: 'On Hold', label: 'On Hold', color: 'orange' },
  { value: 'Completed', label: 'Completed', color: 'green' },
  { value: 'Cancelled', label: 'Cancelled', color: 'red' }
];

// Task status options
export const taskStatuses = [
  { value: 'Todo', label: 'To Do', color: 'gray' },
  { value: 'In Progress', label: 'In Progress', color: 'blue' },
  { value: 'Review', label: 'In Review', color: 'purple' },
  { value: 'Completed', label: 'Completed', color: 'green' },
  { value: 'Blocked', label: 'Blocked', color: 'red' }
];

// Priority levels
export const priorityLevels = [
  { value: 'Low', label: 'Low', color: 'green' },
  { value: 'Medium', label: 'Medium', color: 'yellow' },
  { value: 'High', label: 'High', color: 'orange' },
  { value: 'Critical', label: 'Critical', color: 'red' }
];

// User roles
export const userRoles = [
  'Admin',
  'Project Manager',
  'Senior Developer',
  'Developer',
  'UX Designer',
  'QA Engineer',
  'Business Analyst'
];

// Utility functions for mock data
export const getMockUser = (id) => users.find(user => user.id === id);
export const getMockProject = (id) => projects.find(project => project.id === id);
export const getMockTask = (id) => tasks.find(task => task.id === id);
export const getMockTeam = (id) => teams.find(team => team.id === id);
export const getUserActivities = (userId) => userActivities.filter(activity => activity.userId === userId);
export const getUserNotifications = (userId) => notifications.filter(notification => notification.userId === userId);
export const getProjectTasks = (projectId) => tasks.filter(task => task.projectId === projectId);
export const getTeamProjects = (teamId) => projects.filter(project => project.teamId === teamId);