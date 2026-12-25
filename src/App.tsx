import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { AuthProvider } from './context/AuthContext';
import { RecommendationProvider } from './context/RecommendationContext';
import { NavigationProvider } from './context/NavigationContext';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';

import { HomePage } from './pages/Home/HomePage';
import { RecommendationPage } from './pages/Recommendation/RecommendationPage';
import { LearningPage } from './pages/Learning/LearningPage';
import { CropDetailsPage } from './pages/CropDetails/CropDetailsPage';
import { AssistantPage } from './pages/Assistant/AssistantPage';
import { AboutPage } from './pages/About/AboutPage';
import { LoginPage } from './pages/Login/LoginPage';
import { RegisterPage } from './pages/Register/RegisterPage';
import { OTPPage } from './pages/OTP/OTPPage';

// Scroll to top on route change helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

// Animated route transitions wrapper
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{
          duration: 0.28,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="w-full flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/recommendation" element={<RecommendationPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/crop-details/:cropId" element={<CropDetailsPage />} />
          <Route path="/crop-details" element={<CropDetailsPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/otp" element={<OTPPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <RecommendationProvider>
        <BrowserRouter>
          <NavigationProvider>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen bg-[#071510] font-sans text-stone-100 antialiased selection:bg-emerald-200 selection:text-emerald-900">
              <Header />
              <div className="flex-1 flex flex-col">
                <AnimatedRoutes />
              </div>
              <Footer />
            </div>
          </NavigationProvider>
        </BrowserRouter>
      </RecommendationProvider>
    </AuthProvider>
  );
}

