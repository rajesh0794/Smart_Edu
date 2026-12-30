import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import { auth, db } from '../../firebase/config';
import { useAuth } from '../../hooks/useAuth';
import { getDashboardPath } from '../../utils/roles';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './login.css';

const LoginPage = () => {
  const [currentStep, setCurrentStep] = useState('landing');
  const [selectedRole, setSelectedRole] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setRole } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ email: '', password: '' });
    setError('');
    setShowPassword(false);
  };

  const handleLandingSelection = (type) => {
    resetForm();
    if (type === 'administration') {
      setCurrentStep('gatekeeper');
    } else if (type === 'parent') {
      setSelectedRole('parent');
      setCurrentStep('login');
    }
  };

  const handleGatekeeperSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (formData.email.trim() === 'smart-edu@gmail.com' && formData.password === 'Smart') {
      setCurrentStep('role_selection');
      resetForm();
    } else {
      setError('Invalid Credentials. Please try again.');
    }
  };

  const handleRoleSelection = (role) => {
    setSelectedRole(role);
    setCurrentStep('login');
    resetForm();
  };

  const handleFinalLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const email = formData.email.trim();
    const password = formData.password;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (selectedRole === 'parent') {
        // Ensure parent role is synced before navigating to ProtectedRoute
        setRole('parent');
        navigate(getDashboardPath('parent'));
        return;
      }

      // Staff check: verify role in Firestore 'users/{uid}'
      let dbRole = null;
      const userDoc = await getDoc(doc(db, 'users', user.uid));

      if (userDoc.exists()) {
        dbRole = userDoc.data().role;
      } else if (user.email) {
        const fallbackCollection =
          selectedRole === 'admin'
            ? 'admins'
            : selectedRole === 'principal'
            ? 'principals'
            : selectedRole === 'teacher'
            ? 'teachers'
            : null;
        if (fallbackCollection) {
          const fallbackDoc = await getDoc(doc(db, fallbackCollection, user.email));
          if (fallbackDoc.exists()) {
            dbRole = selectedRole;
          }
        }
      }

      if (!dbRole) {
        setError('User details not found in database. Please contact the administrator.');
        await auth.signOut();
        return;
      }

      if (dbRole !== selectedRole) {
        setError(`Error: This account is not registered as ${selectedRole.toUpperCase()}.`);
        await auth.signOut();
        return;
      }

      setRole(dbRole);
      navigate(getDashboardPath(dbRole));
    } catch (err) {
      console.error('Login Error:', err);
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/user-not-found'
      ) {
        setError('Invalid Email or Password.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please try again later.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Network error. Please check your internet connection.');
      } else {
        setError('Login failed. Please check your credentials and connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    setError('');
    if (currentStep === 'login') {
      if (selectedRole === 'parent') setCurrentStep('landing');
      else setCurrentStep('role_selection');
    } else if (currentStep === 'role_selection') {
      setCurrentStep('gatekeeper');
    } else if (currentStep === 'gatekeeper') {
      setCurrentStep('landing');
    }
  };

  return (
    <div className="login-page">
      <Navbar />

      <header className="login-hero">
        <div className="hero-content text-center">
          <h1>
            Improve, and <br />
            Succeed Smarter <br />
            with <span className="text-dark-green">SmartEdu.</span>
          </h1>
        </div>
      </header>

      <div className="login-container">
        <div className="login-card light-card">
          {currentStep === 'landing' && (
            <div className="fade-in">
              <h2 className="welcome-text green-text">Select Login Type</h2>
              <div className="role-buttons-stack">
                <button
                  type="button"
                  className="big-selection-btn simple-btn"
                  onClick={() => handleLandingSelection('parent')}
                >
                  Parent Login
                </button>
                <button
                  type="button"
                  className="big-selection-btn simple-btn"
                  onClick={() => handleLandingSelection('administration')}
                >
                  Administration Login
                </button>
              </div>
            </div>
          )}

          {currentStep === 'gatekeeper' && (
            <div className="fade-in">
              <button type="button" onClick={goBack} className="back-btn-link">
                ← Back
              </button>
              <h2 className="welcome-text green-text">Administration Access</h2>
              <form onSubmit={handleGatekeeperSubmit} className="login-form">
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="login-input light-input"
                    required
                  />
                </div>
                <div className="form-group password-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="login-input light-input"
                    required
                  />
                  <span
                    className="eye-icon"
                    role="button"
                    tabIndex={0}
                    onClick={() => setShowPassword(!showPassword)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setShowPassword(!showPassword);
                    }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </span>
                </div>
                {error && <p className="error-msg">{error}</p>}
                <button type="submit" className="login-btn green-btn">
                  Continue
                </button>
              </form>
            </div>
          )}

          {currentStep === 'role_selection' && (
            <div className="fade-in">
              <button type="button" onClick={goBack} className="back-btn-link">
                ← Back
              </button>
              <h2 className="welcome-text green-text">Choose Role</h2>
              <div className="role-buttons-stack">
                <button
                  type="button"
                  className="role-select-box"
                  onClick={() => handleRoleSelection('admin')}
                >
                  Admin Login
                </button>
                <button
                  type="button"
                  className="role-select-box"
                  onClick={() => handleRoleSelection('principal')}
                >
                  Principal Login
                </button>
                <button
                  type="button"
                  className="role-select-box"
                  onClick={() => handleRoleSelection('teacher')}
                >
                  Teacher Login
                </button>
              </div>
            </div>
          )}

          {currentStep === 'login' && (
            <div className="fade-in">
              <button type="button" onClick={goBack} className="back-btn-link">
                ← Back
              </button>
              <h2 className="welcome-text green-text">
                {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Login
              </h2>

              <form onSubmit={handleFinalLogin} className="login-form">
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="login-input light-input"
                    required
                  />
                </div>
                <div className="form-group password-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="login-input light-input"
                    required
                  />
                  <span
                    className="eye-icon"
                    role="button"
                    tabIndex={0}
                    onClick={() => setShowPassword(!showPassword)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setShowPassword(!showPassword);
                    }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </span>
                </div>

                {error && <p className="error-msg">{error}</p>}

                <button type="submit" className="login-btn green-btn" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </button>

                <div className="forgot-password-container">
                  <Link to="/forget-password" className="forgot-password-link">
                    Forgot Password?
                  </Link>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LoginPage;
