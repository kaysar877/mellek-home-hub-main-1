import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X, User, LogIn, LogOut, Home } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  useEffect(() => {
    const checkLoginStatus = () => {
      const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
      const storedName = localStorage.getItem('userName') || '';
      setIsLoggedIn(userLoggedIn);
      setUserName(storedName);
    };
    checkLoginStatus();
    window.addEventListener('storage', checkLoginStatus);
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);
  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userPhone');
    setIsLoggedIn(false);
    setIsMenuOpen(false);
    toast({
      title: "Logged out",
      description: "You have been successfully logged out."
    });
    navigate('/');
  };
  return <nav className="bg-white shadow-sm z-50 sticky top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center" aria-label="Mellek Home">
              <img alt="Mellek Logo" src="/mellek-logo.png" className="h-20 w-auto mr-2 object-contain"/>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link to="/buy-sell" className="border-transparent text-gray-700 hover:text-mellek-primary px-1 pt-1 font-medium hover:scale-105 transition-all duration-300">
                Buy/Sell
              </Link>
              <Link to="/consultation" className="border-transparent text-gray-700 hover:text-mellek-primary px-1 pt-1 font-medium hover:scale-105 transition-all duration-300">
                Consultation
              </Link>
              <Link to="/administrative" className="border-transparent text-gray-700 hover:text-mellek-primary px-1 pt-1 font-medium hover:scale-105 transition-all duration-300">
                Administrative
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
            {isLoggedIn ? <>
                <Button variant="outline" className="flex items-center gap-2 hover-scale" onClick={() => navigate('/account')}>
                  <User className="h-4 w-4" />
                  {userName || 'My Account'}
                </Button>
                <Button className="flex items-center gap-2 bg-mellek-primary hover:bg-mellek-secondary hover-scale" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </> : <>
                <Button variant="outline" className="flex items-center gap-2 hover-scale" onClick={() => navigate('/login')}>
                  <LogIn className="h-4 w-4" />
                  Sign In
                </Button>
                <Button className="flex items-center gap-2 bg-mellek-primary hover:bg-mellek-secondary hover-scale" onClick={() => navigate('/register')}>
                  <User className="h-4 w-4" />
                  Register
                </Button>
              </>}
          </div>
          <div className="flex items-center sm:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-mellek-primary hover:bg-gray-100 transition-all duration-300">
              {isMenuOpen ? <X className="block h-6 w-6 animate-fade-in" aria-hidden="true" /> : <Menu className="block h-6 w-6 animate-fade-in" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && <div className="sm:hidden animate-slide-in-right">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/buy-sell" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-mellek-primary" onClick={() => setIsMenuOpen(false)}>
              Buy/Sell
            </Link>
            <Link to="/consultation" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-mellek-primary" onClick={() => setIsMenuOpen(false)}>
              Consultation
            </Link>
            <Link to="/administrative" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-mellek-primary" onClick={() => setIsMenuOpen(false)}>
              Administrative
            </Link>
            <div className="flex flex-col gap-2 p-3">
              {isLoggedIn ? <>
                  <Button variant="outline" className="flex items-center justify-center gap-2 w-full" onClick={() => {
              setIsMenuOpen(false);
              navigate('/account');
            }}>
                    <User className="h-4 w-4" />
                    {userName || 'My Account'}
                  </Button>
                  <Button className="flex items-center justify-center gap-2 w-full bg-mellek-primary hover:bg-mellek-secondary" onClick={() => {
              handleLogout();
            }}>
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </> : <>
                  <Button variant="outline" className="flex items-center justify-center gap-2 w-full" onClick={() => {
              setIsMenuOpen(false);
              navigate('/login');
            }}>
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </Button>
                  <Button className="flex items-center justify-center gap-2 w-full bg-mellek-primary hover:bg-mellek-secondary" onClick={() => {
              setIsMenuOpen(false);
              navigate('/register');
            }}>
                    <User className="h-4 w-4" />
                    Register
                  </Button>
                </>}
            </div>
          </div>
        </div>}
    </nav>;
};
export default Navbar;