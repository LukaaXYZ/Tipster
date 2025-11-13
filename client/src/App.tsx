import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Waitlist from "@/pages/Waitlist";

// Other pages are hidden during waitlist phase
// import NotFound from "@/pages/not-found";
// import Landing from "@/pages/Landing";
// import Explore from "@/pages/Explore";
// import SlipDetail from "@/pages/SlipDetail";
// import CreateSlip from "@/pages/CreateSlip";
// import Dashboard from "@/pages/Dashboard";
// import Leaderboard from "@/pages/Leaderboard";
// import Profile from "@/pages/Profile";
// import Wallet from "@/pages/Wallet";

function Router() {
  return (
    <Switch>
      {/* Waitlist mode - show only waitlist page for all routes */}
      <Route path="/" component={Waitlist} />
      <Route component={Waitlist} />
      
      {/* Original routes - commented out during waitlist phase */}
      {/* <Route path="/" component={Landing} />
      <Route path="/explore" component={Explore} />
      <Route path="/slip/:id" component={SlipDetail} />
      <Route path="/create" component={CreateSlip} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/leaderboard" component={Leaderboard} />
      <Route path="/profile/:username?" component={Profile} />
      <Route path="/wallet" component={Wallet} />
      <Route component={NotFound} /> */}
    </Switch>
  );
}

function App() {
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
