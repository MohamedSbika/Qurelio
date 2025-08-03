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


export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route index path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUpForm />} />

          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          <Route element={<AppLayout />}>
            <Route index path="/dashboard" element={<Home />} />
            <Route index path="/home" element={<HomePage />} />

            {/* Other pages */}
            <Route path="/standards/:id" element={<StandardsPage />} />
            <Route path="/compliance" element={<ComplianceDashboard />} />
            <Route
              path="/report/:standardId"
              element={<NonConformityReport />}
            />

            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/standards" element={<StandardsManagement />} />
            <Route path="/admin/chapters" element={<ChaptersManagement />} />
            <Route path="/admin/articles" element={<ArticlesManagement />} />
            <Route path="/admin/questions" element={<QuestionsManagement />} />
            <Route path="/files" element={<FileManagement />} />


            {/* <Route path="/reports" element={<ReportsPage />} />

           <Route path="/documentation" element={<DocumentsPage />} /> */}
            {/* Keep DocumentList if it's a separate view */}
            {/* <Route path="/documentation/list" element={<DocumentList />} /> */}

            {/* Forms */}
            {/* <Route path="/form-elements" element={<FormElements />} /> */}

            {/* Tables */}
            {/* <Route path="/basic-tables" element={<BasicTables />} /> */}

            {/* Ui Elements */}
            {/* <Route path="/alerts" element={<Alerts />} />
            <Route path="/avatars" element={<Avatars />} />
            <Route path="/badge" element={<Badges />} />
            <Route path="/buttons" element={<Buttons />} />
            <Route path="/images" element={<Images />} />
            <Route path="/videos" element={<Videos />} /> */}

            {/* Charts */}
            {/* <Route path="/line-chart" element={<LineChart />} />
            <Route path="/bar-chart" element={<BarChart />} />
          </Route> */}

            {/* Auth Layout */}

            {/* Fallback Route */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Route>
        </Routes>
      </Router>
    </>
  );
}
