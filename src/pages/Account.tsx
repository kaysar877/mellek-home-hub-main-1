
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, Home, LogOut, Edit } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const Account = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const { toast } = useToast();
  
  useEffect(() => {
    const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const storedEmail = localStorage.getItem('userEmail') || '';
    const storedName = localStorage.getItem('userName') || '';
    const storedPhone = localStorage.getItem('userPhone') || '';
    
    setIsLoggedIn(userLoggedIn);
    setUserEmail(storedEmail);
    setUserName(storedName);
    setUserPhone(storedPhone);
    
    if (!userLoggedIn) {
      navigate('/login');
    }
  }, [navigate]);
  
  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userPhone');
    
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    
    setIsLoggedIn(false);
    navigate('/');
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  if (!isLoggedIn) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-mellek-dark mb-6 animate-fade-in">My Account</h1>
            
            <div className="grid gap-6 md:grid-cols-1 animate-slide-up">
              <Card className="hover-lift transition-all duration-500">
                <CardHeader className="pb-3 flex flex-row items-center justify-between">
                  <CardTitle>Profile Information</CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="hover-scale"
                    onClick={handleEditProfile}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-mellek-primary mr-3" />
                      <span className="font-medium">{userName}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-mellek-primary mr-3" />
                      <span>{userEmail}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-mellek-primary mr-3" />
                      <span>{userPhone || "No phone number added"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="hover-lift transition-all duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Home className="h-5 w-5 text-mellek-primary mr-2" />
                      My Properties
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <p className="text-gray-600 mb-4">Manage your property listings</p>
                    <Button 
                      onClick={() => navigate('/list-property')}
                      className="w-full bg-mellek-primary hover:bg-mellek-secondary hover-scale"
                    >
                      List a New Property
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="hover-lift transition-all duration-500">
                  <CardHeader>
                    <CardTitle className="text-red-600 flex items-center">
                      <LogOut className="h-5 w-5 mr-2" />
                      Account Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <p className="text-gray-600 mb-4">Manage your account settings</p>
                    <Button 
                      variant="destructive" 
                      className="w-full hover-scale"
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Account;
