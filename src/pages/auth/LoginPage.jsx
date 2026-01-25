import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom'; 
import { auth, db } from '../../firebase/config'; 
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './login.css';

const LoginPage = () => {
  // --- STATE MANAGEMENT ---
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

  // --- HANDLERS ---

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ email: '', password: '' });
    setError('');
    setShowPassword(false);
  };

  // 1. LANDING SELECTION
  const handleLandingSelection = (type) => {
    resetForm();
    if (type === 'administration') {
      setCurrentStep('gatekeeper'); 
    } else if (type === 'parent') {
      setSelectedRole('parent');
      setCurrentStep('login'); 
    }
  };

  // 2. GATEKEEPER
  const handleGatekeeperSubmit = (e) => {
    e.preventDefault();
    setError('');
    // Check for the universal school admin password
    if (formData.email === 'smart-edu@gmail.com' && formData.password === 'Smart') {
      setCurrentStep('role_selection'); 
      resetForm();
    } else {
      setError('Invalid Credentials. Please try again.');
    }
  };

  // 3. ROLE SELECTION
  const handleRoleSelection = (role) => {
    setSelectedRole(role);
    setCurrentStep('login'); 
    resetForm();
  };

  // 4. LOGIN: Real Firebase Authentication
  const handleFinalLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 🟢 STEP 1: AUTHENTICATE WITH FIREBASE
      // This checks your Firebase Console > Authentication tab
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // 🟢 STEP 2: PARENT CHECK
      // If the user passed Step 1 (email/pass is correct) and is a parent, let them in.
      // We skip the Firestore Role check for parents to keep it simple.
      if (selectedRole === 'parent') {
        console.log("✅ Parent Authenticated:", user.email);
        setLoading(false);
        navigate('/Dashboard/Parent'); 
        return; 
      }

      // 🟢 STEP 3: STAFF CHECK (Admins, Principals, Teachers)
      // For staff, we MUST verify their role in the Firestore Database.
      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (userDoc.exists()) {
        const dbRole = userDoc.data().role; 
        
        // Strict Role Match (e.g., A teacher cannot log in as Principal)
        if (dbRole !== selectedRole) {
           setError(`Error: This account is not registered as ${selectedRole.toUpperCase()}.`);
           await auth.signOut(); 
           setLoading(false);
           return;
        }

        // Navigate to the correct Dashboard
        if (dbRole === 'admin') navigate('/admin/dashboard');
        else if (dbRole === 'principal') navigate('/principal/dashboard');
        else if (dbRole === 'teacher') navigate('/Dashboard/Teacher'); 
        else navigate('/');
        
      } else {
        // Fallback: Staff member authenticated but has no database record
        if (selectedRole === 'teacher') {
           navigate('/Dashboard/Teacher');
        } else {
           setError("User details not found in database.");
           await auth.signOut();
        }
      }
    } catch (err) {
      console.error("Login Error:", err);
      // Handle Firebase Errors
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError("Invalid Email or Password.");
      } else if (err.code === 'auth/too-many-requests') {
        setError("Too many failed attempts. Please try again later.");
      } else {
        setError("Login failed. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Back Navigation Logic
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
          
          {/* STEP 1: LANDING */}
          {currentStep === 'landing' && (
            <div className="fade-in">
              <h2 className="welcome-text green-text">Select Login Type</h2>
              <div className="role-buttons-stack">
                <button className="big-selection-btn simple-btn" onClick={() => handleLandingSelection('parent')}>Parent Login</button>
                <button className="big-selection-btn simple-btn" onClick={() => handleLandingSelection('administration')}>Administration Login</button>
              </div>
            </div>
          )}

          {/* STEP 2: GATEKEEPER */}
          {currentStep === 'gatekeeper' && (
            <div className="fade-in">
              <button onClick={goBack} className="back-btn-link">← Back</button>
              <h2 className="welcome-text green-text">Administration Access</h2>
              <form onSubmit={handleGatekeeperSubmit} className="login-form">
                <div className="form-group">
                  <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} className="login-input light-input" required />
                </div>
                <div className="form-group password-group">
                  <input type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="login-input light-input" required />
                  <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</span>
                </div>
                {error && <p className="error-msg">{error}</p>}
                <button type="submit" className="login-btn green-btn">Login</button>
              </form>
            </div>
          )}

          {/* STEP 3: ROLE SELECTION */}
          {currentStep === 'role_selection' && (
            <div className="fade-in">
              <button onClick={goBack} className="back-btn-link">← Back</button>
              <h2 className="welcome-text green-text">Choose Role</h2>
              <div className="role-buttons-stack">
                <button className="role-select-box" onClick={() => handleRoleSelection('admin')}>Admin Login</button>
                <button className="role-select-box" onClick={() => handleRoleSelection('principal')}>Principal Login</button>
                <button className="role-select-box" onClick={() => handleRoleSelection('teacher')}>Teacher Login</button>
              </div>
            </div>
          )}

          {/* STEP 4: LOGIN */}
          {currentStep === 'login' && (
            <div className="fade-in">
              <button onClick={goBack} className="back-btn-link">← Back</button>
              <h2 className="welcome-text green-text">
                {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Login
              </h2>
              
              <form onSubmit={handleFinalLogin} className="login-form">
                <div className="form-group">
                  <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} className="login-input light-input" required />
                </div>
                <div className="form-group password-group">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    placeholder="Password" 
                    value={formData.password} 
                    onChange={handleChange} 
                    className="login-input light-input" 
                    required 
                  />
                  <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? "Hide" : "Show"}
                  </span>
                </div>
                
                {error && <p className="error-msg">{error}</p>}
                
                <button type="submit" className="login-btn green-btn" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </button>
                
                <div className="forgot-password-container">
                  <Link to="/forget-password" className="forgot-password-link">Forgot Password?</Link>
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