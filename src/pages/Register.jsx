import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiFetch } from '../services/api';
import { GOOGLE_CLIENT_ID } from '../config/env';
import OtpCodeInput from '../components/OtpCodeInput';
import './Auth.css';

function Register() {
  const { loginWithToken, showToast } = useStore();
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);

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

  useEffect(() => {
    if (step !== 'form') return;

    const handleCredentialResponse = async (response) => {
      if (!response?.credential) {
        setErrorMsg('Google sign-in did not return a valid credential.');
        return;
      }
      setErrorMsg('');
      setSubmitting(true);
      try {
        const res = await apiFetch('/api/auth/google', {
          method: 'POST',
          body: JSON.stringify({ idToken: response.credential }),
        });
        const userObj = res?.user || res?.customer;
        if (res?.token && userObj) {
          await loginWithToken(res.token, userObj);
          showToast('Welcome to Joy Africana Luxury');
          navigate('/account', { replace: true });
        } else {
          setErrorMsg('Unexpected response from server.');
        }
      } catch (err) {
        window.google?.accounts?.id?.disableAutoSelect();
        setErrorMsg(err.message || 'Google sign-in failed.');
      } finally {
        setSubmitting(false);
      }
    };

    const renderGoogleButton = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      const containerWidth =
        googleBtnRef.current.parentElement?.clientWidth || 320;
      const btnWidth = Math.max(200, Math.min(376, Math.floor(containerWidth)));
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: btnWidth,
        text: 'continue_with',
        shape: 'rectangular',
      });
    };

    const initGoogle = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredentialResponse,
        auto_select: false,
      });
      renderGoogleButton();
    };

    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) > 12) {
        lastWidth = window.innerWidth;
        renderGoogleButton();
      }
    };
    window.addEventListener('resize', handleResize);

    if (window.google?.accounts?.id) {
      initGoogle();
      return () => window.removeEventListener('resize', handleResize);
    }

    const existing = document.querySelector(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existing) {
      existing.addEventListener('load', initGoogle);
      return () => {
        existing.removeEventListener('load', initGoogle);
        window.removeEventListener('resize', handleResize);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGoogle;
    document.head.appendChild(script);
    return () => window.removeEventListener('resize', handleResize);
  }, [step, loginWithToken, showToast, navigate]);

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
        navigate('/account', { replace: true });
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
        navigate('/account', { replace: true });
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
              <p className="auth-error-msg" role="alert">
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

          <p className="auth-footer-prompt">
            Entered the wrong email?{' '}
            <button
              type="button"
              className="auth-footer-link"
              onClick={() => {
                setStep('form');
                setErrorMsg('');
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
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

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
            minWidth: 0,
          }}
        >
          <div ref={googleBtnRef} style={{ maxWidth: '100%' }} />
        </div>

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
            <label htmlFor="reg-phone">Phone Number (Optional)</label>
            <input
              id="reg-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 800 000 0000"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="reg-password">Password</label>
            <div className="auth-input-wrap">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            <label htmlFor="reg-confirm">Confirm Password</label>
            <input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={submitting}
          >
            {submitting ? 'Sending Verification Code…' : 'Create Account'}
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
