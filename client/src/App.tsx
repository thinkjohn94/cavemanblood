import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";  
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import AuthPage from "@/pages/auth-page";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Onboarding from "@/pages/onboarding";
import Home from "@/pages/home";
import Article from "@/pages/article";
import Assessment from "@/pages/assessment";
import Advisor from "@/pages/advisor";
import Planner from "@/pages/planner";
import Dashboard from "@/pages/dashboard";
import Community from "@/pages/community";

function Router() {
  const { user, isLoading, isAuthenticated } = useAuth();

  return (
    <Switch>
      {isLoading ? (
        <Route path="*">
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </Route>
      ) : !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/auth" component={AuthPage} />
          <Route path="*" component={AuthPage} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/onboarding" component={Onboarding} />
          <Route path="/article/:id" component={Article} />
          <Route path="/assessment" component={Assessment} />
          <Route path="/advisor" component={Advisor} />
          <Route path="/planner" component={Planner} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/community" component={Community} />
          <Route path="/auth">
            <Redirect to="/onboarding" />
          </Route>
          <Route path="*" component={NotFound} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <div className="dark">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </div>
  );
}

export default App;
