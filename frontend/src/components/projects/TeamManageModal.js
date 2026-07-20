if (isOpen && project) {
      loadAvailableUsers();
    }
  }, [isOpen, project]);

  const loadAvailableUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/users/available', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to load available users');
      }

      const users = await response.json();
      const currentMemberIds = project.teamMembers.map(member => member.userId);
      const filteredUsers = users.filter(user => !currentMemberIds.includes(user.id));
      setAvailableUsers(filteredUsers);
    } catch (err) {
      setError('Failed to load available users');
      console.error('Error loading users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Are you sure you want to remove this member from the project?')) {
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`/api/projects/${project.id}/members/${memberId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to remove member');
      }

      const updatedMembers = project.teamMembers.filter(member => member.userId !== memberId);
      updateProjectTeam(project.id, updatedMembers);
      
      // Reload available users to include the removed member
      loadAvailableUsers();
    } catch (err) {
      setError('Failed to remove member from project');
      console.error('Error removing member:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMembers = async () => {
    if (selectedUsers.length === 0) {
      setError('Please select at least one user to add');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`/api/projects/${project.id}/members`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userIds: selectedUsers.map(user => user.id)
        })
      });

      if (!response.ok) {
        throw new Error('Failed to add members');
      }

      const newMembers = await response.json();
      const updatedMembers = [...project.teamMembers, ...newMembers];
      updateProjectTeam(project.id, updatedMembers);

      setSelectedUsers([]);
      setShowAddMembers(false);
      setSearchTerm('');
      loadAvailableUsers();
    } catch (err) {
      setError('Failed to add members to project');
      console.error('Error adding members:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUserToggle = (user) => {
    const isSelected = selectedUsers.some(selected => selected.id === user.id);
    if (isSelected) {
      setSelectedUsers(selectedUsers.filter(selected => selected.id !== user.id));
    } else {
      setSelectedUsers([...selectedUsers, user]);
    }
  };

  const handleUpdateMemberRole = async (memberId, newRole) => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`/api/projects/${project.id}/members/${memberId}/role`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ role: newRole })
      });

      if (!response.ok) {
        throw new Error('Failed to update member role');
      }

      const updatedMembers = project.teamMembers.map(member =>
        member.userId === memberId ? { ...member, role: newRole } : member
      );
      updateProjectTeam(project.id, updatedMembers);
    } catch (err) {
      setError('Failed to update member role');
      console.error('Error updating role:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredAvailableUsers = availableUsers.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'manager':
        return <Crown className="w-4 h-4 text-blue-500" />;
      default:
        return <User className="w-4 h-4 text-gray-500" />;
    }
  };

  const handleClose = () => {
    setShowAddMembers(false);
    setSelectedUsers([]);
    setSearchTerm('');
    setError('');
    onClose();
  };

  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Manage Team - {project.name}
        </h2>
        <button
          onClick={handleClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {/* Current Team Members */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Current Members ({project.teamMembers.length})
            </h3>
            <Button
              onClick={() => setShowAddMembers(!showAddMembers)}
              className="flex items-center gap-2"
              size="sm"
            >
              <UserPlus className="w-4 h-4" />
              Add Members
            </Button>
          </div>

          <div className="space-y-3">
            {project.teamMembers.map((member) => (
              <div
                key={member.userId}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {member.userName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{member.userName}</p>
                    <div className="flex items-center gap-2">
                      {getRoleIcon(member.role)}
                      <span className="text-sm text-gray-600 capitalize">
                        {member.role || 'member'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={member.role || 'member'}
                    onChange={(e) => handleUpdateMemberRole(member.userId, e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={loading}
                  >
                    <option value="member">Member</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button
                    onClick={() => handleRemoveMember(member.userId)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    disabled={loading || project.teamMembers.length <= 1}
                    title={project.teamMembers.length <= 1 ? "Cannot remove the last member" : "Remove member"}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {project.teamMembers.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No team members found
              </div>
            )}
          </div>
        </div>

        {/* Add Members Section */}
        {showAddMembers && (
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Add New Members
            </h3>

            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {selectedUsers.length > 0 && (
                <div className="flex flex-wrap gap-2 p-3 bg-blue-50 rounded-md">
                  <span className="text-sm text-blue-800 font-medium">Selected:</span>
                  {selectedUsers.map((user) => (
                    <span
                      key={user.id}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {user.name}
                      <button
                        onClick={() => handleUserToggle(user)}
                        className="hover:bg-blue-200 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="max-h-64 overflow-y-auto space-y-2">
                {loading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner size="md" />
                  </div>
                ) : filteredAvailableUsers.length > 0 ? (
                  filteredAvailableUsers.map((user) => {
                    const isSelected = selectedUsers.some(selected => selected.id === user.id);
                    return (
                      <div
                        key={user.id}
                        className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-blue-50 border-blue-200'
                            : 'bg-white hover:bg-gray-50 border-gray-200'
                        }`}
                        onClick={() => handleUserToggle(user)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {user.name?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.email}</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 border-2 rounded ${
                          isSelected 
                            ? 'bg-blue-500 border-blue-500' 
                            : 'border-gray-300'
                        }`}>
                          {isSelected && (
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    {searchTerm ? 'No users found matching your search' : 'No available users to add'}
                  </div>
                )}
              </div>

              {selectedUsers.length > 0 && (
                <div className="flex justify-end gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedUsers([]);
                      setShowAddMembers(false);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleAddMembers}
                    disabled={loading}
                    className="flex items-center gap-2"
                  >
                    {loading && <LoadingSpinner size="sm" />}
                    Add {selectedUsers.length} Member{selectedUsers.length !== 1 ? 's' : ''}
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TeamManageModal;