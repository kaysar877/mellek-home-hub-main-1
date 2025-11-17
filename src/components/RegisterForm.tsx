
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Mail, User, Lock, Phone, Check, AlertTriangle, RefreshCw } from 'lucide-react';
import { nanoid } from 'nanoid';

// Utility function to generate verification tokens
const generateVerificationToken = () => {
  return nanoid(32);
};

// Utility function to format date for token expiration
const getExpirationTime = (hours = 24) => {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  return date.getTime();
};

// Simulate sending a verification email with a link
const sendVerificationEmail = async (email: string, name: string, token: string) => {
  console.log(`Sending verification email to ${email} with token ${token}`);
  
  // In a real application, this would call an API to send an actual email
  // For simulation, we'll store the token in localStorage
  const verificationData = {
    token,
    email,
    name,
    expiresAt: getExpirationTime(24) // 24 hour expiration
  };
  
  localStorage.setItem(`verification_token_${email}`, JSON.stringify(verificationData));
  
  // Simulating API call delay
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      console.log('Verification email sent successfully');
      resolve();
    }, 1000);
  });
};

const RegisterForm = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isVerificationSent, setIsVerificationSent] = useState(false);
  const [token, setToken] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [verificationStep, setVerificationStep] = useState<'initial' | 'sent' | 'verifying' | 'success'>('initial');
  
  useEffect(() => {
    // Handle cooldown timer for resend button
    if (resendCooldown > 0) {
      const interval = setInterval(() => {
        setResendCooldown(current => current - 1);
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [resendCooldown]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
    
    // Clear error when user types
    if (errors[id]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    // Validate name fields
    if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }
    
    if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Validate phone
    const phoneRegex = /^\+?[0-9\s\-()]{8,}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    // Validate password
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    // Validate confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please correct the errors in the form.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Check if user already exists
      const existingUserData = localStorage.getItem(`user_${formData.email}`);
      
      if (existingUserData) {
        toast({
          title: "Registration Failed",
          description: "User already exists. Please use a different email or login to your account.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }
      
      // Generate verification token
      const verificationToken = generateVerificationToken();
      setToken(verificationToken);
      
      // Create pending user account
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        isVerified: false,
        createdAt: new Date().toISOString()
      };
      
      // Store user data (would be in a database in a real app)
      localStorage.setItem(`user_${formData.email}`, JSON.stringify(userData));
      localStorage.setItem('pendingEmail', formData.email);
      
      // Send verification email
      await sendVerificationEmail(
        formData.email,
        `${formData.firstName} ${formData.lastName}`,
        verificationToken
      );
      
      // Update UI state
      setVerificationStep('sent');
      setIsVerificationSent(true);
      
      toast({
        title: "Account created!",
        description: "Verification email has been sent to your inbox.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create account. Please try again later.",
        variant: "destructive",
      });
      console.error('Error during registration:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyToken = (inputToken: string) => {
    const pendingEmail = localStorage.getItem('pendingEmail');
    
    if (!pendingEmail) {
      toast({
        title: "Error",
        description: "No pending verification found.",
        variant: "destructive",
      });
      return;
    }
    
    // Get the verification data from storage
    const verificationDataStr = localStorage.getItem(`verification_token_${pendingEmail}`);
    
    if (!verificationDataStr) {
      toast({
        title: "Error",
        description: "Verification data not found.",
        variant: "destructive",
      });
      return;
    }
    
    const verificationData = JSON.parse(verificationDataStr);
    
    // Check if token has expired
    if (Date.now() > verificationData.expiresAt) {
      toast({
        title: "Token Expired",
        description: "Your verification link has expired. Please request a new one.",
        variant: "destructive",
      });
      return;
    }
    
    // Verify the token
    if (inputToken === verificationData.token) {
      setVerificationStep('success');
      
      // Update user to verified status
      const userDataStr = localStorage.getItem(`user_${pendingEmail}`);
      if (userDataStr) {
        const userData = JSON.parse(userDataStr);
        userData.isVerified = true;
        localStorage.setItem(`user_${pendingEmail}`, JSON.stringify(userData));
      }
      
      // Log the user in
      localStorage.setItem('userLoggedIn', 'true');
      localStorage.setItem('userEmail', pendingEmail);
      localStorage.setItem('userName', verificationData.name);
      
      // Clean up verification data
      localStorage.removeItem(`verification_token_${pendingEmail}`);
      localStorage.removeItem('pendingEmail');
      
      toast({
        title: "Email Verified!",
        description: "Your email has been successfully verified.",
      });
      
      // Redirect to home page after success
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } else {
      toast({
        title: "Invalid Token",
        description: "The verification token is invalid. Please double-check and try again.",
        variant: "destructive",
      });
    }
  };

  const handleManualVerification = (e: React.FormEvent) => {
    e.preventDefault();
    handleVerifyToken(token);
  };

  const handleResendVerification = async () => {
    const pendingEmail = localStorage.getItem('pendingEmail');
    
    if (!pendingEmail) {
      toast({
        title: "Error",
        description: "No pending verification found.",
        variant: "destructive",
      });
      return;
    }
    
    const userDataStr = localStorage.getItem(`user_${pendingEmail}`);
    if (!userDataStr) {
      toast({
        title: "Error",
        description: "User data not found.",
        variant: "destructive",
      });
      return;
    }
    
    const userData = JSON.parse(userDataStr);
    
    // Set cooldown
    setResendCooldown(60);
    
    try {
      // Generate new token
      const newToken = generateVerificationToken();
      setToken(newToken);
      
      // Send new verification email
      await sendVerificationEmail(
        pendingEmail,
        `${userData.firstName} ${userData.lastName}`,
        newToken
      );
      
      toast({
        title: "Verification Email Resent",
        description: "A new verification email has been sent to your inbox.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to resend verification email. Please try again later.",
        variant: "destructive",
      });
      console.error('Error resending verification:', error);
    }
  };

  // For demo/testing purposes
  const handleSimulateReceived = () => {
    const pendingEmail = localStorage.getItem('pendingEmail');
    if (!pendingEmail) return;
    
    const verificationDataStr = localStorage.getItem(`verification_token_${pendingEmail}`);
    if (!verificationDataStr) return;
    
    const verificationData = JSON.parse(verificationDataStr);
    setToken(verificationData.token);
    
    toast({
      title: "Demo Only",
      description: "Verification token retrieved for demo purposes.",
    });
  };

  // Verification UI
  if (verificationStep === 'sent') {
    return (
      <Card className="w-full max-w-md mx-auto animate-fade-in">
        <CardHeader>
          <div className="mx-auto bg-green-100 p-3 rounded-full mb-4">
            <Mail className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-center">Email Verification</CardTitle>
          <CardDescription className="text-center">
            We've sent a verification link to <strong>{formData.email || localStorage.getItem('pendingEmail')}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert className="bg-amber-50 border border-amber-200">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <AlertTitle>Important</AlertTitle>
            <AlertDescription>
              Please check your email and click the verification link. If you don't see it, check your spam folder.
            </AlertDescription>
          </Alert>
          
          <p className="text-center text-gray-600 mb-4">
            You can also enter your verification token below:
          </p>
          
          <form onSubmit={handleManualVerification} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="token">Verification Token</Label>
              <Input 
                id="token" 
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Enter your verification token"
                className="text-center tracking-wider"
              />
            </div>
            
            <Button 
              type="submit"
              className="w-full bg-mellek-primary hover:bg-mellek-secondary"
            >
              Verify Email
            </Button>
          </form>
          
          <div className="flex flex-col space-y-3 mt-6">
            <Button 
              onClick={handleResendVerification}
              variant="outline"
              className="w-full"
              disabled={resendCooldown > 0}
            >
              {resendCooldown > 0 ? `Resend Available in ${resendCooldown}s` : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" /> Resend Verification Email
                </>
              )}
            </Button>
            
            <Button 
              onClick={handleSimulateReceived}
              variant="link"
              className="w-full text-gray-500"
            >
              Demo: I didn't receive my verification email
            </Button>
          </div>
          
          <p className="text-center text-gray-600 text-sm">
            If you continue to face issues, please contact our support team for assistance.
          </p>
        </CardContent>
      </Card>
    );
  }
  
  if (verificationStep === 'success') {
    return (
      <Card className="w-full max-w-md mx-auto animate-fade-in">
        <CardHeader>
          <div className="mx-auto bg-green-100 p-3 rounded-full mb-4">
            <Check className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-center">Verification Successful!</CardTitle>
          <CardDescription className="text-center">
            Your email has been verified and your account is now active.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-gray-600">
            You'll be redirected to the home page in a moment.
          </p>
          <div className="w-full max-w-xs mx-auto">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full animate-progress"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Initial Registration Form
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Create an Account</CardTitle>
        <CardDescription className="text-center">
          Join Mellek to buy, sell, or get consultation on real estate
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="firstName" 
                  placeholder="John" 
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`pl-10 ${errors.firstName ? 'border-red-500' : ''}`}
                  required 
                />
              </div>
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  id="lastName" 
                  placeholder="Doe" 
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`pl-10 ${errors.lastName ? 'border-red-500' : ''}`}
                  required 
                />
              </div>
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="email" 
                type="email" 
                placeholder="john.doe@example.com" 
                value={formData.email}
                onChange={handleChange}
                className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                required 
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="phone" 
                type="tel" 
                placeholder="+1 (123) 456-7890" 
                value={formData.phone}
                onChange={handleChange}
                className={`pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                required 
              />
            </div>
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="password" 
                type={showPassword ? 'text' : 'password'} 
                value={formData.password}
                onChange={handleChange}
                className={`pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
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
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input 
                id="confirmPassword" 
                type={showConfirmPassword ? 'text' : 'password'} 
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`pl-10 pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                required 
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
            )}
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-mellek-primary hover:bg-mellek-secondary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-mellek-primary hover:underline">
              Sign in
            </a>
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default RegisterForm;
