if (!onFiltersChange) return;

    const newFilters = {
      ...filters,
      [key]: value
    };

    // Reset custom dates when changing to non-custom range
    if (key === 'dateRange' && value !== 'custom') {
      newFilters.startDate = '';
      newFilters.endDate = '';
    }

    onFiltersChange(newFilters);
  }, [filters, onFiltersChange]);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
    
    // Update filters based on tab selection
    if (tab === 'my') {
      handleFilterChange('scope', 'my');
    } else if (tab === 'team') {
      handleFilterChange('scope', 'team');
    } else {
      handleFilterChange('scope', 'all');
    }
  }, [handleFilterChange]);

  const handleResetFilters = useCallback(() => {
    if (!onFiltersChange) return;

    const resetFilters = {
      dateRange: '',
      activityType: '',
      projectId: '',
      userId: '',
      startDate: '',
      endDate: '',
      scope: 'all'
    };

    setActiveTab('all');
    setShowAdvancedFilters(false);
    onFiltersChange(resetFilters);
  }, [onFiltersChange]);

  const handleExport = useCallback(() => {
    if (onExport && typeof onExport === 'function') {
      try {
        onExport(filters);
      } catch (error) {
        console.error('Failed to export activity log:', error);
      }
    }
  }, [onExport, filters]);

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toISOString().split('T')[0];
    } catch (error) {
      console.error('Invalid date format:', dateString);
      return '';
    }
  };

  const projectOptions = [
    { value: '', label: 'All Projects' },
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
    ...projects.map(project => ({
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      value: project.id?.toString() || '',
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      label: project.name || 'Unnamed Project'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
    }))
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
  ];
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
  const userOptions = [
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
    { value: '', label: 'All Users' },
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
    ...users.map(user => ({
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      value: user.id?.toString() || '',
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      label: user.name || user.username || user.email || 'Unknown User'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
    }))
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
  ];
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
  return (
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      {/* Activity Scope Tabs */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <button
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            type="button"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            onClick={() => handleTabChange('all')}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
              activeTab === 'all'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
                ? 'bg-white text-blue-600 shadow-sm'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
                : 'text-gray-600 hover:text-gray-900'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            }`}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            All Activity
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </button>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <button
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            type="button"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            onClick={() => handleTabChange('my')}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
              activeTab === 'my'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
                ? 'bg-white text-blue-600 shadow-sm'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
                : 'text-gray-600 hover:text-gray-900'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            }`}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <User className="w-4 h-4 mr-1" />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            My Activity
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </button>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <button
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            type="button"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            onClick={() => handleTabChange('team')}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
              activeTab === 'team'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
                ? 'bg-white text-blue-600 shadow-sm'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
                : 'text-gray-600 hover:text-gray-900'
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            }`}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <Users className="w-4 h-4 mr-1" />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            Team Activity
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </button>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <Button
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            variant="outline"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            size="sm"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <Filter className="w-4 h-4 mr-2" />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            {showAdvancedFilters ? 'Hide Filters' : 'Show Filters'}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </Button>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <Button
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            variant="outline"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            size="sm"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            onClick={handleExport}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <Download className="w-4 h-4 mr-2" />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            Export CSV
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </Button>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      {/* Basic Filters - Always Visible */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        <Select
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          label="Date Range"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          value={filters.dateRange || ''}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          onChange={(value) => handleFilterChange('dateRange', value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          options={dateRangeOptions}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        <Select
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          label="Activity Type"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        <div className="flex flex-col">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          <select
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            value={projectFilter}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            onChange={(e) => setProjectFilter(e.target.value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            className="px-3 py-2 border border-gray-300 rounded-md"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          value={filters.activityType || ''}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          onChange={(value) => handleFilterChange('activityType', value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          options={activityTypes}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        <Select
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          label="Project"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          value={filters.projectId || ''}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          onChange={(value) => handleFilterChange('projectId', value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          options={projectOptions}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      {/* Advanced Filters - Conditionally Visible */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      {showAdvancedFilters && (
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        <div className="border-t border-gray-200 pt-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            <Select
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              label="User"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              value={filters.userId || ''}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              onChange={(value) => handleFilterChange('userId', value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              options={userOptions}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            {filters.dateRange === 'custom' && (
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              <>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                <Input
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  type="date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  label="Start Date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  value={formatDateForInput(filters.startDate)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                <Input
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  type="date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  label="End Date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  value={formatDateForInput(filters.endDate)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                  min={formatDateForInput(filters.startDate)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
                />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              </>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            )}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          <div className="flex justify-end">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            <Button
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              variant="outline"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              size="sm"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              onClick={handleResetFilters}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            >
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              <RotateCcw className="w-4 h-4 mr-2" />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
              Reset Filters
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            </Button>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      )}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      {/* Custom Date Range - Always show when selected */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      {filters.dateRange === 'custom' && !showAdvancedFilters && (
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          <Input
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            type="date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            label="Start Date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            value={formatDateForInput(filters.startDate)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            onChange={(e) => handleFilterChange('startDate', e.target.value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          <Input
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            type="date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            label="End Date"
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            value={formatDateForInput(filters.endDate)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            onChange={(e) => handleFilterChange('endDate', e.target.value)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            disabled={isLoading}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
            min={formatDateForInput(filters.startDate)}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
          />
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
      )}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  );
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
};
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
ActivityFilters.propTypes = {
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  filters: PropTypes.shape({
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    dateRange: PropTypes.string,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    activityType: PropTypes.string,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    projectId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    startDate: PropTypes.string,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    endDate: PropTypes.string,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    scope: PropTypes.oneOf(['all', 'my', 'team'])
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  }).isRequired,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  onFiltersChange: PropTypes.func.isRequired,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  onExport: PropTypes.func,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  projects: PropTypes.arrayOf(PropTypes.shape({
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    name: PropTypes.string
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  })),
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  users: PropTypes.arrayOf(PropTypes.shape({
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    name: PropTypes.string,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    username: PropTypes.string,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
    email: PropTypes.string
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  })),
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  isLoading: PropTypes.bool
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
};
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
ActivityFilters.defaultProps = {
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  onExport: null,
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  projects: [],
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  users: [],
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
  isLoading: false
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
};
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
export default ActivityFilters;
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Projects</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project1">Project Alpha</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
            <option value="project2">Project Beta</option>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
          </select>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">User</label>
          <select
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Users</option>
            <option value="user1">John Doe</option>
            <option value="user2">Jane Smith</option>
          </select>
        </div>
        </div>
