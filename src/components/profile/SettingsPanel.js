if (userProfile?.notificationSettings) {
      setNotificationSettings({ ...userProfile.notificationSettings });
    }
  }, [userProfile]);

  const handleNotificationToggle = (setting) => {
    const updatedSettings = {
      ...notificationSettings,
      [setting]: !notificationSettings[setting]
    };
    setNotificationSettings(updatedSettings);
    
    // Auto-save notification settings
    handleSaveNotificationSettings(updatedSettings);
  };

  const handleSaveNotificationSettings = async (settings) => {
    try {
      setIsLoading(true);
      if (onSaveSettings) {
        await onSaveSettings({ notificationSettings: settings });
      }
      setSaveMessage({ type: 'success', text: 'Notification preferences updated successfully!' });
      setTimeout(() => setSaveMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error saving notification settings:', error);
      setSaveMessage({ type: 'error', text: 'Failed to update notification preferences. Please try again.' });
      setTimeout(() => setSaveMessage({ type: '', text: '' }), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
    
    // Clear specific field errors when user starts typing
    if (passwordErrors[field]) {
      setPasswordErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validatePasswordForm = () => {
    const errors = {};

    if (!passwordData.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }

    if (!passwordData.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters long';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(passwordData.newPassword)) {
      errors.newPassword = 'Password must contain at least one lowercase letter, one uppercase letter, and one number';
    }

    if (!passwordData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your new password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      errors.newPassword = 'New password must be different from current password';
    }

    return errors;
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validatePasswordForm();
    
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    try {
      setIsChangingPassword(true);
      setPasswordErrors({});

      if (onSaveSettings) {
        await onSaveSettings({ 
          passwordChange: {
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword
          }
        });
      }

      // Reset form and hide it
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordChangeForm(false);
      
      setSaveMessage({ type: 'success', text: 'Password changed successfully!' });
      setTimeout(() => setSaveMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Error changing password:', error);
      setPasswordErrors({ 
        submit: error.message || 'Failed to change password. Please check your current password and try again.' 
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleCancelPasswordChange = () => {
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordErrors({});
    setShowPasswordChangeForm(false);
  };

  const handleAccountDeactivation = async () => {
    try {
      setIsLoading(true);
      
      if (onSaveSettings) {
        await onSaveSettings({ accountAction: 'deactivate' });
      }
      
      setSaveMessage({ type: 'success', text: 'Account deactivation request submitted.' });
      setShowDeactivateConfirm(false);
    } catch (error) {
      console.error('Error deactivating account:', error);
      setSaveMessage({ type: 'error', text: 'Failed to deactivate account. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="settings-panel">
      {saveMessage.text && (
        <div className={`alert alert-${saveMessage.type}`}>
          {saveMessage.text}
        </div>
      )}

      {/* Notification Preferences Section */}
      <div className="settings-section">
        <h3>Notification Preferences</h3>
        <p className="section-description">
          Choose how and when you want to receive notifications about your projects and tasks.
        </p>

        <div className="notification-settings">
          <div className="notification-category">
            <h4>Email Notifications</h4>
            
            <div className="setting-item">
              <div className="setting-info">
                <label>Task Assignments</label>
                <p>Receive email when you're assigned to a new task</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificationSettings.emailTaskAssigned}
                  onChange={() => handleNotificationToggle('emailTaskAssigned')}
                  disabled={isLoading}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>Status Updates</label>
                <p>Get notified when tasks or projects you're involved in change status</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificationSettings.emailStatusUpdates}
                  onChange={() => handleNotificationToggle('emailStatusUpdates')}
                  disabled={isLoading}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>Project Invitations</label>
                <p>Receive email when you're invited to join a project</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificationSettings.emailProjectInvitations}
                  onChange={() => handleNotificationToggle('emailProjectInvitations')}
                  disabled={isLoading}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>Weekly Summary</label>
                <p>Get a weekly digest of your activity and upcoming deadlines</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificationSettings.weeklyDigest}
                  onChange={() => handleNotificationToggle('weeklyDigest')}
                  disabled={isLoading}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>

          <div className="notification-category">
            <h4>In-App Notifications</h4>
            
            <div className="setting-item">
              <div className="setting-info">
                <label>Browser Notifications</label>
                <p>Show desktop notifications for important updates</p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificationSettings.inAppNotifications}
                  onChange={() => handleNotificationToggle('inAppNotifications')}
                  disabled={isLoading}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Password Security Section */}
      <div className="settings-section">
        <h3>Password & Security</h3>
        <p className="section-description">
          Manage your account security settings.
        </p>

        {!showPasswordChangeForm ? (
          <div className="security-actions">
            <button 
              className="btn btn-outline"
              onClick={() => setShowPasswordChangeForm(true)}
              disabled={isLoading}
            >
              Change Password
            </button>
            <p className="last-updated">
              Last updated: {userProfile?.lastPasswordChange || 'Never'}
            </p>
          </div>
        ) : (
          <form onSubmit={handlePasswordSubmit} className="password-change-form">
            <div className="form-group">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                type="password"
                id="currentPassword"
                value={passwordData.currentPassword}
                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                className={passwordErrors.currentPassword ? 'error' : ''}
                disabled={isChangingPassword}
                autoComplete="current-password"
              />
              {passwordErrors.currentPassword && (
                <span className="error-message">{passwordErrors.currentPassword}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                value={passwordData.newPassword}
                onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                className={passwordErrors.newPassword ? 'error' : ''}
                disabled={isChangingPassword}
                autoComplete="new-password"
              />
              {passwordErrors.newPassword && (
                <span className="error-message">{passwordErrors.newPassword}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                className={passwordErrors.confirmPassword ? 'error' : ''}
                disabled={isChangingPassword}
                autoComplete="new-password"
              />
              {passwordErrors.confirmPassword && (
                <span className="error-message">{passwordErrors.confirmPassword}</span>
              )}
            </div>

            {passwordErrors.submit && (
              <div className="alert alert-error">
                {passwordErrors.submit}
              </div>
            )}

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isChangingPassword}
              >
                {isChangingPassword ? 'Changing Password...' : 'Change Password'}
              </button>
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={handleCancelPasswordChange}
                disabled={isChangingPassword}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Account Management Section */}
      <div className="settings-section danger-zone">
        <h3>Account Management</h3>
        <p className="section-description">
          Manage your account status and data.
        </p>

        {!showDeactivateConfirm ? (
          <div className="account-actions">
            <button 
              className="btn btn-danger-outline"
              onClick={() => setShowDeactivateConfirm(true)}
              disabled={isLoading}
            >
              Deactivate Account
            </button>
            <p className="warning-text">
              Deactivating your account will hide your profile and remove you from all projects.
            </p>
          </div>
        ) : (
          <div className="deactivate-confirmation">
            <div className="confirmation-content">
              <h4>Confirm Account Deactivation</h4>
              <p>
                Are you sure you want to deactivate your account? This action will:
              </p>
              <ul>
                <li>Remove you from all projects and teams</li>
                <li>Hide your profile from other users</li>
                <li>Preserve your data for potential reactivation</li>
              </ul>
              <p className="warning-text">
                <strong>Note:</strong> You can reactivate your account by contacting support.
              </p>
            </div>
            
            <div className="confirmation-actions">
              <button 
                className="btn btn-danger"
                onClick={handleAccountDeactivation}
                disabled={isLoading}
              >
                {isLoading ? 'Deactivating...' : 'Yes, Deactivate Account'}
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => setShowDeactivateConfirm(false)}
                disabled={isLoading}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPanel;