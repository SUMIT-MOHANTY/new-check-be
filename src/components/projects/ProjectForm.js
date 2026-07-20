if (project) {
      setFormData({
        name: project.name || '',
        description: project.description || '',
        status: project.status || PROJECT_STATUS.ACTIVE,
        deadline: project.deadline ? formatDateForInput(project.deadline) : '',
        teamId: project.teamId || ''
      });
    }
  }, [project, fetchTeams]);

  const handleInputChange = (field) => (value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form data
    const validation = validateProjectData(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    setSubmitting(true);
    setErrors({});
    
    try {
      let result;
      
      if (isEditing) {
        result = await updateProject(project.id, formData);
      } else {
        result = await createProject(formData);
      }
      
      if (result.success) {
        if (onSubmit) {
          onSubmit(result.data);
        }
      } else {
        setErrors({ 
          submit: result.error || 'Failed to save project. Please try again.' 
        });
      }
    } catch (error) {
      console.error('Project form submission error:', error);
      setErrors({ 
        submit: 'An unexpected error occurred. Please try again.' 
      });
    } finally {
      setSubmitting(false);
    }
  };

  const statusOptions = [
    { value: PROJECT_STATUS.ACTIVE, label: 'Active' },
    { value: PROJECT_STATUS.ON_HOLD, label: 'On Hold' },
    { value: PROJECT_STATUS.COMPLETED, label: 'Completed' }
  ];

  const teamOptions = teams.map(team => ({
    value: team.id,
    label: team.name
  }));

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Name *
          </label>
          <Input
            type="text"
            value={formData.name}
            onChange={handleInputChange('name')}
            placeholder="Enter project name"
            error={errors.name}
            disabled={submitting}
            maxLength={100}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange('description')(e.target.value)}
            placeholder="Describe the project goals and objectives"
            rows={4}
            disabled={submitting}
            maxLength={1000}
            className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical ${
              errors.description ? 'border-red-500' : ''
            } ${submitting ? 'bg-gray-100 cursor-not-allowed' : ''}`}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.description.length}/1000 characters
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status *
            </label>
            <Select
              value={formData.status}
              onChange={handleInputChange('status')}
              options={statusOptions}
              placeholder="Select status"
              error={errors.status}
              disabled={submitting}
            />
            {errors.status && (
              <p className="mt-1 text-sm text-red-600">{errors.status}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Deadline
            </label>
            <Input
              type="date"
              value={formData.deadline}
              onChange={handleInputChange('deadline')}
              error={errors.deadline}
              disabled={submitting}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.deadline && (
              <p className="mt-1 text-sm text-red-600">{errors.deadline}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Assign Team
          </label>
          <Select
            value={formData.teamId}
            onChange={handleInputChange('teamId')}
            options={teamOptions}
            placeholder="Select a team (optional)"
            error={errors.teamId}
            disabled={submitting}
            clearable
          />
          {errors.teamId && (
            <p className="mt-1 text-sm text-red-600">{errors.teamId}</p>
          )}
          {!teams.length && (
            <p className="mt-1 text-sm text-gray-500">
              No teams available. Create a team first to assign to this project.
            </p>
          )}
        </div>
      </div>

      {errors.submit && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{errors.submit}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={submitting}
          loading={submitting}
        >
          {submitting 
            ? (isEditing ? 'Updating...' : 'Creating...') 
            : (isEditing ? 'Update Project' : 'Create Project')
          }
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm;