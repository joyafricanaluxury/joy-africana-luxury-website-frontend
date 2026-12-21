import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiFetch } from '../services/api';
import { GOOGLE_CLIENT_ID } from '../config/env';
import './Auth.css';

function Login() {
  const { loginWithToken } = useStore();
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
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
  }, [loginWithToken, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter your email address and password.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const userObj = res?.user || res?.customer;
      if (res?.token && userObj) {
        await loginWithToken(res.token, userObj);
        navigate('/account', { replace: true });
      } else {
        setErrorMsg('Unexpected response from server.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subcopy">
            Sign in to view your orders, saved pieces, and faster checkout.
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
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="adaora@example.com"
            />
          </div>

          <div className="auth-field">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <label htmlFor="login-password">Password</label>
              <Link
                to="/forgot-password"
                style={{
                  fontSize: '12px',
                  color: '#8E5EA2',
                  textDecoration: 'underline',
                }}
              >
                Forgot password?
              </Link>
            </div>
            <div className="auth-input-wrap">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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

          <button
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={submitting}
          >
            {submitting ? 'Signing In…' : 'Sign In'}
          </button>
        </form>

        <p className="auth-footer-prompt">
          New to Joy Africana Luxury?{' '}
          <Link to="/register" className="auth-footer-link">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
