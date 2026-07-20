if (loading) return;
    
    setSettings(prevSettings => ({
      ...prevSettings,
      [key]: value
    }));
  };

  const saveSettings = async () => {
    try {
      setLoading(true);
      
      // Mock API call - replace with actual API endpoint
      await new Promise(resolve => {
        setTimeout(() => {
          resolve();
        }, 1000);
      });
      
      setInitialSettings(settings);
      showToast('Notification settings updated successfully', 'success');
    } catch (error) {
      console.error('Failed to save notification settings:', error);
      showToast('Failed to save notification settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetSettings = () => {
    if (initialSettings) {
      setSettings(initialSettings);
    }
  };

  const hasChanges = initialSettings && JSON.stringify(settings) !== JSON.stringify(initialSettings);

  const NotificationGroup = ({ title, icon: Icon, children }) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-3 pl-7">
        {children}
      </div>
    </div>
  );

  const NotificationItem = ({ label, description, settingKey }) => (
    <div className="flex items-start justify-between py-2">
      <div className="flex-1 min-w-0 mr-4">
        <Label htmlFor={settingKey} className="text-sm font-medium text-gray-900 cursor-pointer">
          {label}
        </Label>
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>
      <Switch
        id={settingKey}
        checked={settings[settingKey] || false}
        onCheckedChange={(checked) => handleSettingChange(settingKey, checked)}
        disabled={loading}
      />
    </div>
  );

  if (loading && !initialSettings) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Settings</CardTitle>
        <p className="text-sm text-gray-600">
          Choose how you want to be notified about activity in your projects and tasks.
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <NotificationGroup title="Email Notifications" icon={Mail}>
          <NotificationItem
            label="Task Assignments"
            description="Get notified when you're assigned to a new task"
            settingKey="emailTaskAssigned"
          />
          <NotificationItem
            label="Status Updates"
            description="Receive updates when task or project status changes"
            settingKey="emailStatusUpdates"
          />
          <NotificationItem
            label="Project Invitations"
            description="Get notified when you're invited to join a project"
            settingKey="emailProjectInvitations"
          />
          <NotificationItem
            label="Weekly Digest"
            description="Receive a summary of your weekly activity and upcoming tasks"
            settingKey="emailWeeklyDigest"
          />
        </NotificationGroup>

        <Separator />

        <NotificationGroup title="In-App Notifications" icon={Bell}>
          <NotificationItem
            label="Task Assignments"
            description="Show notifications when you're assigned to a new task"
            settingKey="inAppTaskAssigned"
          />
          <NotificationItem
            label="Status Updates"
            description="Show notifications for task and project status changes"
            settingKey="inAppStatusUpdates"
          />
          <NotificationItem
            label="Project Invitations"
            description="Show notifications when you're invited to join a project"
            settingKey="inAppProjectInvitations"
          />
          <NotificationItem
            label="Mentions"
            description="Get notified when someone mentions you in comments"
            settingKey="inAppMentions"
          />
        </NotificationGroup>

        <Separator />

        <NotificationGroup title="Push Notifications" icon={Smartphone}>
          <NotificationItem
            label="Task Assignments"
            description="Send push notifications for new task assignments"
            settingKey="pushTaskAssigned"
          />
          <NotificationItem
            label="Status Updates"
            description="Send push notifications for important status changes"
            settingKey="pushStatusUpdates"
          />
          <NotificationItem
            label="Project Invitations"
            description="Send push notifications for project invitations"
            settingKey="pushProjectInvitations"
          />
          <NotificationItem
            label="Mentions"
            description="Send push notifications when you're mentioned"
            settingKey="pushMentions"
          />
        </NotificationGroup>

        {hasChanges && (
          <>
            <Separator />
            <div className="flex items-center justify-between pt-4">
              <p className="text-sm text-gray-600">
                You have unsaved changes
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={resetSettings}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  onClick={saveSettings}
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Saving...
                    </div>
                  ) : (
                    'Save Changes'
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;