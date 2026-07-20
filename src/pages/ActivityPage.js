if (activeTab === 0) {
      // My Activity - activities related to current user (assuming user ID 1)
      filtered = filtered.filter(activity => 
        activity.userId === 1 || activity.description.includes('You')
      );
    }
    // Tab 1 is Team Activity - show all activities

    // Apply date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filters.dateRange) {
        case 'today':
          filterDate.setDate(now.getDate());
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        default:
          break;
      }
      
      filtered = filtered.filter(activity => 
        new Date(activity.timestamp) >= filterDate
      );
    }

    // Apply activity type filter
    if (filters.activityType !== 'all') {
      filtered = filtered.filter(activity => 
        activity.action === filters.activityType
      );
    }

    // Apply project filter
    if (filters.project !== 'all') {
      filtered = filtered.filter(activity => 
        activity.projectId === parseInt(filters.project)
      );
    }

    // Apply user filter
    if (filters.user !== 'all') {
      filtered = filtered.filter(activity => 
        activity.userId === parseInt(filters.user)
      );
    }

    setFilteredActivities(filtered);
    setPage(1); // Reset to first page when filters change
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      dateRange: 'all',
      activityType: 'all',
      project: 'all',
      user: 'all'
    });
  };

  const getActivityIcon = (action) => {
    switch (action) {
      case 'task_assigned':
      case 'task_created':
      case 'task_completed':
        return <Assignment color="primary" />;
      case 'status_changed':
        return <Update color="info" />;
      case 'project_invite':
      case 'project_created':
        return <Group color="success" />;
      case 'team_member_added':
        return <PersonAdd color="secondary" />;
      case 'deadline_reminder':
        return <Schedule color="warning" />;
      default:
        return <Assignment color="primary" />;
    }
  };

  const handleActivityClick = (activity) => {
    if (activity.taskId) {
      navigate(`/tasks/${activity.taskId}`);
    } else if (activity.projectId) {
      navigate(`/projects/${activity.projectId}`);
    }
  };

  const exportToCSV = () => {
    const headers = ['Date', 'User', 'Action', 'Description', 'Project'];
    const csvContent = [
      headers.join(','),
      ...filteredActivities.map(activity => [
        new Date(activity.timestamp).toLocaleDateString(),
        activity.userName,
        activity.action,
        `"${activity.description}"`,
        activity.projectName || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `activity-log-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes} minutes ago`;
    } else if (hours < 24) {
      return `${hours} hours ago`;
    } else if (days < 7) {
      return `${days} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const paginatedActivities = filteredActivities.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <MuiLink 
          color="inherit" 
          onClick={() => navigate('/dashboard')}
          sx={{ cursor: 'pointer' }}
        >
          Home
        </MuiLink>
        <Typography color="text.primary">Activity History</Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Activity History
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Download />}
          onClick={exportToCSV}
          disabled={filteredActivities.length === 0}
        >
          Export CSV
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          {/* Tabs */}
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="My Activity" />
            <Tab label="Team Activity" />
          </Tabs>

          {/* Filters */}
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Date Range</InputLabel>
                  <Select
                    value={filters.dateRange}
                    label="Date Range"
                    onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                  >
                    <MenuItem value="all">All Time</MenuItem>
                    <MenuItem value="today">Today</MenuItem>
                    <MenuItem value="week">Last 7 days</MenuItem>
                    <MenuItem value="month">Last 30 days</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Activity Type</InputLabel>
                  <Select
                    value={filters.activityType}
                    label="Activity Type"
                    onChange={(e) => handleFilterChange('activityType', e.target.value)}
                  >
                    <MenuItem value="all">All Types</MenuItem>
                    <MenuItem value="task_assigned">Task Assigned</MenuItem>
                    <MenuItem value="task_created">Task Created</MenuItem>
                    <MenuItem value="task_completed">Task Completed</MenuItem>
                    <MenuItem value="status_changed">Status Changed</MenuItem>
                    <MenuItem value="project_invite">Project Invite</MenuItem>
                    <MenuItem value="project_created">Project Created</MenuItem>
                    <MenuItem value="team_member_added">Team Member Added</MenuItem>
                    <MenuItem value="deadline_reminder">Deadline Reminder</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Project</InputLabel>
                  <Select
                    value={filters.project}
                    label="Project"
                    onChange={(e) => handleFilterChange('project', e.target.value)}
                  >
                    <MenuItem value="all">All Projects</MenuItem>
                    {mockProjects.map(project => (
                      <MenuItem key={project.id} value={project.id}>
                        {project.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>User</InputLabel>
                  <Select
                    value={filters.user}
                    label="User"
                    onChange={(e) => handleFilterChange('user', e.target.value)}
                  >
                    <MenuItem value="all">All Users</MenuItem>
                    {mockUsers.map(user => (
                      <MenuItem key={user.id} value={user.id}>
                        {user.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={12} md={2}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Clear />}
                  onClick={clearFilters}
                  size="small"
                >
                  Clear Filters
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Activity List */}
          {filteredActivities.length === 0 ? (
            <Box textAlign="center" py={4}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No activities found
              </Typography>
              <Typography color="text.secondary">
                Try adjusting your filters to see more results.
              </Typography>
            </Box>
          ) : (
            <>
              <List>
                {paginatedActivities.map((activity, index) => (
                  <ListItem
                    key={activity.id}
                    divider={index < paginatedActivities.length - 1}
                    sx={{
                      cursor: activity.taskId || activity.projectId ? 'pointer' : 'default',
                      '&:hover': {
                        backgroundColor: activity.taskId || activity.projectId ? 'action.hover' : 'transparent'
                      }
                    }}
                    onClick={() => handleActivityClick(activity)}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'transparent' }}>
                        {getActivityIcon(activity.action)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box display="flex" alignItems="center" gap={1}>
                          <Typography variant="body1">
                            {activity.description}
                          </Typography>
                          {activity.projectName && (
                            <Chip
                              label={activity.projectName}
                              size="small"
                              variant="outlined"
                              color="primary"
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                          <Typography variant="body2" color="text.secondary">
                            {activity.userName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {formatTimestamp(activity.timestamp)}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box display="flex" justifyContent="center" mt={3}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(e, newPage) => setPage(newPage)}
                    color="primary"
                  />
                </Box>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default ActivityPage;