
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Mail, Lock, AlertTriangle } from 'lucide-react';

const LoginForm = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showVerificationWarning, setShowVerificationWarning] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }
    
    if (password.length < 6) {
      toast({
        title: "Invalid Password",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }
    
    // In a real app, this would validate credentials with a backend
    // For this demo, we'll check if the user exists in localStorage
    const userDataStr = localStorage.getItem(`user_${email}`);
    
    if (userDataStr) {
      const userData = JSON.parse(userDataStr);
      
      // Check if user is verified
      if (!userData.isVerified) {
        // Set verification warning and store pending email
        setShowVerificationWarning(true);
        localStorage.setItem('pendingEmail', email);
        setIsSubmitting(false);
        return;
      }
      
      // Login successful
      localStorage.setItem('userLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', `${userData.firstName} ${userData.lastName}`);
      
      toast({
        title: "Login Successful",
        description: "Welcome back to Mellek!",
      });
      
      // Redirect to the home page or the page they came from
      setTimeout(() => {
        const returnTo = localStorage.getItem('returnToAfterAuth');
        if (returnTo) {
          localStorage.removeItem('returnToAfterAuth');
          navigate(returnTo);
        } else {
          navigate('/');
        }
      }, 1500);
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid email or password. Please try again or create an account.",
        variant: "destructive",
      });
    }
    
    setIsSubmitting(false);
  };

  const handleResendVerification = () => {
    // Navigate to verification page
    navigate('/register');
  };

  if (showVerificationWarning) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Email Not Verified</CardTitle>
          <CardDescription className="text-center">
            Your account needs to be verified before you can login
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              We sent a verification link to <strong>{email}</strong>. Please check your inbox and spam folder.
            </AlertDescription>
          </Alert>
          
          <div className="flex flex-col space-y-3 mt-6">
            <Button 
              onClick={handleResendVerification}
              className="w-full bg-mellek-primary hover:bg-mellek-secondary"
            >
              Go to Verification Page
            </Button>
            
            <Button 
              onClick={() => setShowVerificationWarning(false)}
              variant="outline"
              className="w-full"
            >
              Back to Login
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Sign In</CardTitle>
        <CardDescription className="text-center">
          Access your Mellek account to manage properties
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} action="javascript:void(0)" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="email" 
                type="email" 
                placeholder="john.doe@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required 
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10"
                required 
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-mellek-primary hover:bg-mellek-secondary mt-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </Button>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            Don't have an account?{" "}
            <a href="/register" className="text-mellek-primary hover:underline">
              Register
            </a>
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginForm;
