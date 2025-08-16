import { Switch, Route } from "wouter";
import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth-store.jsx";
import { Navigation } from "@/components/navigation.jsx";
import { AuthModal } from "@/components/auth-modal.jsx";
import Home from "@/pages/home.jsx";
import Dashboard from "@/pages/dashboard";
import Profile from "@/pages/profile.jsx";
import About from "@/pages/about.jsx";
import CryptoDetail from "@/pages/crypto-detail";
import OrderConfirmation from "@/pages/order-confirmation";
import BankDetails from "@/pages/bank-details";
import Success from "@/pages/success";
import NotFound from "@/pages/not-found";

function Router() {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation onShowAuth={() => setShowAuthModal(true)} />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/profile" component={Profile} />
          <Route path="/about" component={About} />
          <Route path="/crypto/:id" component={CryptoDetail} />
          <Route path="/order-confirmation" component={OrderConfirmation} />
          <Route path="/bank-details" component={BankDetails} />
          <Route path="/success" component={Success} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode="login"
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;