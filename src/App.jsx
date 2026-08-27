import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import GrangeCaseStudy from './pages/GrangeCaseStudy';
import UrbanEatsCaseStudy from './pages/UrbanEatsCaseStudy';
import CoreTechCaseStudy from './pages/CoreTechCaseStudy';
import NovaBuildCaseStudy from './pages/NovaBuildCaseStudy';
import SocialMediaMarketing from './pages/SocialMediaMarketing';
import PaidAdvertising from './pages/PaidAdvertising';
import ContentMarketing from './pages/ContentMarketing';
import SEOCROService from './pages/SEOCROService';
import EmailMarketingService from './pages/EmailMarketingService';
import BrandIdentityService from './pages/BrandIdentityService';
import { SpeedInsights } from '@vercel/speed-insights/react';
// Add page imports here

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/case-study/grange" element={<GrangeCaseStudy />} />
      <Route path="/case-study/urbaneats" element={<UrbanEatsCaseStudy />} />
      <Route path="/case-study/coretech" element={<CoreTechCaseStudy />} />
      <Route path="/case-study/novabuild" element={<NovaBuildCaseStudy />} />
      <Route path="/services/social-media-marketing" element={<SocialMediaMarketing />} />
      <Route path="/services/paid-advertising" element={<PaidAdvertising />} />
      <Route path="/services/content-marketing" element={<ContentMarketing />} />
      <Route path="/services/seo-cro" element={<SEOCROService />} />
      <Route path="/services/email-marketing" element={<EmailMarketingService />} />
      <Route path="/services/brand-identity" element={<BrandIdentityService />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <SpeedInsights />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App