import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiFetch } from '../services/api';
import OtpCodeInput from '../components/OtpCodeInput';
import './Auth.css';

function ForgotPassword() {
  const [searchParams] = useSearchParams();
  const initialEmail = searchParams.get('email') || '';
  const { showToast } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(initialEmail ? 'reset' : 'request');
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRequestCode = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      await apiFetch('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
      setOtp('');
      setStep('reset');
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send reset code.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (otp.trim().length !== 6) {
      setErrorMsg('Please enter the 6-digit reset code.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      await apiFetch('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp: otp.trim(),
          newPassword,
        }),
      });
      showToast('Password updated successfully. Please sign in.');
      navigate('/login');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="auth-title">
            {step === 'request' ? 'Forgot Password' : 'Reset Password'}
          </h1>
          <p className="auth-subcopy">
            {step === 'request'
              ? 'Enter your email address and we will send you a 6-digit reset code.'
              : (
                <>
                  Enter the 6-digit code sent to <strong>{email}</strong>
                </>
              )}
          </p>
        </header>

        {step === 'request' ? (
          <form className="auth-form" onSubmit={handleRequestCode}>
            {errorMsg && (
              <p className="auth-error-msg" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="auth-field">
              <label htmlFor="forgot-email">Email Address</label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Sending Code…' : 'Send Reset Code'}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleResetPassword}>
            {errorMsg && (
              <p className="auth-error-msg" role="alert">
                {errorMsg}
              </p>
            )}

            <OtpCodeInput
              email={email.trim().toLowerCase()}
              purpose="password_reset"
              value={otp}
              onChange={setOtp}
            />

            <div className="auth-field">
              <label htmlFor="reset-password">New Password</label>
              <div className="auth-input-wrap">
                <input
                  id="reset-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reset-confirm-password">
                Confirm New Password
              </label>
              <input
                id="reset-confirm-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Updating Password…' : 'Reset Password'}
            </button>
          </form>
        )}

        <p className="auth-footer-prompt">
          Remember your password?{' '}
          <Link to="/login" className="auth-footer-link">
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}

export default ForgotPassword;
