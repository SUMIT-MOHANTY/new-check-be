import React from 'react';
import MemberActions from './MemberActions';

const TeamMemberRow = ({ member, onViewProfile, onEditRole, onDeactivate }) => {
    const getStatusBadge = (status) => {
        return status === 'Active'
            ? { variant: 'success', children: 'Active' }
            : { variant: 'error', children: 'Inactive' };
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    const statusBadge = getStatusBadge(member.status);

    return (
        <tr className="member-row">
            <td>
                <img
                    src={member.avatar}
                    alt={`${member.firstName} ${member.lastName}`}
                    className="avatar"
                />
            </td>
            <td className="member-name">
                {member.firstName} {member.lastName}
            </td>
            <td className="member-email">
                {member.email}
            </td>
            <td className="member-role">
                <span className={`role-badge ${member.role.toLowerCase()}`}>
                    {member.role}
                </span>
            </td>
            <td className="join-date">
                {formatDate(member.joinDate)}
            </td>
            <td className="last-active">
                {formatDate(member.lastActive)}
            </td>
            <td className="member-status">
                <span className={`status-badge ${statusBadge.variant}`}>
                    {statusBadge.children}
                </span>
            </td>
            <td className="member-actions">
                <MemberActions
                    member={member}
                    onViewProfile={() => onViewProfile(member.id)}
                    onEditRole={() => onEditRole(member.id)}
                    onDeactivate={() => onDeactivate(member.id)}
                />
            </td>
        </tr>
    );
};

export default TeamMemberRow;
