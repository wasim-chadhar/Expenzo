import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Sidebar from "./components/Sidebar/Sidebar";

import Home from "./Pages/Home/Home";
import LoginPage from "./Pages/Login/Login";
import SignUpPage from "./Pages/SignUp/SignUp";
import Features from "./Pages/Features.tsx/Features";
import Pricing from "./Pages/Pricing/Pricing";

import "./App.css";
import FAQ from "./Pages/FAQ/Faq";
import Contact from "./Pages/Contact/Contact";
import About from "./Pages/About/About";

// Layout wrapper must be inside Router so useLocation works correctly
function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  // Pre-login paths (Footer should show here)
  const preLoginPaths = ["/", "/features", "/pricing", "/faq", "/about", "/contact"];

  // Check if current path starts with any pre-login path
  const showFooter = preLoginPaths.some(path => location.pathname.startsWith(path));

  // Example Sidebar logic
  const showSidebar = location.pathname.startsWith("/dashboard"); // Adjust if needed

  return (
    <>
      <Navbar />
      <div className="main-container">
        {showSidebar && <Sidebar />}
        <div className="page-content">{children}</div>
      </div>
      {showFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/features" element={<Features />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;