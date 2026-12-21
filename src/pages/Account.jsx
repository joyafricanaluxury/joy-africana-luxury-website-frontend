import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useStoreBootstrap } from '../context/StoreBootstrapContext';
import { apiFetch, getCustomerToken } from '../services/api';
import './Account.css';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'JA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function Account() {
  const { user, logout, updateUser, showToast } = useStore();
  const { deliveryZones } = useStoreBootstrap();
  const navigate = useNavigate();

  const [editingDetails, setEditingDetails] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState('');

  const [pwOpen, setPwOpen] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [savingAddress, setSavingAddress] = useState(false);
  const [addressError, setAddressError] = useState('');

  useEffect(() => {
    if (!getCustomerToken() && !user) {
      navigate('/login', { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    if (!getCustomerToken()) return;
    let cancelled = false;
    apiFetch('/api/account/me')
      .then((res) => {
        if (cancelled) return;
        if (res?.user) {
          const merged = {
            ...res.user,
            savedDeliveryZone: res.savedDeliveryZone || null,
          };
          updateUser(merged);
          setName(res.user.name || '');
          setPhone(res.user.phone || '');
          setStreetAddress(res.user.savedStreetAddress || '');
          if (res.savedDeliveryZone) {
            setSelectedCountry(res.savedDeliveryZone.country || '');
            setSelectedState(res.savedDeliveryZone.state || '');
            setSelectedCity(res.savedDeliveryZone.city || '');
            setSelectedZoneId(res.savedDeliveryZone.id || '');
          }
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [updateUser]);

  const countries = useMemo(
    () => Array.from(new Set(deliveryZones.map((z) => z.country))).sort(),
    [deliveryZones]
  );

  const states = useMemo(
    () =>
      Array.from(
        new Set(
          deliveryZones
            .filter((z) => !selectedCountry || z.country === selectedCountry)
            .map((z) => z.state)
        )
      ).sort(),
    [deliveryZones, selectedCountry]
  );

  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          deliveryZones
            .filter(
              (z) =>
                (!selectedCountry || z.country === selectedCountry) &&
                (!selectedState || z.state === selectedState)
            )
            .map((z) => z.city)
        )
      ).sort(),
    [deliveryZones, selectedCountry, selectedState]
  );

  const regions = useMemo(
    () =>
      deliveryZones
        .filter(
          (z) =>
            (!selectedCountry || z.country === selectedCountry) &&
            (!selectedState || z.state === selectedState) &&
            (!selectedCity || z.city === selectedCity)
        )
        .sort((a, b) => a.region.localeCompare(b.region)),
    [deliveryZones, selectedCountry, selectedState, selectedCity]
  );

  useEffect(() => {
    if (deliveryZones.length === 0) return;
    if (!selectedCountry && countries.length > 0) {
      const def = countries.includes('Nigeria') ? 'Nigeria' : countries[0];
      setSelectedCountry(def);
    }
  }, [deliveryZones, countries, selectedCountry]);

  useEffect(() => {
    if (!selectedCountry) return;
    if (states.length > 0 && !states.includes(selectedState)) {
      const def = states.includes('FCT') ? 'FCT' : states[0];
      setSelectedState(def);
    }
  }, [selectedCountry, states, selectedState]);

  useEffect(() => {
    if (!selectedState) return;
    if (cities.length > 0 && !cities.includes(selectedCity)) {
      const def = cities.includes('Abuja') ? 'Abuja' : cities[0];
      setSelectedCity(def);
    }
  }, [selectedState, cities, selectedCity]);

  if (!user) return null;

  const isGoogleAccount =
    (user.authProvider || user.provider) === 'google';

  const handleSaveDetails = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setDetailsError('');
    setSavingDetails(true);
    try {
      const res = await apiFetch('/api/account/me', {
        method: 'PATCH',
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim() || null,
        }),
      });
      if (res?.user) {
        updateUser({
          ...res.user,
          savedDeliveryZone: res.savedDeliveryZone || user.savedDeliveryZone || null,
        });
      }
      setEditingDetails(false);
      showToast('Profile details updated');
    } catch (err) {
      setDetailsError(err.message || 'Unable to update details.');
    } finally {
      setSavingDetails(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!currentPw || !newPw || newPw !== confirmPw) {
      setPwError('Please ensure your new passwords match.');
      return;
    }
    if (newPw.length < 8) {
      setPwError('New password must be at least 8 characters long.');
      return;
    }
    setPwError('');
    setSavingPw(true);
    try {
      await apiFetch('/api/account/password', {
        method: 'PATCH',
        body: JSON.stringify({
          currentPassword: currentPw,
          newPassword: newPw,
        }),
      });
      setCurrentPw('');
      setNewPw('');
      setConfirmPw('');
      setPwOpen(false);
      showToast('Password updated');
    } catch (err) {
      setPwError(err.message || 'Unable to update password.');
    } finally {
      setSavingPw(false);
    }
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setAddressError('');
    setSavingAddress(true);
    try {
      const res = await apiFetch('/api/account/me', {
        method: 'PATCH',
        body: JSON.stringify({
          savedDeliveryZoneId: selectedZoneId || null,
          savedStreetAddress: streetAddress.trim() || null,
        }),
      });
      if (res?.user) {
        updateUser({
          ...res.user,
          savedDeliveryZone: res.savedDeliveryZone || null,
        });
      }
      showToast('Saved delivery address updated');
    } catch (err) {
      setAddressError(err.message || 'Unable to save delivery address.');
    } finally {
      setSavingAddress(false);
    }
  };

  return (
    <main className="account-page">
      <header className="account-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>My Profile</span>
          </nav>
          <h1 className="account-title">My Account</h1>
        </div>
      </header>

      {/* Flush-Underline Account Navigation Strip */}
      <div className="account-tabs-bar">
        <div className="container account-tabs-scroll">
          <Link to="/account" className="account-tab is-active">
            My Profile
          </Link>
          <Link to="/orders" className="account-tab">
            Orders
          </Link>
          <Link to="/wishlist" className="account-tab">
            Wishlist
          </Link>
          <button
            type="button"
            className="account-tab"
            onClick={() => {
              logout();
              navigate('/', { replace: true });
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Two-Column Profile Layout */}
      <div className="container account-body">
        <div className="account-layout">
          {/* Left Column: Personal Info & Sign-In Details */}
          <section className="account-card-white">
            <div className="account-profile-top">
              <div className="account-avatar" aria-hidden="true">
                {getInitials(user.name)}
              </div>
              <div className="account-profile-meta">
                <h2>{user.name}</h2>
                <span className="account-provider-badge">
                  {isGoogleAccount
                    ? 'Signed in with Google'
                    : 'Email & Password'}
                </span>
              </div>
              <button
                type="button"
                className="account-edit-btn"
                onClick={() => {
                  setEditingDetails((prev) => !prev);
                  setName(user.name || '');
                  setPhone(user.phone || '');
                  setDetailsError('');
                }}
              >
                {editingDetails ? 'Cancel' : 'Edit Details'}
              </button>
            </div>

            {editingDetails ? (
              <form className="account-form" onSubmit={handleSaveDetails}>
                {detailsError && (
                  <p className="account-error" role="alert">
                    {detailsError}
                  </p>
                )}
                <div className="account-field">
                  <label htmlFor="acc-name">Full Name</label>
                  <input
                    id="acc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="account-field">
                  <label htmlFor="acc-email">Email Address</label>
                  <input
                    id="acc-email"
                    type="email"
                    value={user.email}
                    readOnly
                    disabled
                    className="account-input-readonly"
                  />
                  <span className="account-email-note">
                    Email address is linked to your account and cannot be
                    changed.
                  </span>
                </div>
                <div className="account-field">
                  <label htmlFor="acc-phone">Phone Number</label>
                  <input
                    id="acc-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={savingDetails}
                >
                  {savingDetails ? 'Saving…' : 'Save Details'}
                </button>
              </form>
            ) : (
              <div className="account-details-list">
                <div className="account-detail-row">
                  <span>Full Name</span>
                  <strong>{user.name}</strong>
                </div>
                <div className="account-detail-row">
                  <span>Email Address</span>
                  <strong>{user.email}</strong>
                </div>
                <div className="account-detail-row">
                  <span>Phone Number</span>
                  <strong>{user.phone || 'Not added yet'}</strong>
                </div>
              </div>
            )}

            {/* Password Section */}
            <div className="account-pw-section">
              {isGoogleAccount ? (
                <p className="account-google-note">
                  Your account is linked to Google Sign-In.
                </p>
              ) : (
                <>
                  <button
                    type="button"
                    className="account-pw-toggle"
                    onClick={() => {
                      setPwOpen((prev) => !prev);
                      setPwError('');
                    }}
                  >
                    {pwOpen ? 'Close Password Form' : 'Change Password'}
                  </button>
                  {pwOpen && (
                    <form
                      className="account-form"
                      style={{ marginTop: '16px' }}
                      onSubmit={handleChangePassword}
                    >
                      {pwError && (
                        <p className="account-error" role="alert">
                          {pwError}
                        </p>
                      )}
                      <div className="account-field">
                        <label htmlFor="acc-cur-pw">Current Password</label>
                        <input
                          id="acc-cur-pw"
                          type="password"
                          required
                          value={currentPw}
                          onChange={(e) => setCurrentPw(e.target.value)}
                        />
                      </div>
                      <div className="account-field">
                        <label htmlFor="acc-new-pw">New Password</label>
                        <input
                          id="acc-new-pw"
                          type="password"
                          required
                          minLength={8}
                          value={newPw}
                          onChange={(e) => setNewPw(e.target.value)}
                        />
                      </div>
                      <div className="account-field">
                        <label htmlFor="acc-conf-pw">Confirm Password</label>
                        <input
                          id="acc-conf-pw"
                          type="password"
                          required
                          minLength={8}
                          value={confirmPw}
                          onChange={(e) => setConfirmPw(e.target.value)}
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={savingPw}
                      >
                        {savingPw ? 'Updating…' : 'Update Password'}
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>
          </section>

          {/* Right Column: Saved Doorstep Delivery Address */}
          <section className="account-card-blush">
            <h2 className="account-card-heading">
              Saved Doorstep Delivery Address
            </h2>
            <p className="account-card-sub">
              Your default delivery details will automatically prefill at
              checkout.
            </p>

            {deliveryZones.length === 0 ? (
              <p style={{ fontSize: '13px', color: '#634D66', marginTop: '12px' }}>
                Delivery zones are currently being configured. You can add your
                saved address once delivery zones are active.
              </p>
            ) : (
              <form className="account-form" onSubmit={handleSaveAddress}>
                {addressError && (
                  <p className="account-error" role="alert">
                    {addressError}
                  </p>
                )}

                <div className="account-field-row">
                  <div className="account-field">
                    <label htmlFor="acc-country">Country</label>
                    <select
                      id="acc-country"
                      value={selectedCountry}
                      onChange={(e) => {
                        setSelectedCountry(e.target.value);
                        setSelectedState('');
                        setSelectedCity('');
                        setSelectedZoneId('');
                      }}
                    >
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="account-field">
                    <label htmlFor="acc-state">State</label>
                    <select
                      id="acc-state"
                      value={selectedState}
                      onChange={(e) => {
                        setSelectedState(e.target.value);
                        setSelectedCity('');
                        setSelectedZoneId('');
                      }}
                    >
                      {states.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="account-field-row">
                  <div className="account-field">
                    <label htmlFor="acc-city">City</label>
                    <select
                      id="acc-city"
                      value={selectedCity}
                      onChange={(e) => {
                        setSelectedCity(e.target.value);
                        setSelectedZoneId('');
                      }}
                    >
                      {cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="account-field">
                    <label htmlFor="acc-region">Region / Area</label>
                    <select
                      id="acc-region"
                      value={selectedZoneId}
                      onChange={(e) => setSelectedZoneId(e.target.value)}
                    >
                      <option value="">Select Region / Area</option>
                      {regions.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.region}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="account-field">
                  <label htmlFor="acc-street">Street Address</label>
                  <input
                    id="acc-street"
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Street name, house/apartment number, estate"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={savingAddress}
                >
                  {savingAddress ? 'Saving…' : 'Save Delivery Address'}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default Account;
