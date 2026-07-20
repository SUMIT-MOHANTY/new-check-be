if (!searchTerm.trim()) {
      setFilteredMembers(teamMembers);
      return;
    }

    const filtered = teamMembers.filter(member => {
      const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
      const email = member.email.toLowerCase();
      const role = member.role.toLowerCase();
      const search = searchTerm.toLowerCase();

      return fullName.includes(search) || email.includes(search) || role.includes(search);
    });

    setFilteredMembers(filtered);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleInviteFormChange = (e) => {
    const { name, value } = e.target;
    setInviteForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInviteMember = async (e) => {
    e.preventDefault();
    
    if (!inviteForm.email.trim()) {
      return;
    }

    try {
      setSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success message (in a real app, you'd use a toast notification)
      alert(`Invitation sent to ${inviteForm.email}`);
      
      // Reset form and close modal
      setInviteForm({
        email: '',
        role: 'Team Member',
        message: ''
      });
      setShowInviteModal(false);
    } catch (err) {
      setError('Failed to send invitation. Please try again.');
      console.error('Error sending invitation:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewProfile = (member) => {
    navigate(`/profile/${member.id}`);
  };

  const handleEditRole = (member) => {
    setSelectedMember(member);
    setSelectedRole(member.role);
    setShowRoleChangeDialog(true);
  };

  const handleRoleChange = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state
      setTeamMembers(prev => prev.map(member => 
        member.id === selectedMember.id 
          ? { ...member, role: selectedRole }
          : member
      ));
      
      setShowRoleChangeDialog(false);
      setSelectedMember(null);
    } catch (err) {
      setError('Failed to update member role. Please try again.');
      console.error('Error updating role:', err);
    }
  };

  const handleDeactivateMember = (member) => {
    setSelectedMember(member);
    setShowDeactivateDialog(true);
  };

  const confirmDeactivation = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state
      setTeamMembers(prev => prev.map(member => 
        member.id === selectedMember.id 
          ? { ...member, status: member.status === 'Active' ? 'Inactive' : 'Active' }
          : member
      ));
      
      setShowDeactivateDialog(false);
      setSelectedMember(null);
    } catch (err) {
      setError('Failed to update member status. Please try again.');
      console.error('Error updating member status:', err);
    }
  };

  const getStatusBadge = (status) => {
    return (
      <Badge bg={status === 'Active' ? 'success' : 'secondary'}>
        {status}
      </Badge>
    );
  };

  const getLastActiveText = (lastActive) => {
    const date = new Date(lastActive);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const breadcrumbs = [
    { label: 'Home', href: '/dashboard' },
    { label: 'Team Management', active: true }
  ];

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container fluid className="p-4">
      <PageHeader 
        title="Team Management"
        breadcrumbs={breadcrumbs}
        actions={
          isAdmin && (
            <Button 
              variant="primary" 
              onClick={() => setShowInviteModal(true)}
              className="d-flex align-items-center gap-2"
            >
              <Plus size={16} />
              Invite Member
            </Button>
          )
        }
      />

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Row>
        <Col>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Team Members</h5>
              <div style={{ width: '300px' }}>
                <InputGroup>
                  <InputGroup.Text>
                    <Search size={16} />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </InputGroup>
              </div>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Member</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Join Date</th>
                    <th>Last Active</th>
                    <th>Status</th>
                    <th width="100">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map(member => (
                    <tr key={member.id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <div 
                            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                            style={{ width: '40px', height: '40px', fontSize: '14px', fontWeight: '600' }}
                          >
                            {getInitials(`${member.firstName} ${member.lastName}`)}
                          </div>
                          <div>
                            <div className="fw-medium">{member.firstName} {member.lastName}</div>
                            <small className="text-muted">
                              {member.projectsCount} projects, {member.tasksCount} tasks
                            </small>
                          </div>
                        </div>
                      </td>
                      <td>{member.email}</td>
                      <td>
                        <Badge bg={getUserRoleColor(member.role)}>
                          {member.role}
                        </Badge>
                      </td>
                      <td>{formatDate(member.joinDate)}</td>
                      <td>{getLastActiveText(member.lastActive)}</td>
                      <td>{getStatusBadge(member.status)}</td>
                      <td>
                        <Dropdown align="end">
                          <Dropdown.Toggle 
                            variant="outline-secondary" 
                            size="sm" 
                            className="border-0"
                          >
                            <ThreeDotsVertical size={14} />
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                            <Dropdown.Item onClick={() => handleViewProfile(member)}>
                              <Eye size={14} className="me-2" />
                              View Profile
                            </Dropdown.Item>
                            {isAdmin && (
                              <>
                                <Dropdown.Item onClick={() => handleEditRole(member)}>
                                  <PencilSquare size={14} className="me-2" />
                                  Edit Role
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item 
                                  onClick={() => handleDeactivateMember(member)}
                                  className={member.status === 'Active' ? 'text-danger' : 'text-success'}
                                >
                                  <PersonDash size={14} className="me-2" />
                                  {member.status === 'Active' ? 'Deactivate' : 'Activate'}
                                </Dropdown.Item>
                              </>
                            )}
                          </Dropdown.Menu>
                        </Dropdown>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              
              {filteredMembers.length === 0 && (
                <div className="text-center py-5">
                  <p className="text-muted mb-0">
                    {searchTerm ? 'No members found matching your search.' : 'No team members found.'}
                  </p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Invite Member Modal */}
      {showInviteModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <PersonPlus size={20} className="me-2" />
                  Invite Team Member
                </h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setShowInviteModal(false)}
                  disabled={submitting}
                ></button>
              </div>
              <Form onSubmit={handleInviteMember}>
                <div className="modal-body">
                  <Form.Group className="mb-3">
                    <Form.Label>Email Address *</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={inviteForm.email}
                      onChange={handleInviteFormChange}
                      placeholder="Enter email address"
                      required
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Role</Form.Label>
                    <Form.Select
                      name="role"
                      value={inviteForm.role}
                      onChange={handleInviteFormChange}
                    >
                      <option value="Team Member">Team Member</option>
                      <option value="Admin">Admin</option>
                    </Form.Select>
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Welcome Message (Optional)</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="message"
                      value={inviteForm.message}
                      onChange={handleInviteFormChange}
                      placeholder="Add a personal welcome message..."
                    />
                  </Form.Group>
                </div>
                <div className="modal-footer">
                  <Button 
                    variant="secondary" 
                    onClick={() => setShowInviteModal(false)}
                    disabled={submitting}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    variant="primary"
                    disabled={submitting || !inviteForm.email.trim()}
                  >
                    {submitting ? (
                      <>
                        <Spinner size="sm" className="me-2" />
                        Sending...
                      </>
                    ) : (
                      'Send Invitation'
                    )}
                  </Button>
                </div>
              </Form>
            </div>
          </div>
        </div>
      )}

      {/* Role Change Confirmation Dialog */}
      <ConfirmDialog
        show={showRoleChangeDialog}
        title="Change Member Role"
        message={
          selectedMember && (
            <div>
              <p>Are you sure you want to change the role for <strong>{selectedMember.firstName} {selectedMember.lastName}</strong>?</p>
              <Form.Group>
                <Form.Label>New Role:</Form.Label>
                <Form.Select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                >
                  <option value="Team Member">Team Member</option>
                  <option value="Admin">Admin</option>
                </Form.Select>
              </Form.Group>
            </div>
          )
        }
        confirmText="Update Role"
        confirmVariant="primary"
        onConfirm={handleRoleChange}
        onCancel={() => {
          setShowRoleChangeDialog(false);
          setSelectedMember(null);
        }}
      />

      {/* Deactivate Member Confirmation Dialog */}
      <ConfirmDialog
        show={showDeactivateDialog}
        title={selectedMember?.status === 'Active' ? 'Deactivate Member' : 'Activate Member'}
        message={
          selectedMember && (
            <p>
              Are you sure you want to {selectedMember.status === 'Active' ? 'deactivate' : 'activate'} <strong>{selectedMember.firstName} {selectedMember.lastName}</strong>?
              {selectedMember.status === 'Active' && (
                <><br /><small className="text-muted">They will lose access to the system immediately.</small></>
              )}
            </p>
          )
        }
        confirmText={selectedMember?.status === 'Active' ? 'Deactivate' : 'Activate'}
        confirmVariant={selectedMember?.status === 'Active' ? 'danger' : 'success'}
        onConfirm={confirmDeactivation}
        onCancel={() => {
          setShowDeactivateDialog(false);
          setSelectedMember(null);
        }}
      />
    </Container>
  );
};

export default TeamsPage;