import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Home } from "@/pages/home";
import { LoadingScreen } from "@/components/LoadingScreen";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // `siteVisible` = true means the site content is mounted (underneath the book covers)
  // The LoadingScreen calls onComplete as it starts opening — so content appears under the opening book
  const [siteVisible, setSiteVisible] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Site content mounts first when loading screen signals ready */}
        {siteVisible && (
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        )}
        {/* Loading screen sits on top; calls onComplete as book starts opening */}
        <LoadingScreen onComplete={() => setSiteVisible(true)} />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
