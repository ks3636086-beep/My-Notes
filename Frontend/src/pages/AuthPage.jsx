import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { AnimatedLogoMark } from '../components/SplashLogo';
import {
  ROLE_TYPES,
  loginUser,
  registerUser,
  loginDemoUser,
  readImageFileAsDataUrl,
} from '../services/notesApi';
import './AuthPage.css';

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Extra Sign Up fields (dbo.Users)
  const [fullName, setFullName] = useState('');
  const [roleType, setRoleType] = useState('Student');
  const [education, setEducation] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [dob, setDob] = useState('');
  const [profilePic, setProfilePic] = useState('');

  const fileInputRef = useRef(null);

  const handleProfileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const img = await readImageFileAsDataUrl(file);
      setProfilePic(img.dataUrl);
    } catch {
      setError('Please select a valid image for profile picture.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      const result =
        mode === 'login'
          ? await loginUser({ email, password })
          : await registerUser({
              fullName,
              email,
              password,
              roleType,
              education,
              contactNo,
              dob,
              profilePic,
            });

      if (result?.success && result.user) {
        onAuthSuccess(result.user);
      } else {
        setError(result?.message || 'Could not sign in. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoContinue = () => {
    const user = loginDemoUser();
    onAuthSuccess(user);
  };

  return (
    <div className="auth-page">
      <motion.div
        className="auth-shell"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Left Visual Showcase Panel (matching Pinterest lime-mint style) */}
        <div className="auth-visual">
          <div className="auth-visual-inner">
            <AnimatedLogoMark size={260} />
            <h1 className="auth-visual-title">MyNotes</h1>
            <p className="auth-visual-sub">
              Organize your study topics into clean ruled notebooks. Paste screenshots,
              upload images, and keep every idea in one calm space.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="auth-form-panel">
          <div className="auth-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={`auth-tab ${mode === 'login' ? 'is-active' : ''}`}
              onClick={() => {
                setMode('login');
                setError('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth-tab ${mode === 'signup' ? 'is-active' : ''}`}
              onClick={() => {
                setMode('signup');
                setError('');
              }}
            >
              Create Account
            </button>
          </div>

          <div className="auth-heading">
            <h2>{mode === 'login' ? 'Welcome back!' : 'Create your profile'}</h2>
            <p>
              {mode === 'login'
                ? 'Sign in to open your topic folders and study books.'
                : 'Fill your details to personalize your MyNotes workspace.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <>
                <div className="auth-avatar-row">
                  <button
                    type="button"
                    className="auth-avatar-btn"
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload profile picture"
                  >
                    {profilePic ? (
                      <img src={profilePic} alt="Profile preview" />
                    ) : (
                      <Camera size={20} />
                    )}
                  </button>
                  <div className="auth-avatar-meta">
                    <span className="auth-avatar-title">Profile Picture</span>
                    <button
                      type="button"
                      className="auth-avatar-link"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {profilePic ? 'Change photo' : 'Upload photo (optional)'}
                    </button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleProfileUpload}
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="auth-fullname">Full Name</label>
                  <input
                    id="auth-fullname"
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="auth-password">Password</label>
              <div className="auth-password-wrap">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <>
                <div className="auth-row">
                  <div className="auth-field">
                    <label htmlFor="auth-role">You are a</label>
                    <select
                      id="auth-role"
                      value={roleType}
                      onChange={(e) => setRoleType(e.target.value)}
                    >
                      {ROLE_TYPES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-dob">Date of Birth</label>
                    <input
                      id="auth-dob"
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                    />
                  </div>
                </div>

                <div className="auth-row">
                  <div className="auth-field">
                    <label htmlFor="auth-education">School / Graduation</label>
                    <input
                      id="auth-education"
                      type="text"
                      placeholder="e.g. BCA / 12th / B.Tech"
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-contact">Contact No</label>
                    <input
                      id="auth-contact"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={contactNo}
                      onChange={(e) => setContactNo(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            {error && <p className="auth-error">{error}</p>}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={submitting}
            >
              <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="auth-demo-divider">
            <span>or</span>
          </div>

          <button
            type="button"
            className="auth-demo-btn"
            onClick={handleDemoContinue}
          >
            Continue with Demo Workspace
          </button>
        </div>
      </motion.div>
    </div>
  );
}
