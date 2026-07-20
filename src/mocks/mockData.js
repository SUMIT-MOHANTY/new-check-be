// Mock data store for all entities used across the application
// This provides realistic sample data for development and testing

// User/Authentication mock data
export const mockUsers = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    role: 'Admin',
    status: 'Active',
    joinDate: '2023-01-15T00:00:00Z',
    lastActive: '2024-01-15T14:30:00Z',
    department: 'Engineering',
    title: 'Senior Software Engineer'
  },
  {
    id: 2,
    firstName: 'Mike',
    lastName: 'Rodriguez',
    email: 'mike.r@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    role: 'Team Member',
    status: 'Active',
    joinDate: '2023-03-20T00:00:00Z',
    lastActive: '2024-01-15T16:45:00Z',
    department: 'Engineering',
    title: 'Frontend Developer'
  },
  {
    id: 3,
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    role: 'Team Member',
    status: 'Active',
    joinDate: '2023-02-10T00:00:00Z',
    lastActive: '2024-01-15T11:20:00Z',
    department: 'Design',
    title: 'UX Designer'
  },
  {
    id: 4,
    firstName: 'David',
    lastName: 'Park',
    email: 'david.park@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: 'Admin',
    status: 'Active',
    joinDate: '2022-11-05T00:00:00Z',
    lastActive: '2024-01-15T09:15:00Z',
    department: 'Engineering',
    title: 'Tech Lead'
  },
  {
    id: 5,
    firstName: 'Lisa',
    lastName: 'Wang',
    email: 'lisa.wang@company.com',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150',
    role: 'Team Member',
    status: 'Inactive',
    joinDate: '2023-06-01T00:00:00Z',
    lastActive: '2023-12-20T17:30:00Z',
    department: 'Marketing',
    title: 'Product Marketing Manager'
  },
  {
    id: 6,
    firstName: 'Alex',
    lastName: 'Thompson',
    email: 'alex.thompson@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    role: 'Team Member',
    status: 'Active',
    joinDate: '2023-04-12T00:00:00Z',
    lastActive: '2024-01-15T13:45:00Z',
    department: 'Engineering',
    title: 'Backend Developer'
  },
  {
    id: 7,
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@company.com',
    avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150',
    role: 'Team Member',
    status: 'Active',
    joinDate: '2023-05-08T00:00:00Z',
    lastActive: '2024-01-15T15:20:00Z',
    department: 'QA',
    title: 'QA Engineer'
  },
  {
    id: 8,
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    role: 'Team Member',
    status: 'Active',
    joinDate: '2023-07-22T00:00:00Z',
    lastActive: '2024-01-15T12:10:00Z',
    department: 'Product',
    title: 'Product Manager'
  }
];

// Team/Member mock data
export const mockTeamMembers = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    role: 'Admin',
    joinDate: '2023-01-15T00:00:00Z',
    lastActive: '2024-01-15T14:30:00Z',
    status: 'Active',
    projectsCount: 8,
    tasksCount: 24
  },
  {
    id: 2,
    firstName: 'Mike',
    lastName: 'Rodriguez',
    email: 'mike.r@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    role: 'Team Member',
    joinDate: '2023-03-20T00:00:00Z',
    lastActive: '2024-01-15T16:45:00Z',
    status: 'Active',
    projectsCount: 5,
    tasksCount: 18
  },
  {
    id: 3,
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    role: 'Team Member',
    joinDate: '2023-02-10T00:00:00Z',
    lastActive: '2024-01-15T11:20:00Z',
    status: 'Active',
    projectsCount: 6,
    tasksCount: 15
  },
  {
    id: 4,
    firstName: 'David',
    lastName: 'Park',
    email: 'david.park@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: 'Admin',
    joinDate: '2022-11-05T00:00:00Z',
    lastActive: '2024-01-15T09:15:00Z',
    status: 'Active',
    projectsCount: 12,
    tasksCount: 35
  },
  {
    id: 5,
    firstName: 'Lisa',
    lastName: 'Wang',
    email: 'lisa.wang@company.com',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150',
    role: 'Team Member',
    joinDate: '2023-06-01T00:00:00Z',
    lastActive: '2023-12-20T17:30:00Z',
    status: 'Inactive',
    projectsCount: 3,
    tasksCount: 8
  },
  {
    id: 6,
    firstName: 'Alex',
    lastName: 'Thompson',
    email: 'alex.thompson@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    role: 'Team Member',
    joinDate: '2023-04-12T00:00:00Z',
    lastActive: '2024-01-15T13:45:00Z',
    status: 'Active',
    projectsCount: 4,
    tasksCount: 12
  },
  {
    id: 7,
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@company.com',
    avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150',
    role: 'Team Member',
    joinDate: '2023-05-08T00:00:00Z',
    lastActive: '2024-01-15T15:20:00Z',
    status: 'Active',
    projectsCount: 3,
    tasksCount: 9
  },
  {
    id: 8,
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    role: 'Team Member',
    joinDate: '2023-07-22T00:00:00Z',
    lastActive: '2024-01-15T12:10:00Z',
    status: 'Active',
    projectsCount: 2,
    tasksCount: 7
  },
  {
    id: 9,
    firstName: 'Rachel',
    lastName: 'Brown',
    email: 'rachel.brown@company.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    role: 'Team Member',
    joinDate: '2023-08-15T00:00:00Z',
    lastActive: '2024-01-15T10:30:00Z',
    status: 'Active',
    projectsCount: 3,
    tasksCount: 11
  },
  {
    id: 10,
    firstName: 'Kevin',
    lastName: 'Lee',
    email: 'kevin.lee@company.com',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    role: 'Team Member',
    joinDate: '2023-09-01T00:00:00Z',
    lastActive: '2024-01-14T18:45:00Z',
    status: 'Active',
    projectsCount: 1,
    tasksCount: 5
  },
  {
    id: 11,
    firstName: 'Anna',
    lastName: 'Davis',
    email: 'anna.davis@company.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    role: 'Admin',
    joinDate: '2022-10-12T00:00:00Z',
    lastActive: '2024-01-15T16:20:00Z',
    status: 'Active',
    projectsCount: 9,
    tasksCount: 28
  },
  {
    id: 12,
    firstName: 'Tom',
    lastName: 'Anderson',
    email: 'tom.anderson@company.com',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    role: 'Team Member',
    joinDate: '2023-10-05T00:00:00Z',
    lastActive: '2023-12-15T14:20:00Z',
    status: 'Inactive',
    projectsCount: 2,
    tasksCount: 4
  }
];

// Project mock data
export const mockProjects = [
  {
    id: 1,
    name: 'E-commerce Platform Redesign',
    description: 'Complete overhaul of the customer-facing e-commerce platform with modern UI/UX',
    status: 'Active',
    priority: 'High',
    startDate: '2024-01-01T00:00:00Z',
    dueDate: '2024-06-30T00:00:00Z',
    progress: 65,
    teamMembers: [1, 2, 3, 4],
    tasksCount: 24,
    completedTasks: 16,
    budget: 150000,
    client: 'Internal',
    tags: ['Frontend', 'UX/UI', 'E-commerce']
  },
  {
    id: 2,
    name: 'Mobile App Development',
    description: 'Native mobile application for iOS and Android platforms',
    status: 'Active',
    priority: 'High',
    startDate: '2023-11-15T00:00:00Z',
    dueDate: '2024-04-15T00:00:00Z',
    progress: 40,
    teamMembers: [2, 5, 6],
    tasksCount: 18,
    completedTasks: 7,
    budget: 200000,
    client: 'TechCorp Inc.',
    tags: ['Mobile', 'iOS', 'Android', 'React Native']
  },
  {
    id: 3,
    name: 'Data Analytics Dashboard',
    description: 'Business intelligence dashboard for real-time data visualization',
    status: 'Planning',
    priority: 'Medium',
    startDate: '2024-02-01T00:00:00Z',
    dueDate: '2024-08-01T00:00:00Z',
    progress: 15,
    teamMembers: [1, 4, 7],
    tasksCount: 12,
    completedTasks: 2,
    budget: 80000,
    client: 'DataViz Solutions',
    tags: ['Analytics', 'Dashboard', 'Data Visualization']
  },
  {
    id: 4,
    name: 'API Integration Project',
    description: 'Integration with third-party APIs and microservices architecture',
    status: 'Active',
    priority: 'Medium',
    startDate: '2023-12-01T00:00:00Z',
    dueDate: '2024-05-01T00:00:00Z',
    progress: 80,
    teamMembers: [4, 6, 8],
    tasksCount: 15,
    completedTasks: 12,
    budget: 120000,
    client: 'Internal',
    tags: ['API', 'Integration', 'Microservices']
  },
  {
    id: 5,
    name: 'Security Audit & Compliance',
    description: 'Comprehensive security review and GDPR compliance implementation',
    status: 'Completed',
    priority: 'High',
    startDate: '2023-09-01T00:00:00Z',
    dueDate: '2023-12-31T00:00:00Z',
    progress: 100,
    teamMembers: [1, 7, 11],
    tasksCount: 20,
    completedTasks: 20,
    budget: 90000,
    client: 'Internal',
    tags: ['Security', 'Compliance', 'GDPR']
  },
  {
    id: 6,
    name: 'Customer Portal Enhancement',
    description: 'Improvements to existing customer self-service portal',
    status: 'On Hold',
    priority: 'Low',
    startDate: '2024-03-01T00:00:00Z',
    dueDate: '2024-07-01T00:00:00Z',
    progress: 5,
    teamMembers: [3, 9],
    tasksCount: 8,
    completedTasks: 0,
    budget: 45000,
    client: 'Service Plus Ltd.',
    tags: ['Portal', 'Customer Service', 'Enhancement']
  },
  {
    id: 7,
    name: 'DevOps Pipeline Optimization',
    description: 'CI/CD pipeline improvements and deployment automation',
    status: 'Active',
    priority: 'Medium',
    startDate: '2024-01-15T00:00:00Z',
    dueDate: '2024-03-15T00:00:00Z',
    progress: 50,
    teamMembers: [4, 6, 10],
    tasksCount: 10,
    completedTasks: 5,
    budget: 60000,
    client: 'Internal',
    tags: ['DevOps', 'CI/CD', 'Automation']
  },
  {
    id: 8,
    name: 'Machine Learning Integration',
    description: 'AI/ML features for predictive analytics and recommendation engine',
    status: 'Planning',
    priority: 'Low',
    startDate: '2024-04-01T00:00:00Z',
    dueDate: '2024-10-01T00:00:00Z',
    progress: 0,
    teamMembers: [1, 8, 11],
    tasksCount: 16,
    completedTasks: 0,
    budget: 180000,
    client: 'AI Innovations Corp.',
    tags: ['AI', 'Machine Learning', 'Analytics']
  }
];

// Task mock data
export const mockTasks = [
  {
    id: 1,
    title: 'Design user authentication flow',
    description: 'Create wireframes and mockups for login, registration, and password reset flows',
    status: 'Completed',
    priority: 'High',
    assigneeId: 3,
    projectId: 1,
    createdBy: 1,
    createdAt: '2024-01-02T09:00:00Z',
    updatedAt: '2024-01-10T14:30:00Z',
    dueDate: '2024-01-15T00:00:00Z',
    estimatedHours: 16,
    actualHours: 18,
    tags: ['Design', 'UX', 'Authentication']
  },
  {
    id: 2,
    title: 'Implement user registration API',
    description: 'Backend API endpoint for user registration with validation and email verification',
    status: 'In Progress',
    priority: 'High',
    assigneeId: 6,
    projectId: 1,
    createdBy: 4,
    createdAt: '2024-01-05T10:15:00Z',
    updatedAt: '2024-01-15T16:45:00Z',
    dueDate: '2024-01-20T00:00:00Z',
    estimatedHours: 24,
    actualHours: 12,
    tags: ['Backend', 'API', 'Authentication']
  },
  {
    id: 3,
    title: 'Create responsive product catalog',
    description: 'Frontend implementation of product listing with filtering and search',
    status: 'In Progress',
    priority: 'Medium',
    assigneeId: 2,
    projectId: 1,
    createdBy: 1,
    createdAt: '2024-01-08T11:30:00Z',
    updatedAt: '2024-01-15T13:20:00Z',
    dueDate: '2024-01-25T00:00:00Z',
    estimatedHours: 32,
    actualHours: 20,
    tags: ['Frontend', 'Catalog', 'Responsive']
  },
  {
    id: 4,
    title: 'Setup iOS development environment',
    description: 'Configure Xcode, simulators, and development certificates',
    status: 'Completed',
    priority: 'High',
    assigneeId: 5,
    projectId: 2,
    createdBy: 4,
    createdAt: '2023-11-16T08:00:00Z',
    updatedAt: '2023-11-20T17:00:00Z',
    dueDate: '2023-11-22T00:00:00Z',
    estimatedHours: 8,
    actualHours: 10,
    tags: ['Mobile', 'iOS', 'Setup']
  },
  {
    id: 5,
    title: 'Design app navigation structure',
    description: 'Create navigation flow and screen hierarchy for mobile app',
    status: 'To Do',
    priority: 'Medium',
    assigneeId: 3,
    projectId: 2,
    createdBy: 1,
    createdAt: '2024-01-10T14:00:00Z',
    updatedAt: '2024-01-10T14:00:00Z',
    dueDate: '2024-01-30T00:00:00Z',
    estimatedHours: 12,
    actualHours: 0,
    tags: ['Design', 'Navigation', 'Mobile']
  },
  {
    id: 6,
    title: 'Database schema design for analytics',
    description: 'Design and implement database tables for storing analytics data',
    status: 'In Progress',
    priority: 'High',
    assigneeId: 4,
    projectId: 3,
    createdBy: 1,
    createdAt: '2024-02-02T09:30:00Z',
    updatedAt: '2024-02-10T15:45:00Z',
    dueDate: '2024-02-20T00:00:00Z',
    estimatedHours: 20,
    actualHours: 8,
    tags: ['Database', 'Analytics', 'Schema']
  },
  {
    id: 7,
    title: 'API rate limiting implementation',
    description: 'Implement rate limiting for API endpoints to prevent abuse',
    status: 'Completed',
    priority: 'Medium',
    assigneeId: 6,
    projectId: 4,
    createdBy: 4,
    createdAt: '2023-12-05T11:00:00Z',
    updatedAt: '2023-12-20T16:30:00Z',
    dueDate: '2023-12-25T00:00:00Z',
    estimatedHours: 16,
    actualHours: 14,
    tags: ['API', 'Security', 'Rate Limiting']
  },
  {
    id: 8,
    title: 'Security vulnerability assessment',
    description: 'Conduct comprehensive security audit of existing systems',
    status: 'Completed',
    priority: 'High',
    assigneeId: 7,
    projectId: 5,
    createdBy: 11,
    createdAt: '2023-09-10T08:00:00Z',
    updatedAt: '2023-10-15T17:00:00Z',
    dueDate: '2023-10-31T00:00:00Z',
    estimatedHours: 40,
    actualHours: 45,
    tags: ['Security', 'Audit', 'Assessment']
  },
  {
    id: 9,
    title: 'Docker containerization setup',
    description: 'Create Docker containers for application deployment',
    status: 'In Progress',
    priority: 'Medium',
    assigneeId: 10,
    projectId: 7,
    createdBy: 4,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-25T14:15:00Z',
    dueDate: '2024-02-05T00:00:00Z',
    estimatedHours: 24,
    actualHours: 16,
    tags: ['DevOps', 'Docker', 'Deployment']
  },
  {
    id: 10,
    title: 'Payment gateway integration',
    description: 'Integrate Stripe payment processing for e-commerce platform',
    status: 'To Do',
    priority: 'High',
    assigneeId: 2,
    projectId: 1,
    createdBy: 1,
    createdAt: '2024-01-12T13:45:00Z',
    updatedAt: '2024-01-12T13:45:00Z',
    dueDate: '2024-02-15T00:00:00Z',
    estimatedHours: 28,
    actualHours: 0,
    tags: ['Payment', 'Integration', 'E-commerce']
  }
];

// Notification mock data
export const mockNotifications = [
  {
    id: 1,
    type: 'task_assigned',
    title: 'New task assigned',
    message: 'You have been assigned to "Design user authentication flow"',
    userId: 3,
    isRead: false,
    createdAt: '2024-01-15T10:30:00Z',
    data: {
      taskId: 1,
      assignedBy: 'Sarah Chen'
    }
  },
  {
    id: 2,
    type: 'task_completed',
    title: 'Task completed',
    message: 'Mike Rodriguez completed "Create responsive product catalog"',
    userId: 1,
    isRead: true,
    createdAt: '2024-01-15T14:20:00Z',
    data: {
      taskId: 3,
      completedBy: 'Mike Rodriguez'
    }
  },
  {
    id: 3,
    type: 'project_deadline',
    title: 'Project deadline approaching',
    message: 'Mobile App Development project is due in 3 days',
    userId: 4,
    isRead: false,
    createdAt: '2024-01-15T09:00:00Z',
    data: {
      projectId: 2,
      daysRemaining: 3
    }
  },
  {
    id: 4,
    type: 'team_invitation',
    title: 'Team invitation',
    message: 'You have been invited to join the E-commerce Platform Redesign team',
    userId: 9,
    isRead: false,
    createdAt: '2024-01-14T16:45:00Z',
    data: {
      projectId: 1,
      invitedBy: 'Sarah Chen'
    }
  },
  {
    id: 5,
    type: 'comment_added',
    title: 'New comment',
    message: 'David Park commented on your task "API rate limiting implementation"',
    userId: 6,
    isRead: true,
    createdAt: '2024-01-14T11:30:00Z',
    data: {
      taskId: 7,
      commentBy: 'David Park'
    }
  },
  {
    id: 6,
    type: 'project_status_change',
    title: 'Project status updated',
    message: 'Security Audit & Compliance project has been marked as completed',
    userId: 1,
    isRead: true,
    createdAt: '2024-01-13T15:20:00Z',
    data: {
      projectId: 5,
      newStatus: 'Completed'
    }
  },
  {
    id: 7,
    type: 'task_overdue',
    title: 'Task overdue',
    message: 'Database schema design for analytics is overdue',
    userId: 4,
    isRead: false,
    createdAt: '2024-01-15T08:00:00Z',
    data: {
      taskId: 6,
      overdueDays: 2
    }
  },
  {
    id: 8,
    type: 'system_maintenance',
    title: 'System maintenance',
    message: 'Scheduled maintenance window this weekend from 2-6 AM',
    userId: null,
    isRead: false,
    createdAt: '2024-01-12T17:00:00Z',
    data: {
      maintenanceStart: '2024-01-20T02:00:00Z',
      maintenanceEnd: '2024-01-20T06:00:00Z'
    }
  }
];

// Invitation mock data
export const mockInvitations = [
  {
    id: 1,
    email: 'john.doe@company.com',
    role: 'Team Member',
    message: 'Welcome to our development team! Looking forward to working with you.',
    sentBy: 1,
    sentAt: '2024-01-14T10:30:00Z',
    status: 'Pending',
    expiresAt: '2024-01-21T10:30:00Z'
  },
  {
    id: 2,
    email: 'jane.smith@company.com',
    role: 'Admin',
    message: 'We would like you to join our team as an administrator.',
    sentBy: 4,
    sentAt: '2024-01-13T14:15:00Z',
    status: 'Accepted',
    expiresAt: '2024-01-20T14:15:00Z',
    acceptedAt: '2024-01-13T16:45:00Z'
  },
  {
    id: 3,
    email: 'bob.johnson@external.com',
    role: 'Team Member',
    message: '',
    sentBy: 1,
    sentAt: '2024-01-10T09:00:00Z',
    status: 'Expired',
    expiresAt: '2024-01-17T09:00:00Z'
  },
  {
    id: 4,
    email: 'alice.brown@company.com',
    role: 'Team Member',
    message: 'Please join our project team for the mobile app development.',
    sentBy: 11,
    sentAt: '2024-01-15T11:20:00Z',
    status: 'Pending',
    expiresAt: '2024-01-22T11:20:00Z'
  }
];

// Dashboard statistics mock data
export const mockDashboardStats = {
  totalProjects: 8,
  activeProjects: 4,
  completedProjects: 1,
  totalTasks: 45,
  completedTasks: 28,
  inProgressTasks: 12,
  todoTasks: 5,
  overdueTasks: 3,
  teamMembers: 12,
  activeMembers: 10,
  totalHoursLogged: 1240,
  averageProjectCompletion: 58,
  thisWeekTasksCompleted: 8,
  thisWeekHoursLogged: 96
};

// Activity feed mock data
export const mockActivityFeed = [
  {
    id: 1,
    type: 'task_completed',
    user: 'Mike Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    action: 'completed task',
    target: 'Create responsive product catalog',
    timestamp: '2024-01-15T16:45:00Z'
  },
  {
    id: 2,
    type: 'project_created',
    user: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    action: 'created project',
    target: 'Machine Learning Integration',
    timestamp: '2024-01-15T14:20:00Z'
  },
  {
    id: 3,
    type: 'task_assigned',
    user: 'David Park',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    action: 'assigned task',
    target: 'Payment gateway integration to Mike Rodriguez',
    timestamp: '2024-01-15T13:30:00Z'
  },
  {
    id: 4,
    type: 'comment_added',
    user: 'Emily Johnson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    action: 'commented on',
    target: 'Design app navigation structure',
    timestamp: '2024-01-15T11:15:00Z'
  },
  {
    id: 5,
    type: 'user_joined',
    user: 'Kevin Lee',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    action: 'joined the team',
    target: '',
    timestamp: '2024-01-15T09:30:00Z'
  }
];

// Helper functions for working with mock data
export const getMockUserById = (id) => {
  return mockUsers.find(user => user.id === id) || null;
};

export const getMockProjectById = (id) => {
  return mockProjects.find(project => project.id === id) || null;
};

export const getMockTaskById = (id) => {
  return mockTasks.find(task => task.id === id) || null;
};

export const getMockTasksByProject = (projectId) => {
  return mockTasks.filter(task => task.projectId === projectId);
};

export const getMockTasksByAssignee = (assigneeId) => {
  return mockTasks.filter(task => task.assigneeId === assigneeId);
};

export const getMockNotificationsByUser = (userId) => {
  return mockNotifications.filter(notification => 
    notification.userId === userId || notification.userId === null
  );
};

export const getUnreadNotificationsCount = (userId) => {
  return mockNotifications.filter(notification => 
    (notification.userId === userId || notification.userId === null) && !notification.isRead
  ).length;
};