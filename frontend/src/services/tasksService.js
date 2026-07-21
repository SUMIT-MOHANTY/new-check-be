
/**
 * Fetch all tasks using React Query.
 */
export const useTasks = () => {
  return useQuery(['tasks'], async () => {
    const { data } = await api.get('/api/tasks');
    return data;
  });
};

/**
 * Update a task's status via PATCH request.
 */
export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async ({ id, status }) => {
      const { data } = await api.patch(`/api/tasks/${id}/status`, { status });
      return data;
    },
    {
      // Invalidate tasks list on success so UI refreshes
      onSuccess: () => queryClient.invalidateQueries(['tasks']),
    }
  );
};
