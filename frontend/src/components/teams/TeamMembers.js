import React, { useState, useEffect } from 'react';

const TeamMembers = () => {
    const [members, setMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showInviteModal, setShowInviteModal] = useState(false);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            setLoading(true);
            // API call would go here
            const mockMembers = [
                {
                    id: 1,
                    name: 'John Doe',
                    email: 'john@example.com',
                    role: 'Admin',
                    joinDate: '2023-01-15',
                    lastActive: '2023-12-01',
                    status: 'Active',
                    avatar: '/api/placeholder/32/32'
                },
                {
                    id: 2,
                    name: 'Jane Smith',
                    email: 'jane@example.com',
                    role: 'Team Member',
                    joinDate: '2023-03-20',
                    lastActive: '2023-11-28',
                    status: 'Active',
                    avatar: '/api/placeholder/32/32'
                }
            ];
            setMembers(mockMembers);
        } catch (err) {
            setError('Failed to fetch team members');
        } finally {
            setLoading(false);
        }
    };

    const filteredMembers = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleRoleChange = (memberId, newRole) => {
        setMembers(prev => prev.map(member =>
            member.id === memberId ? { ...member, role: newRole } : member
        ));
    };

    const handleDeactivate = (memberId) => {
        setMembers(prev => prev.map(member =>
            member.id === memberId ? { ...member, status: 'Inactive' } : member
        ));
    };

    if (loading) return <div className="loading">Loading team members...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="team-members">
            <div className="team-header">
                <h1>Team Management</h1>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowInviteModal(true)}
                >
                    + Invite Member
                </button>
            </div>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="members-table">
                <table>
                    <thead>
                        <tr>
                            <th>Member</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Join Date</th>
                            <th>Last Active</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map(member => (
                            <tr key={member.id}>
                                <td>
                                    <div className="member-info">
                                        <img
                                            src={member.avatar}
                                            alt={member.name}
                                            className="avatar"
                                        />
                                        <span>{member.name}</span>
                                    </div>
                                </td>
                                <td>{member.email}</td>
                                <td>
                                    <span className={`role-badge ${member.role.toLowerCase()}`}>
                                        {member.role}
                                    </span>
                                </td>
                                <td>{member.joinDate}</td>
                                <td>{member.lastActive}</td>
                                <td>
                                    <span className={`status-badge ${member.status.toLowerCase()}`}>
                                        {member.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="actions-dropdown">
                                        <button className="actions-btn">Actions</button>
                                        <div className="dropdown-menu">
                                            <button onClick={() => console.log('View profile', member.id)}>
                                                View Profile
                                            </button>
                                            <button onClick={() => handleRoleChange(member.id, 'Admin')}>
                                                Edit Role
                                            </button>
                                            <button onClick={() => handleDeactivate(member.id)}>
                                                Deactivate
                                            </button>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showInviteModal && (
                <div className="modal-overlay" onClick={() => setShowInviteModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Invite Team Member</h3>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            setShowInviteModal(false);
                        }}>
                            <input
                                type="email"
                                placeholder="Email address"
                                required
                            />
                            <select required>
                                <option value="">Select Role</option>
                                <option value="admin">Admin</option>
                                <option value="member">Team Member</option>
                            </select>
                            <textarea
                                placeholder="Welcome message (optional)"
                                rows="3"
                            />
                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowInviteModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Send Invitation
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeamMembers;
