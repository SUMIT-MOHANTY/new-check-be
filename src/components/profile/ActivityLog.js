if (showRefreshing) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In a real app, this would be an API call
      // const response = await fetch(`/api/users/${userId}/activities?limit=${maxItems}`);
      // if (!response.ok) throw new Error('Failed to fetch activities');
      // const data = await response.json();

      // For now, use mock data
      const sortedActivities = mockActivities
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, maxItems);

      setActivities(sortedActivities);
    } catch (err) {
      console.error('Error fetching activities:', err);
      setError(err.message || 'Failed to load activity log');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchActivities();
    }
  }, [userId, maxItems]);

  useEffect(() => {
    let intervalId;
    if (refreshInterval && refreshInterval > 0) {
      intervalId = setInterval(() => {
        fetchActivities(true);
      }, refreshInterval);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [refreshInterval]);

  const getActivityIcon = (action) => {
    const iconProps = { fontSize: 'small' };
    
    switch (action) {
      case 'task_created':
        return <AddIcon {...iconProps} color="success" />;
      case 'task_updated':
        return <EditIcon {...iconProps} color="info" />;
      case 'task_completed':
        return <CompleteIcon {...iconProps} color="success" />;
      case 'task_deleted':
        return <DeleteIcon {...iconProps} color="error" />;
      case 'task_assigned':
        return <TaskIcon {...iconProps} color="primary" />;
      case 'task_commented':
        return <CommentIcon {...iconProps} color="info" />;
      case 'project_created':
        return <AddIcon {...iconProps} color="success" />;
      case 'project_updated':
        return <UpdateIcon {...iconProps} color="info" />;
      case 'project_joined':
        return <ProjectIcon {...iconProps} color="primary" />;
      default:
        return <TimeIcon {...iconProps} color="action" />;
    }
  };

  const getActivityColor = (action) => {
    switch (action) {
      case 'task_created':
      case 'project_created':
        return 'success';
      case 'task_completed':
        return 'success';
      case 'task_deleted':
        return 'error';
      case 'task_updated':
      case 'project_updated':
      case 'task_commented':
        return 'info';
      case 'task_assigned':
      case 'project_joined':
        return 'primary';
      default:
        return 'default';
    }
  };

  const formatActionText = (action) => {
    return action.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const handleRefresh = () => {
    fetchActivities(true);
  };

  if (loading && activities.length === 0) {
    return (
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (error && activities.length === 0) {
    return (
      <Card>
        <CardContent>
          <Alert 
            severity="error" 
            action={
              <IconButton
                color="inherit"
                size="small"
                onClick={() => fetchActivities()}
              >
                <RefreshIcon />
              </IconButton>
            }
          >
            {error}
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="between" alignItems="center" mb={2}>
          <Typography variant="h6" component="h3">
            Recent Activity
          </Typography>
          <Tooltip title="Refresh">
            <IconButton
              onClick={handleRefresh}
              disabled={refreshing}
              size="small"
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>

        {refreshing && (
          <Box display="flex" justifyContent="center" mb={2}>
            <CircularProgress size={20} />
          </Box>
        )}

        {activities.length === 0 ? (
          <Box textAlign="center" py={4}>
            <Typography variant="body2" color="textSecondary">
              No activity found
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {activities.map((activity, index) => (
              <React.Fragment key={activity.id}>
                <ListItem alignItems="flex-start" disableGutters>
                  <ListItemIcon>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: `${getActivityColor(activity.action)}.light`
                      }}
                    >
                      {getActivityIcon(activity.action)}
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body2" component="span">
                          {activity.description}
                        </Typography>
                        <Chip
                          label={formatActionText(activity.action)}
                          size="small"
                          color={getActivityColor(activity.action)}
                          variant="outlined"
                        />
                      </Box>
                    }
                    secondary={
                      <Box mt={0.5}>
                        <Typography variant="caption" color="textSecondary" display="block">
                          {activity.projectName && (
                            <>in <strong>{activity.projectName}</strong></>
                          )}
                          {activity.taskName && activity.projectName && ' • '}
                          {activity.taskName && (
                            <>Task: <strong>{activity.taskName}</strong></>
                          )}
                        </Typography>
                        <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                          <TimeIcon fontSize="small" color="disabled" />
                          <Typography variant="caption" color="textSecondary">
                            {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            ({format(new Date(activity.timestamp), 'MMM d, yyyy h:mm a')})
                          </Typography>
                        </Box>
                      </Box>
                    }
                  />
                </ListItem>
                {index < activities.length - 1 && (
                  <Divider variant="inset" component="li" />
                )}
              </React.Fragment>
            ))}
          </List>
        )}

        {activities.length >= maxItems && (
          <Box mt={2} textAlign="center">
            <Typography variant="caption" color="textSecondary">
              Showing latest {maxItems} activities
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

ActivityLog.propTypes = {
  userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  maxItems: PropTypes.number,
  refreshInterval: PropTypes.number
};

ActivityLog.defaultProps = {
  userId: null,
  maxItems: 20,
  refreshInterval: null
};

export default ActivityLog;