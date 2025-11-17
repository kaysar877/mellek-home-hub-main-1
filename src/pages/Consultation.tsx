
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { MessageSquare, Calendar, Users, Clock, CheckCircle } from 'lucide-react';

const Consultation = () => {
  const { toast } = useToast();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle the consultation request logic here
    toast({
      title: "Consultation requested!",
      description: "Your consultation request has been submitted successfully.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Header section */}
        <div className="bg-mellek-primary text-white py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              Expert Real Estate Consultation
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Get professional advice on any property-related matters from our experts
            </p>
          </div>
        </div>
        
        {/* Consultation services */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-mellek-dark font-heading">
                How Our Consultation Works
              </h2>
              <p className="text-gray-600">
                Whether you're a buyer, seller, or investor, our expert consultants can provide valuable insights
                and guidance to help you make informed decisions about your real estate journey.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-mellek-accent mt-1" />
                  <div>
                    <h3 className="font-semibold text-mellek-dark">Professional Market Analysis</h3>
                    <p className="text-gray-600">Get insights on market trends and property values in your area of interest.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-mellek-accent mt-1" />
                  <div>
                    <h3 className="font-semibold text-mellek-dark">Investment Guidance</h3>
                    <p className="text-gray-600">Expert advice on potential returns, risks, and timing for property investments.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-mellek-accent mt-1" />
                  <div>
                    <h3 className="font-semibold text-mellek-dark">Buying & Selling Strategy</h3>
                    <p className="text-gray-600">Personalized strategies to maximize value whether you're buying or selling.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-mellek-accent mt-1" />
                  <div>
                    <h3 className="font-semibold text-mellek-dark">Legal & Financial Advice</h3>
                    <p className="text-gray-600">Guidance on legal requirements, financing options, and tax implications.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-white">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MessageSquare className="text-mellek-primary" size={20} />
                    Online Chat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    Quick answers to your questions via our chat platform.
                  </p>
                  <Button variant="outline" className="w-full">
                    Start Chat
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Calendar className="text-mellek-primary" size={20} />
                    Scheduled Call
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    Book a call with one of our experts at your convenience.
                  </p>
                  <Button variant="outline" className="w-full">
                    Schedule
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="text-mellek-primary" size={20} />
                    In-Person Meeting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    Meet our consultants at our office or your property.
                  </p>
                  <Button variant="outline" className="w-full">
                    Request
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Clock className="text-mellek-primary" size={20} />
                    Ongoing Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    Regular check-ins throughout your real estate journey.
                  </p>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Consultation request form */}
          <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-mellek-dark mb-6 text-center">
              Request a Consultation
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john.doe@example.com" required />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1 (123) 456-7890" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="consultation-type">Consultation Type</Label>
                  <Select>
                    <SelectTrigger id="consultation-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buying">Buying Advice</SelectItem>
                      <SelectItem value="selling">Selling Strategy</SelectItem>
                      <SelectItem value="investment">Investment Analysis</SelectItem>
                      <SelectItem value="legal">Legal & Documentation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Your Questions or Concerns</Label>
                <Textarea 
                  id="message" 
                  placeholder="Please provide details about what you need help with..."
                  rows={4}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="preferred-time">Preferred Contact Time</Label>
                <Select>
                  <SelectTrigger id="preferred-time">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning (9AM - 12PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                    <SelectItem value="evening">Evening (5PM - 8PM)</SelectItem>
                    <SelectItem value="any">Any time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button type="submit" className="w-full bg-mellek-primary hover:bg-mellek-secondary">
                Submit Request
              </Button>
            </form>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Consultation;
