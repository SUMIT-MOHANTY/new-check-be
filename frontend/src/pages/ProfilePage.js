import React, { useState, useEffect } from 'react';
import { mockData } from '../mocks/mockData.js';
import ProfileInfo from '../components/profile/ProfileInfo.js';
import SettingsPanel from '../components/profile/SettingsPanel.js';
import ActivityLog from '../components/profile/ActivityLog.js';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userProfile, setUserProfile] = useState(null);
  const [notificationSettings, setNotificationSettings] = useState(null);
  const [userActivity, setUserActivity] = useState([]);

  useEffect(() => {
    // Load mock data
    if (mockData.userProfile) {
      setUserProfile(mockData.userProfile);
    }
    if (mockData.notificationSettings) {
      setNotificationSettings(mockData.notificationSettings);
    }
    if (mockData.userActivity) {
      setUserActivity(mockData.userActivity);
    }
  }, []);

  const handleProfileUpdate = (updatedProfile) => {
    setUserProfile(updatedProfile);
  };

  const handleSettingsUpdate = (updatedSettings) => {
    setNotificationSettings(updatedSettings);
  };

  if (!userProfile) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-page">
      {/* Breadcrumb */}
      <nav className="breadcrumb mb-6">
        <a href="/dashboard" className="text-blue-600 hover:text-blue-800">Home</a>
        <span className="mx-2">/</span>
        <span className="text-gray-600">Profile</span>
      </nav>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'profile'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'settings'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Settings
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'activity'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Activity
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'profile' && (
          <ProfileInfo
            userProfile={userProfile}
            onUpdate={handleProfileUpdate}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsPanel
            notificationSettings={notificationSettings}
            onUpdate={handleSettingsUpdate}
          />
        )}

        {activeTab === 'activity' && (
          <ActivityLog userActivity={userActivity} />
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
