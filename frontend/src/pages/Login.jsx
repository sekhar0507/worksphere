import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { HiOutlineMail } from 'react-icons/hi';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import LoadingButton from '../components/auth/LoadingButton';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateField = useCallback((name, value) => {
    if (name === 'email') {
      if (!value) return 'Email is required';
      if (!/\S+@\S+\.\S+/.test(value)) return 'Please enter a valid email address';
      return '';
    }
    if (name === 'password') {
      if (!value) return 'Password is required';
      return '';
    }
    return '';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error on change if field was touched
    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const getSuccess = (field) => {
    if (!touched[field] || errors[field]) return '';
    if (field === 'email' && formData.email && /\S+@\S+\.\S+/.test(formData.email)) return 'Valid email';
    return '';
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your WorkSphere account"
    >
      {/* API Error */}
      <AnimatePresence>
        {apiError && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto', marginBottom: 20 }}
            exit={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl bg-danger-400/10 border border-danger-400/20 text-danger-600 dark:text-danger-400 text-sm font-medium"
          >
            {apiError}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6" id="login-form" noValidate>
        {/* Email */}
        <AuthInput
          id="login-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          label="Email Address"
          icon={HiOutlineMail}
          error={errors.email}
          success={getSuccess('email')}
          autoComplete="email"
        />

        {/* Password */}
        <PasswordInput
          id="login-password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your password"
          label="Password"
          error={errors.password}
        />

        {/* Submit */}
        <LoadingButton
          loading={loading}
          loadingText="Signing in..."
          id="login-submit"
        >
          Sign In
        </LoadingButton>
      </form>

      {/* Register Link */}
      <p className="mt-7 text-center text-sm text-surface-500 dark:text-surface-400">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-semibold text-primary-500 hover:text-primary-400 transition-colors"
          id="register-link"
        >
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
