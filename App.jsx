
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Profile from "./pages/Profile";
import Editprofile from "./pages/Editprofile";
import Profilesettings from "./pages/Profilesettings";
import Explore from "./pages/Explore";
import Exploreusers from "./pages/Exploreusers";
import Exploretrending from "./pages/Exploretrending";
import Createpost from "./pages/Createpost";
import Notifications from "./pages/Notifications";
import Admindashboard from "./pages/Admindashboard";
import Adminmoderation from "./pages/Adminmoderation";
import Adminusers from "./pages/Adminusers";
import Adminanalytics from "./pages/Adminanalytics";
import Authgateway from "./pages/Authgateway";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Forgotpassword from "./pages/Forgotpassword";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/edit" element={<Editprofile />} />
      <Route path="/profile/settings" element={<Profilesettings />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/explore/users" element={<Exploreusers />} />
      <Route path="/explore/trending" element={<Exploretrending />} />
      <Route path="/create-post" element={<Createpost />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/admin" element={<Admindashboard />} />
      <Route path="/admin/moderation" element={<Adminmoderation />} />
      <Route path="/admin/users" element={<Adminusers />} />
      <Route path="/admin/analytics" element={<Adminanalytics />} />
      <Route path="/auth" element={<Authgateway />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/signup" element={<Signup />} />
      <Route path="/auth/forgot-password" element={<Forgotpassword />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
