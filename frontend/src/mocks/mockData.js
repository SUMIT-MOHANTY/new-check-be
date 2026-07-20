/**
 * Mock data for development and testing
 * Contains realistic sample data for all entity types in the application
 */

// Generate realistic dates within the last year
const generateRandomDate = (daysAgo = 365) => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString();
};

// Generate random status from array
const getRandomStatus = (statuses) => {
  return statuses[Math.floor(Math.random() * statuses.length)];
};

// Generate random priority
const getRandomPriority = () => {
  const priorities = ['Low', 'Medium', 'High', 'Critical'];
  return priorities[Math.floor(Math.random() * priorities.length)];
};

// Users mock data
export const mockUsers = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@company.com',
    role: 'Admin',
    createdAt: generateRandomDate(180),
    isActive: true,
    avatar: '/avatars/sarah-chen.jpg',
    department: 'Engineering',
    phoneNumber: '+1-555-0101'
  },
  {
    id: 2,
    firstName: 'Mike',
    lastName: 'Rodriguez',
    email: 'mike.r@company.com',
    role: 'Team Member',
    createdAt: generateRandomDate(150),
    isActive: true,
    avatar: '/avatars/mike-rodriguez.jpg',
    department: 'Design',
    phoneNumber: '+1-555-0102'
  },
  {
    id: 3,
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@company.com',
    role: 'Team Member',
    createdAt: generateRandomDate(120),
    isActive: true,
    avatar: '/avatars/emily-johnson.jpg',
    department: 'Marketing',
    phoneNumber: '+1-555-0103'
  },
  {
    id: 4,
    firstName: 'David',
    lastName: 'Park',
    email: 'david.park@company.com',
    role: 'Admin',
    createdAt: generateRandomDate(200),
    isActive: true,
    avatar: '/avatars/david-park.jpg',
    department: 'Engineering',
    phoneNumber: '+1-555-0104'
  },
  {
    id: 5,
    firstName: 'Lisa',
    lastName: 'Anderson',
    email: 'lisa.anderson@company.com',
    role: 'Team Member',
    createdAt: generateRandomDate(90),
    isActive: true,
    avatar: '/avatars/lisa-anderson.jpg',
    department: 'Sales',
    phoneNumber: '+1-555-0105'
  },
  {
    id: 6,
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    role: 'Team Member',
    createdAt: generateRandomDate(75),
    isActive: false,
    avatar: '/avatars/james-wilson.jpg',
    department: 'Engineering',
    phoneNumber: '+1-555-0106'
  },
  {
    id: 7,
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@company.com',
    role: 'Team Member',
    createdAt: generateRandomDate(60),
    isActive: true,
    avatar: '/avatars/maria-garcia.jpg',
    department: 'Design',
    phoneNumber: '+1-555-0107'
  },
  {
    id: 8,
    firstName: 'Alex',
    lastName: 'Thompson',
    email: 'alex.thompson@company.com',
    role: 'Admin',
    createdAt: generateRandomDate(45),
    isActive: true,
    avatar: '/avatars/alex-thompson.jpg',
    department: 'Operations',
    phoneNumber: '+1-555-0108'
  }
];

// Teams mock data
export const mockTeams = [
  {
    id: 1,
    name: 'Frontend Development',
    description: 'Responsible for user interface and user experience development',
    memberCount: 5,
    leaderId: 1,
    createdAt: generateRandomDate(300),
    isActive: true,
    color: '#3B82F6',
    department: 'Engineering'
  },
  {
    id: 2,
    name: 'Backend Development',
    description: 'Server-side application development and API maintenance',
    memberCount: 4,
    leaderId: 4,
    createdAt: generateRandomDate(280),
    isActive: true,
    color: '#10B981',
    department: 'Engineering'
  },
  {
    id: 3,
    name: 'Design Team',
    description: 'UI/UX design and visual branding',
    memberCount: 3,
    leaderId: 2,
    createdAt: generateRandomDate(250),
    isActive: true,
    color: '#F59E0B',
    department: 'Design'
  },
  {
    id: 4,
    name: 'Marketing',
    description: 'Product marketing and customer acquisition',
    memberCount: 4,
    leaderId: 3,
    createdAt: generateRandomDate(220),
    isActive: true,
    color: '#EF4444',
    department: 'Marketing'
  },
  {
    id: 5,
    name: 'Sales Team',
    description: 'Customer relationship management and sales operations',
    memberCount: 6,
    leaderId: 5,
    createdAt: generateRandomDate(200),
    isActive: true,
    color: '#8B5CF6',
    department: 'Sales'
  },
  {
    id: 6,
    name: 'QA Testing',
    description: 'Quality assurance and testing procedures',
    memberCount: 3,
    leaderId: 6,
    createdAt: generateRandomDate(180),
    isActive: false,
    color: '#6B7280',
    department: 'Engineering'
  },
  {
    id: 7,
    name: 'DevOps',
    description: 'Infrastructure management and deployment automation',
    memberCount: 2,
    leaderId: 8,
    createdAt: generateRandomDate(150),
    isActive: true,
    color: '#059669',
    department: 'Operations'
  },
  {
    id: 8,
    name: 'Product Management',
    description: 'Product strategy and roadmap planning',
    memberCount: 3,
    leaderId: 7,
    createdAt: generateRandomDate(120),
    isActive: true,
    color: '#DC2626',
    department: 'Product'
  }
];

// Projects mock data
export const mockProjects = [
  {
    id: 1,
    name: 'E-commerce Platform Redesign',
    description: 'Complete overhaul of the existing e-commerce platform with modern UI/UX',
    status: 'In Progress',
    priority: 'High',
    startDate: generateRandomDate(90),
    endDate: generateRandomDate(-30),
    ownerId: 1,
    teamId: 1,
    progress: 65,
    budget: 150000,
    createdAt: generateRandomDate(90),
    tags: ['redesign', 'e-commerce', 'frontend']
  },
  {
    id: 2,
    name: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android platforms',
    status: 'Planning',
    priority: 'High',
    startDate: generateRandomDate(-15),
    endDate: generateRandomDate(-90),
    ownerId: 4,
    teamId: 2,
    progress: 15,
    budget: 200000,
    createdAt: generateRandomDate(60),
    tags: ['mobile', 'ios', 'android']
  },
  {
    id: 3,
    name: 'Brand Identity Update',
    description: 'Refresh company branding and visual identity across all platforms',
    status: 'Completed',
    priority: 'Medium',
    startDate: generateRandomDate(180),
    endDate: generateRandomDate(30),
    ownerId: 2,
    teamId: 3,
    progress: 100,
    budget: 75000,
    createdAt: generateRandomDate(180),
    tags: ['branding', 'design', 'identity']
  },
  {
    id: 4,
    name: 'API Documentation Portal',
    description: 'Comprehensive developer documentation and API reference portal',
    status: 'In Progress',
    priority: 'Medium',
    startDate: generateRandomDate(45),
    endDate: generateRandomDate(-60),
    ownerId: 8,
    teamId: 2,
    progress: 40,
    budget: 50000,
    createdAt: generateRandomDate(45),
    tags: ['documentation', 'api', 'developers']
  },
  {
    id: 5,
    name: 'Customer Analytics Dashboard',
    description: 'Real-time analytics dashboard for customer behavior tracking',
    status: 'On Hold',
    priority: 'Low',
    startDate: generateRandomDate(120),
    endDate: generateRandomDate(-45),
    ownerId: 3,
    teamId: 1,
    progress: 25,
    budget: 100000,
    createdAt: generateRandomDate(120),
    tags: ['analytics', 'dashboard', 'customers']
  },
  {
    id: 6,
    name: 'Security Audit Implementation',
    description: 'Implementation of security recommendations from third-party audit',
    status: 'In Progress',
    priority: 'Critical',
    startDate: generateRandomDate(30),
    endDate: generateRandomDate(-15),
    ownerId: 4,
    teamId: 7,
    progress: 80,
    budget: 80000,
    createdAt: generateRandomDate(30),
    tags: ['security', 'audit', 'compliance']
  },
  {
    id: 7,
    name: 'Marketing Automation System',
    description: 'Automated email marketing and lead nurturing system',
    status: 'Planning',
    priority: 'Medium',
    startDate: generateRandomDate(-10),
    endDate: generateRandomDate(-75),
    ownerId: 3,
    teamId: 4,
    progress: 5,
    budget: 120000,
    createdAt: generateRandomDate(20),
    tags: ['marketing', 'automation', 'email']
  },
  {
    id: 8,
    name: 'Performance Optimization',
    description: 'Application performance improvements and optimization',
    status: 'Completed',
    priority: 'High',
    startDate: generateRandomDate(200),
    endDate: generateRandomDate(100),
    ownerId: 8,
    teamId: 7,
    progress: 100,
    budget: 60000,
    createdAt: generateRandomDate(200),
    tags: ['performance', 'optimization', 'speed']
  }
];

// Tasks mock data
export const mockTasks = [
  {
    id: 1,
    title: 'Design new checkout flow',
    description: 'Create wireframes and mockups for the improved checkout process',
    status: 'In Progress',
    priority: 'High',
    projectId: 1,
    assigneeId: 2,
    createdBy: 1,
    dueDate: generateRandomDate(-15),
    createdAt: generateRandomDate(20),
    estimatedHours: 24,
    actualHours: 16,
    tags: ['design', 'checkout', 'wireframes']
  },
  {
    id: 2,
    title: 'Implement user authentication',
    description: 'Set up JWT-based authentication system with refresh tokens',
    status: 'Completed',
    priority: 'Critical',
    projectId: 2,
    assigneeId: 4,
    createdBy: 4,
    dueDate: generateRandomDate(10),
    createdAt: generateRandomDate(45),
    estimatedHours: 40,
    actualHours: 38,
    tags: ['backend', 'authentication', 'jwt']
  },
  {
    id: 3,
    title: 'Create logo variations',
    description: 'Design logo variations for different use cases and backgrounds',
    status: 'Completed',
    priority: 'Medium',
    projectId: 3,
    assigneeId: 7,
    createdBy: 2,
    dueDate: generateRandomDate(60),
    createdAt: generateRandomDate(90),
    estimatedHours: 16,
    actualHours: 18,
    tags: ['design', 'logo', 'branding']
  },
  {
    id: 4,
    title: 'Write API documentation',
    description: 'Document all REST endpoints with examples and response schemas',
    status: 'In Progress',
    priority: 'Medium',
    projectId: 4,
    assigneeId: 8,
    createdBy: 8,
    dueDate: generateRandomDate(-30),
    createdAt: generateRandomDate(25),
    estimatedHours: 32,
    actualHours: 20,
    tags: ['documentation', 'api', 'rest']
  },
  {
    id: 5,
    title: 'Set up analytics tracking',
    description: 'Implement Google Analytics and custom event tracking',
    status: 'Todo',
    priority: 'Low',
    projectId: 5,
    assigneeId: 1,
    createdBy: 3,
    dueDate: generateRandomDate(-45),
    createdAt: generateRandomDate(15),
    estimatedHours: 12,
    actualHours: 0,
    tags: ['analytics', 'tracking', 'google']
  },
  {
    id: 6,
    title: 'Security penetration testing',
    description: 'Conduct thorough security testing of all application endpoints',
    status: 'In Progress',
    priority: 'Critical',
    projectId: 6,
    assigneeId: 4,
    createdBy: 4,
    dueDate: generateRandomDate(-5),
    createdAt: generateRandomDate(10),
    estimatedHours: 60,
    actualHours: 45,
    tags: ['security', 'testing', 'penetration']
  },
  {
    id: 7,
    title: 'Email template design',
    description: 'Create responsive email templates for marketing campaigns',
    status: 'Todo',
    priority: 'Medium',
    projectId: 7,
    assigneeId: 7,
    createdBy: 3,
    dueDate: generateRandomDate(-20),
    createdAt: generateRandomDate(8),
    estimatedHours: 20,
    actualHours: 0,
    tags: ['email', 'template', 'marketing']
  },
  {
    id: 8,
    title: 'Database query optimization',
    description: 'Optimize slow database queries and add proper indexing',
    status: 'Completed',
    priority: 'High',
    projectId: 8,
    assigneeId: 4,
    createdBy: 8,
    dueDate: generateRandomDate(120),
    createdAt: generateRandomDate(150),
    estimatedHours: 28,
    actualHours: 32,
    tags: ['database', 'optimization', 'performance']
  },
  {
    id: 9,
    title: 'Mobile responsive testing',
    description: 'Test application responsiveness across various mobile devices',
    status: 'In Progress',
    priority: 'High',
    projectId: 1,
    assigneeId: 6,
    createdBy: 1,
    dueDate: generateRandomDate(-10),
    createdAt: generateRandomDate(12),
    estimatedHours: 16,
    actualHours: 8,
    tags: ['mobile', 'responsive', 'testing']
  },
  {
    id: 10,
    title: 'User onboarding flow',
    description: 'Design and implement guided user onboarding experience',
    status: 'Todo',
    priority: 'Medium',
    projectId: 2,
    assigneeId: 2,
    createdBy: 1,
    dueDate: generateRandomDate(-40),
    createdAt: generateRandomDate(5),
    estimatedHours: 35,
    actualHours: 0,
    tags: ['onboarding', 'ux', 'flow']
  }
];

// Notifications mock data
export const mockNotifications = [
  {
    id: 1,
    title: 'Task assigned to you',
    message: 'You have been assigned the task "Design new checkout flow"',
    type: 'task_assigned',
    userId: 2,
    isRead: false,
    createdAt: generateRandomDate(1),
    relatedEntityId: 1,
    relatedEntityType: 'task',
    priority: 'medium'
  },
  {
    id: 2,
    title: 'Project deadline approaching',
    message: 'E-commerce Platform Redesign deadline is in 3 days',
    type: 'deadline_reminder',
    userId: 1,
    isRead: true,
    createdAt: generateRandomDate(3),
    relatedEntityId: 1,
    relatedEntityType: 'project',
    priority: 'high'
  },
  {
    id: 3,
    title: 'New team member added',
    message: 'Alex Thompson joined the DevOps team',
    type: 'team_update',
    userId: 4,
    isRead: false,
    createdAt: generateRandomDate(2),
    relatedEntityId: 7,
    relatedEntityType: 'team',
    priority: 'low'
  },
  {
    id: 4,
    title: 'Task completed',
    message: 'Security penetration testing has been completed',
    type: 'task_completed',
    userId: 4,
    isRead: true,
    createdAt: generateRandomDate(5),
    relatedEntityId: 6,
    relatedEntityType: 'task',
    priority: 'medium'
  },
  {
    id: 5,
    title: 'Comment on your task',
    message: 'Sarah Chen commented on "Write API documentation"',
    type: 'task_comment',
    userId: 8,
    isRead: false,
    createdAt: generateRandomDate(1),
    relatedEntityId: 4,
    relatedEntityType: 'task',
    priority: 'low'
  },
  {
    id: 6,
    title: 'Project status updated',
    message: 'Brand Identity Update project marked as completed',
    type: 'project_update',
    userId: 2,
    isRead: true,
    createdAt: generateRandomDate(7),
    relatedEntityId: 3,
    relatedEntityType: 'project',
    priority: 'medium'
  },
  {
    id: 7,
    title: 'Overdue task reminder',
    message: 'Task "Set up analytics tracking" is overdue',
    type: 'task_overdue',
    userId: 1,
    isRead: false,
    createdAt: generateRandomDate(2),
    relatedEntityId: 5,
    relatedEntityType: 'task',
    priority: 'high'
  },
  {
    id: 8,
    title: 'Weekly team meeting',
    message: 'Frontend Development team meeting scheduled for tomorrow',
    type: 'meeting_reminder',
    userId: 1,
    isRead: true,
    createdAt: generateRandomDate(1),
    relatedEntityId: 1,
    relatedEntityType: 'team',
    priority: 'medium'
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

export const getMockTasksByProject = (projectId) => {
  return mockTasks.filter(task => task.projectId === projectId);
};

export const getMockTasksByAssignee = (assigneeId) => {
  return mockTasks.filter(task => task.assigneeId === assigneeId);
};

export const getMockNotificationsByUser = (userId) => {
  return mockNotifications.filter(notification => notification.userId === userId);
};

export const getMockUnreadNotifications = (userId) => {
  return mockNotifications.filter(notification => notification.userId === userId && !notification.isRead);
};

export const getMockProjectsByTeam = (teamId) => {
  return mockProjects.filter(project => project.teamId === teamId);
};

export const getMockActiveUsers = () => {
  return mockUsers.filter(user => user.isActive);
};

export const getMockActiveTeams = () => {
  return mockTeams.filter(team => team.isActive);
};

// Task status options
export const taskStatuses = ['Todo', 'In Progress', 'Completed', 'On Hold'];

// Project status options  
export const projectStatuses = ['Planning', 'In Progress', 'Completed', 'On Hold'];

// Priority options
export const priorities = ['Low', 'Medium', 'High', 'Critical'];

// User roles
export const userRoles = ['Admin', 'Team Member'];

// Notification types
export const notificationTypes = [
  'task_assigned',
  'task_completed', 
  'task_comment',
  'task_overdue',
  'project_update',
  'deadline_reminder',
  'team_update',
  'meeting_reminder'
];