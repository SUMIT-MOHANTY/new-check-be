if (!member || !selectedRole) {
      setError('Please select a role');
      return;
    }

    if (selectedRole === member.role) {
      setError('Please select a different role');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await updateMemberRole(member.id, selectedRole);
      
      addNotification({
        type: 'success',
        title: 'Role Updated',
        message: `${member.firstName} ${member.lastName}'s role has been changed to ${selectedRole}`
      });

      handleClose();
    } catch (err) {
      setError(err.message || 'Failed to update member role. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    
    setSelectedRole(member?.role || '');
    setError('');
    onClose();
  };

  const isRoleChanged = selectedRole && selectedRole !== member?.role;
  const canConfirm = isRoleChanged && !loading;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="role-change-dialog-title"
    >
      <DialogTitle id="role-change-dialog-title">
        Change Member Role
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ pt: 1 }}>
          {member && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Member:</strong> {member.firstName} {member.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {member.email}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Current Role: <strong>{member.role}</strong>
              </Typography>
            </Box>
          )}

          <FormControl fullWidth variant="outlined">
            <InputLabel id="role-select-label">New Role</InputLabel>
            <Select
              labelId="role-select-label"
              value={selectedRole}
              onChange={handleRoleChange}
              label="New Role"
              disabled={loading}
            >
              {roles.map((role) => (
                <MenuItem key={role.value} value={role.value}>
                  {role.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {selectedRole && selectedRole !== member?.role && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'warning.light', borderRadius: 1 }}>
              <Typography variant="body2" color="warning.dark">
                <strong>Note:</strong> Changing this member's role will immediately update their 
                permissions and access levels within the system.
              </Typography>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button 
          onClick={handleClose} 
          disabled={loading}
          color="inherit"
        >
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={!canConfirm}
          startIcon={loading && <CircularProgress size={16} />}
        >
          {loading ? 'Updating...' : 'Confirm Change'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

RoleChangeDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  member: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    firstName: PropTypes.string.isRequired,
    lastName: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired
  })
};

RoleChangeDialog.defaultProps = {
  member: null
};

export default RoleChangeDialog;