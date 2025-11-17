
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LoginForm from '@/components/LoginForm';

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center bg-gray-50 py-12">
        <div className="container px-4">
          <div className="max-w-md mx-auto mb-8 text-center animate-slide-up">
            <h1 className="text-3xl font-bold text-mellek-dark mb-2 font-heading">
              Welcome Back
            </h1>
            <p className="text-gray-600">
              Sign in to access your Mellek account
            </p>
          </div>
          
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <LoginForm />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Login;
