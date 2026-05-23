import { BrowserRouter as Router, Routes, Route } from "react-router";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import DashboardHome from "./pages/Dashboard/Home";
import RoleManagement from "./pages/Roles/RoleManagement";
import UserManagement from "./pages/Users/UserManagement";
import BlogManagement from "./pages/Blogs/BlogManagement";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AuthRoute from "./components/auth/AuthRoute";

// Public website
import WebsiteLayout from "./website/layout/WebsiteLayout";
import WebsiteHome from "./website/pages/Home";
import Blog from "./website/pages/Blog";
import Library from "./website/pages/Library";
import Courses from "./website/pages/Courses";
import Shop from "./website/pages/Shop";
import About from "./website/pages/About";
import Contact from "./website/pages/Contact";
import Donation from "./website/pages/Donation";
import CalendarPage from "./website/pages/Calendar";
import EcosystemPage from "./website/pages/EcosystemPage";

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* ---------- Public website ---------- */}
          <Route element={<WebsiteLayout />}>
            <Route index path="/" element={<WebsiteHome />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/library" element={<Library />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donation" element={<Donation />} />
            <Route path="/explore/:slug" element={<EcosystemPage />} />
          </Route>

          {/* ---------- Auth ---------- */}
          <Route element={<AuthRoute />}>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
          </Route>

          {/* ---------- Admin dashboard (protected) ---------- */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/admin" element={<DashboardHome />} />
              <Route path="/admin/profile" element={<UserProfiles />} />
              <Route path="/admin/roles" element={<RoleManagement />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/blogs" element={<BlogManagement />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
