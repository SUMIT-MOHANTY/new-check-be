// Mock data for the Task Management System
// This file provides realistic test data for all major entities across the application

// Users
export const users = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Project Manager',
    avatar: '/avatars/sarah-johnson.jpg',
    joinDate: '2023-01-15T00:00:00Z',
    lastLogin: '2024-01-15T14:30:00Z',
    projectsCount: 5,
    tasksCompleted: 127,
    isActive: true
  },
  {
    id: 2,
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@company.com',
    role: 'Senior Developer',
    avatar: '/avatars/michael-chen.jpg',
    joinDate: '2022-11-20T00:00:00Z',
    lastLogin: '2024-01-15T16:45:00Z',
    projectsCount: 8,
    tasksCompleted: 203,
    isActive: true
  },
  {
    id: 3,
    firstName: 'Emma',
    lastName: 'Rodriguez',
    email: 'emma.rodriguez@company.com',
    role: 'UX Designer',
    avatar: '/avatars/emma-rodriguez.jpg',
    joinDate: '2023-03-10T00:00:00Z',
    lastLogin: '2024-01-15T11:20:00Z',
    projectsCount: 4,
    tasksCompleted: 89,
    isActive: true
  },
  {
    id: 4,
    firstName: 'David',
    lastName: 'Thompson',
    email: 'david.thompson@company.com',
    role: 'Backend Developer',
    avatar: '/avatars/david-thompson.jpg',
    joinDate: '2023-02-01T00:00:00Z',
    lastLogin: '2024-01-15T09:15:00Z',
    projectsCount: 6,
    tasksCompleted: 156,
    isActive: true
  },
  {
    id: 5,
    firstName: 'Lisa',
    lastName: 'Wang',
    email: 'lisa.wang@company.com',
    role: 'QA Engineer',
    avatar: '/avatars/lisa-wang.jpg',
    joinDate: '2022-08-15T00:00:00Z',
    lastLogin: '2024-01-15T13:00:00Z',
    projectsCount: 7,
    tasksCompleted: 234,
    isActive: true
  },
  {
    id: 6,
    firstName: 'Alex',
    lastName: 'Martinez',
    email: 'alex.martinez@company.com',
    role: 'Frontend Developer',
    avatar: '/avatars/alex-martinez.jpg',
    joinDate: '2023-05-20T00:00:00Z',
    lastLogin: '2024-01-15T15:30:00Z',
    projectsCount: 3,
    tasksCompleted: 78,
    isActive: true
  },
  {
    id: 7,
    firstName: 'Rachel',
    lastName: 'Brown',
    email: 'rachel.brown@company.com',
    role: 'Product Owner',
    avatar: '/avatars/rachel-brown.jpg',
    joinDate: '2022-04-12T00:00:00Z',
    lastLogin: '2024-01-15T10:45:00Z',
    projectsCount: 9,
    tasksCompleted: 167,
    isActive: true
  },
  {
    id: 8,
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@company.com',
    role: 'DevOps Engineer',
    avatar: '/avatars/james-wilson.jpg',
    joinDate: '2023-06-30T00:00:00Z',
    lastLogin: '2024-01-15T12:10:00Z',
    projectsCount: 4,
    tasksCompleted: 92,
    isActive: true
  }
];

// Teams
export const teams = [
  {
    id: 1,
    name: 'Product Development',
    description: 'Core product development and feature implementation team',
    memberCount: 8,
    projectCount: 5,
    leadId: 1,
    members: [1, 2, 3, 4, 6],
    createdAt: '2023-01-01T00:00:00Z',
    isActive: true
  },
  {
    id: 2,
    name: 'Quality Assurance',
    description: 'Testing, quality control, and process improvement team',
    memberCount: 4,
    projectCount: 3,
    leadId: 5,
    members: [5, 7],
    createdAt: '2023-01-15T00:00:00Z',
    isActive: true
  },
  {
    id: 3,
    name: 'Infrastructure',
    description: 'DevOps, deployment, and system administration team',
    memberCount: 3,
    projectCount: 2,
    leadId: 8,
    members: [8, 4],
    createdAt: '2023-02-01T00:00:00Z',
    isActive: true
  },
  {
    id: 4,
    name: 'Design System',
    description: 'UI/UX design and design system maintenance team',
    memberCount: 2,
    projectCount: 4,
    leadId: 3,
    members: [3, 6],
    createdAt: '2023-03-01T00:00:00Z',
    isActive: true
  },
  {
    id: 5,
    name: 'Mobile Team',
    description: 'Mobile application development and maintenance',
    memberCount: 5,
    projectCount: 2,
    leadId: 2,
    members: [2, 4, 6],
    createdAt: '2023-04-01T00:00:00Z',
    isActive: true
  }
];

// Projects
export const projects = [
  {
    id: 1,
    name: 'E-commerce Platform Redesign',
    description: 'Complete overhaul of the customer-facing e-commerce platform with modern UI and improved performance',
    status: 'In Progress',
    priority: 'High',
    progress: 67,
    startDate: '2023-10-01T00:00:00Z',
    endDate: '2024-03-15T00:00:00Z',
    teamId: 1,
    managerId: 1,
    memberIds: [1, 2, 3, 6],
    taskCount: 24,
    completedTasks: 16,
    budget: 150000,
    tags: ['frontend', 'ux', 'performance']
  },
  {
    id: 2,
    name: 'Mobile App MVP',
    description: 'Development of minimum viable product for iOS and Android mobile applications',
    status: 'In Progress',
    priority: 'High',
    progress: 43,
    startDate: '2023-11-15T00:00:00Z',
    endDate: '2024-04-30T00:00:00Z',
    teamId: 5,
    managerId: 2,
    memberIds: [2, 4, 6, 8],
    taskCount: 32,
    completedTasks: 14,
    budget: 200000,
    tags: ['mobile', 'react-native', 'mvp']
  },
  {
    id: 3,
    name: 'API Gateway Implementation',
    description: 'Implementing centralized API gateway for microservices architecture',
    status: 'Planning',
    priority: 'Medium',
    progress: 15,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-06-30T00:00:00Z',
    teamId: 3,
    managerId: 8,
    memberIds: [4, 8],
    taskCount: 18,
    completedTasks: 3,
    budget: 80000,
    tags: ['backend', 'microservices', 'infrastructure']
  },
  {
    id: 4,
    name: 'Design System 2.0',
    description: 'Creation of comprehensive design system with component library and documentation',
    status: 'In Progress',
    priority: 'Medium',
    progress: 78,
    startDate: '2023-09-01T00:00:00Z',
    endDate: '2024-02-29T00:00:00Z',
    teamId: 4,
    managerId: 3,
    memberIds: [3, 6],
    taskCount: 15,
    completedTasks: 12,
    budget: 65000,
    tags: ['design', 'components', 'documentation']
  },
  {
    id: 5,
    name: 'Customer Analytics Dashboard',
    description: 'Real-time analytics dashboard for customer behavior and business intelligence',
    status: 'Completed',
    priority: 'Low',
    progress: 100,
    startDate: '2023-06-01T00:00:00Z',
    endDate: '2023-12-15T00:00:00Z',
    teamId: 1,
    managerId: 7,
    memberIds: [1, 2, 5],
    taskCount: 21,
    completedTasks: 21,
    budget: 120000,
    tags: ['analytics', 'dashboard', 'business-intelligence']
  },
  {
    id: 6,
    name: 'Security Audit & Compliance',
    description: 'Comprehensive security audit and implementation of compliance measures',
    status: 'On Hold',
    priority: 'High',
    progress: 25,
    startDate: '2023-12-01T00:00:00Z',
    endDate: '2024-05-31T00:00:00Z',
    teamId: 3,
    managerId: 8,
    memberIds: [4, 5, 8],
    taskCount: 12,
    completedTasks: 3,
    budget: 95000,
    tags: ['security', 'compliance', 'audit']
  },
  {
    id: 7,
    name: 'Performance Optimization',
    description: 'System-wide performance improvements and optimization initiatives',
    status: 'In Progress',
    priority: 'Medium',
    progress: 52,
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2024-07-15T00:00:00Z',
    teamId: 1,
    managerId: 2,
    memberIds: [2, 4, 8],
    taskCount: 16,
    completedTasks: 8,
    budget: 75000,
    tags: ['performance', 'optimization', 'infrastructure']
  },
  {
    id: 8,
    name: 'User Onboarding Flow',
    description: 'Redesigned user onboarding experience with improved conversion rates',
    status: 'Planning',
    priority: 'Low',
    progress: 8,
    startDate: '2024-02-01T00:00:00Z',
    endDate: '2024-08-31T00:00:00Z',
    teamId: 4,
    managerId: 3,
    memberIds: [1, 3, 6],
    taskCount: 14,
    completedTasks: 1,
    budget: 55000,
    tags: ['ux', 'onboarding', 'conversion']
  }
];

// Tasks
export const tasks = [
  {
    id: 1,
    title: 'Setup project repository and CI/CD pipeline',
    description: 'Initialize Git repository, configure GitHub Actions for automated testing and deployment',
    status: 'Completed',
    priority: 'High',
    projectId: 1,
    assigneeId: 8,
    reporterId: 1,
    estimatedHours: 8,
    actualHours: 6,
    dueDate: '2023-10-05T00:00:00Z',
    createdAt: '2023-10-01T09:00:00Z',
    updatedAt: '2023-10-04T16:30:00Z',
    tags: ['setup', 'devops', 'ci-cd']
  },
  {
    id: 2,
    title: 'Design new product catalog interface',
    description: 'Create wireframes and high-fidelity mockups for the new product catalog with improved filtering and search',
    status: 'In Progress',
    priority: 'High',
    projectId: 1,
    assigneeId: 3,
    reporterId: 1,
    estimatedHours: 24,
    actualHours: 16,
    dueDate: '2024-01-20T00:00:00Z',
    createdAt: '2023-10-15T10:30:00Z',
    updatedAt: '2024-01-15T14:15:00Z',
    tags: ['design', 'ui', 'catalog']
  },
  {
    id: 3,
    title: 'Implement user authentication system',
    description: 'Build secure authentication with JWT tokens, password reset, and social login options',
    status: 'In Progress',
    priority: 'High',
    projectId: 2,
    assigneeId: 4,
    reporterId: 2,
    estimatedHours: 32,
    actualHours: 18,
    dueDate: '2024-01-25T00:00:00Z',
    createdAt: '2023-11-20T08:15:00Z',
    updatedAt: '2024-01-14T11:45:00Z',
    tags: ['authentication', 'security', 'backend']
  },
  {
    id: 4,
    title: 'Create responsive navigation component',
    description: 'Develop mobile-first navigation component with hamburger menu and smooth animations',
    status: 'To Do',
    priority: 'Medium',
    projectId: 2,
    assigneeId: 6,
    reporterId: 2,
    estimatedHours: 16,
    actualHours: 0,
    dueDate: '2024-02-01T00:00:00Z',
    createdAt: '2024-01-10T13:20:00Z',
    updatedAt: '2024-01-10T13:20:00Z',
    tags: ['frontend', 'navigation', 'responsive']
  },
  {
    id: 5,
    title: 'Set up API gateway configuration',
    description: 'Configure Kong API Gateway with rate limiting, authentication, and service discovery',
    status: 'To Do',
    priority: 'High',
    projectId: 3,
    assigneeId: 8,
    reporterId: 8,
    estimatedHours: 20,
    actualHours: 0,
    dueDate: '2024-01-30T00:00:00Z',
    createdAt: '2024-01-05T09:45:00Z',
    updatedAt: '2024-01-05T09:45:00Z',
    tags: ['api-gateway', 'infrastructure', 'configuration']
  },
  {
    id: 6,
    title: 'Document component API specifications',
    description: 'Write comprehensive documentation for all design system components with usage examples',
    status: 'In Progress',
    priority: 'Medium',
    projectId: 4,
    assigneeId: 3,
    reporterId: 3,
    estimatedHours: 12,
    actualHours: 8,
    dueDate: '2024-02-15T00:00:00Z',
    createdAt: '2024-01-08T14:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    tags: ['documentation', 'components', 'api']
  },
  {
    id: 7,
    title: 'Implement real-time data visualization',
    description: 'Create interactive charts and graphs for real-time analytics dashboard using D3.js',
    status: 'Completed',
    priority: 'High',
    projectId: 5,
    assigneeId: 2,
    reporterId: 7,
    estimatedHours: 28,
    actualHours: 32,
    dueDate: '2023-11-30T00:00:00Z',
    createdAt: '2023-11-01T11:15:00Z',
    updatedAt: '2023-11-28T17:45:00Z',
    tags: ['visualization', 'charts', 'real-time']
  },
  {
    id: 8,
    title: 'Conduct penetration testing',
    description: 'Perform comprehensive security testing to identify vulnerabilities in the application',
    status: 'On Hold',
    priority: 'High',
    projectId: 6,
    assigneeId: 5,
    reporterId: 8,
    estimatedHours: 40,
    actualHours: 12,
    dueDate: '2024-03-15T00:00:00Z',
    createdAt: '2023-12-05T16:20:00Z',
    updatedAt: '2024-01-10T09:00:00Z',
    tags: ['security', 'testing', 'penetration']
  },
  {
    id: 9,
    title: 'Optimize database query performance',
    description: 'Analyze and optimize slow database queries, implement proper indexing strategies',
    status: 'In Progress',
    priority: 'Medium',
    projectId: 7,
    assigneeId: 4,
    reporterId: 2,
    estimatedHours: 16,
    actualHours: 9,
    dueDate: '2024-02-10T00:00:00Z',
    createdAt: '2024-01-16T10:45:00Z',
    updatedAt: '2024-01-15T15:20:00Z',
    tags: ['database', 'performance', 'optimization']
  },
  {
    id: 10,
    title: 'Create user journey wireframes',
    description: 'Design wireframes for the complete user onboarding journey from signup to first task completion',
    status: 'To Do',
    priority: 'Medium',
    projectId: 8,
    assigneeId: 3,
    reporterId: 3,
    estimatedHours: 20,
    actualHours: 0,
    dueDate: '2024-02-20T00:00:00Z',
    createdAt: '2024-02-01T14:30:00Z',
    updatedAt: '2024-02-01T14:30:00Z',
    tags: ['wireframes', 'user-journey', 'onboarding']
  }
];

// Notifications
export const notifications = [
  {
    id: 1,
    type: 'task_assigned',
    title: 'New task assigned',
    message: 'You have been assigned to "Implement user authentication system"',
    userId: 4,
    isRead: false,
    createdAt: '2024-01-15T16:30:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 3
  },
  {
    id: 2,
    type: 'task_completed',
    title: 'Task completed',
    message: 'Sarah Johnson completed "Setup project repository and CI/CD pipeline"',
    userId: 1,
    isRead: true,
    createdAt: '2024-01-15T14:45:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 1
  },
  {
    id: 3,
    type: 'project_update',
    title: 'Project status update',
    message: 'E-commerce Platform Redesign progress updated to 67%',
    userId: 2,
    isRead: false,
    createdAt: '2024-01-15T13:20:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 1
  },
  {
    id: 4,
    type: 'deadline_approaching',
    title: 'Deadline approaching',
    message: 'Task "Design new product catalog interface" is due in 5 days',
    userId: 3,
    isRead: false,
    createdAt: '2024-01-15T12:00:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 2
  },
  {
    id: 5,
    type: 'team_invitation',
    title: 'Team invitation',
    message: 'You have been invited to join the Mobile Team',
    userId: 6,
    isRead: true,
    createdAt: '2024-01-15T10:15:00Z',
    relatedEntityType: 'team',
    relatedEntityId: 5
  },
  {
    id: 6,
    type: 'comment_added',
    title: 'New comment',
    message: 'Michael Chen commented on "API Gateway Implementation"',
    userId: 8,
    isRead: false,
    createdAt: '2024-01-15T09:30:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 3
  },
  {
    id: 7,
    type: 'task_overdue',
    title: 'Task overdue',
    message: 'Task "Conduct penetration testing" is overdue',
    userId: 5,
    isRead: false,
    createdAt: '2024-01-15T08:45:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 8
  },
  {
    id: 8,
    type: 'project_milestone',
    title: 'Milestone reached',
    message: 'Design System 2.0 reached 75% completion milestone',
    userId: 3,
    isRead: true,
    createdAt: '2024-01-14T17:00:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 4
  }
];

// User Activity Log
export const userActivities = [
  {
    id: 1,
    userId: 1,
    action: 'task_created',
    description: 'Created task "Setup project repository and CI/CD pipeline"',
    timestamp: '2024-01-15T16:45:00Z',
    projectName: 'E-commerce Platform Redesign',
    taskName: 'Setup project repository and CI/CD pipeline',
    details: {
      entityType: 'task',
      entityId: 1,
      changes: ['status: created']
    }
  },
  {
    id: 2,
    userId: 2,
    action: 'project_updated',
    description: 'Updated project progress to 43%',
    timestamp: '2024-01-15T15:30:00Z',
    projectName: 'Mobile App MVP',
    taskName: null,
    details: {
      entityType: 'project',
      entityId: 2,
      changes: ['progress: 38% -> 43%']
    }
  },
  {
    id: 3,
    userId: 3,
    action: 'task_commented',
    description: 'Added comment to "Design new product catalog interface"',
    timestamp: '2024-01-15T14:20:00Z',
    projectName: 'E-commerce Platform Redesign',
    taskName: 'Design new product catalog interface',
    details: {
      entityType: 'task',
      entityId: 2,
      changes: ['comment added']
    }
  },
  {
    id: 4,
    userId: 4,
    action: 'task_status_changed',
    description: 'Changed task status from "To Do" to "In Progress"',
    timestamp: '2024-01-15T13:15:00Z',
    projectName: 'Mobile App MVP',
    taskName: 'Implement user authentication system',
    details: {
      entityType: 'task',
      entityId: 3,
      changes: ['status: To Do -> In Progress']
    }
  },
  {
    id: 5,
    userId: 5,
    action: 'task_assigned',
    description: 'Was assigned to task "Conduct penetration testing"',
    timestamp: '2024-01-15T12:45:00Z',
    projectName: 'Security Audit & Compliance',
    taskName: 'Conduct penetration testing',
    details: {
      entityType: 'task',
      entityId: 8,
      changes: ['assignee: unassigned -> Lisa Wang']
    }
  },
  {
    id: 6,
    userId: 6,
    action: 'team_joined',
    description: 'Joined the Mobile Team',
    timestamp: '2024-01-15T11:30:00Z',
    projectName: null,
    taskName: null,
    details: {
      entityType: 'team',
      entityId: 5,
      changes: ['member added']
    }
  },
  {
    id: 7,
    userId: 7,
    action: 'project_created',
    description: 'Created project "User Onboarding Flow"',
    timestamp: '2024-01-15T10:15:00Z',
    projectName: 'User Onboarding Flow',
    taskName: null,
    details: {
      entityType: 'project',
      entityId: 8,
      changes: ['status: created']
    }
  },
  {
    id: 8,
    userId: 8,
    action: 'task_completed',
    description: 'Completed task "Setup project repository and CI/CD pipeline"',
    timestamp: '2024-01-15T09:20:00Z',
    projectName: 'E-commerce Platform Redesign',
    taskName: 'Setup project repository and CI/CD pipeline',
    details: {
      entityType: 'task',
      entityId: 1,
      changes: ['status: In Progress -> Completed']
    }
  },
  {
    id: 9,
    userId: 2,
    action: 'task_time_logged',
    description: 'Logged 4 hours of work on "Implement real-time data visualization"',
    timestamp: '2024-01-15T08:45:00Z',
    projectName: 'Customer Analytics Dashboard',
    taskName: 'Implement real-time data visualization',
    details: {
      entityType: 'task',
      entityId: 7,
      changes: ['actualHours: 28 -> 32']
    }
  },
  {
    id: 10,
    userId: 3,
    action: 'task_updated',
    description: 'Updated task description for "Document component API specifications"',
    timestamp: '2024-01-15T08:00:00Z',
    projectName: 'Design System 2.0',
    taskName: 'Document component API specifications',
    details: {
      entityType: 'task',
      entityId: 6,
      changes: ['description updated']
    }
  },
  {
    id: 11,
    userId: 1,
    action: 'project_milestone',
    description: 'Project reached 67% completion milestone',
    timestamp: '2024-01-14T17:30:00Z',
    projectName: 'E-commerce Platform Redesign',
    taskName: null,
    details: {
      entityType: 'project',
      entityId: 1,
      changes: ['milestone: 67% completed']
    }
  },
  {
    id: 12,
    userId: 4,
    action: 'task_priority_changed',
    description: 'Changed task priority from Medium to High',
    timestamp: '2024-01-14T16:15:00Z',
    projectName: 'API Gateway Implementation',
    taskName: 'Set up API gateway configuration',
    details: {
      entityType: 'task',
      entityId: 5,
      changes: ['priority: Medium -> High']
    }
  },
  {
    id: 13,
    userId: 6,
    action: 'task_created',
    description: 'Created task "Create responsive navigation component"',
    timestamp: '2024-01-14T15:40:00Z',
    projectName: 'Mobile App MVP',
    taskName: 'Create responsive navigation component',
    details: {
      entityType: 'task',
      entityId: 4,
      changes: ['status: created']
    }
  },
  {
    id: 14,
    userId: 8,
    action: 'project_status_changed',
    description: 'Changed project status from Planning to On Hold',
    timestamp: '2024-01-14T14:25:00Z',
    projectName: 'Security Audit & Compliance',
    taskName: null,
    details: {
      entityType: 'project',
      entityId: 6,
      changes: ['status: Planning -> On Hold']
    }
  },
  {
    id: 15,
    userId: 5,
    action: 'task_reviewed',
    description: 'Reviewed and approved task "Implement real-time data visualization"',
    timestamp: '2024-01-14T13:50:00Z',
    projectName: 'Customer Analytics Dashboard',
    taskName: 'Implement real-time data visualization',
    details: {
      entityType: 'task',
      entityId: 7,
      changes: ['status: In Review -> Approved']
    }
  }
];

// User Profile Data
export const userProfiles = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Project Manager',
    joinDate: '2023-01-15T00:00:00Z',
    avatar: '/avatars/sarah-johnson.jpg',
    projectsCount: 5,
    tasksCompleted: 127,
    lastLogin: '2024-01-15T14:30:00Z',
    bio: 'Experienced project manager with 8+ years in software development. Passionate about agile methodologies and team collaboration.',
    location: 'San Francisco, CA',
    timezone: 'PST',
    phoneNumber: '+1 (555) 123-4567',
    department: 'Product Development',
    skills: ['Project Management', 'Agile', 'Scrum', 'Team Leadership', 'Risk Management']
  }
];

// Notification Settings
export const notificationSettings = [
  {
    id: 1,
    userId: 1,
    emailTaskAssigned: true,
    emailStatusUpdates: true,
    emailProjectInvitations: true,
    emailWeeklyDigest: true,
    inAppNotifications: true,
    inAppTaskAssigned: true,
    inAppStatusUpdates: true,
    inAppComments: true,
    inAppMentions: true,
    pushNotifications: false,
    pushTaskDeadlines: true,
    pushProjectUpdates: false,
    updatedAt: '2024-01-15T10:30:00Z'
  }
];

// Comments
export const comments = [
  {
    id: 1,
    taskId: 2,
    userId: 1,
    content: 'Great progress on the wireframes! The new filtering interface looks much more intuitive.',
    createdAt: '2024-01-15T14:20:00Z',
    updatedAt: '2024-01-15T14:20:00Z',
    parentCommentId: null
  },
  {
    id: 2,
    taskId: 2,
    userId: 3,
    content: 'Thanks! I\'ve also added some micro-interactions that should improve the user experience.',
    createdAt: '2024-01-15T14:35:00Z',
    updatedAt: '2024-01-15T14:35:00Z',
    parentCommentId: 1
  },
  {
    id: 3,
    taskId: 3,
    userId: 2,
    content: 'The JWT implementation is working well. Should we also add refresh token functionality?',
    createdAt: '2024-01-15T11:45:00Z',
    updatedAt: '2024-01-15T11:45:00Z',
    parentCommentId: null
  },
  {
    id: 4,
    taskId: 7,
    userId: 7,
    content: 'The real-time charts are performing excellently. Great work on the optimization!',
    createdAt: '2024-01-14T16:20:00Z',
    updatedAt: '2024-01-14T16:20:00Z',
    parentCommentId: null
  },
  {
    id: 5,
    taskId: 9,
    userId: 2,
    content: 'I\'ve identified 3 slow queries that need indexing. Working on the optimization now.',
    createdAt: '2024-01-15T15:10:00Z',
    updatedAt: '2024-01-15T15:10:00Z',
    parentCommentId: null
  }
];

// Default export with all mock data
export default {
  users,
  teams,
  projects,
  tasks,
  notifications,
  userActivities,
  userProfiles,
  notificationSettings,
  comments
};