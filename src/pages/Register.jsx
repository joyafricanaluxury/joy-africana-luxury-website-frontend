import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiFetch } from '../services/api';
import OtpCodeInput from '../components/OtpCodeInput';
import './Auth.css';

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function Register() {
  const { loginWithToken, showToast } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleGoogle = () => {
    setErrorMsg('Google Sign-In requires Google Identity SDK.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          password,
        }),
      });
      if (res?.requiresVerification) {
        setPendingEmail(res.email || email.trim().toLowerCase());
        setOtp('');
        setStep('otp');
      } else if (res?.token && res?.user) {
        await loginWithToken(res.token, res.user);
        showToast('Welcome to Joy Africana Luxury');
        navigate('/account');
      } else {
        setErrorMsg('Unexpected response from server.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.trim().length !== 6) {
      setErrorMsg('Please enter the 6-digit verification code.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/auth/verify-signup-otp', {
        method: 'POST',
        body: JSON.stringify({
          email: pendingEmail,
          otp: otp.trim(),
        }),
      });
      if (res?.token && res?.user) {
        await loginWithToken(res.token, res.user);
        showToast('Welcome to Joy Africana Luxury');
        navigate('/account');
      } else {
        setErrorMsg('Unexpected response from server.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Invalid verification code.');
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 'otp') {
    return (
      <main className="auth-page">
        <div className="auth-card">
          <header className="auth-header">
            <h1 className="auth-title">Verify Your Email</h1>
            <p className="auth-subcopy">
              We sent a 6-digit verification code to{' '}
              <strong>{pendingEmail}</strong>
            </p>
          </header>

          <form className="auth-form" onSubmit={handleVerifyOtp}>
            {errorMsg && (
              <p className="auth-error" role="alert">
                {errorMsg}
              </p>
            )}

            <OtpCodeInput
              email={pendingEmail}
              purpose="signup"
              value={otp}
              onChange={setOtp}
            />

            <button
              type="submit"
              className="btn btn-primary auth-submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Verifying…' : 'Verify & Create Account'}
            </button>
          </form>

          <p className="auth-footer-text" style={{ marginTop: '16px' }}>
            Entered the wrong email?{' '}
            <button
              type="button"
              onClick={() => {
                setStep('form');
                setErrorMsg('');
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: '#261129',
                textDecoration: 'underline',
                cursor: 'pointer',
                font: 'inherit',
              }}
            >
              Change email
            </button>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="auth-title">Create Your Account</h1>
          <p className="auth-subcopy">
            Join Joy Africana Luxury for seamless orders and curated wishlists.
          </p>
        </header>

        <button
          type="button"
          className="google-auth-btn"
          onClick={handleGoogle}
        >
          <GoogleIcon />
          <span>Continue with Google</span>
        </button>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {errorMsg && (
            <p className="auth-error-msg" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="auth-field">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Adaora Okafor"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-email">Email Address</label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="adaora@example.com"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-password">Password</label>
            <div className="auth-input-wrap">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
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
            <label htmlFor="reg-confirm">Confirm Password</label>
            <input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
            />
          </div>

          <button type="submit" className="btn btn-primary auth-submit-btn">
            Create Account
          </button>
        </form>

        <p className="auth-footer-prompt">
          Already have an account?{' '}
          <Link to="/login" className="auth-footer-link">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Register;
