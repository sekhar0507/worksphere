import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { HiOutlineMail, HiOutlineUser } from 'react-icons/hi';
import { VALIDATION } from '../utils/constants';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import PasswordInput from '../components/auth/PasswordInput';
import LoadingButton from '../components/auth/LoadingButton';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    else if (formData.name.length < VALIDATION.NAME_MIN) newErrors.name = `Name must be at least ${VALIDATION.NAME_MIN} characters`;

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < VALIDATION.PASSWORD_MIN) newErrors.password = `Password must be at least ${VALIDATION.PASSWORD_MIN} characters`;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateField = useCallback((name, value) => {
    if (name === 'name') {
      if (!value) return 'Name is required';
      if (value.length < VALIDATION.NAME_MIN) return `Name must be at least ${VALIDATION.NAME_MIN} characters`;
      return '';
    }
    if (name === 'email') {
      if (!value) return 'Email is required';
      if (!/\S+@\S+\.\S+/.test(value)) return 'Please enter a valid email address';
      return '';
    }
    if (name === 'password') {
      if (!value) return 'Password is required';
      if (value.length < VALIDATION.PASSWORD_MIN) return `Password must be at least ${VALIDATION.PASSWORD_MIN} characters`;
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
      await register(formData.name, formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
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
    if (field === 'name' && formData.name.length >= VALIDATION.NAME_MIN) return 'Looks good!';
    if (field === 'email' && formData.email && /\S+@\S+\.\S+/.test(formData.email)) return 'Valid email';
    if (field === 'password' && formData.password.length >= VALIDATION.PASSWORD_MIN) return 'Meets requirements';
    return '';
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start managing tasks with WorkSphere"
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

      <form onSubmit={handleSubmit} className="space-y-6" id="register-form" noValidate>
        {/* Full Name */}
        <AuthInput
          id="register-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="John Doe"
          label="Full Name"
          icon={HiOutlineUser}
          error={errors.name}
          success={getSuccess('name')}
          autoComplete="name"
        />

        {/* Email */}
        <AuthInput
          id="register-email"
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

        {/* Password with strength indicator */}
        <PasswordInput
          id="register-password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Minimum 6 characters"
          label="Password"
          error={errors.password}
          success={getSuccess('password')}
          showStrength
        />

        {/* Submit */}
        <LoadingButton
          loading={loading}
          loadingText="Creating account..."
          id="register-submit"
        >
          Create Account
        </LoadingButton>
      </form>

      {/* Login Link */}
      <p className="mt-7 text-center text-sm text-surface-500 dark:text-surface-400">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-primary-500 hover:text-primary-400 transition-colors"
          id="login-link"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
