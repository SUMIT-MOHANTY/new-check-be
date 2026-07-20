import React, { useState, useEffect } from 'react';

const TeamForm = ({ team = null, onSubmit, onCancel, loading = false }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        isPrivate: false,
        settings: {
            allowGuestAccess: false,
            requireApproval: true,
            maxMembers: 50
        }
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (team) {
            setFormData({
                name: team.name || '',
                description: team.description || '',
                isPrivate: team.isPrivate || false,
                settings: {
                    allowGuestAccess: team.settings?.allowGuestAccess || false,
                    requireApproval: team.settings?.requireApproval || true,
                    maxMembers: team.settings?.maxMembers || 50
                }
            });
        }
    }, [team]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name.startsWith('settings.')) {
            const settingName = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                settings: {
                    ...prev.settings,
                    [settingName]: type === 'checkbox' ? checked : value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Team name is required';
        } else if (formData.name.trim().length < 3) {
            newErrors.name = 'Team name must be at least 3 characters';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Team description is required';
        }

        if (formData.settings.maxMembers < 1 || formData.settings.maxMembers > 1000) {
            newErrors.maxMembers = 'Max members must be between 1 and 1000';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            onSubmit({
                ...formData,
                settings: {
                    ...formData.settings,
                    maxMembers: parseInt(formData.settings.maxMembers)
                }
            });
        }
    };

    return (
        <div className="team-form-container">
            <div className="team-form-header">
                <h2>{team ? 'Edit Team' : 'Create New Team'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="team-form">
                <div className="form-group">
                    <label htmlFor="name">Team Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter team name"
                        disabled={loading}
                        className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe what this team does"
                        rows="4"
                        disabled={loading}
                        className={errors.description ? 'error' : ''}
                    />
                    {errors.description && <span className="error-text">{errors.description}</span>}
                </div>

                <div className="form-group">
                    <div className="checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                name="isPrivate"
                                checked={formData.isPrivate}
                                onChange={handleChange}
                                disabled={loading}
                            />
                            <span className="checkmark"></span>
                            Private Team
                        </label>
                        <small className="help-text">
                            Private teams are only visible to members and invited users
                        </small>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Team Settings</h3>

                    <div className="form-group">
                        <div className="checkbox-group">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="settings.allowGuestAccess"
                                    checked={formData.settings.allowGuestAccess}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                                <span className="checkmark"></span>
                                Allow Guest Access
                            </label>
                            <small className="help-text">
                                Guests can view team content but cannot edit
                            </small>
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="checkbox-group">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="settings.requireApproval"
                                    checked={formData.settings.requireApproval}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                                <span className="checkmark"></span>
                                Require Approval for New Members
                            </label>
                            <small className="help-text">
                                Team admins must approve new member requests
                            </small>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="maxMembers">Maximum Members</label>
                        <input
                            type="number"
                            id="maxMembers"
                            name="settings.maxMembers"
                            value={formData.settings.maxMembers}
                            onChange={handleChange}
                            min="1"
                            max="1000"
                            disabled={loading}
                            className={errors.maxMembers ? 'error' : ''}
                        />
                        {errors.maxMembers && <span className="error-text">{errors.maxMembers}</span>}
                        <small className="help-text">
                            Set a limit on how many members can join this team
                        </small>
                    </div>
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : (team ? 'Update Team' : 'Create Team')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TeamForm;
