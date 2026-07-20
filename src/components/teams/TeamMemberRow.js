if (!member) {
    return null;
  }

  const getStatusBadge = (status) => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
    
    if (status === 'Active') {
      return `${baseClasses} bg-green-100 text-green-800`;
    }
    
    return `${baseClasses} bg-gray-100 text-gray-800`;
  };

  const getRoleBadge = (role) => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
    
    if (role === 'Admin') {
      return `${baseClasses} bg-purple-100 text-purple-800`;
    }
    
    return `${baseClasses} bg-blue-100 text-blue-800`;
  };

  const formatLastActive = (lastActive) => {
    if (!lastActive) return 'Never';
    
    try {
      const date = new Date(lastActive);
      if (isNaN(date.getTime())) return 'Never';
      
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      console.error('Error formatting last active date:', error);
      return 'Never';
    }
  };

  const formatJoinDate = (joinDate) => {
    if (!joinDate) return '-';
    
    try {
      const date = new Date(joinDate);
      if (isNaN(date.getTime())) return '-';
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Error formatting join date:', error);
      return '-';
    }
  };

  const getInitials = (firstName, lastName) => {
    const first = firstName?.charAt(0)?.toUpperCase() || '';
    const last = lastName?.charAt(0)?.toUpperCase() || '';
    return `${first}${last}`;
  };

  const handleViewProfile = () => {
    if (onViewProfile && typeof onViewProfile === 'function') {
      onViewProfile(member);
    }
  };

  const handleEditRole = () => {
    if (onEditRole && typeof onEditRole === 'function' && isAdmin) {
      onEditRole(member);
    }
  };

  const handleDeactivate = () => {
    if (onDeactivate && typeof onDeactivate === 'function' && isAdmin) {
      onDeactivate(member);
    }
  };

  return (
    <tr className="hover:bg-gray-50 transition-colors duration-150">
      {/* Avatar and Name */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            {member.avatar ? (
              <img
                className="h-10 w-10 rounded-full object-cover"
                src={member.avatar}
                alt={`${member.firstName} ${member.lastName}`}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div
              className={`h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium text-gray-700 ${
                member.avatar ? 'hidden' : 'flex'
              }`}
            >
              {getInitials(member.firstName, member.lastName)}
            </div>
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {member.firstName} {member.lastName}
            </div>
            <div className="text-sm text-gray-500">
              {member.email}
            </div>
          </div>
        </div>
      </td>

      {/* Role */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={getRoleBadge(member.role)}>
          {member.role}
        </span>
      </td>

      {/* Join Date */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {formatJoinDate(member.joinDate)}
      </td>

      {/* Last Active */}
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {formatLastActive(member.lastActive)}
      </td>

      {/* Status */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={getStatusBadge(member.status)}>
          {member.status}
        </span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <Menu as="div" className="relative inline-block text-left">
          <div>
            <Menu.Button className="flex items-center text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 rounded-full p-1">
              <span className="sr-only">Open options</span>
              <EllipsisVerticalIcon className="h-5 w-5" aria-hidden="true" />
            </Menu.Button>
          </div>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
              <div className="py-1">
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleViewProfile}
                      className={`${
                        active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                      } block px-4 py-2 text-sm w-full text-left`}
                    >
                      View Profile
                    </button>
                  )}
                </Menu.Item>

                {isAdmin && (
                  <>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={handleEditRole}
                          className={`${
                            active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                          } block px-4 py-2 text-sm w-full text-left`}
                        >
                          Edit Role
                        </button>
                      )}
                    </Menu.Item>

                    {member.status === 'Active' && (
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            onClick={handleDeactivate}
                            className={`${
                              active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                            } block px-4 py-2 text-sm w-full text-left`}
                          >
                            Deactivate
                          </button>
                        )}
                      </Menu.Item>
                    )}
                  </>
                )}
              </div>
            </Menu.Items>
          </Transition>
        </Menu>
      </td>
    </tr>
  );
};

export default TeamMemberRow;