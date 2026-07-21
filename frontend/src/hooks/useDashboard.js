import {
  useProjectStats,
  useMyTasks,
  useNotifications,
} from '../services/dashboardService';

/**
 * Consolidated dashboard hook exposing all required queries.
 */
export const useDashboard = () => {
  const projectStats = useProjectStats();
  const myTasks = useMyTasks();
  const notifications = useNotifications();

  return { projectStats, myTasks, notifications };
};
