import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import DoroCare from "@/pages/doro-care";
import DoroCompass from "@/pages/doro-compass";
import DoroConnect from "@/pages/doro-connect";
import OurStory from "@/pages/about/our-story";
import MedicalDirector from "@/pages/about/medical-director";
import DoroTeam from "@/pages/about/team";
import Careers from "@/pages/about/careers";
import Blog from "@/pages/resources/blog";
import BlogPost from "@/pages/resources/blog-post";
import ForProviders from "@/pages/for-providers";
import TermsOfService from "@/pages/terms-of-service";
import PrivacyPolicy from "@/pages/privacy-policy";
import Waitlist from "@/pages/waitlist";
import MemberPortalGuide from "@/pages/member-portal-guide";
import { useEffect } from "react";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";

function Router() {
  useAnalytics();
  
  return (
    <Switch>
      <Route path="/treatment-options/doro-care" component={DoroCare} />
      <Route path="/treatment-options/doro-compass" component={DoroCompass} />
      <Route path="/treatment-options/doro-connect" component={DoroConnect} />
      <Route path="/about/story" component={OurStory} />
      <Route path="/about/medical-director" component={MedicalDirector} />
      <Route path="/about/team" component={DoroTeam} />
      <Route path="/about/careers" component={Careers} />
      <Route path="/resources/blog" component={Blog} />
      <Route path="/resources/blog/:slug" component={BlogPost} />
      <Route path="/for-providers" component={ForProviders} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/waitlist" component={Waitlist} />
      <Route path="/member-portal-guide" component={MemberPortalGuide} />
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
      initGA();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
