import React, { useState, useEffect } from 'react';
import TeamMemberRow from './TeamMemberRow';

const TeamList = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);;
    const [searchTerm, setSearchTerm] = useState("");;

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            setLoading(true);
            // Mock team members data
            const mockMembers = [
                {
                    id: 1,
                    firstName: 'Dr. Sarah',
                    lastName: 'Chen',
                    email: 'sarah.chen@company.com',
                    role: 'Admin',
                    joinDate: '2023-01-15',
                    lastActive: '2024-01-10',
                    status: 'Active',
                    avatar: '/api/placeholder/40/40',
                    projectsCount: 5,
                    tasksCount: 23
                },
                {
                    id: 2,
                    firstName: 'Mike',
                    lastName: 'Rodriguez',
                    email: 'mike.r@company.com',
                    role: 'Team Member',
                    joinDate: '2023-02-20',
                    lastActive: '2024-01-09',
                    status: 'Active',
                    avatar: '/api/placeholder/40/40',
                    projectsCount: 3,
                    tasksCount: 15
                },
                {
                    id: 3,
                    firstName: 'Emma',
                    lastName: 'Wilson',
                    email: 'emma.wilson@company.com',
                    role: 'Team Member',
                    joinDate: '2023-03-10',
                    lastActive: '2024-01-08',
                    status: 'Inactive',
                    avatar: '/api/placeholder/40/40',
                    projectsCount: 2,
                    tasksCount: 8
                }
            ];
            setMembers(mockMembers);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch team members');
            setLoading(false);
        }
    };

    const filteredMembers = members.filter(member => {
        const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
        const email = member.email.toLowerCase();
        const search = searchTerm.toLowerCase();
        return fullName.includes(search) || email.includes(search);
    });

    const handleViewProfile = (memberId) => {
        // Navigate to profile page
        window.location.href = `/profile/${memberId}`;
    };

    const handleEditRole = (memberId) => {
        console.log('Edit role for member:', memberId);
        // This will be handled by RoleChangeDialog
    };

    const handleDeactivate = (memberId) => {
        console.log('Deactivate member:', memberId);
        // Update member status
    };

    if (loading) return <div className="loading">Loading team members...</div>;

    return (
  <input
    type="text"
    placeholder="Search members..."
    data-testid="searchInput"
    className="border rounded p-1 mb-2"
    onChange={e => setSearch(e.target.value)}
  />
        <div className="team-list">
            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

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
                            <th>Avatar</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Join Date</th>
                            <th>Last Active</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                <span className="statusBadge">{member.status}</span>
                    </thead>
                    <tbody>
                        {filteredMembers.map(member => (
                            <TeamMemberRow
                                key={member.id}
                                member={member}
                                onViewProfile={handleViewProfile}
                                onEditRole={handleEditRole}
                                onDeactivate={handleDeactivate}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TeamList;
