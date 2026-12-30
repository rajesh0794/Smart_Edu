import React from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import Home from '../pages/marketing/Home/Home';
import LoginPage from '../pages/auth/LoginPage';
import DashboardAdmin from '../pages/dashboards/DashboardAdmin';
import DashboardPrincipal from '../pages/dashboards/DashboardPrincipal';
import DashboardParent from '../pages/dashboards/DashboardParent';
import DashboardTeacher from '../pages/dashboards/DashboardTeacher';
import NotFound from '../pages/error/NotFound';
import Unauthorized from '../pages/error/Unauthorized';
import AboutUs from '../pages/marketing/About/AboutUs';
import StudentAwards from '../pages/marketing/StudentAwards/StudentAwards';
import Gallery from '../pages/marketing/Gallery/Gallery';
import AcademicCalendar from '../pages/marketing/AcademicCalendar/AcademicCalendar';
import Contact from '../pages/marketing/Contact/Contact';
import Address from '../pages/marketing/SchAddress/Address';
import ForgetPassword from '../pages/auth/ForgetPassword';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/student-awards" element={<StudentAwards />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/calendar" element={<AcademicCalendar />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admissions" element={<Navigate to="/contact" replace />} />
        <Route path="/address" element={<Address />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/forget-password" element={<ForgetPassword />} />

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/principal/*"
          element={
            <ProtectedRoute allowedRoles={['principal']}>
              <DashboardPrincipal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Dashboard/Parent"
          element={
            <ProtectedRoute allowedRoles={['parent']}>
              <DashboardParent />
            </ProtectedRoute>
          }
        />
        <Route path="/parent/*" element={<Navigate to="/Dashboard/Parent" replace />} />
        <Route path="/dashboard/parent" element={<Navigate to="/Dashboard/Parent" replace />} />

        <Route
          path="/Dashboard/Teacher"
          element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <DashboardTeacher />
            </ProtectedRoute>
          }
        />
        <Route path="/teacher/*" element={<Navigate to="/Dashboard/Teacher" replace />} />
        <Route path="/dashboard/teacher" element={<Navigate to="/Dashboard/Teacher" replace />} />

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
