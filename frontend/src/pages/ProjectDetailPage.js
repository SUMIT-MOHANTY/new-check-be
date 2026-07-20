if (foundProject) {
            setProject(foundProject);
            setAvailableUsers(mockUsers);
          } else {
            setError('Project not found');
          }
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Failed to load project');
        setLoading(false);
      }
    };

    if (id) {
      loadProject();
    }
  }, [id]);

  // Helper functions
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'On Hold':
        return 'warning';
      case 'Completed':
        return 'primary';
      default:
        return 'default';
    }
  };

  const getProgressPercentage = () => {
    if (!project || project.tasksTotal === 0) return 0;
    return Math.round((project.tasksCompleted / project.tasksTotal) * 100);
  };

  const isOverdue = () => {
    if (!project || !project.deadline) return false;
    return new Date(project.deadline) < new Date() && project.status !== 'Completed';
  };

  const getCurrentUser = () => {
    // Mock current user - in real app, get from auth context
    return { id: 'user1', role: 'admin' };
  };

  const canManageProject = () => {
    const currentUser = getCurrentUser();
    return currentUser.role === 'admin' || project?.createdBy === currentUser.id;
  };

  // Event handlers
  const handleMenuOpen = (event) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  const handleDeleteProject = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/projects');
    } catch (err) {
      setError('Failed to delete project');
    }
    setDeleteDialogOpen(false);
  };

  const handleAddMember = async () => {
    if (!selectedUser || !selectedRole) return;

    try {
      setAddingMember(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newMember = {
        userId: selectedUser.id,
        userName: selectedUser.name,
        role: selectedRole,
        joinedAt: new Date().toISOString(),
        avatar: selectedUser.avatar
      };

      setProject(prev => ({
        ...prev,
        teamMembers: [...prev.teamMembers, newMember]
      }));

      setSelectedUser(null);
      setSelectedRole('');
    } catch (err) {
      setError('Failed to add team member');
    } finally {
      setAddingMember(false);
    }
  };

  const handleRemoveMember = async (userId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProject(prev => ({
        ...prev,
        teamMembers: prev.teamMembers.filter(member => member.userId !== userId)
      }));
    } catch (err) {
      setError('Failed to remove team member');
    }
  };

  // Loading state
  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  // Error state
  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button variant="outlined" onClick={() => navigate('/projects')}>
          Back to Projects
        </Button>
      </Container>
    );
  }

  // Not found state
  if (!project) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          Project not found
        </Alert>
        <Button variant="outlined" onClick={() => navigate('/projects')}>
          Back to Projects
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
          Home
        </Link>
        <Link to="/projects" style={{ textDecoration: 'none', color: 'inherit' }}>
          Projects
        </Link>
        <Typography color="text.primary">{project.name}</Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <IconButton onClick={() => navigate('/projects')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            {project.name}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip
              label={project.status}
              color={getStatusColor(project.status)}
              size="small"
            />
            {isOverdue() && (
              <Chip label="Overdue" color="error" size="small" />
            )}
          </Box>
        </Box>
        
        {canManageProject() && (
          <>
            <IconButton onClick={handleMenuOpen}>
              <MoreVert />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={handleMenuClose}
            >
              <MenuItem onClick={() => {
                setEditProjectModalOpen(true);
                handleMenuClose();
              }}>
                <Edit sx={{ mr: 1 }} />
                Edit Project
              </MenuItem>
              <MenuItem onClick={() => {
                setTeamModalOpen(true);
                handleMenuClose();
              }}>
                <People sx={{ mr: 1 }} />
                Manage Team
              </MenuItem>
              <Divider />
              <MenuItem 
                onClick={() => {
                  setDeleteDialogOpen(true);
                  handleMenuClose();
                }}
                sx={{ color: 'error.main' }}
              >
                <Delete sx={{ mr: 1 }} />
                Delete Project
              </MenuItem>
            </Menu>
          </>
        )}
      </Box>

      <Grid container spacing={3}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Description
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {project.description}
              </Typography>

              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Progress
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 120 }}>
                  {project.tasksCompleted} of {project.tasksTotal} tasks
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={getProgressPercentage()}
                  sx={{ flexGrow: 1, mx: 2, height: 8, borderRadius: 4 }}
                />
                <Typography variant="body2" fontWeight="medium">
                  {getProgressPercentage()}%
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Action Button */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<Assignment />}
              onClick={() => navigate(`/projects/${id}/tasks`)}
              sx={{ px: 4, py: 1.5 }}
            >
              Go to Task Board
            </Button>
          </Box>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Project Info */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Project Information
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CalendarToday sx={{ mr: 1, color: 'text.secondary' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Deadline
                  </Typography>
                  <Typography variant="body1">
                    {format(new Date(project.deadline), 'MMM dd, yyyy')}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Person sx={{ mr: 1, color: 'text.secondary' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Created
                  </Typography>
                  <Typography variant="body1">
                    {format(new Date(project.createdAt), 'MMM dd, yyyy')}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Team Members */}
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">
                  Team Members ({project.teamMembers.length})
                </Typography>
                {canManageProject() && (
                  <Tooltip title="Manage Team">
                    <IconButton size="small" onClick={() => setTeamModalOpen(true)}>
                      <People />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>

              <AvatarGroup max={4} sx={{ mb: 2, justifyContent: 'flex-start' }}>
                {project.teamMembers.map((member) => (
                  <Tooltip key={member.userId} title={`${member.userName} - ${member.role}`}>
                    <Avatar
                      alt={member.userName}
                      src={member.avatar}
                      sx={{ cursor: 'pointer' }}
                    >
                      {member.userName.charAt(0).toUpperCase()}
                    </Avatar>
                  </Tooltip>
                ))}
              </AvatarGroup>

              <List dense>
                {project.teamMembers.slice(0, 3).map((member) => (
                  <ListItem key={member.userId} disableGutters>
                    <ListItemAvatar>
                      <Avatar src={member.avatar} sx={{ width: 32, height: 32 }}>
                        {member.userName.charAt(0).toUpperCase()}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={member.userName}
                      secondary={member.role}
                    />
                  </ListItem>
                ))}
              </List>

              {project.teamMembers.length > 3 && (
                <Button
                  variant="text"
                  size="small"
                  onClick={() => setTeamModalOpen(true)}
                  sx={{ mt: 1 }}
                >
                  View all members
                </Button>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Team Management Modal */}
      <Dialog 
        open={teamModalOpen} 
        onClose={() => setTeamModalOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          Manage Team
          <IconButton onClick={() => setTeamModalOpen(false)}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {/* Current Members */}
          <Typography variant="h6" gutterBottom>
            Current Members
          </Typography>
          <List>
            {project.teamMembers.map((member) => (
              <ListItem key={member.userId}>
                <ListItemAvatar>
                  <Avatar src={member.avatar}>
                    {member.userName.charAt(0).toUpperCase()}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={member.userName}
                  secondary={`${member.role} • Joined ${format(new Date(member.joinedAt), 'MMM dd, yyyy')}`}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => handleRemoveMember(member.userId)}
                    color="error"
                    disabled={member.userId === project.createdBy}
                  >
                    <PersonRemove />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 3 }} />

          {/* Add New Member */}
          <Typography variant="h6" gutterBottom>
            Add New Member
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <Autocomplete
              options={availableUsers.filter(user => 
                !project.teamMembers.some(member => member.userId === user.id)
              )}
              getOptionLabel={(option) => `${option.name} (${option.email})`}
              value={selectedUser}
              onChange={(event, newValue) => setSelectedUser(newValue)}
              renderInput={(params) => (
                <TextField {...params} label="Select User" />
              )}
              renderOption={(props, option) => (
                <Box component="li" {...props}>
                  <Avatar src={option.avatar} sx={{ mr: 2, width: 32, height: 32 }}>
                    {option.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="body1">{option.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {option.email}
                    </Typography>
                  </Box>
                </Box>
              )}
              sx={{ flex: 1 }}
            />
            <Autocomplete
              options={PROJECT_ROLES}
              value={selectedRole}
              onChange={(event, newValue) => setSelectedRole(newValue)}
              renderInput={(params) => (
                <TextField {...params} label="Role" />
              )}
              sx={{ minWidth: 200 }}
            />
          </Box>
          <Button
            variant="contained"
            startIcon={addingMember ? <CircularProgress size={16} /> : <PersonAdd />}
            onClick={handleAddMember}
            disabled={!selectedUser || !selectedRole || addingMember}
          >
            {addingMember ? 'Adding...' : 'Add Member'}
          </Button>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Project</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{project.name}"? This action cannot be undone.
            All tasks and project data will be permanently removed.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteProject} color="error" variant="contained">
            Delete Project
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProjectDetailPage;