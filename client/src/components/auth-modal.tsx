import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { X, User, Building, Landmark } from "lucide-react";
import { PasswordStrength } from "./password-strength";
import { useAuth } from "@/lib/auth-store";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

const signupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  role: z.string().min(1, "Please select a role"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type LoginData = z.infer<typeof loginSchema>;
type SignupData = z.infer<typeof signupSchema>;

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

export function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const { toast } = useToast();

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const signupForm = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "", role: "" },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginData) => {
      const response = await apiRequest("POST", "/api/auth/login", data);
      return response.json();
    },
    onSuccess: (data) => {
      login(data.user);
      onClose();
      toast({
        title: "Welcome back!",
        description: "You have been signed in successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid email or password",
        variant: "destructive",
      });
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (data: Omit<SignupData, 'confirmPassword'>) => {
      const response = await apiRequest("POST", "/api/auth/signup", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Account created!",
        description: "Please sign in with your new account.",
      });
      setMode('login');
      signupForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Signup failed",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    },
  });

  const onLoginSubmit = (data: LoginData) => {
    loginMutation.mutate(data);
  };

  const onSignupSubmit = (data: SignupData) => {
    const { confirmPassword, ...signupData } = data;
    signupMutation.mutate(signupData);
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setPassword("");
    loginForm.reset();
    signupForm.reset();
  };

  const handleClose = () => {
    setPassword("");
    loginForm.reset();
    signupForm.reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-full max-w-md mx-4 glass-effect">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <DialogTitle className="text-2xl font-bold text-gray-900" data-testid="auth-modal-title">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600"
              data-testid="close-modal"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        {mode === 'login' ? (
          <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4" data-testid="login-form">
            <div>
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="your@email.com"
                {...loginForm.register("email")}
                data-testid="input-email"
              />
              {loginForm.formState.errors.email && (
                <p className="text-sm text-danger-600 mt-1">{loginForm.formState.errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                type="password"
                placeholder="Your password"
                {...loginForm.register("password")}
                data-testid="input-password"
              />
              {loginForm.formState.errors.password && (
                <p className="text-sm text-danger-600 mt-1">{loginForm.formState.errors.password.message}</p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700"
              disabled={loginMutation.isPending}
              data-testid="button-login"
            >
              {loginMutation.isPending ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        ) : (
          <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4" data-testid="signup-form">
            <div>
              <Label htmlFor="signup-name">Full Name</Label>
              <Input
                id="signup-name"
                placeholder="John Doe"
                {...signupForm.register("name")}
                data-testid="input-name"
              />
              {signupForm.formState.errors.name && (
                <p className="text-sm text-danger-600 mt-1">{signupForm.formState.errors.name.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="signup-email">Email</Label>
              <Input
                id="signup-email"
                type="email"
                placeholder="your@email.com"
                {...signupForm.register("email")}
                data-testid="input-email"
              />
              {signupForm.formState.errors.email && (
                <p className="text-sm text-danger-600 mt-1">{signupForm.formState.errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                type="password"
                placeholder="Create password"
                {...signupForm.register("password", {
                  onChange: (e) => setPassword(e.target.value)
                })}
                data-testid="input-password"
              />
              <PasswordStrength password={password} />
              {signupForm.formState.errors.password && (
                <p className="text-sm text-danger-600 mt-1">{signupForm.formState.errors.password.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="signup-confirm-password">Confirm Password</Label>
              <Input
                id="signup-confirm-password"
                type="password"
                placeholder="Confirm password"
                {...signupForm.register("confirmPassword")}
                data-testid="input-confirm-password"
              />
              {signupForm.formState.errors.confirmPassword && (
                <p className="text-sm text-danger-600 mt-1">{signupForm.formState.errors.confirmPassword.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="signup-role">Role</Label>
              <Select onValueChange={(value) => signupForm.setValue("role", value)} data-testid="select-role">
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">
                    <div className="flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      Individual Trader
                    </div>
                  </SelectItem>
                  <SelectItem value="business">
                    <div className="flex items-center">
                      <Building className="mr-2 h-4 w-4" />
                      Business Account
                    </div>
                  </SelectItem>
                  <SelectItem value="institutional">
                    <div className="flex items-center">
                      <Landmark className="mr-2 h-4 w-4" />
                      Institutional Investor
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              {signupForm.formState.errors.role && (
                <p className="text-sm text-danger-600 mt-1">{signupForm.formState.errors.role.message}</p>
              )}
            </div>
            <Button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700"
              disabled={signupMutation.isPending}
              data-testid="button-signup"
            >
              {signupMutation.isPending ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        )}

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            <span data-testid="auth-toggle-text">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
            </span>
            <button
              type="button"
              onClick={toggleMode}
              className="text-primary-600 hover:text-primary-700 font-medium ml-2"
              data-testid="auth-toggle-btn"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
