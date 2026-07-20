// Mock data for all entities in the TaskFlow application
// This file provides realistic test data for development and testing

// User entity mock data
export const mockUsers = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@company.com',
    role: 'Admin',
    createdAt: '2024-01-15T09:00:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-20T14:30:00Z'
  },
  {
    id: 2,
    firstName: 'Mike',
    lastName: 'Rodriguez',
    email: 'mike.r@company.com',
    role: 'Team Member',
    createdAt: '2024-01-16T10:15:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-20T11:45:00Z'
  },
  {
    id: 3,
    firstName: 'Emma',
    lastName: 'Johnson',
    email: 'emma.johnson@company.com',
    role: 'Team Member',
    createdAt: '2024-01-17T11:30:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-19T16:20:00Z'
  },
  {
    id: 4,
    firstName: 'David',
    lastName: 'Park',
    email: 'david.park@company.com',
    role: 'Admin',
    createdAt: '2024-01-18T08:45:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-20T09:15:00Z'
  },
  {
    id: 5,
    firstName: 'Lisa',
    lastName: 'Thompson',
    email: 'lisa.thompson@company.com',
    role: 'Team Member',
    createdAt: '2024-01-19T13:20:00Z',
    isActive: false,
    avatar: null,
    lastLoginAt: '2024-01-18T17:30:00Z'
  },
  {
    id: 6,
    firstName: 'Alex',
    lastName: 'Kim',
    email: 'alex.kim@company.com',
    role: 'Team Member',
    createdAt: '2024-01-20T07:00:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-20T12:00:00Z'
  },
  {
    id: 7,
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@company.com',
    role: 'Team Member',
    createdAt: '2024-01-21T09:30:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-20T15:45:00Z'
  },
  {
    id: 8,
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    role: 'Admin',
    createdAt: '2024-01-22T14:15:00Z',
    isActive: true,
    avatar: null,
    lastLoginAt: '2024-01-20T10:30:00Z'
  }
];

// Team entity mock data
export const mockTeams = [
  {
    id: 1,
    name: 'Frontend Development',
    description: 'Responsible for user interface and experience development',
    createdAt: '2024-01-10T09:00:00Z',
    memberCount: 4,
    leaderId: 1,
    isActive: true
  },
  {
    id: 2,
    name: 'Backend Engineering',
    description: 'API development and server-side architecture',
    createdAt: '2024-01-11T10:30:00Z',
    memberCount: 3,
    leaderId: 4,
    isActive: true
  },
  {
    id: 3,
    name: 'DevOps & Infrastructure',
    description: 'Deployment, monitoring, and system administration',
    createdAt: '2024-01-12T11:15:00Z',
    memberCount: 2,
    leaderId: 8,
    isActive: true
  },
  {
    id: 4,
    name: 'Quality Assurance',
    description: 'Testing and quality control processes',
    createdAt: '2024-01-13T14:20:00Z',
    memberCount: 3,
    leaderId: 2,
    isActive: true
  },
  {
    id: 5,
    name: 'Product Design',
    description: 'User experience design and product strategy',
    createdAt: '2024-01-14T08:45:00Z',
    memberCount: 2,
    leaderId: 3,
    isActive: false
  },
  {
    id: 6,
    name: 'Data Analytics',
    description: 'Business intelligence and data analysis',
    createdAt: '2024-01-15T13:00:00Z',
    memberCount: 2,
    leaderId: 6,
    isActive: true
  },
  {
    id: 7,
    name: 'Mobile Development',
    description: 'iOS and Android application development',
    createdAt: '2024-01-16T16:30:00Z',
    memberCount: 3,
    leaderId: 7,
    isActive: true
  },
  {
    id: 8,
    name: 'Security Team',
    description: 'Application security and compliance',
    createdAt: '2024-01-17T12:45:00Z',
    memberCount: 2,
    leaderId: 1,
    isActive: true
  }
];

// Project entity mock data
export const mockProjects = [
  {
    id: 1,
    name: 'TaskFlow Platform',
    description: 'Complete project management and task tracking system',
    status: 'In Progress',
    priority: 'High',
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-06-30T23:59:59Z',
    createdAt: '2023-12-15T10:00:00Z',
    teamId: 1,
    progress: 65,
    budget: 250000
  },
  {
    id: 2,
    name: 'Mobile App Redesign',
    description: 'Complete overhaul of mobile application user interface',
    status: 'Planning',
    priority: 'Medium',
    startDate: '2024-02-01T00:00:00Z',
    endDate: '2024-05-31T23:59:59Z',
    createdAt: '2024-01-10T14:30:00Z',
    teamId: 7,
    progress: 15,
    budget: 180000
  },
  {
    id: 3,
    name: 'API Security Enhancement',
    description: 'Implement advanced security measures for all API endpoints',
    status: 'In Progress',
    priority: 'Critical',
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2024-03-15T23:59:59Z',
    createdAt: '2024-01-05T09:15:00Z',
    teamId: 8,
    progress: 45,
    budget: 120000
  },
  {
    id: 4,
    name: 'Data Analytics Dashboard',
    description: 'Business intelligence dashboard with real-time metrics',
    status: 'Completed',
    priority: 'Medium',
    startDate: '2023-11-01T00:00:00Z',
    endDate: '2024-01-31T23:59:59Z',
    createdAt: '2023-10-20T11:45:00Z',
    teamId: 6,
    progress: 100,
    budget: 95000
  },
  {
    id: 5,
    name: 'Infrastructure Modernization',
    description: 'Migration to cloud infrastructure and containerization',
    status: 'In Progress',
    priority: 'High',
    startDate: '2024-01-20T00:00:00Z',
    endDate: '2024-04-30T23:59:59Z',
    createdAt: '2024-01-12T16:20:00Z',
    teamId: 3,
    progress: 30,
    budget: 320000
  },
  {
    id: 6,
    name: 'User Experience Research',
    description: 'Comprehensive UX research and usability testing',
    status: 'On Hold',
    priority: 'Low',
    startDate: '2024-03-01T00:00:00Z',
    endDate: '2024-05-15T23:59:59Z',
    createdAt: '2024-01-18T13:10:00Z',
    teamId: 5,
    progress: 5,
    budget: 75000
  },
  {
    id: 7,
    name: 'Automated Testing Suite',
    description: 'Comprehensive test automation framework implementation',
    status: 'In Progress',
    priority: 'Medium',
    startDate: '2024-01-10T00:00:00Z',
    endDate: '2024-03-31T23:59:59Z',
    createdAt: '2024-01-08T12:30:00Z',
    teamId: 4,
    progress: 55,
    budget: 140000
  },
  {
    id: 8,
    name: 'Payment Integration',
    description: 'Integration with multiple payment gateways and billing system',
    status: 'Planning',
    priority: 'High',
    startDate: '2024-02-15T00:00:00Z',
    endDate: '2024-05-30T23:59:59Z',
    createdAt: '2024-01-25T15:45:00Z',
    teamId: 2,
    progress: 10,
    budget: 200000
  }
];

// Task entity mock data
export const mockTasks = [
  {
    id: 1,
    title: 'Design login page mockups',
    description: 'Create high-fidelity mockups for the login page including desktop and mobile versions',
    status: 'Completed',
    priority: 'Medium',
    assigneeId: 3,
    projectId: 1,
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-18T14:30:00Z',
    dueDate: '2024-01-20T23:59:59Z',
    estimatedHours: 8,
    actualHours: 6,
    tags: ['design', 'ui', 'mockup']
  },
  {
    id: 2,
    title: 'Implement user authentication API',
    description: 'Develop REST API endpoints for user login, logout, and session management',
    status: 'In Progress',
    priority: 'High',
    assigneeId: 2,
    projectId: 1,
    createdAt: '2024-01-16T10:15:00Z',
    updatedAt: '2024-01-20T11:45:00Z',
    dueDate: '2024-01-25T23:59:59Z',
    estimatedHours: 16,
    actualHours: 12,
    tags: ['backend', 'api', 'authentication']
  },
  {
    id: 3,
    title: 'Set up CI/CD pipeline',
    description: 'Configure automated deployment pipeline with testing and staging environments',
    status: 'In Progress',
    priority: 'High',
    assigneeId: 8,
    projectId: 5,
    createdAt: '2024-01-17T11:30:00Z',
    updatedAt: '2024-01-19T16:20:00Z',
    dueDate: '2024-01-30T23:59:59Z',
    estimatedHours: 24,
    actualHours: 18,
    tags: ['devops', 'ci-cd', 'automation']
  },
  {
    id: 4,
    title: 'Write unit tests for auth module',
    description: 'Create comprehensive unit tests covering all authentication functionality',
    status: 'Todo',
    priority: 'Medium',
    assigneeId: 4,
    projectId: 1,
    createdAt: '2024-01-18T08:45:00Z',
    updatedAt: '2024-01-18T08:45:00Z',
    dueDate: '2024-01-28T23:59:59Z',
    estimatedHours: 12,
    actualHours: 0,
    tags: ['testing', 'unit-tests', 'quality']
  },
  {
    id: 5,
    title: 'Security vulnerability assessment',
    description: 'Conduct thorough security audit of existing API endpoints',
    status: 'In Progress',
    priority: 'Critical',
    assigneeId: 1,
    projectId: 3,
    createdAt: '2024-01-19T13:20:00Z',
    updatedAt: '2024-01-20T09:15:00Z',
    dueDate: '2024-02-05T23:59:59Z',
    estimatedHours: 32,
    actualHours: 20,
    tags: ['security', 'audit', 'vulnerability']
  },
  {
    id: 6,
    title: 'Mobile app wireframes',
    description: 'Create low-fidelity wireframes for mobile application redesign',
    status: 'Todo',
    priority: 'Medium',
    assigneeId: 7,
    projectId: 2,
    createdAt: '2024-01-20T07:00:00Z',
    updatedAt: '2024-01-20T07:00:00Z',
    dueDate: '2024-02-10T23:59:59Z',
    estimatedHours: 16,
    actualHours: 0,
    tags: ['mobile', 'wireframes', 'design']
  },
  {
    id: 7,
    title: 'Database performance optimization',
    description: 'Analyze and optimize database queries for better performance',
    status: 'In Review',
    priority: 'High',
    assigneeId: 6,
    projectId: 4,
    createdAt: '2024-01-21T09:30:00Z',
    updatedAt: '2024-01-20T15:45:00Z',
    dueDate: '2024-02-01T23:59:59Z',
    estimatedHours: 20,
    actualHours: 18,
    tags: ['database', 'performance', 'optimization']
  },
  {
    id: 8,
    title: 'Payment gateway integration testing',
    description: 'Test integration with Stripe and PayPal payment systems',
    status: 'Todo',
    priority: 'High',
    assigneeId: 5,
    projectId: 8,
    createdAt: '2024-01-22T14:15:00Z',
    updatedAt: '2024-01-22T14:15:00Z',
    dueDate: '2024-02-15T23:59:59Z',
    estimatedHours: 24,
    actualHours: 0,
    tags: ['payment', 'integration', 'testing']
  },
  {
    id: 9,
    title: 'API documentation update',
    description: 'Update OpenAPI documentation for all new endpoints',
    status: 'In Progress',
    priority: 'Low',
    assigneeId: 2,
    projectId: 1,
    createdAt: '2024-01-23T16:45:00Z',
    updatedAt: '2024-01-20T10:30:00Z',
    dueDate: '2024-02-08T23:59:59Z',
    estimatedHours: 8,
    actualHours: 3,
    tags: ['documentation', 'api', 'openapi']
  },
  {
    id: 10,
    title: 'Load testing infrastructure',
    description: 'Set up load testing environment and performance benchmarks',
    status: 'Completed',
    priority: 'Medium',
    assigneeId: 4,
    projectId: 7,
    createdAt: '2024-01-24T12:00:00Z',
    updatedAt: '2024-01-20T17:20:00Z',
    dueDate: '2024-01-26T23:59:59Z',
    estimatedHours: 12,
    actualHours: 14,
    tags: ['testing', 'performance', 'load-testing']
  }
];

// Notification entity mock data
export const mockNotifications = [
  {
    id: 1,
    title: 'Task Assigned',
    message: 'You have been assigned to "Design login page mockups"',
    type: 'task_assigned',
    userId: 3,
    isRead: true,
    createdAt: '2024-01-15T09:05:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 1
  },
  {
    id: 2,
    title: 'Project Deadline Approaching',
    message: 'TaskFlow Platform project deadline is in 5 days',
    type: 'deadline_warning',
    userId: 1,
    isRead: false,
    createdAt: '2024-01-20T08:00:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 1
  },
  {
    id: 3,
    title: 'Task Completed',
    message: 'Mike Rodriguez completed "Implement user authentication API"',
    type: 'task_completed',
    userId: 1,
    isRead: false,
    createdAt: '2024-01-20T11:50:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 2
  },
  {
    id: 4,
    title: 'New Team Member',
    message: 'James Wilson joined Security Team',
    type: 'team_update',
    userId: 8,
    isRead: true,
    createdAt: '2024-01-19T14:30:00Z',
    relatedEntityType: 'team',
    relatedEntityId: 8
  },
  {
    id: 5,
    title: 'Security Alert',
    message: 'Critical security vulnerability found in API endpoints',
    type: 'security_alert',
    userId: 1,
    isRead: false,
    createdAt: '2024-01-20T16:45:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 3
  },
  {
    id: 6,
    title: 'Task Overdue',
    message: 'Task "Write unit tests for auth module" is overdue',
    type: 'task_overdue',
    userId: 4,
    isRead: false,
    createdAt: '2024-01-20T09:00:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 4
  },
  {
    id: 7,
    title: 'Project Status Update',
    message: 'Infrastructure Modernization project is 30% complete',
    type: 'project_update',
    userId: 8,
    isRead: true,
    createdAt: '2024-01-19T17:20:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 5
  },
  {
    id: 8,
    title: 'System Maintenance',
    message: 'Scheduled system maintenance tonight from 2-4 AM',
    type: 'system_announcement',
    userId: 1,
    isRead: false,
    createdAt: '2024-01-20T12:30:00Z',
    relatedEntityType: null,
    relatedEntityId: null
  }
];

// Helper functions for working with mock data
export const getMockUserById = (id) => {
  return mockUsers.find(user => user.id === id);
};

export const getMockTeamById = (id) => {
  return mockTeams.find(team => team.id === id);
};

export const getMockProjectById = (id) => {
  return mockProjects.find(project => project.id === id);
};

export const getMockTaskById = (id) => {
  return mockTasks.find(task => task.id === id);
};

export const getMockTasksByProjectId = (projectId) => {
  return mockTasks.filter(task => task.projectId === projectId);
};

export const getMockTasksByAssigneeId = (assigneeId) => {
  return mockTasks.filter(task => task.assigneeId === assigneeId);
};

export const getMockNotificationsByUserId = (userId) => {
  return mockNotifications.filter(notification => notification.userId === userId);
};

export const getMockUnreadNotificationsByUserId = (userId) => {
  return mockNotifications.filter(notification => 
    notification.userId === userId && !notification.isRead
  );
};

// Task status options
export const TASK_STATUSES = [
  'Todo',
  'In Progress',
  'In Review',
  'Completed'
];

// Task priority options
export const TASK_PRIORITIES = [
  'Low',
  'Medium',
  'High',
  'Critical'
];

// Project status options
export const PROJECT_STATUSES = [
  'Planning',
  'In Progress',
  'On Hold',
  'Completed',
  'Cancelled'
];

// User role options
export const USER_ROLES = [
  'Admin',
  'Team Member'
];

// Notification types
export const NOTIFICATION_TYPES = [
  'task_assigned',
  'task_completed',
  'task_overdue',
  'project_update',
  'deadline_warning',
  'team_update',
  'security_alert',
  'system_announcement'
];