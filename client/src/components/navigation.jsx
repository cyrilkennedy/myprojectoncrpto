import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { Coins, User } from "lucide-react";

export function Navigation({ onShowAuth }) {
  const { user, isAuthenticated, logout } = useAuth();
  const [location] = useLocation();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary-700">
                <Coins className="inline-block mr-2 h-5 w-5" />
                CryptoTrade Pro
              </h1>
            </div>
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              {isAuthenticated ? (
                <>
                  <Link 
                    href="/" 
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      location === '/' ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                    }`}
                    data-testid="nav-home"
                  >
                    Home
                  </Link>
                  <Link 
                    href="/dashboard" 
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      location === '/dashboard' ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                    }`}
                    data-testid="nav-dashboard"
                  >
                    Dashboard
                  </Link>
                  <Link 
                    href="/about"
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      location === '/about' ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                    }`}
                    data-testid="nav-about"
                  >
                    About
                  </Link>
                  <Link 
                    href="/profile"
                    className={`px-3 py-2 text-sm font-medium transition-colors ${
                      location === '/profile' ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                    }`}
                    data-testid="nav-profile"
                  >
                    Profile
                  </Link>
                  <a 
                    href="#" 
                    className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium"
                    data-testid="nav-settings"
                  >
                    Settings
                  </a>
                  <button 
                    onClick={handleLogout}
                    className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium"
                    data-testid="nav-logout"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link 
                  href="/" 
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    location === '/' ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                  }`}
                  data-testid="nav-home"
                >
                  Home
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <Button 
                variant="outline" 
                className="bg-gray-100 hover:bg-gray-200 text-gray-700"
                data-testid="user-menu-btn"
              >
                <User className="mr-2 h-4 w-4" />
                {user?.name || 'User'}
              </Button>
            ) : (
              <Button 
                onClick={onShowAuth}
                className="bg-primary-600 hover:bg-primary-700 text-white"
                data-testid="auth-btn"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}