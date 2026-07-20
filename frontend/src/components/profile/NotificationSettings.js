import React, { useState } from 'react';

const NotificationSettings = ({ settings, onUpdate }) => {
  const [localSettings, setLocalSettings] = useState(settings || {
    emailTaskAssigned: true,
    emailStatusUpdates: true,
    inAppNotifications: true,
    weeklyDigest: false
  });

  const handleToggleChange = (settingName) => {
    const updatedSettings = {
      ...localSettings,
      [settingName]: !localSettings[settingName]
    };
    setLocalSettings(updatedSettings);
    if (onUpdate) {
      onUpdate(updatedSettings);
    }
  };

  const ToggleSwitch = ({ name, label, description, checked, onChange }) => (
    <div className="flex items-center justify-between py-4">
      <div className="flex-1">
        <label htmlFor={name} className="text-sm font-medium text-gray-900">
          {label}
        </label>
        {description && (
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        )}
      </div>
      <div className="ml-4">
        <button
          type="button"
          className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            checked ? 'bg-blue-600' : 'bg-gray-200'
          }`}
          onClick={() => onChange(name)}
          aria-label={label}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              checked ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );

  return (
    <div className="notification-settings">
      <div className="divide-y divide-gray-200">
        <ToggleSwitch
          name="emailTaskAssigned"
          label="Task Assignments"
          description="Receive emails when you're assigned to new tasks"
          checked={localSettings.emailTaskAssigned}
          onChange={handleToggleChange}
        />

        <ToggleSwitch
          name="emailStatusUpdates"
          label="Status Updates"
          description="Get notified when task or project status changes"
          checked={localSettings.emailStatusUpdates}
          onChange={handleToggleChange}
        />

        <ToggleSwitch
          name="inAppNotifications"
          label="In-App Notifications"
          description="Show notifications within the application"
          checked={localSettings.inAppNotifications}
          onChange={handleToggleChange}
        />

        <ToggleSwitch
          name="weeklyDigest"
          label="Weekly Summary"
          description="Receive a weekly email summary of your activity"
          checked={localSettings.weeklyDigest}
          onChange={handleToggleChange}
        />
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Changes are saved automatically. You can update these preferences at any time.
        </p>
      </div>
    </div>
  );
};

export default NotificationSettings;
