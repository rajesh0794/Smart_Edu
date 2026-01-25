import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Correct Imports
import ProtectedRoute from '../components/auth/ProtectedRoute';
import Home from '../pages/marketing/Home/Home';
import LoginPage from '../pages/auth/LoginPage';
import DashboardAdmin from '../pages/dashboards/DashboardAdmin';
import NotFound from '../pages/error/NotFound';
import Unauthorized from '../pages/error/Unauthorized';
import AboutUs from '../pages/marketing/About/AboutUs';
import StudentAwards from '../pages/marketing/StudentAwards/StudentAwards';
import Gallery from "../pages/marketing/Gallery/Gallery";
import AcademicCalendar from "../pages/marketing/AcademicCalendar/AcademicCalendar";
import Contact from '../pages/marketing/Contact/Contact';
import Address from '../pages/marketing/SchAddress/Address';
import ForgetPassword from '../pages/auth/ForgetPassword';
import DashboardParent from '../pages/dashboards/DashboardParent'; 

// --- FIXED IMPORT PATH (Changed './' to '../') ---
import DashboardTeacher from '../pages/dashboards/DashboardTeacher';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Public Routes --- */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/student-awards" element={<StudentAwards />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/calendar" element={<AcademicCalendar />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/address" element={<Address />} />

        {/* --- Auth Routes --- */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/forget-password" element={<ForgetPassword />} />

        {/* --- PROTECTED ROUTES --- */}

        {/* 1. Admin Dashboard */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardAdmin />
            </ProtectedRoute>
          } 
        />

        {/* 2. Parent Dashboard */}
        <Route 
          path="/Dashboard/Parent" 
          element={
            <ProtectedRoute allowedRoles={['parent']}>
              <DashboardParent />
            </ProtectedRoute>
          } 
        />

        {/* 3. Teacher Dashboard (Protected) */}
        <Route 
          path="/Dashboard/Teacher" 
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <DashboardTeacher />
            </ProtectedRoute>
          } 
        />

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;