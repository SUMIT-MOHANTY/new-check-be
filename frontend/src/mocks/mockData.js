// Mock data for the task management application
// This file provides realistic test data for all entities across the application

import { faker } from '@faker-js/faker';

// Utility function to generate consistent IDs
const generateId = () => Math.floor(Math.random() * 10000) + 1;

// Generate random date within a range
const randomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// User data
export const mockUsers = [
  {
    id: 1,
    email: 'admin@taskmanager.com',
    firstName: 'Admin',
    lastName: 'User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'admin',
    isActive: true,
    dateJoined: '2023-01-15T10:00:00Z',
    lastLogin: '2024-01-15T09:30:00Z'
  },
  {
    id: 2,
    email: 'sarah.chen@company.com',
    firstName: 'Sarah',
    lastName: 'Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'project_manager',
    isActive: true,
    dateJoined: '2023-02-20T10:00:00Z',
    lastLogin: '2024-01-15T08:45:00Z'
  },
  {
    id: 3,
    email: 'mike.johnson@company.com',
    firstName: 'Mike',
    lastName: 'Johnson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'developer',
    isActive: true,
    dateJoined: '2023-03-10T10:00:00Z',
    lastLogin: '2024-01-14T16:20:00Z'
  },
  {
    id: 4,
    email: 'emily.davis@company.com',
    firstName: 'Emily',
    lastName: 'Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'designer',
    isActive: true,
    dateJoined: '2023-03-25T10:00:00Z',
    lastLogin: '2024-01-15T07:15:00Z'
  },
  {
    id: 5,
    email: 'alex.rodriguez@company.com',
    firstName: 'Alex',
    lastName: 'Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'developer',
    isActive: true,
    dateJoined: '2023-04-12T10:00:00Z',
    lastLogin: '2024-01-15T11:00:00Z'
  },
  {
    id: 6,
    email: 'lisa.wang@company.com',
    firstName: 'Lisa',
    lastName: 'Wang',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    role: 'qa_tester',
    isActive: true,
    dateJoined: '2023-05-08T10:00:00Z',
    lastLogin: '2024-01-14T18:30:00Z'
  },
  {
    id: 7,
    email: 'david.brown@company.com',
    firstName: 'David',
    lastName: 'Brown',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    role: 'developer',
    isActive: true,
    dateJoined: '2023-06-15T10:00:00Z',
    lastLogin: '2024-01-15T10:45:00Z'
  },
  {
    id: 8,
    email: 'jessica.taylor@company.com',
    firstName: 'Jessica',
    lastName: 'Taylor',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    role: 'project_manager',
    isActive: true,
    dateJoined: '2023-07-01T10:00:00Z',
    lastLogin: '2024-01-15T12:00:00Z'
  }
];

// Team data
export const mockTeams = [
  {
    id: 1,
    name: 'Frontend Development',
    description: 'Responsible for user interface development and user experience design',
    createdBy: 2,
    createdAt: '2023-01-20T10:00:00Z',
    members: [
      { userId: 2, role: 'team_lead', joinedAt: '2023-01-20T10:00:00Z' },
      { userId: 4, role: 'designer', joinedAt: '2023-03-25T10:00:00Z' },
      { userId: 3, role: 'developer', joinedAt: '2023-03-10T10:00:00Z' },
      { userId: 5, role: 'developer', joinedAt: '2023-04-12T10:00:00Z' }
    ]
  },
  {
    id: 2,
    name: 'Backend Development',
    description: 'API development, database management, and server infrastructure',
    createdBy: 8,
    createdAt: '2023-02-01T10:00:00Z',
    members: [
      { userId: 8, role: 'team_lead', joinedAt: '2023-02-01T10:00:00Z' },
      { userId: 7, role: 'developer', joinedAt: '2023-06-15T10:00:00Z' },
      { userId: 5, role: 'developer', joinedAt: '2023-04-12T10:00:00Z' }
    ]
  },
  {
    id: 3,
    name: 'Quality Assurance',
    description: 'Testing, quality control, and bug tracking',
    createdBy: 6,
    createdAt: '2023-02-15T10:00:00Z',
    members: [
      { userId: 6, role: 'team_lead', joinedAt: '2023-02-15T10:00:00Z' },
      { userId: 3, role: 'developer', joinedAt: '2023-03-10T10:00:00Z' }
    ]
  }
];

// Project data
export const mockProjects = [
  {
    id: 1,
    name: 'Mobile App Redesign',
    description: 'Complete redesign of the mobile application with modern UI/UX principles, improved performance, and enhanced user experience. This project includes user research, wireframing, prototyping, and implementation of the new design system.',
    deadline: '2024-03-15T23:59:59Z',
    status: 'Active',
    createdBy: 2,
    createdAt: '2023-12-01T10:00:00Z',
    teamMembers: [
      { userId: 2, userName: 'Sarah Chen', role: 'Project Manager', joinedAt: '2023-12-01T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
      { userId: 4, userName: 'Emily Davis', role: 'UI/UX Designer', joinedAt: '2023-12-01T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
      { userId: 3, userName: 'Mike Johnson', role: 'Frontend Developer', joinedAt: '2023-12-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
      { userId: 5, userName: 'Alex Rodriguez', role: 'Mobile Developer', joinedAt: '2023-12-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 24,
    tasksCompleted: 16
  },
  {
    id: 2,
    name: 'API Integration Project',
    description: 'Integration with third-party APIs for payment processing, analytics, and customer support. This includes designing API endpoints, implementing authentication, error handling, and comprehensive testing.',
    deadline: '2024-02-28T23:59:59Z',
    status: 'Active',
    createdBy: 8,
    createdAt: '2023-11-15T10:00:00Z',
    teamMembers: [
      { userId: 8, userName: 'Jessica Taylor', role: 'Project Manager', joinedAt: '2023-11-15T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face' },
      { userId: 7, userName: 'David Brown', role: 'Backend Developer', joinedAt: '2023-11-15T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face' },
      { userId: 5, userName: 'Alex Rodriguez', role: 'Backend Developer', joinedAt: '2023-11-20T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
      { userId: 6, userName: 'Lisa Wang', role: 'QA Engineer', joinedAt: '2023-11-25T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 18,
    tasksCompleted: 12
  },
  {
    id: 3,
    name: 'User Research Initiative',
    description: 'Comprehensive user research project to understand customer needs, behavior patterns, and pain points. Includes surveys, interviews, usability testing, and data analysis to inform product decisions.',
    deadline: '2024-04-30T23:59:59Z',
    status: 'Active',
    createdBy: 2,
    createdAt: '2024-01-10T10:00:00Z',
    teamMembers: [
      { userId: 2, userName: 'Sarah Chen', role: 'Research Lead', joinedAt: '2024-01-10T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
      { userId: 4, userName: 'Emily Davis', role: 'UX Researcher', joinedAt: '2024-01-10T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 15,
    tasksCompleted: 3
  },
  {
    id: 4,
    name: 'Marketing Campaign Platform',
    description: 'Development of an internal platform for managing marketing campaigns, tracking performance metrics, and automating campaign workflows. Features include drag-and-drop campaign builder and real-time analytics.',
    deadline: '2024-05-15T23:59:59Z',
    status: 'On Hold',
    createdBy: 8,
    createdAt: '2023-10-01T10:00:00Z',
    teamMembers: [
      { userId: 8, userName: 'Jessica Taylor', role: 'Project Manager', joinedAt: '2023-10-01T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face' },
      { userId: 3, userName: 'Mike Johnson', role: 'Frontend Developer', joinedAt: '2023-10-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
      { userId: 7, userName: 'David Brown', role: 'Backend Developer', joinedAt: '2023-10-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 21,
    tasksCompleted: 8
  },
  {
    id: 5,
    name: 'E-commerce Platform Upgrade',
    description: 'Major upgrade to the e-commerce platform including new checkout flow, inventory management system, and customer portal. Focus on performance optimization and mobile responsiveness.',
    deadline: '2024-06-30T23:59:59Z',
    status: 'Active',
    createdBy: 2,
    createdAt: '2024-01-05T10:00:00Z',
    teamMembers: [
      { userId: 2, userName: 'Sarah Chen', role: 'Project Manager', joinedAt: '2024-01-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
      { userId: 3, userName: 'Mike Johnson', role: 'Frontend Developer', joinedAt: '2024-01-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
      { userId: 5, userName: 'Alex Rodriguez', role: 'Frontend Developer', joinedAt: '2024-01-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
      { userId: 7, userName: 'David Brown', role: 'Backend Developer', joinedAt: '2024-01-08T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face' },
      { userId: 6, userName: 'Lisa Wang', role: 'QA Engineer', joinedAt: '2024-01-10T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 32,
    tasksCompleted: 5
  },
  {
    id: 6,
    name: 'Security Audit & Compliance',
    description: 'Comprehensive security audit of all systems, implementation of compliance measures for GDPR and SOX, and security training for development team.',
    deadline: '2024-03-31T23:59:59Z',
    status: 'Completed',
    createdBy: 1,
    createdAt: '2023-09-01T10:00:00Z',
    teamMembers: [
      { userId: 1, userName: 'Admin User', role: 'Security Lead', joinedAt: '2023-09-01T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
      { userId: 7, userName: 'David Brown', role: 'Backend Developer', joinedAt: '2023-09-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face' },
      { userId: 6, userName: 'Lisa Wang', role: 'Security Tester', joinedAt: '2023-09-05T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 12,
    tasksCompleted: 12
  },
  {
    id: 7,
    name: 'Customer Support Portal',
    description: 'New customer support portal with ticket management, knowledge base, live chat integration, and customer satisfaction tracking.',
    deadline: '2024-07-31T23:59:59Z',
    status: 'Active',
    createdBy: 8,
    createdAt: '2024-01-15T10:00:00Z',
    teamMembers: [
      { userId: 8, userName: 'Jessica Taylor', role: 'Project Manager', joinedAt: '2024-01-15T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face' },
      { userId: 4, userName: 'Emily Davis', role: 'UI/UX Designer', joinedAt: '2024-01-15T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
      { userId: 3, userName: 'Mike Johnson', role: 'Frontend Developer', joinedAt: '2024-01-16T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 19,
    tasksCompleted: 1
  },
  {
    id: 8,
    name: 'Data Analytics Dashboard',
    description: 'Advanced analytics dashboard for business intelligence with real-time data visualization, custom reports, and automated insights generation.',
    deadline: '2024-08-15T23:59:59Z',
    status: 'Active',
    createdBy: 2,
    createdAt: '2023-12-20T10:00:00Z',
    teamMembers: [
      { userId: 2, userName: 'Sarah Chen', role: 'Project Manager', joinedAt: '2023-12-20T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
      { userId: 5, userName: 'Alex Rodriguez', role: 'Data Developer', joinedAt: '2023-12-20T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
      { userId: 7, userName: 'David Brown', role: 'Backend Developer', joinedAt: '2023-12-22T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face' },
      { userId: 4, userName: 'Emily Davis', role: 'Data Visualization Designer', joinedAt: '2023-12-25T10:00:00Z', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' }
    ],
    tasksTotal: 26,
    tasksCompleted: 9
  }
];

// Task data
export const mockTasks = [
  {
    id: 1,
    title: 'Design new user interface mockups',
    description: 'Create comprehensive mockups for the mobile app redesign including all major screens and user flows',
    priority: 'High',
    status: 'In Progress',
    projectId: 1,
    assignedTo: 4,
    assignedToName: 'Emily Davis',
    createdBy: 2,
    createdAt: '2024-01-10T10:00:00Z',
    dueDate: '2024-01-25T23:59:59Z',
    estimatedHours: 32,
    actualHours: 18,
    tags: ['design', 'ui', 'mockups']
  },
  {
    id: 2,
    title: 'Implement user authentication API',
    description: 'Develop secure authentication endpoints with JWT tokens, password hashing, and session management',
    priority: 'High',
    status: 'In Progress',
    projectId: 2,
    assignedTo: 7,
    assignedToName: 'David Brown',
    createdBy: 8,
    createdAt: '2024-01-08T10:00:00Z',
    dueDate: '2024-01-30T23:59:59Z',
    estimatedHours: 24,
    actualHours: 16,
    tags: ['backend', 'api', 'security']
  },
  {
    id: 3,
    title: 'Conduct user interviews',
    description: 'Interview 15 users to understand their pain points and usage patterns',
    priority: 'Medium',
    status: 'Todo',
    projectId: 3,
    assignedTo: 2,
    assignedToName: 'Sarah Chen',
    createdBy: 2,
    createdAt: '2024-01-12T10:00:00Z',
    dueDate: '2024-02-15T23:59:59Z',
    estimatedHours: 40,
    actualHours: 0,
    tags: ['research', 'interviews']
  },
  {
    id: 4,
    title: 'Set up payment gateway integration',
    description: 'Integrate Stripe payment processing with proper error handling and webhook setup',
    priority: 'High',
    status: 'Done',
    projectId: 2,
    assignedTo: 5,
    assignedToName: 'Alex Rodriguez',
    createdBy: 8,
    createdAt: '2024-01-05T10:00:00Z',
    dueDate: '2024-01-20T23:59:59Z',
    completedAt: '2024-01-18T14:30:00Z',
    estimatedHours: 16,
    actualHours: 14,
    tags: ['integration', 'payments', 'stripe']
  },
  {
    id: 5,
    title: 'Create responsive navigation component',
    description: 'Build a responsive navigation component that works across all device sizes',
    priority: 'Medium',
    status: 'In Progress',
    projectId: 1,
    assignedTo: 3,
    assignedToName: 'Mike Johnson',
    createdBy: 2,
    createdAt: '2024-01-11T10:00:00Z',
    dueDate: '2024-01-28T23:59:59Z',
    estimatedHours: 12,
    actualHours: 8,
    tags: ['frontend', 'component', 'responsive']
  },
  {
    id: 6,
    title: 'Write API documentation',
    description: 'Complete API documentation with examples and integration guides',
    priority: 'Low',
    status: 'Todo',
    projectId: 2,
    assignedTo: 7,
    assignedToName: 'David Brown',
    createdBy: 8,
    createdAt: '2024-01-09T10:00:00Z',
    dueDate: '2024-02-10T23:59:59Z',
    estimatedHours: 8,
    actualHours: 0,
    tags: ['documentation', 'api']
  },
  {
    id: 7,
    title: 'Perform security testing',
    description: 'Comprehensive security testing including penetration testing and vulnerability assessment',
    priority: 'High',
    status: 'Done',
    projectId: 6,
    assignedTo: 6,
    assignedToName: 'Lisa Wang',
    createdBy: 1,
    createdAt: '2023-11-01T10:00:00Z',
    dueDate: '2023-12-15T23:59:59Z',
    completedAt: '2023-12-10T16:45:00Z',
    estimatedHours: 32,
    actualHours: 35,
    tags: ['security', 'testing', 'compliance']
  },
  {
    id: 8,
    title: 'Design database schema',
    description: 'Design normalized database schema for the new customer support system',
    priority: 'High',
    status: 'In Progress',
    projectId: 7,
    assignedTo: 7,
    assignedToName: 'David Brown',
    createdBy: 8,
    createdAt: '2024-01-16T10:00:00Z',
    dueDate: '2024-02-01T23:59:59Z',
    estimatedHours: 16,
    actualHours: 6,
    tags: ['database', 'schema', 'design']
  },
  {
    id: 9,
    title: 'Create data visualization components',
    description: 'Build reusable chart components for the analytics dashboard',
    priority: 'Medium',
    status: 'In Progress',
    projectId: 8,
    assignedTo: 5,
    assignedToName: 'Alex Rodriguez',
    createdBy: 2,
    createdAt: '2024-01-12T10:00:00Z',
    dueDate: '2024-02-20T23:59:59Z',
    estimatedHours: 28,
    actualHours: 12,
    tags: ['frontend', 'charts', 'visualization']
  },
  {
    id: 10,
    title: 'Implement real-time notifications',
    description: 'Add real-time notification system using WebSockets for instant updates',
    priority: 'Medium',
    status: 'Todo',
    projectId: 7,
    assignedTo: 3,
    assignedToName: 'Mike Johnson',
    createdBy: 8,
    createdAt: '2024-01-17T10:00:00Z',
    dueDate: '2024-03-01T23:59:59Z',
    estimatedHours: 20,
    actualHours: 0,
    tags: ['realtime', 'websockets', 'notifications']
  }
];

// Notification data
export const mockNotifications = [
  {
    id: 1,
    type: 'task_assigned',
    title: 'New Task Assigned',
    message: 'You have been assigned to "Design new user interface mockups"',
    userId: 4,
    isRead: false,
    createdAt: '2024-01-15T09:30:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 1
  },
  {
    id: 2,
    type: 'project_deadline',
    title: 'Project Deadline Approaching',
    message: 'Mobile App Redesign deadline is in 7 days',
    userId: 2,
    isRead: true,
    createdAt: '2024-01-14T10:00:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 1
  },
  {
    id: 3,
    type: 'task_completed',
    title: 'Task Completed',
    message: 'Alex Rodriguez completed "Set up payment gateway integration"',
    userId: 8,
    isRead: false,
    createdAt: '2024-01-13T14:30:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 4
  },
  {
    id: 4,
    type: 'team_member_added',
    title: 'New Team Member',
    message: 'Lisa Wang has been added to API Integration Project',
    userId: 8,
    isRead: false,
    createdAt: '2024-01-12T11:15:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 2
  },
  {
    id: 5,
    type: 'task_overdue',
    title: 'Task Overdue',
    message: 'Task "Conduct user interviews" is overdue',
    userId: 2,
    isRead: true,
    createdAt: '2024-01-11T08:00:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 3
  },
  {
    id: 6,
    type: 'project_status_changed',
    title: 'Project Status Updated',
    message: 'Security Audit & Compliance has been marked as completed',
    userId: 1,
    isRead: false,
    createdAt: '2024-01-10T16:00:00Z',
    relatedEntityType: 'project',
    relatedEntityId: 6
  },
  {
    id: 7,
    type: 'comment_added',
    title: 'New Comment',
    message: 'Mike Johnson commented on "Create responsive navigation component"',
    userId: 2,
    isRead: true,
    createdAt: '2024-01-09T15:20:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 5
  },
  {
    id: 8,
    type: 'task_priority_changed',
    title: 'Task Priority Updated',
    message: 'Priority of "Implement user authentication API" changed to High',
    userId: 7,
    isRead: false,
    createdAt: '2024-01-08T12:45:00Z',
    relatedEntityType: 'task',
    relatedEntityId: 2
  }
];

// Helper functions
export const getUserById = (id) => {
  return mockUsers.find(user => user.id === id);
};

export const getProjectById = (id) => {
  return mockProjects.find(project => project.id === id);
};

export const getTaskById = (id) => {
  return mockTasks.find(task => task.id === id);
};

export const getTeamById = (id) => {
  return mockTeams.find(team => team.id === id);
};

export const getTasksByProject = (projectId) => {
  return mockTasks.filter(task => task.projectId === projectId);
};

export const getNotificationsByUser = (userId) => {
  return mockNotifications.filter(notification => notification.userId === userId);
};

export const getUnreadNotifications = (userId) => {
  return mockNotifications.filter(notification => 
    notification.userId === userId && !notification.isRead
  );
};

export const getProjectsByUser = (userId) => {
  return mockProjects.filter(project => 
    project.teamMembers.some(member => member.userId === userId)
  );
};

export const getTasksByUser = (userId) => {
  return mockTasks.filter(task => task.assignedTo === userId);
};

// Export all mock data as a single object
export const mockData = {
  users: mockUsers,
  teams: mockTeams,
  projects: mockProjects,
  tasks: mockTasks,
  notifications: mockNotifications
};

// Default export
export default mockData;