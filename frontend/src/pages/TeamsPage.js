import React, { useState } from 'react';
import TeamList from '../components/teams/TeamList';
import InviteModal from '../components/teams/InviteModal';
import RoleChangeDialog from '../components/teams/RoleChangeDialog';
import { mockTeamMembers } from '../mocks/mockData';

const TeamsPage = () => {
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [showRoleDialog, setShowRoleDialog] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [members, setMembers] = useState(mockTeamMembers);
    const [currentUser] = useState({ role: 'Admin' }); // Mock current user

    const handleInviteMember = (inviteData) => {
        console.log('Inviting member:', inviteData);
        // In real app, this would call API
        setShowInviteModal(false);

        // Show success toast (mock)
        alert(`Invitation sent to ${inviteData.email}`);
    };

    const handleRoleChange = (memberId, newRole) => {
        console.log('Changing role:', memberId, newRole);
        // Update member role
        setMembers(prev => prev.map(member =>
            member.id === memberId ? { ...member, role: newRole } : member
        ));
        setShowRoleDialog(false);
        setSelectedMember(null);
    };

    const handleViewProfile = (memberId) => {
        console.log('Navigate to profile:', memberId);
        // In real app: navigate(`/profile/${memberId}`);
        window.location.href = `/profile/${memberId}`;
    };

    const handleEditRole = (member) => {
        setSelectedMember(member);
        setShowRoleDialog(true);
    };

    const handleDeactivate = (memberId) => {
        if (window.confirm('Are you sure you want to deactivate this member?')) {
            setMembers(prev => prev.map(member =>
                member.id === memberId ? { ...member, status: 'Inactive' } : member
            ));
        }
    };

    const isAdmin = currentUser.role === 'Admin';

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <nav className="text-sm breadcrumbs mb-2">
                        <a href="/dashboard" className="text-blue-500 hover:underline">Home</a>
                        <span className="mx-2">/</span>
                        <span className="text-gray-600">Teams</span>
                    </nav>
                    <h1 className="text-2xl font-bold">Team Management</h1>
                <Button onClick={() => setShowInviteModal(true)} className="ml-auto">+ Invite Member</Button>
                </div>
                {isAdmin && (
                    <button
                        onClick={() => setShowInviteModal(true)}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center"
                    >
                        <span className="mr-2">+</span>
                        Invite Member
                    </button>
                )}
            </div>

            <TeamList
                members={members}
                onViewProfile={handleViewProfile}
                onEditRole={handleEditRole}
                onDeactivate={handleDeactivate}
                isAdmin={isAdmin}
            />

            <InviteModal
                isOpen={showInviteModal}
                onClose={() => setShowInviteModal(false)}
                onSubmit={handleInviteMember}
            />

            <RoleChangeDialog
                isOpen={showRoleDialog}
                onClose={() => setShowRoleDialog(false)}
                member={selectedMember}
                onConfirm={handleRoleChange}
            />
        </div>
    );
};

export default TeamsPage;
