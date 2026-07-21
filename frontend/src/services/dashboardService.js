import axios from '../api';
import { useQuery } from '@tanstack/react-query';

// Project stats
export const useProjectStats = () =>
  useQuery(['projectStats'], () =>
    axios.get('/api/projects/stats').then(res => res.data)
  );

// My tasks
export const useMyTasks = () =>
  useQuery(['myTasks'], () =>
    axios.get('/api/tasks/my-tasks').then(res => res.data)
  );

// Notifications
export const useNotifications = () =>
  useQuery(['notifications'], () =>
    axios.get('/api/notifications').then(res => res.data)
  );
