import React, { useState } from 'react';

const InviteModal = ({ isOpen, onClose, onInvite }) => {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('member');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showToast, setShowToast] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            setError('Email is required');
            return;
        }

        try {
            setLoading(true);
            setError(null);

            // Mock invitation sending
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Show success toast
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);

            // Reset form
            setEmail('');
            setRole('member');
            setMessage('');

            // Close modal after short delay
            setTimeout(() => {
                onClose();
            }, 1500);

            if (onInvite) {
                onInvite({ email, role, message });
            }
        } catch (err) {
            setError('Failed to send invitation');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>Invite Team Member</h3>
                    <button
                        className="close-button"
                        onClick={onClose}
                        disabled={loading}
                    >

                    </button>
                </div>

                <form onSubmit={handleSubmit} className="invite-form">
    <label>Email</label>
    <input type="email" name="email" required className="input" />
    <label>Role</label>
    <select name="role" className="select">
    <label>Welcome Message (optional)</label>
    <textarea name="message" rows="3" className="textarea" />
      <option value="Admin">Admin</option>
      <option value="Team Member">Team Member</option>
    </select>
                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email address"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="role">Role</label>
                        <select
                            id="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            disabled={loading}
                        >
                            <option value="admin">Admin</option>
                            <option value="member">Team Member</option>
                            <option value="viewer">Viewer</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Welcome Message (Optional)</label>
                        <textarea
                            id="message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Add a welcome message..."
                            rows={3}
                            disabled={loading}
                        />
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="cancel-button"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="submit-button"
                        >
                            {loading ? 'Sending...' : 'Send Invitation'}
                        </button>
                    </div>
                </form>
            </div>

            {showToast && (
                <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-50">
                    Invitation sent to {email}
                </div>
            )}
        </div>
    );
};

export default InviteModal;
