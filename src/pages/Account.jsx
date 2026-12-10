import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Account.css';

const ABUJA_REGIONS = [
  'Lugbe',
  'Wuse',
  'Maitama',
  'Garki',
  'Asokoro',
  'Central Business District',
  'Gwarinpa',
  'Jabi',
  'Utako',
  'Jahi',
  'Katampe',
  'Life Camp',
  'Lokogoma',
  'Apo',
  'Kubwa',
  'Dawaki',
  'Karu',
  'Nyanya',
  'Bwari',
  'Kuje',
  'Gwagwalada',
  'Kwali',
  'Abaji',
];

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'JA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function Account() {
  const { user, logout, updateUserProfile, showToast } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true });
    }
  }, [user, navigate]);

  const [editingDetails, setEditingDetails] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const [pwOpen, setPwOpen] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');

  const [region, setRegion] = useState(user?.address?.region || '');
  const [streetAddress, setStreetAddress] = useState(
    user?.address?.streetAddress || ''
  );

  if (!user) return null;

  const handleSaveDetails = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateUserProfile({
      name: name.trim(),
      phone: phone.trim(),
    });
    setEditingDetails(false);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!currentPw || !newPw || newPw !== confirmPw) {
      setPwError('Please ensure your new passwords match.');
      return;
    }
    setPwError('');
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setPwOpen(false);
    showToast('Password updated');
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    updateUserProfile({
      address: {
        country: 'Nigeria',
        state: 'FCT (Abuja)',
        city: 'Abuja',
        region,
        streetAddress: streetAddress.trim(),
      },
    });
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
                  {user.provider === 'google'
                    ? 'Signed in with Google'
                    : 'Email & Password'}
                </span>
              </div>
              <button
                type="button"
                className="account-edit-btn"
                onClick={() => setEditingDetails((prev) => !prev)}
              >
                {editingDetails ? 'Cancel' : 'Edit Details'}
              </button>
            </div>

            {editingDetails ? (
              <form className="account-form" onSubmit={handleSaveDetails}>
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
                <button type="submit" className="btn btn-primary">
                  Save Details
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
              {user.provider === 'google' ? (
                <p className="account-google-note">
                  Your account is linked to Google Sign-In.
                </p>
              ) : (
                <>
                  <button
                    type="button"
                    className="account-pw-toggle"
                    onClick={() => setPwOpen((prev) => !prev)}
                  >
                    {pwOpen ? 'Close Password Form' : 'Change Password'}
                  </button>
                  {pwOpen && (
                    <form
                      className="account-form"
                      style={{ marginTop: '16px' }}
                      onSubmit={handleChangePassword}
                    >
                      {pwError && <p className="account-error">{pwError}</p>}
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
                          value={confirmPw}
                          onChange={(e) => setConfirmPw(e.target.value)}
                        />
                      </div>
                      <button type="submit" className="btn btn-primary">
                        Update Password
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

            <form className="account-form" onSubmit={handleSaveAddress}>
              <div className="account-field-row">
                <div className="account-field">
                  <label htmlFor="acc-country">Country</label>
                  <select id="acc-country" value="Nigeria" disabled>
                    <option value="Nigeria">Nigeria</option>
                  </select>
                </div>
                <div className="account-field">
                  <label htmlFor="acc-state">State</label>
                  <select id="acc-state" value="FCT (Abuja)" disabled>
                    <option value="FCT (Abuja)">FCT (Abuja)</option>
                  </select>
                </div>
              </div>

              <div className="account-field-row">
                <div className="account-field">
                  <label htmlFor="acc-city">City</label>
                  <select id="acc-city" value="Abuja" disabled>
                    <option value="Abuja">Abuja</option>
                  </select>
                </div>
                <div className="account-field">
                  <label htmlFor="acc-region">Region / Area</label>
                  <select
                    id="acc-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option value="">Select Region / Area</option>
                    {ABUJA_REGIONS.map((area) => (
                      <option key={area} value={area}>
                        {area}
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

              <button type="submit" className="btn btn-primary">
                Save Delivery Address
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Account;
