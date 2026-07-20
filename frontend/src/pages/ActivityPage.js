if (activeTab === 'my') {
      filtered = filtered.filter(activity => activity.userId === currentUser);
    }

    // Apply other filters
    if (filters.activityType) {
      filtered = filtered.filter(activity => activity.type === filters.activityType);
    }

    if (filters.project) {
      filtered = filtered.filter(activity => activity.projectId === filters.project);
    }

    if (filters.user) {
      filtered = filtered.filter(activity => activity.userId === filters.user);
    }

    if (filters.dateRange) {
      const now = new Date();
      const daysAgo = parseInt(filters.dateRange);
      const cutoffDate = new Date(now.getTime() - (daysAgo * 24 * 60 * 60 * 1000));
      filtered = filtered.filter(activity => new Date(activity.timestamp) >= cutoffDate);
    }

    setFilteredActivities(filtered);
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'task':
        return <FaTasks className="text-primary" />;
      case 'project':
        return <FaProjectDiagram className="text-success" />;
      case 'team':
        return <FaUsers className="text-info" />;
      case 'comment':
        return <FaUser className="text-warning" />;
      case 'file':
        return <FaClock className="text-secondary" />;
      case 'milestone':
        return <FaProjectDiagram className="text-danger" />;
      default:
        return <FaClock className="text-muted" />;
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 60) {
      return `${diffInMinutes} minutes ago`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      if (days < 7) {
        return `${days} day${days > 1 ? 's' : ''} ago`;
      } else {
        return date.toLocaleDateString();
      }
    }
  };

  const handleActivityClick = (activity) => {
    if (activity.taskId) {
      navigate(`/tasks/${activity.taskId}`);
    } else if (activity.projectId) {
      navigate(`/projects/${activity.projectId}`);
    }
  };

  const exportToCsv = () => {
    const headers = ['Date', 'User', 'Action', 'Description', 'Project', 'Task'];
    const csvData = [
      headers.join(','),
      ...filteredActivities.map(activity => [
        new Date(activity.timestamp).toLocaleString(),
        activity.userName,
        activity.action.replace('_', ' '),
        `"${activity.description}"`,
        activity.projectName || '',
        activity.taskName || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activity-log-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setFilters({
      dateRange: '',
      activityType: '',
      project: '',
      user: ''
    });
  };

  if (loading) {
    return (
      <Container className="py-4">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-2">Loading activity history...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      {/* Breadcrumb */}
      <Row className="mb-3">
        <Col>
          <div className="d-flex align-items-center text-muted">
            <Button 
              variant="link" 
              className="p-0 text-decoration-none me-2"
              onClick={() => navigate('/dashboard')}
            >
              <FaHome className="me-1" />
              Home
            </Button>
            <span className="me-2">/</span>
            <span>Activity History</span>
          </div>
        </Col>
      </Row>

      {/* Page Header */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h3 mb-0">Activity History</h1>
              <p className="text-muted mb-0">Track all system activities and changes</p>
            </div>
            <Button 
              variant="outline-primary" 
              onClick={exportToCsv}
              className="d-flex align-items-center"
            >
              <FaDownload className="me-2" />
              Export CSV
            </Button>
          </div>
        </Col>
      </Row>

      {error && (
        <Row className="mb-3">
          <Col>
            <Alert variant="danger">{error}</Alert>
          </Col>
        </Row>
      )}

      {/* Filters */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="mb-0">
                  <FaFilter className="me-2" />
                  Filters
                </h6>
                <Button variant="outline-secondary" size="sm" onClick={clearFilters}>
                  Clear All
                </Button>
              </div>
              <Row>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Date Range</Form.Label>
                    <Form.Select
                      value={filters.dateRange}
                      onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                    >
                      <option value="">All Time</option>
                      <option value="1">Last 24 Hours</option>
                      <option value="7">Last 7 Days</option>
                      <option value="30">Last 30 Days</option>
                      <option value="90">Last 90 Days</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Activity Type</Form.Label>
                    <Form.Select
                      value={filters.activityType}
                      onChange={(e) => handleFilterChange('activityType', e.target.value)}
                    >
                      <option value="">All Types</option>
                      <option value="task">Tasks</option>
                      <option value="project">Projects</option>
                      <option value="team">Teams</option>
                      <option value="comment">Comments</option>
                      <option value="file">Files</option>
                      <option value="milestone">Milestones</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>Project</Form.Label>
                    <Form.Select
                      value={filters.project}
                      onChange={(e) => handleFilterChange('project', e.target.value)}
                    >
                      <option value="">All Projects</option>
                      <option value="proj1">Mobile App</option>
                      <option value="proj2">E-commerce Platform</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>User</Form.Label>
                    <Form.Select
                      value={filters.user}
                      onChange={(e) => handleFilterChange('user', e.target.value)}
                    >
                      <option value="">All Users</option>
                      <option value="user1">John Doe</option>
                      <option value="user2">Sarah Wilson</option>
                      <option value="user3">Mike Johnson</option>
                      <option value="user4">Emily Chen</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Activity Tabs */}
      <Row>
        <Col>
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k)}
            className="mb-3"
          >
            <Tab eventKey="all" title={`All Activity (${filteredActivities.length})`}>
              <div className="activity-timeline">
                {filteredActivities.length === 0 ? (
                  <Card>
                    <Card.Body className="text-center py-5">
                      <FaClock className="mb-3" size={48} style={{ color: '#dee2e6' }} />
                      <h5>No Activity Found</h5>
                      <p className="text-muted">Try adjusting your filters to see more activities.</p>
                    </Card.Body>
                  </Card>
                ) : (
                  filteredActivities.map((activity, index) => (
                    <Card 
                      key={activity.id} 
                      className={`mb-3 activity-item ${activity.taskId || activity.projectId ? 'cursor-pointer' : ''}`}
                      onClick={() => handleActivityClick(activity)}
                      style={{ 
                        cursor: activity.taskId || activity.projectId ? 'pointer' : 'default',
                        transition: 'transform 0.2s, box-shadow 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        if (activity.taskId || activity.projectId) {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '';
                      }}
                    >
                      <Card.Body>
                        <div className="d-flex align-items-start">
                          <div className="me-3 mt-1">
                            {getActivityIcon(activity.type)}
                          </div>
                          <div className="flex-grow-1">
                            <div className="d-flex justify-content-between align-items-start mb-1">
                              <div>
                                <strong>{activity.userName}</strong>
                                <span className="text-muted ms-2">{activity.description}</span>
                              </div>
                              <small className="text-muted">{formatTimestamp(activity.timestamp)}</small>
                            </div>
                            {(activity.projectName || activity.taskName) && (
                              <div className="mt-2">
                                {activity.projectName && (
                                  <Badge bg="light" text="dark" className="me-2">
                                    Project: {activity.projectName}
                                  </Badge>
                                )}
                                {activity.taskName && (
                                  <Badge bg="light" text="dark">
                                    Task: {activity.taskName}
                                  </Badge>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  ))
                )}
              </div>
            </Tab>
            
            <Tab 
              eventKey="my" 
              title={`My Activity (${filteredActivities.filter(a => a.userId === currentUser).length})`}
            >
              <div className="activity-timeline">
                {filteredActivities.filter(a => a.userId === currentUser).length === 0 ? (
                  <Card>
                    <Card.Body className="text-center py-5">
                      <FaUser className="mb-3" size={48} style={{ color: '#dee2e6' }} />
                      <h5>No Personal Activity Found</h5>
                      <p className="text-muted">You haven't performed any activities matching the current filters.</p>
                    </Card.Body>
                  </Card>
                ) : (
                  filteredActivities
                    .filter(activity => activity.userId === currentUser)
                    .map((activity) => (
                      <Card 
                        key={activity.id} 
                        className={`mb-3 activity-item ${activity.taskId || activity.projectId ? 'cursor-pointer' : ''}`}
                        onClick={() => handleActivityClick(activity)}
                        style={{ 
                          cursor: activity.taskId || activity.projectId ? 'pointer' : 'default',
                          transition: 'transform 0.2s, box-shadow 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          if (activity.taskId || activity.projectId) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '';
                        }}
                      >
                        <Card.Body>
                          <div className="d-flex align-items-start">
                            <div className="me-3 mt-1">
                              {getActivityIcon(activity.type)}
                            </div>
                            <div className="flex-grow-1">
                              <div className="d-flex justify-content-between align-items-start mb-1">
                                <div>
                                  <span className="text-muted">You {activity.description.toLowerCase()}</span>
                                </div>
                                <small className="text-muted">{formatTimestamp(activity.timestamp)}</small>
                              </div>
                              {(activity.projectName || activity.taskName) && (
                                <div className="mt-2">
                                  {activity.projectName && (
                                    <Badge bg="light" text="dark" className="me-2">
                                      Project: {activity.projectName}
                                    </Badge>
                                  )}
                                  {activity.taskName && (
                                    <Badge bg="light" text="dark">
                                      Task: {activity.taskName}
                                    </Badge>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))
                )}
              </div>
            </Tab>
          </Tabs>
        </Col>
      </Row>
    </Container>
  );
};

export default ActivityPage;