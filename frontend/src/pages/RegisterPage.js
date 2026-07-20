if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    // Last name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Role validation
    if (!formData.role || !['Admin', 'Team Member'].includes(formData.role)) {
      newErrors.role = 'Please select a valid role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear field-specific error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }

    // Clear confirm password error when password changes
    if (field === 'password' && errors.confirmPassword) {
      setErrors(prev => ({
        ...prev,
        confirmPassword: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const registrationData = {
        first_name: formData.firstName.trim(),
        last_name: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role
      };

      await authAPI.register(registrationData);
      
      toast.success('Registration successful! Please log in with your credentials.', {
        duration: 4000
      });
      
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.response?.status === 400) {
        const backendErrors = error.response.data;
        const formattedErrors = {};
        
        // Map backend field names to frontend field names
        const fieldMapping = {
          first_name: 'firstName',
          last_name: 'lastName',
          email: 'email',
          password: 'password',
          role: 'role'
        };
        
        Object.keys(backendErrors).forEach(key => {
          const frontendField = fieldMapping[key] || key;
          if (Array.isArray(backendErrors[key])) {
            formattedErrors[frontendField] = backendErrors[key][0];
          } else {
            formattedErrors[frontendField] = backendErrors[key];
          }
        });
        
        setErrors(formattedErrors);
        
        if (backendErrors.email && Array.isArray(backendErrors.email)) {
          toast.error(backendErrors.email[0]);
        } else {
          toast.error('Please correct the errors and try again.');
        }
      } else if (error.response?.status === 409) {
        toast.error('An account with this email already exists.');
        setErrors({
          email: 'An account with this email already exists'
        });
      } else {
        toast.error('Registration failed. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join our team and start collaborating"
    >
      <RegisterForm
        formData={formData}
        errors={errors}
        loading={loading}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onLoginRedirect={handleLoginRedirect}
      />
    </AuthLayout>
  );
};

export default RegisterPage;