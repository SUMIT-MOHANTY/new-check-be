if (!formData.firstName?.trim()) {
      validationErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      validationErrors.firstName = 'First name must be at least 2 characters';
    }

    // Last name validation
    if (!formData.lastName?.trim()) {
      validationErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      validationErrors.lastName = 'Last name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email?.trim()) {
      validationErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      validationErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      validationErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      validationErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      validationErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      validationErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }

    // Role validation
    if (!formData.role) {
      validationErrors.role = 'Please select a role';
    } else if (!['Admin', 'Team Member'].includes(formData.role)) {
      validationErrors.role = 'Please select a valid role';
    }

    return validationErrors;
  };

  const handleRegister = async (formData) => {
    try {
      setLoading(true);
      setErrors({});

      // Validate form data
      const validationErrors = validateForm(formData);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      // Prepare registration data
      const registrationData = {
        first_name: formData.firstName.trim(),
        last_name: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role
      };

      // Make registration API call
      const response = await authAPI.register(registrationData);

      if (response.data) {
        toast.success('Account created successfully! Please sign in to continue.');
        navigate('/login', { 
          state: { 
            email: registrationData.email,
            message: 'Registration successful' 
          }
        });
      }
    } catch (error) {
      console.error('Registration error:', error);
      
      // Handle specific error responses
      if (error.response?.data) {
        const serverErrors = error.response.data;
        
        // Handle field-specific errors
        if (typeof serverErrors === 'object') {
          const fieldErrors = {};
          Object.keys(serverErrors).forEach(field => {
            if (Array.isArray(serverErrors[field])) {
              fieldErrors[field] = serverErrors[field][0];
            } else {
              fieldErrors[field] = serverErrors[field];
            }
          });
          setErrors(fieldErrors);
          
          // Show first error in toast
          const firstError = Object.values(fieldErrors)[0];
          if (firstError) {
            toast.error(firstError);
          }
        } else if (typeof serverErrors === 'string') {
          toast.error(serverErrors);
        } else {
          toast.error('Registration failed. Please check your information and try again.');
        }
      } else if (error.code === 'NETWORK_ERROR') {
        toast.error('Network error. Please check your connection and try again.');
      } else {
        toast.error('Something went wrong. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const clearFieldError = (fieldName) => {
    if (errors[fieldName]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join our platform to start managing projects and collaborating with your team"
    >
      <RegisterForm
        onSubmit={handleRegister}
        loading={loading}
        errors={errors}
        onFieldChange={clearFieldError}
      />
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
          >
            Sign in here
          </Link>
        </p>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500">
          By creating an account, you agree to our{' '}
          <Link
            to="/terms"
            className="text-indigo-600 hover:text-indigo-500 underline"
          >
            Terms of Service
          </Link>
          {' '}and{' '}
          <Link
            to="/privacy"
            className="text-indigo-600 hover:text-indigo-500 underline"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;