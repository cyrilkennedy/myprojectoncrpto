import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-store";
import { User, Mail, Calendar, Shield, Settings } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Please log in to view your profile</h1>
        </div>
      </div>
    );
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'business':
        return "🏢";
      case 'institutional':
        return "🏛️";
      default:
        return "👤";
    }
  };

  const getRoleDisplay = (role: string) => {
    switch (role) {
      case 'business':
        return "Business Account";
      case 'institutional':
        return "Institutional Investor";
      default:
        return "Individual Trader";
    }
  };

  const joinDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900" data-testid="profile-title">
          My Profile
        </h1>
        <p className="text-gray-600 mt-2" data-testid="profile-subtitle">
          Manage your account information and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Overview Card */}
        <div className="lg:col-span-2">
          <Card className="shadow-lg" data-testid="profile-overview">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="text-primary-600 h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Profile Information</h2>
                  <p className="text-sm text-gray-500">Your account details and preferences</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Full Name</label>
                  <div className="bg-gray-50 p-3 rounded-lg" data-testid="profile-name">
                    {user.name}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Email Address</label>
                  <div className="bg-gray-50 p-3 rounded-lg flex items-center space-x-2" data-testid="profile-email">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{user.email}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Account Type</label>
                  <div className="bg-gray-50 p-3 rounded-lg flex items-center space-x-2" data-testid="profile-role">
                    <span className="text-lg">{getRoleIcon(user.role)}</span>
                    <span>{getRoleDisplay(user.role)}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Member Since</label>
                  <div className="bg-gray-50 p-3 rounded-lg flex items-center space-x-2" data-testid="profile-join-date">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>{joinDate}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">User ID</label>
                <div className="bg-gray-50 p-3 rounded-lg font-mono text-sm" data-testid="profile-user-id">
                  {user.id}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Card */}
        <div>
          <Card className="shadow-lg" data-testid="profile-actions">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-success-100 rounded-full flex items-center justify-center">
                  <Settings className="text-success-600 h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold">Quick Actions</h3>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                data-testid="button-edit-profile"
              >
                <User className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                data-testid="button-security-settings"
              >
                <Shield className="mr-2 h-4 w-4" />
                Security Settings
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                data-testid="button-notification-preferences"
              >
                <Mail className="mr-2 h-4 w-4" />
                Notifications
              </Button>
            </CardContent>
          </Card>

          {/* Account Status Card */}
          <Card className="shadow-lg mt-6" data-testid="account-status">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Account Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Verification Status</span>
                <span className="px-2 py-1 bg-success-100 text-success-600 rounded-full text-xs font-medium" data-testid="verification-status">
                  Verified
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Trading Status</span>
                <span className="px-2 py-1 bg-success-100 text-success-600 rounded-full text-xs font-medium" data-testid="trading-status">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">2FA Status</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-600 rounded-full text-xs font-medium" data-testid="2fa-status">
                  Not Set
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}