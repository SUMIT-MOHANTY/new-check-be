if (isOpen && users.length === 0) {
      fetchUsers();
    }
  }, [isOpen, users.length, fetchUsers]);

  useEffect(() => {
    if (users.length > 0 && project) {
      const currentMemberIds = project.teamMembers?.map(member => member.userId) || [];
      const available = users.filter(user => !currentMemberIds.includes(user.id));
      setAvailableUsers(available);
    }
  }, [users, project]);

  const filteredUsers = availableUsers.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMember = async () => {
    if (!selectedUser) {
      setError('Please select a user to add');
      return;
    }

    if (!selectedRole) {
      setError('Please select a role');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const newMember = {
        userId: selectedUser.id,
        userName: selectedUser.name,
        email: selectedUser.email,
        avatar: selectedUser.avatar,
        role: selectedRole,
        joinedAt: new Date().toISOString()
      };

      const updatedMembers = [...(project.teamMembers || []), newMember];
      
      await updateProjectTeam(projectId, updatedMembers);
      
      setSelectedUser(null);
      setSearchTerm('');
      setSelectedRole('member');
    } catch (err) {
      setError(err.message || 'Failed to add team member');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (window.confirm('Are you sure you want to remove this team member?')) {
      setIsLoading(true);
      setError('');

      try {
        await removeProjectMember(projectId, memberId);
      } catch (err) {
        setError(err.message || 'Failed to remove team member');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleClose = () => {
    setSearchTerm('');
    setSelectedUser(null);
    setSelectedRole('member');
    setError('');
    onClose();
  };

  if (!project) {
    return null;
  }

  const roles = [
    { value: 'owner', label: 'Project Owner' },
    { value: 'admin', label: 'Admin' },
    { value: 'member', label: 'Member' },
    { value: 'viewer', label: 'Viewer' }
  ];

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Manage Team">
      <div className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Current Team Members */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Current Team Members</h3>
          <div className="space-y-3">
            {project.teamMembers && project.teamMembers.length > 0 ? (
              project.teamMembers.map((member) => (
                <div key={member.userId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                      {member.avatar ? (
                        <img
                          src={member.avatar}
                          alt={member.userName}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-white text-sm font-medium">
                          {member.userName?.charAt(0)?.toUpperCase() || 'U'}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member.userName}</p>
                      <p className="text-sm text-gray-500">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {member.role}
                    </span>
                    {member.role !== 'owner' && (
                      <button
                        onClick={() => handleRemoveMember(member.userId)}
                        disabled={isLoading}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No team members assigned</p>
            )}
          </div>
        </div>

        {/* Add New Member */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Add Team Member</h3>
          
          <div className="space-y-4">
            {/* User Search */}
            <div>
              <label htmlFor="userSearch" className="block text-sm font-medium text-gray-700 mb-1">
                Search Users
              </label>
              <Input
                id="userSearch"
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* User Selection */}
            {searchTerm && (
              <div className="border border-gray-200 rounded-lg max-h-40 overflow-y-auto">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <div
                      key={user.id}
                      onClick={() => {
                        setSelectedUser(user);
                        setSearchTerm(user.name);
                      }}
                      className={`p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 ${
                        selectedUser?.id === user.id ? 'bg-indigo-50' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                          ) : (
                            <span className="text-white text-xs font-medium">
                              {user.name?.charAt(0)?.toUpperCase() || 'U'}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="p-3 text-gray-500 text-center">No users found</p>
                )}
              </div>
            )}

            {/* Role Selection */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                id="role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Selected User Display */}
            {selectedUser && (
              <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                    {selectedUser.avatar ? (
                      <img
                        src={selectedUser.avatar}
                        alt={selectedUser.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-sm font-medium">
                        {selectedUser.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{selectedUser.name}</p>
                    <p className="text-sm text-gray-500">{selectedUser.email}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-4">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={handleAddMember}
            disabled={!selectedUser || isLoading}
            className="flex items-center space-x-2"
          >
            {isLoading && <LoadingSpinner size="sm" />}
            <span>Add Member</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default TeamManageModal;