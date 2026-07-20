if (!searchTerm) return projects;
    
    return projects.filter(project =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.status.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [projects, searchTerm]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'On Hold':
        return 'warning';
      case 'Completed':
        return 'info';
      default:
        return 'default';
    }
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/${projectId}`);
  };

  const handleMenuOpen = (event, project) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedProject(project);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedProject(null);
  };

  const handleCreateProject = () => {
    setCreateModalOpen(true);
  };

  const handleEditProject = () => {
    setEditModalOpen(true);
    handleMenuClose();
  };

  const handleManageTeam = () => {
    setTeamModalOpen(true);
    handleMenuClose();
  };

  const handleDeleteProject = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDeleteProject = () => {
    if (selectedProject) {
      setProjects(projects.filter(p => p.id !== selectedProject.id));
      setSnackbar({
        open: true,
        message: `Project "${selectedProject.name}" deleted successfully`,
        severity: 'success'
      });
    }
    setDeleteDialogOpen(false);
    setSelectedProject(null);
  };

  const handleGoToTaskBoard = (projectId) => {
    navigate(`/projects/${projectId}/tasks`);
  };

  const handleRemoveTeamMember = (memberId) => {
    if (selectedProject) {
      const updatedProject = {
        ...selectedProject,
        teamMembers: selectedProject.teamMembers.filter(member => member.userId !== memberId)
      };
      setProjects(projects.map(p => p.id === selectedProject.id ? updatedProject : p));
      setSelectedProject(updatedProject);
      setSnackbar({
        open: true,
        message: 'Team member removed successfully',
        severity: 'success'
      });
    }
  };

  const handleAddTeamMember = (user, role) => {
    if (selectedProject && user && role) {
      const newMember = {
        userId: user.id,
        userName: user.name,
        role: role,
        joinedAt: new Date().toISOString().split('T')[0],
        avatar: user.avatar
      };
      
      const updatedProject = {
        ...selectedProject,
        teamMembers: [...selectedProject.teamMembers, newMember]
      };
      
      setProjects(projects.map(p => p.id === selectedProject.id ? updatedProject : p));
      setSelectedProject(updatedProject);
      setSnackbar({
        open: true,
        message: `${user.name} added to team successfully`,
        severity: 'success'
      });
    }
  };

  const ProjectCard = ({ project }) => {
    const progressPercentage = project.tasksTotal > 0 ? (project.tasksCompleted / project.tasksTotal) * 100 : 0;
    
    return (
      <Card 
        sx={{ 
          height: '100%', 
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: 4
          }
        }}
        onClick={() => handleProjectClick(project.id)}
      >
        <CardContent sx={{ pb: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
              {project.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip 
                label={project.status} 
                color={getStatusColor(project.status)} 
                size="small" 
              />
              <IconButton
                size="small"
                onClick={(e) => handleMenuOpen(e, project)}
                sx={{ ml: 0.5 }}
              >
                <MoreVertIcon />
              </IconButton>
            </Box>
          </Box>
          
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              mb: 2,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {project.description}
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Progress
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {project.tasksCompleted}/{project.tasksTotal} tasks
              </Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={progressPercentage} 
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 24, height: 24, fontSize: 12 } }}>
              {project.teamMembers.map((member) => (
                <Avatar key={member.userId} src={member.avatar}>
                  {member.userName.split(' ').map(n => n[0]).join('')}
                </Avatar>
              ))}
            </AvatarGroup>
            <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
              <CalendarIcon sx={{ fontSize: 16, mr: 0.5 }} />
              <Typography variant="caption">
                {format(new Date(project.deadline), 'MMM dd, yyyy')}
              </Typography>
            </Box>
          </Box>
        </CardContent>
        
        <CardActions sx={{ px: 2, pb: 2 }}>
          <Button
            size="small"
            variant="contained"
            startIcon={<AssignmentIcon />}
            onClick={(e) => {
              e.stopPropagation();
              handleGoToTaskBoard(project.id);
            }}
            fullWidth
          >
            Go to Task Board
          </Button>
        </CardActions>
      </Card>
    );
  };

  const CreateProjectModal = () => {
    const [formData, setFormData] = useState({
      name: '',
      description: '',
      deadline: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.name && formData.description && formData.deadline) {
        const newProject = {
          id: Math.max(...projects.map(p => p.id)) + 1,
          ...formData,
          status: 'Active',
          createdBy: 'Current User',
          createdAt: new Date().toISOString().split('T')[0],
          tasksTotal: 0,
          tasksCompleted: 0,
          teamMembers: []
        };
        setProjects([...projects, newProject]);
        setSnackbar({
          open: true,
          message: `Project "${formData.name}" created successfully`,
          severity: 'success'
        });
        setCreateModalOpen(false);
        setFormData({ name: '', description: '', deadline: '' });
      }
    };

    return (
      <Dialog open={createModalOpen} onClose={() => setCreateModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Project</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Project Name"
              fullWidth
              variant="outlined"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Description"
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Deadline"
              type="date"
              fullWidth
              variant="outlined"
              required
              InputLabelProps={{ shrink: true }}
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Create Project</Button>
          </DialogActions>
        </form>
      </Dialog>
    );
  };

  const TeamManageModal = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedRole, setSelectedRole] = useState('');

    const availableUsers = mockUsers.filter(user => 
      !selectedProject?.teamMembers.some(member => member.userId === user.id)
    );

    const roles = ['Developer', 'Designer', 'Project Manager', 'Tech Lead', 'QA Engineer', 'Product Manager'];

    const handleAddMember = () => {
      if (selectedUser && selectedRole) {
        handleAddTeamMember(selectedUser, selectedRole);
        setSelectedUser(null);
        setSelectedRole('');
      }
    };

    return (
      <Dialog open={teamModalOpen} onClose={() => setTeamModalOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Manage Team - {selectedProject?.name}
            <IconButton onClick={() => setTeamModalOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Current Team Members</Typography>
          <List>
            {selectedProject?.teamMembers.map((member) => (
              <ListItem key={member.userId} divider>
                <ListItemAvatar>
                  <Avatar src={member.avatar}>
                    {member.userName.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={member.userName}
                  secondary={`${member.role} • Joined ${format(new Date(member.joinedAt), 'MMM dd, yyyy')}`}
                />
                <ListItemSecondaryAction>
                  <Button
                    color="error"
                    onClick={() => handleRemoveTeamMember(member.userId)}
                  >
                    Remove
                  </Button>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>

          <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>Add New Member</Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Autocomplete
                options={availableUsers}
                getOptionLabel={(option) => `${option.name} (${option.email})`}
                value={selectedUser}
                onChange={(event, newValue) => setSelectedUser(newValue)}
                renderInput={(params) => (
                  <TextField {...params} label="Select User" fullWidth />
                )}
              />
            </Grid>
            <Grid item xs={4}>
              <Autocomplete
                options={roles}
                value={selectedRole}
                onChange={(event, newValue) => setSelectedRole(newValue)}
                renderInput={(params) => (
                  <TextField {...params} label="Role" fullWidth />
                )}
              />
            </Grid>
            <Grid item xs={2}>
              <Button
                variant="contained"
                onClick={handleAddMember}
                disabled={!selectedUser || !selectedRole}
                fullWidth
                sx={{ height: '100%' }}
              >
                Add
              </Button>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog>
    );
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
          <Typography>Loading projects...</Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          All Projects
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateProject}
          size="large"
        >
          New Project
        </Button>
      </Box>

      {/* Search Bar */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search projects by name, description, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
          }}
          variant="outlined"
        />
      </Box>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {searchTerm ? 'No projects found matching your search' : 'No projects yet'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {searchTerm ? 'Try adjusting your search terms' : 'Create your first project to get started'}
          </Typography>
          {!searchTerm && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreateProject}>
              Create First Project
            </Button>
          )}
        </Box>
      )}

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleEditProject}>
          <EditIcon sx={{ mr: 1 }} />
          Edit Project
        </MenuItem>
        <MenuItem onClick={handleManageTeam}>
          <GroupIcon sx={{ mr: 1 }} />
          Manage Team
        </MenuItem>
        <MenuItem onClick={handleDeleteProject} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} />
          Delete Project
        </MenuItem>
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Project</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedProject?.name}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDeleteProject} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modals */}
      <CreateProjectModal />
      <TeamManageModal />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ProjectsPage;