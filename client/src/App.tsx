import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";  
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Assessment from "@/pages/assessment";
import Advisor from "@/pages/advisor";
import Planner from "@/pages/planner";
import Dashboard from "@/pages/dashboard";
import Community from "@/pages/community";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/assessment" component={Assessment} />
          <Route path="/advisor" component={Advisor} />
          <Route path="/planner" component={Planner} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/community" component={Community} />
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
