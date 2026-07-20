if (project && mode === 'edit') {
      setFormData({
        name: project.name || '',
        description: project.description || '',
        deadline: project.deadline ? new Date(project.deadline).toISOString().split('T')[0] : '',
        status: project.status || 'Active',
        teamId: project.teamId || ''
      });
    } else {
      // Reset form for create mode
      setFormData({
        name: '',
        description: '',
        deadline: '',
        status: 'Active',
        teamId: ''
      });
    }
    setValidationErrors({});
  }, [project, mode, isOpen]);

  const handleInputChange = (field) => (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear validation error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    // Validate required fields
    const nameError = validateRequired(formData.name, 'Project name');
    if (nameError) errors.name = nameError;

    const descriptionError = validateRequired(formData.description, 'Description');
    if (descriptionError) errors.description = descriptionError;

    // Validate deadline if provided
    if (formData.deadline) {
      const dateError = validateDate(formData.deadline);
      if (dateError) {
        errors.deadline = dateError;
      } else {
        // Check if deadline is in the future
        const selectedDate = new Date(formData.deadline);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
          errors.deadline = 'Deadline cannot be in the past';
        }
      }
    }

    // Validate project name length
    if (formData.name && formData.name.length > 100) {
      errors.name = 'Project name must be 100 characters or less';
    }

    // Validate description length
    if (formData.description && formData.description.length > 1000) {
      errors.description = 'Description must be 1000 characters or less';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const projectData = {
        ...formData,
        deadline: formData.deadline || null,
        createdBy: mode === 'create' ? user.id : undefined
      };

      let result;
      if (mode === 'edit' && project) {
        result = await updateProject(project.id, projectData);
      } else {
        result = await createProject(projectData);
      }

      if (result && !error) {
        // Reset form and close modal on success
        setFormData({
          name: '',
          description: '',
          deadline: '',
          status: 'Active',
          teamId: ''
        });
        setValidationErrors({});
        onClose();
      }
    } catch (err) {
      console.error('Error submitting project form:', err);
      // Error will be handled by the store and displayed via the error prop
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      description: '',
      deadline: '',
      status: 'Active',
      teamId: ''
    });
    setValidationErrors({});
    onClose();
  };

  const getModalTitle = () => {
    return mode === 'edit' ? 'Edit Project' : 'Create New Project';
  };

  return (
    <Modal isOpen={isOpen} onClose={handleCancel} title={getModalTitle()}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  {error}
                </h3>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <Input
            label="Project Name"
            value={formData.name}
            onChange={handleInputChange('name')}
            placeholder="Enter project name"
            error={validationErrors.name}
            required
            maxLength={100}
            disabled={isSubmitting}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
              <span className="text-red-500 ml-1">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={handleInputChange('description')}
              placeholder="Enter project description"
              rows={4}
              maxLength={1000}
              disabled={isSubmitting}
              className={`w-full px-3 py-2 border rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical ${
                validationErrors.description 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300'
              }`}
            />
            {validationErrors.description && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.description}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {formData.description.length}/1000 characters
            </p>
          </div>

          <Input
            type="date"
            label="Deadline"
            value={formData.deadline}
            onChange={handleInputChange('deadline')}
            error={validationErrors.deadline}
            disabled={isSubmitting}
            placeholder="Select deadline (optional)"
          />

          <Select
            label="Status"
            value={formData.status}
            onChange={handleInputChange('status')}
            options={statusOptions}
            disabled={isSubmitting}
            required
          />

          {teamOptions.length > 0 && (
            <Select
              label="Assign to Team"
              value={formData.teamId}
              onChange={handleInputChange('teamId')}
              options={[
                { value: '', label: 'No team assigned' },
                ...teamOptions
              ]}
              disabled={isSubmitting}
              placeholder="Select a team (optional)"
            />
          )}
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting || loading}
            loading={isSubmitting}
          >
            {mode === 'edit' ? 'Update Project' : 'Create Project'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectForm;