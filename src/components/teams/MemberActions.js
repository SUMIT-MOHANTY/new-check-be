if (onViewProfile) {
      onViewProfile(member);
    }
  };

  const handleEditRole = () => {
    setIsOpen(false);
    if (onEditRole) {
      onEditRole(member);
    }
  };

  const handleDeactivate = async () => {
    if (!isAdmin) {
      toast.error('You do not have permission to deactivate members');
      return;
    }

    if (isOwnRecord) {
      toast.error('You cannot deactivate your own account');
      return;
    }

    const confirmMessage = `Are you sure you want to ${member.status === 'Active' ? 'deactivate' : 'activate'} ${member.firstName} ${member.lastName}?`;
    
    if (!window.confirm(confirmMessage)) {
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      const newStatus = member.status === 'Active' ? 'Inactive' : 'Active';
      await updateMemberRole(member.id, { status: newStatus });
      
      toast.success(
        `${member.firstName} ${member.lastName} has been ${newStatus.toLowerCase()}`
      );
      setIsOpen(false);
    } catch (error) {
      console.error('Error updating member status:', error);
      toast.error('Failed to update member status');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveMember = async () => {
    if (!isAdmin) {
      toast.error('You do not have permission to remove members');
      return;
    }

    if (isOwnRecord) {
      toast.error('You cannot remove yourself from the team');
      return;
    }

    const confirmMessage = `Are you sure you want to remove ${member.firstName} ${member.lastName} from the team? This action cannot be undone.`;
    
    if (!window.confirm(confirmMessage)) {
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      await removeMember(member.id);
      toast.success(`${member.firstName} ${member.lastName} has been removed from the team`);
      setIsOpen(false);
    } catch (error) {
      console.error('Error removing member:', error);
      toast.error('Failed to remove team member');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (e) => {
    if (!e.target.closest('.member-actions-dropdown')) {
      setIsOpen(false);
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div className="member-actions-dropdown relative">
      <button
        onClick={toggleDropdown}
        disabled={isLoading}
        className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors duration-200 disabled:opacity-50"
        aria-label="Member actions"
      >
        <MoreVertical size={16} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          <div className="py-1">
            {/* View Profile - Available to all users */}
            <button
              onClick={handleViewProfile}
              className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            >
              <Eye size={16} className="mr-3 text-gray-400" />
              View Profile
            </button>

            {/* Edit Role - Admin only, not for own record */}
            {isAdmin && !isOwnRecord && (
              <button
                onClick={handleEditRole}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
              >
                <Shield size={16} className="mr-3 text-gray-400" />
                Edit Role
              </button>
            )}

            {/* Deactivate/Activate - Admin only, not for own record */}
            {isAdmin && !isOwnRecord && (
              <button
                onClick={handleDeactivate}
                disabled={isLoading}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200 disabled:opacity-50"
              >
                <Edit size={16} className="mr-3 text-gray-400" />
                {member.status === 'Active' ? 'Deactivate' : 'Activate'}
              </button>
            )}

            {/* Remove Member - Admin only, not for own record */}
            {isAdmin && !isOwnRecord && (
              <>
                <hr className="my-1 border-gray-200" />
                <button
                  onClick={handleRemoveMember}
                  disabled={isLoading}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200 disabled:opacity-50"
                >
                  <UserX size={16} className="mr-3 text-red-500" />
                  Remove Member
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberActions;