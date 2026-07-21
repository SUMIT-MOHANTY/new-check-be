import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';

const MemberActions = ({ member, onViewProfile, onEditRole, onDeactivate }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleViewProfile = () => {
        setIsOpen(false);
        // Navigate to profile page
        window.location.href = `/profile/${member.id}`;
    };

    const handleEditRole = () => {
        setIsOpen(false);
        onEditRole();
    };

    const handleDeactivate = () => {
        setIsOpen(false);
        onDeactivate();
    };

    return (
        <div className="actions-dropdown">
            <button
                className="actions-button"
                onClick={() => setIsOpen(!isOpen)}
            >
                Actions
            </button>

            {isOpen && (
                <div className="dropdown-menu">
                    <button
                        className="dropdown-item"
                        onClick={handleViewProfile}
                    >
                        View Profile
                    </button>
                    <button
                        className="dropdown-item"
                        onClick={handleEditRole}
                    >
                        Edit Role
                    </button>
                    <button
                        className="dropdown-item deactivate"
                        onClick={handleDeactivate}
                    >
                        Deactivate
                    </button>
                </div>
            )}
        </div>
    );
};

export default MemberActions;
