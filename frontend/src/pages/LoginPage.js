import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import LoginForm from '../components/auth/LoginForm';
import { useAuthStore } from '../store/authStore';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (formData) => {
    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (error) {
      throw new Error('Invalid email or password');
    }
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  return (
    <AuthLayout title="Sign In to Your Account">
      <LoginForm
        onSubmit={handleLogin}
        onRegisterClick={handleRegisterClick}
      />
    </AuthLayout>
  );
};

export default LoginPage;
