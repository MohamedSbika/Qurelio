import './App.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/common/ScrollToTop';
import SignIn from './pages/AuthPages/SignIn';
import AppLayout from './layout/AppLayout';
import UserProfiles from './pages/UserProfiles';
import Calendar from './pages/Calendar';
import SignUpForm from './components/auth/SignUpForm';
import VerifyEmail from './pages/AuthPages/verifyEmail';
import Home from './pages/Dashboard/Home';
import LandingPage from './pages/landingPage';
import ResetPassword from './components/auth/ResetPassword';
import ForgotPassword from './components/auth/ForgetPassword';
import ComplianceDashboard from './pages/ComplianceDashboard';
import StandardsPage from './pages/StanadardsPage';
import NonConformityReport from './pages/NonConformityReport';
import UserManagement from './pages/admin/UserManagement';
import { StandardsManagement } from './pages/admin/StandardsManagement';
import ChaptersManagement from './pages/admin/ChaptersManagement';
import ArticlesManagement from './pages/admin/ArticlesManagement';
import QuestionsManagement from './pages/admin/QuestionsManagement';
import HomePage from './pages/Dashboard/Home';
import FileManagement from './components/Documents/FileManagement';
import PrivateRoute from './components/auth/PrivateRoute';   // ✅ import here

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public routes */}
          <Route index path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected routes */}
          <Route element={<AppLayout />}>
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <HomePage />
                </PrivateRoute>
              }
            />

            <Route
              path="/standards/:id"
              element={
                <PrivateRoute>
                  <StandardsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/compliance"
              element={
                <PrivateRoute>
                  <ComplianceDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/report/:standardId"
              element={
                <PrivateRoute>
                  <NonConformityReport />
                </PrivateRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <UserProfiles />
                </PrivateRoute>
              }
            />
            <Route
              path="/calendar"
              element={
                <PrivateRoute>
                  <Calendar />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <PrivateRoute>
                  <UserManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/standards"
              element={
                <PrivateRoute>
                  <StandardsManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/chapters"
              element={
                <PrivateRoute>
                  <ChaptersManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/articles"
              element={
                <PrivateRoute>
                  <ArticlesManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/questions"
              element={
                <PrivateRoute>
                  <QuestionsManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/files"
              element={
                <PrivateRoute>
                  <FileManagement />
                </PrivateRoute>
              }
            />
          </Route>
        </Routes>
      </Router>
    </>
  );
}
