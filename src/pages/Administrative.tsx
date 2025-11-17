
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { FileCheck, Upload, AlertCircle, Shield, CheckSquare } from 'lucide-react';

const Administrative = () => {
  const { toast } = useToast();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle the document verification request logic here
    toast({
      title: "Verification request submitted!",
      description: "We will review your documents and get back to you soon.",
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
              Administrative Document Verification
            </h1>
            <p className="text-xl max-w-2xl mx-auto">
              Ensure your property papers are legally valid and properly verified
            </p>
          </div>
        </div>
        
        {/* Document verification info */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-mellek-dark mb-6 font-heading">
                Why Verify Your Documents?
              </h2>
              <p className="text-gray-600 mb-6">
                Proper verification of real estate documents is crucial to protect your investment and
                avoid legal complications. Our verification service ensures:
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckSquare className="text-mellek-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Legal Compliance</h3>
                    <p className="text-gray-600">Verification that all documents meet current legal requirements and regulations.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckSquare className="text-mellek-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Fraud Prevention</h3>
                    <p className="text-gray-600">Protection against property fraud and unauthorized title transfers.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckSquare className="text-mellek-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Clear Ownership</h3>
                    <p className="text-gray-600">Confirmation of clear title and ownership status without encumbrances.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckSquare className="text-mellek-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Future Transaction Ease</h3>
                    <p className="text-gray-600">Smoother transactions when you decide to sell or transfer the property.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg">
                    <FileCheck className="text-mellek-primary mr-2" size={20} />
                    Title Verification
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Verify property title deeds and ownership records.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg">
                    <Shield className="text-mellek-primary mr-2" size={20} />
                    Legal Compliance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Ensure all documents comply with current regulations.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg">
                    <AlertCircle className="text-mellek-primary mr-2" size={20} />
                    Encumbrance Check
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Check for liens, mortgages, or other claims on the property.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center text-lg">
                    <Upload className="text-mellek-primary mr-2" size={20} />
                    Digital Records
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Secure digital copies of verified documents for future use.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Document verification request form */}
          <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-mellek-dark mb-2 text-center">
              Document Verification Request
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Fill out the form below to request verification of your property documents
            </p>
            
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
                  <Label htmlFor="document-type">Document Type</Label>
                  <Select>
                    <SelectTrigger id="document-type">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="title-deed">Title Deed</SelectItem>
                      <SelectItem value="sale-agreement">Sale Agreement</SelectItem>
                      <SelectItem value="mortgage">Mortgage Document</SelectItem>
                      <SelectItem value="tax-records">Tax Records</SelectItem>
                      <SelectItem value="building-permit">Building Permit</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="property-address">Property Address</Label>
                <Textarea 
                  id="property-address" 
                  placeholder="Enter the complete address of the property"
                  rows={2}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="document-description">Document Description</Label>
                <Textarea 
                  id="document-description" 
                  placeholder="Please describe the documents you need to verify"
                  rows={3}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label>Upload Documents (Optional)</Label>
                <div className="border-2 border-dashed border-gray-200 rounded-md p-6 text-center">
                  <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">
                    Drag and drop your documents here, or click to browse
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Supported formats: PDF, JPG, PNG (Max 10MB per file)
                  </p>
                  <Button type="button" variant="outline" size="sm" className="mt-3">
                    Browse Files
                  </Button>
                </div>
              </div>
              
              <Button type="submit" className="w-full bg-mellek-primary hover:bg-mellek-secondary">
                Submit Verification Request
              </Button>
              
              <p className="text-xs text-gray-500 text-center">
                By submitting this form, you consent to our processing of your information for 
                verification purposes in accordance with our privacy policy.
              </p>
            </form>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Administrative;
