import React, { useState } from 'react';

const ProfileInfo = ({ userProfile, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: userProfile?.firstName || '',
    lastName: userProfile?.lastName || '',
    avatar: userProfile?.avatar || ''
  });

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedProfile = { ...userProfile, ...editForm };
    onUpdate(updatedProfile);
    setIsEditing(false);
    // Show success toast (mock)
    console.log('Profile updated successfully');
  };

  const handleCancel = () => {
    setEditForm({
      firstName: userProfile?.firstName || '',
      lastName: userProfile?.lastName || '',
      avatar: userProfile?.avatar || ''
    });
    setIsEditing(false);
  };

  if (!userProfile) {
    return <div>Loading profile...</div>;
  }

  return (
    <div className="profile-info bg-white rounded-lg shadow p-6">
      {!isEditing ? (
        // View Mode
        <div className="profile-view">
          <div className="flex items-start space-x-6">
            <div className="profile-photo">
              <img
                src={userProfile.avatar || '/default-avatar.png'}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
            <div className="profile-details flex-1">
              <h2 className="text-2xl font-bold text-gray-900">
                {userProfile.firstName} {userProfile.lastName}
              </h2>
              <p className="text-gray-600 mb-2">{userProfile.email}</p>
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-4">
                {userProfile.role}
              </span>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-500">Join Date:</span>
                  <p>{new Date(userProfile.joinDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-500">Projects:</span>
                  <p>{userProfile.projectsCount || 0}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-500">Tasks Completed:</span>
                  <p>{userProfile.tasksCompleted || 0}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-500">Last Login:</span>
                  <p>{new Date(userProfile.lastLogin).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Edit Profile
          </button>
        </div>
      ) : (
        // Edit Mode
        <form onSubmit={handleEditSubmit} className="profile-edit">
          <h3 className="text-lg font-medium mb-4">Edit Profile</h3>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name
              </label>
              <input
                type="text"
                value={editForm.firstName}
                onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name
              </label>
              <input
                type="text"
                value={editForm.lastName}
                onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Photo URL
              </label>
              <input
                type="url"
                value={editForm.avatar}
                onChange={(e) => setEditForm({ ...editForm, avatar: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com/photo.jpg"
              />
            </div>
          </div>
          <div className="flex space-x-4 mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ProfileInfo;
