if (!credentials || !credentials.email || !credentials.password) {
      toast.error('Please enter both email and password');
      return;
    }

    setIsLoading(true);
    
    try {
      await login(credentials);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      
      if (error.response?.status === 401) {
        toast.error('Invalid email or password');
      } else if (error.response?.status === 400) {
        toast.error('Please check your credentials and try again');
      } else if (error.message) {
        toast.error(error.message);
      } else {
        toast.error('Login failed. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormError = (error) => {
    toast.error(error);
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">
            Sign in to your account to continue
          </p>
        </div>

        <LoginForm
          onSubmit={handleLogin}
          onError={handleFormError}
          isLoading={isLoading}
        />

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
            >
              Create one here
            </Link>
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center space-y-1">
            <p>Demo Credentials:</p>
            <p>Admin: admin@company.com / password</p>
            <p>Member: user@company.com / password</p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;