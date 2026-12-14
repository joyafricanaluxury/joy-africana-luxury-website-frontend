import { useEffect, useRef, useState } from 'react';
import { apiFetch } from '../services/api';

function OtpCodeInput({ email, purpose, value, onChange, onResent }) {
  const [cooldown, setCooldown] = useState(60);
  const [resending, setResending] = useState(false);
  const [resendError, setResendError] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const digits = Array.from({ length: 6 }, (_, i) => value[i] || '');

  const handleDigitChange = (idx, raw) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[idx] = '';
      onChange(next.join(''));
      return;
    }

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, 6);
      onChange(pasted);
      const focusIdx = Math.min(pasted.length - 1, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[idx] = cleaned;
    onChange(next.join(''));
    if (idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData.getData('text') || '')
      .replace(/\D/g, '')
      .slice(0, 6);
    if (!pasted) return;
    onChange(pasted);
    const focusIdx = Math.min(pasted.length - 1, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleResend = async () => {
    if (cooldown > 0 || resending) return;
    setResendError('');
    setResending(true);
    try {
      await apiFetch('/api/auth/resend-otp', {
        method: 'POST',
        body: JSON.stringify({ email, purpose }),
      });
      setCooldown(60);
      if (onResent) onResent();
    } catch (err) {
      setResendError(err.message || 'Unable to resend code.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div style={{ margin: '18px 0' }}>
      <div
        className="grid grid-cols-6 gap-2 sm:gap-3 max-w-sm mx-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
          gap: '8px',
          maxWidth: '340px',
          margin: '0 auto',
        }}
      >
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={digit}
            onChange={(e) => handleDigitChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            aria-label={`Digit ${idx + 1}`}
            style={{
              height: '48px',
              textAlign: 'center',
              fontSize: '18px',
              fontWeight: 600,
              color: '#261129',
              backgroundColor: '#FFFBFD',
              border: '1px solid #EDD8E4',
              outline: 'none',
              width: '100%',
            }}
          />
        ))}
      </div>

      {resendError && (
        <p
          role="alert"
          style={{
            marginTop: '10px',
            fontSize: '12px',
            color: '#9e2a4b',
            textAlign: 'center',
          }}
        >
          {resendError}
        </p>
      )}

      <div style={{ marginTop: '14px', textAlign: 'center' }}>
        <button
          type="button"
          onClick={handleResend}
          disabled={cooldown > 0 || resending}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            fontSize: '12px',
            color: cooldown > 0 ? '#98829B' : '#261129',
            textDecoration: cooldown > 0 ? 'none' : 'underline',
            cursor: cooldown > 0 ? 'default' : 'pointer',
          }}
        >
          {resending
            ? 'Sending code…'
            : cooldown > 0
              ? `Resend code in ${cooldown}s`
              : 'Resend Code'}
        </button>
      </div>
    </div>
  );
}

export default OtpCodeInput;
