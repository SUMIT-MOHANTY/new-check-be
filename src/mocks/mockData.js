// Mock data for development and testing
// This file provides realistic sample data for all entities in the task management system

// User data
export const users = [
  {
    id: 'user-1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    role: 'Project Manager',
    status: 'online',
    joinedAt: '2023-01-15T09:00:00Z',
    timezone: 'America/New_York'
  },
  {
    id: 'user-2',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'Senior Developer',
    status: 'online',
    joinedAt: '2022-11-03T14:30:00Z',
    timezone: 'America/Los_Angeles'
  },
  {
    id: 'user-3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'UX Designer',
    status: 'away',
    joinedAt: '2023-02-20T11:15:00Z',
    timezone: 'America/Chicago'
  },
  {
    id: 'user-4',
    name: 'David Kim',
    email: 'david.kim@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'DevOps Engineer',
    status: 'offline',
    joinedAt: '2022-08-12T16:45:00Z',
    timezone: 'Asia/Seoul'
  },
  {
    id: 'user-5',
    name: 'Lisa Thompson',
    email: 'lisa.thompson@company.com',
    avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face',
    role: 'QA Engineer',
    status: 'online',
    joinedAt: '2023-03-10T08:20:00Z',
    timezone: 'America/New_York'
  }
];

// Team data
export const teams = [
  {
    id: 'team-1',
    name: 'Frontend Development',
    description: 'Responsible for all client-side development and user interfaces',
    memberIds: ['user-1', 'user-2', 'user-3'],
    leaderId: 'user-1',
    createdAt: '2023-01-10T10:00:00Z',
    projectIds: ['project-1', 'project-2'],
    color: '#3B82F6'
  },
  {
    id: 'team-2',
    name: 'Backend Services',
    description: 'API development, database design, and server infrastructure',
    memberIds: ['user-2', 'user-4'],
    leaderId: 'user-4',
    createdAt: '2023-01-15T14:30:00Z',
    projectIds: ['project-1', 'project-3'],
    color: '#10B981'
  },
  {
    id: 'team-3',
    name: 'Quality Assurance',
    description: 'Testing, quality control, and release management',
    memberIds: ['user-5', 'user-1'],
    leaderId: 'user-5',
    createdAt: '2023-02-01T09:15:00Z',
    projectIds: ['project-1', 'project-2', 'project-3'],
    color: '#F59E0B'
  }
];

// Project data
export const projects = [
  {
    id: 'project-1',
    name: 'Task Management Platform',
    description: 'A comprehensive project management and collaboration tool for teams',
    status: 'active',
    priority: 'high',
    startDate: '2023-03-01T00:00:00Z',
    endDate: '2023-06-30T23:59:59Z',
    progress: 65,
    budget: 150000,
    ownerId: 'user-1',
    teamIds: ['team-1', 'team-2', 'team-3'],
    tags: ['web-app', 'collaboration', 'productivity'],
    color: '#8B5CF6'
  },
  {
    id: 'project-2',
    name: 'Mobile App Redesign',
    description: 'Complete UI/UX overhaul of the existing mobile application',
    status: 'active',
    priority: 'medium',
    startDate: '2023-04-15T00:00:00Z',
    endDate: '2023-08-15T23:59:59Z',
    progress: 30,
    budget: 80000,
    ownerId: 'user-3',
    teamIds: ['team-1', 'team-3'],
    tags: ['mobile', 'design', 'ux'],
    color: '#EC4899'
  },
  {
    id: 'project-3',
    name: 'API Gateway Migration',
    description: 'Migrate legacy API endpoints to new microservices architecture',
    status: 'planning',
    priority: 'high',
    startDate: '2023-05-01T00:00:00Z',
    endDate: '2023-09-30T23:59:59Z',
    progress: 10,
    budget: 200000,
    ownerId: 'user-4',
    teamIds: ['team-2'],
    tags: ['backend', 'microservices', 'migration'],
    color: '#06B6D4'
  }
];

// Task data
export const tasks = [
  {
    id: 'task-1',
    title: 'Implement user authentication system',
    description: 'Create login, registration, and password reset functionality with JWT tokens',
    status: 'in_progress',
    priority: 'high',
    assigneeId: 'user-2',
    creatorId: 'user-1',
    projectId: 'project-1',
    dueDate: '2023-04-15T17:00:00Z',
    createdAt: '2023-03-20T10:30:00Z',
    updatedAt: '2023-04-10T14:20:00Z',
    estimatedHours: 16,
    actualHours: 12,
    tags: ['backend', 'security', 'authentication']
  },
  {
    id: 'task-2',
    title: 'Design dashboard wireframes',
    description: 'Create low and high-fidelity wireframes for the main dashboard interface',
    status: 'completed',
    priority: 'medium',
    assigneeId: 'user-3',
    creatorId: 'user-1',
    projectId: 'project-1',
    dueDate: '2023-04-01T17:00:00Z',
    createdAt: '2023-03-15T09:00:00Z',
    updatedAt: '2023-03-30T16:45:00Z',
    estimatedHours: 8,
    actualHours: 10,
    tags: ['design', 'wireframes', 'ui']
  },
  {
    id: 'task-3',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment',
    status: 'todo',
    priority: 'high',
    assigneeId: 'user-4',
    creatorId: 'user-1',
    projectId: 'project-1',
    dueDate: '2023-04-20T17:00:00Z',
    createdAt: '2023-04-01T11:15:00Z',
    updatedAt: '2023-04-01T11:15:00Z',
    estimatedHours: 12,
    actualHours: 0,
    tags: ['devops', 'ci-cd', 'automation']
  },
  {
    id: 'task-4',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints with examples and response schemas',
    status: 'in_review',
    priority: 'medium',
    assigneeId: 'user-2',
    creatorId: 'user-4',
    projectId: 'project-3',
    dueDate: '2023-04-18T17:00:00Z',
    createdAt: '2023-04-05T13:30:00Z',
    updatedAt: '2023-04-12T10:20:00Z',
    estimatedHours: 6,
    actualHours: 5,
    tags: ['documentation', 'api', 'backend']
  },
  {
    id: 'task-5',
    title: 'Conduct user testing sessions',
    description: 'Organize and conduct usability testing with 10 target users',
    status: 'todo',
    priority: 'low',
    assigneeId: 'user-5',
    creatorId: 'user-3',
    projectId: 'project-2',
    dueDate: '2023-04-25T17:00:00Z',
    createdAt: '2023-04-08T14:00:00Z',
    updatedAt: '2023-04-08T14:00:00Z',
    estimatedHours: 20,
    actualHours: 0,
    tags: ['testing', 'ux', 'research']
  }
];

// Notification data
export const notifications = [
  {
    id: 'notif-1',
    type: 'task_assigned',
    message: 'You were assigned to task "Implement user authentication system"',
    timestamp: '2023-04-12T10:30:00Z',
    isRead: false,
    relatedId: 'task-1',
    relatedType: 'task',
    userId: 'user-2'
  },
  {
    id: 'notif-2',
    type: 'deadline_reminder',
    message: 'Task "Design dashboard wireframes" deadline is tomorrow',
    timestamp: '2023-04-11T09:00:00Z',
    isRead: true,
    relatedId: 'task-2',
    relatedType: 'task',
    userId: 'user-3'
  },
  {
    id: 'notif-3',
    type: 'status_changed',
    message: 'Sarah updated task "Write API documentation" status to Review',
    timestamp: '2023-04-12T14:20:00Z',
    isRead: false,
    relatedId: 'task-4',
    relatedType: 'task',
    userId: 'user-2'
  },
  {
    id: 'notif-4',
    type: 'project_invite',
    message: 'You were invited to join project "Mobile App Redesign"',
    timestamp: '2023-04-10T16:45:00Z',
    isRead: true,
    relatedId: 'project-2',
    relatedType: 'project',
    userId: 'user-5'
  },
  {
    id: 'notif-5',
    type: 'team_member_added',
    message: 'Lisa Thompson joined the Quality Assurance team',
    timestamp: '2023-04-09T11:30:00Z',
    isRead: false,
    relatedId: 'team-3',
    relatedType: 'team',
    userId: 'user-1'
  },
  {
    id: 'notif-6',
    type: 'task_assigned',
    message: 'You were assigned to task "Set up CI/CD pipeline"',
    timestamp: '2023-04-08T13:15:00Z',
    isRead: true,
    relatedId: 'task-3',
    relatedType: 'task',
    userId: 'user-4'
  },
  {
    id: 'notif-7',
    type: 'status_changed',
    message: 'Michael marked task "Design dashboard wireframes" as completed',
    timestamp: '2023-04-07T17:30:00Z',
    isRead: true,
    relatedId: 'task-2',
    relatedType: 'task',
    userId: 'user-1'
  },
  {
    id: 'notif-8',
    type: 'deadline_reminder',
    message: 'Project "Task Management Platform" milestone due in 3 days',
    timestamp: '2023-04-12T08:00:00Z',
    isRead: false,
    relatedId: 'project-1',
    relatedType: 'project',
    userId: 'user-1'
  }
];

// Activity Entry data
export const activityEntries = [
  {
    id: 'activity-1',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    action: 'created',
    description: 'Created task "Implement user authentication system"',
    timestamp: '2023-03-20T10:30:00Z',
    projectId: 'project-1',
    projectName: 'Task Management Platform',
    taskId: 'task-1',
    taskName: 'Implement user authentication system',
    type: 'task'
  },
  {
    id: 'activity-2',
    userId: 'user-2',
    userName: 'Michael Chen',
    action: 'updated',
    description: 'Updated task status from "To Do" to "In Progress"',
    timestamp: '2023-04-10T14:20:00Z',
    projectId: 'project-1',
    projectName: 'Task Management Platform',
    taskId: 'task-1',
    taskName: 'Implement user authentication system',
    type: 'task'
  },
  {
    id: 'activity-3',
    userId: 'user-3',
    userName: 'Emily Rodriguez',
    action: 'completed',
    description: 'Marked task "Design dashboard wireframes" as completed',
    timestamp: '2023-03-30T16:45:00Z',
    projectId: 'project-1',
    projectName: 'Task Management Platform',
    taskId: 'task-2',
    taskName: 'Design dashboard wireframes',
    type: 'task'
  },
  {
    id: 'activity-4',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    action: 'created',
    description: 'Created project "Mobile App Redesign"',
    timestamp: '2023-04-15T09:00:00Z',
    projectId: 'project-2',
    projectName: 'Mobile App Redesign',
    taskId: null,
    taskName: null,
    type: 'project'
  },
  {
    id: 'activity-5',
    userId: 'user-4',
    userName: 'David Kim',
    action: 'assigned',
    description: 'Was assigned to task "Set up CI/CD pipeline"',
    timestamp: '2023-04-01T11:15:00Z',
    projectId: 'project-1',
    projectName: 'Task Management Platform',
    taskId: 'task-3',
    taskName: 'Set up CI/CD pipeline',
    type: 'task'
  },
  {
    id: 'activity-6',
    userId: 'user-5',
    userName: 'Lisa Thompson',
    action: 'joined',
    description: 'Joined team "Quality Assurance"',
    timestamp: '2023-04-09T11:30:00Z',
    projectId: null,
    projectName: null,
    taskId: null,
    taskName: null,
    type: 'team'
  },
  {
    id: 'activity-7',
    userId: 'user-2',
    userName: 'Michael Chen',
    action: 'commented',
    description: 'Added comment to task "Write API documentation"',
    timestamp: '2023-04-12T15:45:00Z',
    projectId: 'project-3',
    projectName: 'API Gateway Migration',
    taskId: 'task-4',
    taskName: 'Write API documentation',
    type: 'task'
  },
  {
    id: 'activity-8',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    action: 'updated',
    description: 'Updated project deadline for "Task Management Platform"',
    timestamp: '2023-04-11T13:20:00Z',
    projectId: 'project-1',
    projectName: 'Task Management Platform',
    taskId: null,
    taskName: null,
    type: 'project'
  }
];

// Comment data for tasks
export const comments = [
  {
    id: 'comment-1',
    taskId: 'task-1',
    userId: 'user-2',
    userName: 'Michael Chen',
    content: 'Started working on the JWT implementation. Should have the basic auth flow ready by tomorrow.',
    timestamp: '2023-04-10T14:30:00Z',
    isEdited: false
  },
  {
    id: 'comment-2',
    taskId: 'task-1',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    content: 'Great! Make sure to include refresh token functionality as well.',
    timestamp: '2023-04-10T15:15:00Z',
    isEdited: false
  },
  {
    id: 'comment-3',
    taskId: 'task-4',
    userId: 'user-2',
    userName: 'Michael Chen',
    content: 'Documentation is almost complete. Added examples for all CRUD operations.',
    timestamp: '2023-04-12T15:45:00Z',
    isEdited: false
  },
  {
    id: 'comment-4',
    taskId: 'task-2',
    userId: 'user-3',
    userName: 'Emily Rodriguez',
    content: 'Wireframes are done and uploaded to Figma. Ready for review!',
    timestamp: '2023-03-29T16:20:00Z',
    isEdited: true
  }
];

// Time tracking entries
export const timeEntries = [
  {
    id: 'time-1',
    taskId: 'task-1',
    userId: 'user-2',
    userName: 'Michael Chen',
    description: 'JWT token implementation and testing',
    hours: 4,
    date: '2023-04-10T00:00:00Z',
    createdAt: '2023-04-10T18:00:00Z'
  },
  {
    id: 'time-2',
    taskId: 'task-1',
    userId: 'user-2',
    userName: 'Michael Chen',
    description: 'User registration and password validation',
    hours: 3,
    date: '2023-04-11T00:00:00Z',
    createdAt: '2023-04-11T17:30:00Z'
  },
  {
    id: 'time-3',
    taskId: 'task-2',
    userId: 'user-3',
    userName: 'Emily Rodriguez',
    description: 'Dashboard layout wireframes',
    hours: 5,
    date: '2023-03-28T00:00:00Z',
    createdAt: '2023-03-28T20:15:00Z'
  },
  {
    id: 'time-4',
    taskId: 'task-4',
    userId: 'user-2',
    userName: 'Michael Chen',
    description: 'API endpoint documentation writing',
    hours: 2.5,
    date: '2023-04-12T00:00:00Z',
    createdAt: '2023-04-12T16:30:00Z'
  }
];

// File attachments
export const attachments = [
  {
    id: 'attach-1',
    taskId: 'task-2',
    fileName: 'dashboard-wireframes.fig',
    fileSize: 2456789,
    fileType: 'application/figma',
    uploadedBy: 'user-3',
    uploadedAt: '2023-03-29T16:45:00Z',
    url: '/files/dashboard-wireframes.fig'
  },
  {
    id: 'attach-2',
    taskId: 'task-4',
    fileName: 'api-schema.json',
    fileSize: 45678,
    fileType: 'application/json',
    uploadedBy: 'user-2',
    uploadedAt: '2023-04-12T14:20:00Z',
    url: '/files/api-schema.json'
  },
  {
    id: 'attach-3',
    taskId: 'task-1',
    fileName: 'auth-flow-diagram.png',
    fileSize: 156789,
    fileType: 'image/png',
    uploadedBy: 'user-2',
    uploadedAt: '2023-04-08T11:30:00Z',
    url: '/files/auth-flow-diagram.png'
  }
];

// Helper functions for working with mock data
export const getMockUser = (id) => users.find(user => user.id === id);
export const getMockProject = (id) => projects.find(project => project.id === id);
export const getMockTask = (id) => tasks.find(task => task.id === id);
export const getMockTeam = (id) => teams.find(team => team.id === id);

export const getTasksByProject = (projectId) => 
  tasks.filter(task => task.projectId === projectId);

export const getTasksByAssignee = (userId) => 
  tasks.filter(task => task.assigneeId === userId);

export const getNotificationsByUser = (userId) => 
  notifications.filter(notif => notif.userId === userId);

export const getUnreadNotificationCount = (userId) => 
  notifications.filter(notif => notif.userId === userId && !notif.isRead).length;

export const getActivityByUser = (userId) => 
  activityEntries.filter(activity => activity.userId === userId);

export const getActivityByProject = (projectId) => 
  activityEntries.filter(activity => activity.projectId === projectId);

export const getCommentsByTask = (taskId) => 
  comments.filter(comment => comment.taskId === taskId);

export const getTimeEntriesByTask = (taskId) => 
  timeEntries.filter(entry => entry.taskId === taskId);

export const getAttachmentsByTask = (taskId) => 
  attachments.filter(attachment => attachment.taskId === taskId);