// Mock data for the project management application
// This file provides realistic sample data for all entity types during development

// User mock data
export const mockUsers = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    role: 'Product Manager',
    department: 'Product',
    joinedAt: '2023-01-15T08:00:00Z',
    isActive: true
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus.johnson@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: 'Senior Developer',
    department: 'Engineering',
    joinedAt: '2022-11-03T08:00:00Z',
    isActive: true
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    email: 'elena.rodriguez@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    role: 'UX Designer',
    department: 'Design',
    joinedAt: '2023-03-20T08:00:00Z',
    isActive: true
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    role: 'DevOps Engineer',
    department: 'Engineering',
    joinedAt: '2022-09-12T08:00:00Z',
    isActive: true
  },
  {
    id: '5',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    role: 'Marketing Manager',
    department: 'Marketing',
    joinedAt: '2023-02-08T08:00:00Z',
    isActive: true
  },
  {
    id: '6',
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    role: 'Backend Developer',
    department: 'Engineering',
    joinedAt: '2023-04-10T08:00:00Z',
    isActive: true
  },
  {
    id: '7',
    name: 'Lisa Zhang',
    email: 'lisa.zhang@example.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    role: 'QA Engineer',
    department: 'Engineering',
    joinedAt: '2023-01-25T08:00:00Z',
    isActive: true
  },
  {
    id: '8',
    name: 'Alex Thompson',
    email: 'alex.thompson@example.com',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150',
    role: 'Frontend Developer',
    department: 'Engineering',
    joinedAt: '2022-12-05T08:00:00Z',
    isActive: true
  }
];

// Project mock data
export const mockProjects = [
  {
    id: '1',
    name: 'Mobile App Redesign',
    description: 'Complete overhaul of our mobile application user interface and user experience. This project focuses on modernizing the design language, improving accessibility, and optimizing performance across iOS and Android platforms.',
    deadline: '2024-03-15T23:59:59Z',
    status: 'Active',
    createdBy: '1',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-02-14T15:30:00Z',
    teamMembers: [
      { userId: '1', role: 'Project Lead', joinedAt: '2024-01-10T09:00:00Z' },
      { userId: '3', role: 'Lead Designer', joinedAt: '2024-01-12T10:00:00Z' },
      { userId: '8', role: 'Frontend Developer', joinedAt: '2024-01-15T09:00:00Z' },
      { userId: '7', role: 'QA Engineer', joinedAt: '2024-01-20T09:00:00Z' }
    ],
    tasksTotal: 24,
    tasksCompleted: 18,
    budget: 85000,
    priority: 'High'
  },
  {
    id: '2',
    name: 'API Integration Project',
    description: 'Develop comprehensive API integration layer for third-party services including payment processing, analytics, and customer support systems. Includes documentation and testing frameworks.',
    deadline: '2024-04-20T23:59:59Z',
    status: 'Active',
    createdBy: '2',
    createdAt: '2023-12-15T14:00:00Z',
    updatedAt: '2024-02-10T11:20:00Z',
    teamMembers: [
      { userId: '2', role: 'Technical Lead', joinedAt: '2023-12-15T14:00:00Z' },
      { userId: '6', role: 'Backend Developer', joinedAt: '2023-12-18T09:00:00Z' },
      { userId: '4', role: 'DevOps Engineer', joinedAt: '2024-01-05T09:00:00Z' },
      { userId: '7', role: 'QA Engineer', joinedAt: '2024-01-08T09:00:00Z' }
    ],
    tasksTotal: 32,
    tasksCompleted: 20,
    budget: 120000,
    priority: 'High'
  },
  {
    id: '3',
    name: 'User Research Initiative',
    description: 'Comprehensive user research program to understand customer behavior, pain points, and feature preferences. Includes surveys, interviews, usability testing, and data analysis.',
    deadline: '2024-02-28T23:59:59Z',
    status: 'Completed',
    createdBy: '1',
    createdAt: '2023-11-01T10:00:00Z',
    updatedAt: '2024-02-28T16:45:00Z',
    teamMembers: [
      { userId: '1', role: 'Research Lead', joinedAt: '2023-11-01T10:00:00Z' },
      { userId: '3', role: 'UX Researcher', joinedAt: '2023-11-05T09:00:00Z' },
      { userId: '5', role: 'Marketing Analyst', joinedAt: '2023-11-10T09:00:00Z' }
    ],
    tasksTotal: 16,
    tasksCompleted: 16,
    budget: 45000,
    priority: 'Medium'
  },
  {
    id: '4',
    name: 'Marketing Campaign Platform',
    description: 'Build automated marketing campaign management system with email templates, A/B testing capabilities, analytics dashboard, and customer segmentation tools.',
    deadline: '2024-05-10T23:59:59Z',
    status: 'Active',
    createdBy: '5',
    createdAt: '2024-01-20T11:00:00Z',
    updatedAt: '2024-02-12T14:15:00Z',
    teamMembers: [
      { userId: '5', role: 'Project Manager', joinedAt: '2024-01-20T11:00:00Z' },
      { userId: '2', role: 'Backend Developer', joinedAt: '2024-01-25T09:00:00Z' },
      { userId: '8', role: 'Frontend Developer', joinedAt: '2024-01-25T09:00:00Z' },
      { userId: '3', role: 'UI Designer', joinedAt: '2024-01-28T09:00:00Z' }
    ],
    tasksTotal: 28,
    tasksCompleted: 8,
    budget: 95000,
    priority: 'Medium'
  },
  {
    id: '5',
    name: 'Security Audit & Compliance',
    description: 'Complete security assessment of all systems, implementation of compliance measures for GDPR and SOC2, and establishment of ongoing security monitoring protocols.',
    deadline: '2024-06-30T23:59:59Z',
    status: 'On Hold',
    createdBy: '4',
    createdAt: '2024-02-01T08:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    teamMembers: [
      { userId: '4', role: 'Security Lead', joinedAt: '2024-02-01T08:00:00Z' },
      { userId: '6', role: 'Backend Developer', joinedAt: '2024-02-05T09:00:00Z' }
    ],
    tasksTotal: 22,
    tasksCompleted: 3,
    budget: 75000,
    priority: 'High'
  },
  {
    id: '6',
    name: 'Performance Optimization',
    description: 'Comprehensive performance improvement initiative focusing on database optimization, caching strategies, frontend bundle optimization, and server infrastructure upgrades.',
    deadline: '2024-04-05T23:59:59Z',
    status: 'Active',
    createdBy: '4',
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-02-13T16:20:00Z',
    teamMembers: [
      { userId: '4', role: 'Performance Lead', joinedAt: '2024-01-05T09:00:00Z' },
      { userId: '2', role: 'Backend Developer', joinedAt: '2024-01-08T09:00:00Z' },
      { userId: '8', role: 'Frontend Developer', joinedAt: '2024-01-08T09:00:00Z' },
      { userId: '7', role: 'QA Engineer', joinedAt: '2024-01-12T09:00:00Z' }
    ],
    tasksTotal: 20,
    tasksCompleted: 14,
    budget: 65000,
    priority: 'Medium'
  },
  {
    id: '7',
    name: 'Customer Portal V2',
    description: 'Next generation customer self-service portal with enhanced dashboard, real-time notifications, document management, and integrated support chat functionality.',
    deadline: '2024-07-15T23:59:59Z',
    status: 'Active',
    createdBy: '1',
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-02-14T12:45:00Z',
    teamMembers: [
      { userId: '1', role: 'Product Owner', joinedAt: '2024-02-10T10:00:00Z' },
      { userId: '3', role: 'Lead Designer', joinedAt: '2024-02-12T09:00:00Z' },
      { userId: '8', role: 'Frontend Developer', joinedAt: '2024-02-14T09:00:00Z' }
    ],
    tasksTotal: 35,
    tasksCompleted: 2,
    budget: 110000,
    priority: 'Medium'
  },
  {
    id: '8',
    name: 'Data Analytics Pipeline',
    description: 'Implementation of real-time data processing pipeline for business intelligence, including ETL processes, data warehouse setup, and automated reporting dashboard.',
    deadline: '2024-08-20T23:59:59Z',
    status: 'Active',
    createdBy: '6',
    createdAt: '2024-02-05T15:00:00Z',
    updatedAt: '2024-02-11T09:30:00Z',
    teamMembers: [
      { userId: '6', role: 'Data Engineer', joinedAt: '2024-02-05T15:00:00Z' },
      { userId: '4', role: 'Infrastructure Lead', joinedAt: '2024-02-08T09:00:00Z' },
      { userId: '5', role: 'Business Analyst', joinedAt: '2024-02-10T09:00:00Z' }
    ],
    tasksTotal: 30,
    tasksCompleted: 1,
    budget: 135000,
    priority: 'Low'
  }
];

// Task mock data
export const mockTasks = [
  {
    id: '1',
    title: 'Design new login screen mockups',
    description: 'Create high-fidelity mockups for the redesigned login screen including mobile and desktop versions',
    status: 'Completed',
    priority: 'High',
    assigneeId: '3',
    createdBy: '1',
    projectId: '1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-22T16:30:00Z',
    dueDate: '2024-01-25T23:59:59Z',
    completedAt: '2024-01-22T16:30:00Z',
    estimatedHours: 16,
    actualHours: 14,
    tags: ['design', 'ui', 'mobile']
  },
  {
    id: '2',
    title: 'Implement user authentication API',
    description: 'Develop secure JWT-based authentication endpoints with refresh token functionality',
    status: 'In Progress',
    priority: 'High',
    assigneeId: '2',
    createdBy: '1',
    projectId: '2',
    createdAt: '2024-01-18T09:00:00Z',
    updatedAt: '2024-02-14T11:45:00Z',
    dueDate: '2024-02-20T23:59:59Z',
    completedAt: null,
    estimatedHours: 24,
    actualHours: 18,
    tags: ['backend', 'security', 'api']
  },
  {
    id: '3',
    title: 'Conduct user interviews',
    description: 'Interview 15 customers about their current workflow and pain points',
    status: 'Completed',
    priority: 'Medium',
    assigneeId: '1',
    createdBy: '1',
    projectId: '3',
    createdAt: '2023-11-05T14:00:00Z',
    updatedAt: '2023-12-15T17:20:00Z',
    dueDate: '2023-12-20T23:59:59Z',
    completedAt: '2023-12-15T17:20:00Z',
    estimatedHours: 30,
    actualHours: 28,
    tags: ['research', 'interviews', 'ux']
  },
  {
    id: '4',
    title: 'Set up email campaign templates',
    description: 'Create responsive email templates for marketing campaigns with A/B testing variants',
    status: 'Todo',
    priority: 'Medium',
    assigneeId: '5',
    createdBy: '5',
    projectId: '4',
    createdAt: '2024-02-01T11:00:00Z',
    updatedAt: '2024-02-01T11:00:00Z',
    dueDate: '2024-03-01T23:59:59Z',
    completedAt: null,
    estimatedHours: 20,
    actualHours: 0,
    tags: ['marketing', 'email', 'templates']
  },
  {
    id: '5',
    title: 'Database query optimization',
    description: 'Optimize slow-running queries identified in the performance audit',
    status: 'In Progress',
    priority: 'High',
    assigneeId: '6',
    createdBy: '4',
    projectId: '6',
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-02-12T14:30:00Z',
    dueDate: '2024-02-25T23:59:59Z',
    completedAt: null,
    estimatedHours: 32,
    actualHours: 26,
    tags: ['performance', 'database', 'optimization']
  },
  {
    id: '6',
    title: 'Frontend bundle size reduction',
    description: 'Implement code splitting and tree shaking to reduce initial bundle size by 40%',
    status: 'Completed',
    priority: 'Medium',
    assigneeId: '8',
    createdBy: '4',
    projectId: '6',
    createdAt: '2024-01-12T09:00:00Z',
    updatedAt: '2024-02-08T15:45:00Z',
    dueDate: '2024-02-15T23:59:59Z',
    completedAt: '2024-02-08T15:45:00Z',
    estimatedHours: 28,
    actualHours: 32,
    tags: ['performance', 'frontend', 'optimization']
  },
  {
    id: '7',
    title: 'Customer dashboard wireframes',
    description: 'Create low and high fidelity wireframes for the new customer portal dashboard',
    status: 'In Progress',
    priority: 'High',
    assigneeId: '3',
    createdBy: '1',
    projectId: '7',
    createdAt: '2024-02-12T10:00:00Z',
    updatedAt: '2024-02-14T16:20:00Z',
    dueDate: '2024-02-28T23:59:59Z',
    completedAt: null,
    estimatedHours: 24,
    actualHours: 8,
    tags: ['design', 'wireframes', 'dashboard']
  },
  {
    id: '8',
    title: 'Data pipeline architecture design',
    description: 'Design scalable architecture for real-time data processing and analytics',
    status: 'Todo',
    priority: 'Medium',
    assigneeId: '6',
    createdBy: '6',
    projectId: '8',
    createdAt: '2024-02-06T14:00:00Z',
    updatedAt: '2024-02-06T14:00:00Z',
    dueDate: '2024-03-15T23:59:59Z',
    completedAt: null,
    estimatedHours: 40,
    actualHours: 0,
    tags: ['architecture', 'data', 'pipeline']
  },
  {
    id: '9',
    title: 'Security vulnerability assessment',
    description: 'Conduct comprehensive security scan and vulnerability assessment of all systems',
    status: 'On Hold',
    priority: 'High',
    assigneeId: '4',
    createdBy: '4',
    projectId: '5',
    createdAt: '2024-02-02T09:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    dueDate: '2024-03-30T23:59:59Z',
    completedAt: null,
    estimatedHours: 48,
    actualHours: 12,
    tags: ['security', 'assessment', 'vulnerability']
  },
  {
    id: '10',
    title: 'Mobile app navigation redesign',
    description: 'Redesign mobile app navigation structure for improved user experience',
    status: 'In Review',
    priority: 'High',
    assigneeId: '3',
    createdBy: '1',
    projectId: '1',
    createdAt: '2024-01-20T11:00:00Z',
    updatedAt: '2024-02-10T13:15:00Z',
    dueDate: '2024-02-20T23:59:59Z',
    completedAt: null,
    estimatedHours: 20,
    actualHours: 18,
    tags: ['mobile', 'navigation', 'ux']
  }
];

// Team mock data
export const mockTeams = [
  {
    id: '1',
    name: 'Engineering Team',
    description: 'Core development team responsible for platform architecture and feature development',
    department: 'Engineering',
    lead: '2',
    members: ['2', '6', '8', '7', '4'],
    createdAt: '2023-08-01T08:00:00Z',
    updatedAt: '2024-02-10T14:30:00Z',
    isActive: true,
    projects: ['1', '2', '6', '8'],
    budget: 500000
  },
  {
    id: '2',
    name: 'Product Team',
    description: 'Product management and strategy team focused on user experience and business objectives',
    department: 'Product',
    lead: '1',
    members: ['1', '3'],
    createdAt: '2023-08-01T08:00:00Z',
    updatedAt: '2024-02-08T11:20:00Z',
    isActive: true,
    projects: ['1', '3', '7'],
    budget: 250000
  },
  {
    id: '3',
    name: 'Marketing Team',
    description: 'Marketing and growth team driving customer acquisition and engagement',
    department: 'Marketing',
    lead: '5',
    members: ['5'],
    createdAt: '2023-08-15T10:00:00Z',
    updatedAt: '2024-02-05T16:45:00Z',
    isActive: true,
    projects: ['4'],
    budget: 180000
  },
  {
    id: '4',
    name: 'DevOps & Security',
    description: 'Infrastructure, deployment, and security team ensuring reliable and secure operations',
    department: 'Engineering',
    lead: '4',
    members: ['4'],
    createdAt: '2023-09-01T08:00:00Z',
    updatedAt: '2024-02-12T09:30:00Z',
    isActive: true,
    projects: ['5', '6'],
    budget: 200000
  }
];

// Notification mock data
export const mockNotifications = [
  {
    id: '1',
    type: 'task_assigned',
    title: 'New task assigned',
    message: 'You have been assigned to "Database query optimization"',
    userId: '6',
    isRead: false,
    createdAt: '2024-02-14T10:30:00Z',
    actionUrl: '/tasks/5',
    priority: 'medium',
    metadata: {
      taskId: '5',
      assignedBy: '4'
    }
  },
  {
    id: '2',
    type: 'project_update',
    title: 'Project deadline approaching',
    message: 'Mobile App Redesign is due in 3 days',
    userId: '1',
    isRead: true,
    createdAt: '2024-02-12T09:00:00Z',
    actionUrl: '/projects/1',
    priority: 'high',
    metadata: {
      projectId: '1',
      daysRemaining: 3
    }
  },
  {
    id: '3',
    type: 'task_completed',
    title: 'Task completed',
    message: 'Frontend bundle size reduction has been completed',
    userId: '4',
    isRead: false,
    createdAt: '2024-02-08T15:45:00Z',
    actionUrl: '/tasks/6',
    priority: 'low',
    metadata: {
      taskId: '6',
      completedBy: '8'
    }
  },
  {
    id: '4',
    type: 'team_mention',
    title: 'You were mentioned in a comment',
    message: 'Sarah Chen mentioned you in Mobile App Redesign',
    userId: '3',
    isRead: false,
    createdAt: '2024-02-14T14:20:00Z',
    actionUrl: '/projects/1',
    priority: 'medium',
    metadata: {
      projectId: '1',
      mentionedBy: '1'
    }
  },
  {
    id: '5',
    type: 'project_status',
    title: 'Project status changed',
    message: 'Security Audit & Compliance has been put on hold',
    userId: '4',
    isRead: true,
    createdAt: '2024-02-15T10:30:00Z',
    actionUrl: '/projects/5',
    priority: 'high',
    metadata: {
      projectId: '5',
      oldStatus: 'Active',
      newStatus: 'On Hold'
    }
  },
  {
    id: '6',
    type: 'task_overdue',
    title: 'Task is overdue',
    message: 'Customer dashboard wireframes is past due date',
    userId: '3',
    isRead: false,
    createdAt: '2024-02-14T16:00:00Z',
    actionUrl: '/tasks/7',
    priority: 'high',
    metadata: {
      taskId: '7',
      daysPastDue: 1
    }
  },
  {
    id: '7',
    type: 'team_update',
    title: 'Team member added',
    message: 'Alex Thompson joined Engineering Team',
    userId: '2',
    isRead: true,
    createdAt: '2024-02-10T11:15:00Z',
    actionUrl: '/teams/1',
    priority: 'low',
    metadata: {
      teamId: '1',
      newMemberId: '8'
    }
  },
  {
    id: '8',
    type: 'system',
    title: 'System maintenance scheduled',
    message: 'Scheduled maintenance on Sunday, Feb 18 from 2-4 AM EST',
    userId: '1',
    isRead: false,
    createdAt: '2024-02-14T08:00:00Z',
    actionUrl: null,
    priority: 'medium',
    metadata: {
      maintenanceStart: '2024-02-18T07:00:00Z',
      maintenanceEnd: '2024-02-18T09:00:00Z'
    }
  }
];

// Comment mock data
export const mockComments = [
  {
    id: '1',
    content: 'Great progress on the wireframes! The navigation flow looks much more intuitive.',
    authorId: '1',
    taskId: '7',
    projectId: '7',
    createdAt: '2024-02-14T15:30:00Z',
    updatedAt: '2024-02-14T15:30:00Z',
    isEdited: false,
    mentions: [],
    attachments: []
  },
  {
    id: '2',
    content: 'The database optimization is showing significant improvements. Query time reduced by 60%.',
    authorId: '6',
    taskId: '5',
    projectId: '6',
    createdAt: '2024-02-12T14:45:00Z',
    updatedAt: '2024-02-12T16:20:00Z',
    isEdited: true,
    mentions: ['4'],
    attachments: [
      {
        id: 'att1',
        name: 'performance_results.pdf',
        url: '/attachments/performance_results.pdf',
        size: 245760,
        type: 'application/pdf'
      }
    ]
  },
  {
    id: '3',
    content: 'We need to consider accessibility requirements for the mobile redesign. Should we schedule a review?',
    authorId: '3',
    taskId: '1',
    projectId: '1',
    createdAt: '2024-01-20T10:15:00Z',
    updatedAt: '2024-01-20T10:15:00Z',
    isEdited: false,
    mentions: ['1', '7'],
    attachments: []
  },
  {
    id: '4',
    content: 'Security scan completed. Found 3 medium-priority vulnerabilities that need attention.',
    authorId: '4',
    taskId: '9',
    projectId: '5',
    createdAt: '2024-02-10T16:30:00Z',
    updatedAt: '2024-02-10T16:30:00Z',
    isEdited: false,
    mentions: ['2', '6'],
    attachments: [
      {
        id: 'att2',
        name: 'security_report.pdf',
        url: '/attachments/security_report.pdf',
        size: 512000,
        type: 'application/pdf'
      }
    ]
  }
];

// Helper function to get user by ID
export const getUserById = (userId) => {
  return mockUsers.find(user => user.id === userId);
};

// Helper function to get project by ID
export const getProjectById = (projectId) => {
  return mockProjects.find(project => project.id === projectId);
};

// Helper function to get tasks by project ID
export const getTasksByProjectId = (projectId) => {
  return mockTasks.filter(task => task.projectId === projectId);
};

// Helper function to get team by ID
export const getTeamById = (teamId) => {
  return mockTeams.find(team => team.id === teamId);
};

// Helper function to get notifications by user ID
export const getNotificationsByUserId = (userId) => {
  return mockNotifications.filter(notification => notification.userId === userId);
};

// Helper function to get comments by task ID
export const getCommentsByTaskId = (taskId) => {
  return mockComments.filter(comment => comment.taskId === taskId);
};

// Project statistics helper
export const getProjectStats = () => {
  const totalProjects = mockProjects.length;
  const activeProjects = mockProjects.filter(p => p.status === 'Active').length;
  const completedProjects = mockProjects.filter(p => p.status === 'Completed').length;
  const onHoldProjects = mockProjects.filter(p => p.status === 'On Hold').length;
  
  return {
    total: totalProjects,
    active: activeProjects,
    completed: completedProjects,
    onHold: onHoldProjects,
    completionRate: totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0
  };
};

// Task statistics helper
export const getTaskStats = () => {
  const totalTasks = mockTasks.length;
  const completedTasks = mockTasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = mockTasks.filter(t => t.status === 'In Progress').length;
  const todoTasks = mockTasks.filter(t => t.status === 'Todo').length;
  const overdueTasks = mockTasks.filter(t => 
    t.status !== 'Completed' && new Date(t.dueDate) < new Date()
  ).length;
  
  return {
    total: totalTasks,
    completed: completedTasks,
    inProgress: inProgressTasks,
    todo: todoTasks,
    overdue: overdueTasks,
    completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  };
};