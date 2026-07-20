if (!values || typeof onUpdateProfile !== 'function') {
      message.error('Unable to save profile changes');
      return;
    }

    setLoading(true);
    try {
      const updatedProfile = {
        ...userProfile,
        firstName: values.firstName?.trim() || userProfile.firstName,
        lastName: values.lastName?.trim() || userProfile.lastName,
        avatar: avatarUrl || userProfile.avatar
      };

      await onUpdateProfile(updatedProfile);
      setIsEditing(false);
      message.success('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      message.error('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel edit
  const handleCancel = () => {
    form.resetFields();
    setAvatarUrl(userProfile?.avatar);
    setIsEditing(false);
  };

  // Handle avatar upload
  const handleAvatarChange = (info) => {
    if (info.file.status === 'uploading') {
      return;
    }
    
    if (info.file.status === 'done') {
      // Get the upload response and set the new avatar URL
      const newAvatarUrl = info.file.response?.url || URL.createObjectURL(info.file.originFileObj);
      setAvatarUrl(newAvatarUrl);
      message.success('Avatar uploaded successfully');
    } else if (info.file.status === 'error') {
      message.error('Avatar upload failed');
    }
  };

  // Validate file before upload
  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
      return false;
    }
    
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('Image must be smaller than 2MB!');
      return false;
    }
    
    return true;
  };

  // Get role badge color
  const getRoleBadgeColor = (role) => {
    const roleColors = {
      'admin': 'red',
      'manager': 'orange', 
      'developer': 'blue',
      'designer': 'purple',
      'member': 'default'
    };
    return roleColors[role?.toLowerCase()] || 'default';
  };

  if (!userProfile) {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <Text type="secondary">Unable to load profile information</Text>
        </div>
      </Card>
    );
  }

  return (
    <Card 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0 }}>Profile Information</Title>
          {!isEditing && (
            <Button 
              type="primary" 
              icon={<EditOutlined />}
              onClick={() => {
                setIsEditing(true);
                form.setFieldsValue({
                  firstName: userProfile.firstName,
                  lastName: userProfile.lastName
                });
              }}
            >
              Edit Profile
            </Button>
          )}
        </div>
      }
      bordered={false}
    >
      {isEditing ? (
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{
            firstName: userProfile.firstName,
            lastName: userProfile.lastName
          }}
        >
          <Row gutter={24}>
            <Col span={24} style={{ textAlign: 'center', marginBottom: 24 }}>
              <Upload
                name="avatar"
                listType="picture-circle"
                className="avatar-uploader"
                showUploadList={false}
                action="/api/upload/avatar"
                beforeUpload={beforeUpload}
                onChange={handleAvatarChange}
              >
                <Avatar 
                  size={120} 
                  src={avatarUrl} 
                  icon={<UserOutlined />}
                  style={{ cursor: 'pointer' }}
                />
                <div style={{ 
                  position: 'absolute', 
                  bottom: 0, 
                  right: 0, 
                  background: '#1890ff', 
                  borderRadius: '50%', 
                  padding: 4,
                  cursor: 'pointer'
                }}>
                  <CameraOutlined style={{ color: 'white', fontSize: 12 }} />
                </div>
              </Upload>
              <div style={{ marginTop: 8 }}>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Click to upload new photo
                </Text>
              </div>
            </Col>
            
            <Col span={12}>
              <Form.Item
                label="First Name"
                name="firstName"
                rules={[
                  { required: true, message: 'First name is required' },
                  { min: 2, message: 'First name must be at least 2 characters' },
                  { max: 50, message: 'First name must not exceed 50 characters' }
                ]}
              >
                <Input placeholder="Enter first name" />
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                label="Last Name"
                name="lastName"
                rules={[
                  { required: true, message: 'Last name is required' },
                  { min: 2, message: 'Last name must be at least 2 characters' },
                  { max: 50, message: 'Last name must not exceed 50 characters' }
                ]}
              >
                <Input placeholder="Enter last name" />
              </Form.Item>
            </Col>
          </Row>
          
          <div style={{ textAlign: 'right', marginTop: 16 }}>
            <Button 
              onClick={handleCancel} 
              style={{ marginRight: 8 }}
              icon={<CloseOutlined />}
            >
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<SaveOutlined />}
            >
              Save Changes
            </Button>
          </div>
        </Form>
      ) : (
        <Row gutter={24}>
          <Col span={24} style={{ textAlign: 'center', marginBottom: 24 }}>
            <Avatar 
              size={120} 
              src={userProfile.avatar} 
              icon={<UserOutlined />}
            />
            <div style={{ marginTop: 16 }}>
              <Title level={3} style={{ margin: 0 }}>
                {userProfile.firstName} {userProfile.lastName}
              </Title>
              <div style={{ marginTop: 8 }}>
                <Badge 
                  color={getRoleBadgeColor(userProfile.role)}
                  text={userProfile.role?.charAt(0).toUpperCase() + userProfile.role?.slice(1) || 'Member'}
                />
              </div>
            </div>
          </Col>
          
          <Col span={24}>
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                  <UserOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                  <Text strong>Email:</Text>
                  <Text style={{ marginLeft: 8 }}>{userProfile.email}</Text>
                </div>
              </Col>
              
              <Col span={24}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                  <CalendarOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                  <Text strong>Member since:</Text>
                  <Text style={{ marginLeft: 8 }}>
                    {userProfile.joinDate ? formatDate(userProfile.joinDate) : 'N/A'}
                  </Text>
                </div>
              </Col>
              
              <Col span={24}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                  <LoginOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                  <Text strong>Last login:</Text>
                  <Text style={{ marginLeft: 8 }}>
                    {userProfile.lastLogin ? formatDate(userProfile.lastLogin) : 'N/A'}
                  </Text>
                </div>
              </Col>
            </Row>
            
            <Divider />
            
            <Title level={5}>Activity Summary</Title>
            <Row gutter={16}>
              <Col span={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <TeamOutlined style={{ fontSize: 24, color: '#1890ff', marginRight: 8 }} />
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 'bold' }}>
                        {userProfile.projectsCount || 0}
                      </div>
                      <Text type="secondary">Projects</Text>
                    </div>
                  </div>
                </Card>
              </Col>
              
              <Col span={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a', marginRight: 8 }} />
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 'bold' }}>
                        {userProfile.tasksCompleted || 0}
                      </div>
                      <Text type="secondary">Tasks Completed</Text>
                    </div>
                  </div>
                </Card>
              </Col>
              
              <Col span={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <UserOutlined style={{ fontSize: 24, color: '#722ed1', marginRight: 8 }} />
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 'bold' }}>
                        {userProfile.role?.charAt(0).toUpperCase() + userProfile.role?.slice(1) || 'Member'}
                      </div>
                      <Text type="secondary">Role</Text>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      )}
    </Card>
  );
};

export default ProfileInfo;