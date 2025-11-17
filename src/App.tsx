import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from '@/components/ui/toaster';

import Index from './pages/Index';
import BuySell from './pages/BuySell';
import Consultation from './pages/Consultation';
import Administrative from './pages/Administrative';
import Register from './pages/Register';
import Login from './pages/Login';
import ListProperty from './pages/ListProperty';
import PropertyDetails from './pages/PropertyDetails';
import Account from './pages/Account';
import EditProfile from './pages/EditProfile';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/buy-sell" element={<BuySell />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/administrative" element={<Administrative />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/list-property" element={<ListProperty />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/account" element={<Account />} />
            <Route path="/edit-profile" element={<EditProfile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
