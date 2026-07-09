import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

const Index = lazy(() => import('./components/Index'));
const Login = lazy(() => import('./components/admin/Login'));
const Signup = lazy(() => import('./components/Signup'));
const UserLayout = lazy(() => import('./components/UserLayout'));
const CourseLibrary = lazy(() => import('./components/CourseLibrary'));
const TokenAnalyzer = lazy(() => import('./components/TokenAnalyzer'));
const TxAnalyzer = lazy(() => import('./components/TxAnalyzer'));
const WalletExplorer = lazy(() => import('./components/WalletExplorer'));
const UserProfile = lazy(() => import('./components/UserProfile'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const AdminUsers = lazy(() => import('./components/AdminUsers'));
const AdminCourses = lazy(() => import('./components/AdminCourses'));

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#10131a] text-[#00f0ff]">
    <span className="font-['JetBrains_Mono'] text-sm uppercase tracking-[0.2em] animate-pulse">Loading interface...</span>
  </div>
);

const App = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Index />} />

        {/* Public Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Core Secure Applications Layout */}
        <Route element={<UserLayout />}>
          <Route path="/courses" element={<CourseLibrary />} />
          <Route path="/token-analyzer" element={<TokenAnalyzer />} />
          <Route path="/tx-analyzer" element={<TxAnalyzer />} />
          <Route path="/wallet-explorer" element={<WalletExplorer />} />
          <Route path="/profile" element={<UserProfile />} />
          
          {/* Detailed Admin Console Routes */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/courses" element={<AdminCourses />} />
        </Route>

        {/* Fallback to Courses Hub */}
        <Route path="*" element={<Navigate to="/courses" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;
