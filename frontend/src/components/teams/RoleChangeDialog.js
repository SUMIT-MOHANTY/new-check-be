import React, { useState } from 'react';

const RoleChangeDialog = ({ isOpen, onClose, member, onConfirm }) => {
    const [newRole, setNewRole] = useState(member?.role || 'Team Member');
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen || !member) return null;

    const handleConfirm = async () => {
        setIsLoading(true);
        try {
            await onConfirm(member.id, newRole);
            onClose();
        } catch (error) {
            console.error('Error updating role:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-96">
                <h3 className="text-lg font-semibold mb-4">Change Role</h3>
                <p className="text-gray-600 mb-4">
                    Change role for {member.firstName} {member.lastName}?
                </p>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">New Role:</label>
                    <select
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        className="w-full p-2 border rounded"
                        disabled={isLoading}
                    >
                        <option value="Team Member">Team Member</option>
                        <option value="Admin">Admin</option>
                    </select>
                </div>

                <div className="flex justify-end space-x-2">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={isLoading}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                    >
                        {isLoading ? 'Updating...' : 'Confirm'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoleChangeDialog;
