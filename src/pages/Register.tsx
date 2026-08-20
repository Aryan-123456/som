import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const passwordChecks = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Contains a number', met: /\d/.test(password) },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!passwordChecks.every((c) => c.met)) {
      setError('Please meet all password requirements.');
      return;
    }

    setLoading(true);
    try {
      const success = await register(name, email, password);
      if (success) {
        navigate('/shop');
      }
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Create Account — Style Oriented Material</title>
        <meta name="description" content="Create your Style Oriented Material account to save favourites, track orders, and enjoy exclusive offers." />
      </Helmet>

      <div className="bg-ivory min-h-screen flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <div className="text-center mb-10">
            <Link to="/" className="inline-block">
              <span className="font-heading text-2xl font-bold tracking-tight text-rich-black">
                Style Oriented{' '}
              </span>
              <span className="text-gold font-heading text-2xl font-light italic">Material</span>
            </Link>
            <p className="font-body text-rich-black/50 mt-3">Create your account to get started.</p>
          </div>

          <div className="bg-white rounded-2xl border border-warm-border/50 shadow-soft p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-4 rounded-xl bg-red-50 text-red-600 font-body text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block font-body text-sm font-medium text-rich-black mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                  className="input-field"
                  autoComplete="name"
                />
              </div>

              <div>
                <label className="block font-body text-sm font-medium text-rich-black mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="input-field"
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="block font-body text-sm font-medium text-rich-black mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Create a password"
                    className="input-field pr-12"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-rich-black/40 hover:text-rich-black/60 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {/* Password strength */}
                {password.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {passwordChecks.map((check) => (
                      <div key={check.label} className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors
                            ${check.met ? 'bg-green-500' : 'bg-warm-border'}`}
                        >
                          {check.met && <Check size={10} className="text-white" />}
                        </div>
                        <span
                          className={`font-body text-caption transition-colors
                            ${check.met ? 'text-green-600' : 'text-rich-black/40'}`}
                        >
                          {check.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block font-body text-sm font-medium text-rich-black mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Confirm your password"
                  className="input-field"
                  autoComplete="new-password"
                />
              </div>

              <div className="flex items-start gap-3 pt-1">
                <input
                  type="checkbox"
                  required
                  className="w-4 h-4 mt-0.5 rounded border-warm-border text-gold focus:ring-gold/30 cursor-pointer"
                />
                <span className="font-body text-caption text-rich-black/60">
                  I agree to the{' '}
                  <a href="#" className="text-gold hover:text-gold-dark">Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="text-gold hover:text-gold-dark">Privacy Policy</a>
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-base disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
          </div>

          <p className="text-center mt-6 font-body text-sm text-rich-black/50">
            Already have an account?{' '}
            <Link to="/login" className="text-gold font-medium hover:text-gold-dark transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  );
};

export default Register;
