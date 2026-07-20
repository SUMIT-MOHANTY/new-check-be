import React from 'react';
import NotificationSettings from './NotificationSettings.js';
import PasswordChangeForm from './PasswordChangeForm.js';

const SettingsPanel = ({ notificationSettings, onUpdate }) => {
  const handleDeactivateAccount = () => {
    if (window.confirm('Are you sure you want to deactivate your account? This action cannot be undone.')) {
      console.log('Account deactivation requested');
      // Handle account deactivation
    }
  };

  return (
    <div className="settings-panel space-y-6">
      {/* Notification Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium mb-4">Notification Preferences</h3>
        <NotificationSettings
          settings={notificationSettings}
          onUpdate={onUpdate}
        />
      </div>

      {/* Password Change */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium mb-4">Change Password</h3>
        <PasswordChangeForm />
      </div>

      {/* Account Deactivation */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium mb-4 text-red-600">Danger Zone</h3>
        <div className="border border-red-200 rounded-md p-4">
          <h4 className="font-medium text-red-800 mb-2">Deactivate Account</h4>
          <p className="text-red-600 text-sm mb-4">
            Once you deactivate your account, you will lose access to all projects and data.
            This action cannot be undone.
          </p>
          <button
            onClick={handleDeactivateAccount}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
