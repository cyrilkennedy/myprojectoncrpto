import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CryptoCard } from "@/components/crypto-card";
import { AuthModal } from "@/components/auth-modal";
import { cryptoData } from "@/lib/crypto-data";
import { useAuth } from "@/lib/auth-store";
import { useToast } from "@/hooks/use-toast";
import { Shield, TrendingUp, Headphones } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  const handleCryptoClick = (cryptoId: string) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      toast({
        title: "Authentication Required",
        description: "Please sign in to start trading",
        variant: "destructive",
      });
      return;
    }
    setLocation(`/crypto/${cryptoId}`);
  };

  const handleStartTrading = () => {
    setShowAuthModal(true);
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white py-20">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div 
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.1
          }}
          className="absolute inset-0"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
            Trade Crypto with Confidence
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="hero-subtitle">
            Professional trading platform for Bitcoin, Ethereum, and 100+ cryptocurrencies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleStartTrading}
              className="bg-white text-primary-700 px-8 py-3 font-semibold hover:bg-gray-100"
              data-testid="button-start-trading"
            >
              Start Trading Now
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white px-8 py-3 font-semibold hover:bg-white hover:text-primary-700"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Cryptocurrency Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="crypto-section-title">
            Top Cryptocurrencies
          </h2>
          <p className="text-lg text-gray-600" data-testid="crypto-section-subtitle">
            Discover and trade the most popular digital assets
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="crypto-grid">
          {cryptoData.map((crypto) => (
            <CryptoCard
              key={crypto.id}
              crypto={crypto}
              onClick={handleCryptoClick}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="features-title">
              Why Choose CryptoTrade Pro?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6" data-testid="feature-security">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-primary-600 h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Bank-Level Security</h3>
              <p className="text-gray-600">Advanced encryption and multi-factor authentication protect your assets</p>
            </div>
            <div className="text-center p-6" data-testid="feature-trading">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-success-600 h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-Time Trading</h3>
              <p className="text-gray-600">Lightning-fast execution with live market data and analytics</p>
            </div>
            <div className="text-center p-6" data-testid="feature-support">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="text-yellow-600 h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-gray-600">Expert customer support available around the clock</p>
            </div>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode="signup"
      />
    </div>
  );
}
