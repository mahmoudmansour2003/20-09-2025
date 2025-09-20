import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { apiService, Partner } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { 
  Building, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  FileText,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const PartnerApplication: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [existingApplication, setExistingApplication] = useState<Partner | null>(null);

  const [formData, setFormData] = useState({
    companyName: '',
    businessType: '' as 'INSTALLER' | 'DISTRIBUTOR' | 'FINANCIAL_CUSTOMER' | '',
    contactPerson: '',
    email: '',
    phoneNumber: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    businessDescription: '',
    experience: '',
    certifications: '',
    references: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Check if user already has a partner application
    const checkExistingApplication = async () => {
      try {
        const partner = await apiService.getPartnerByUserId(user.id!);
        if (partner) {
          setExistingApplication(partner);
          toast.info('You already have a partner application. You can view its status in your profile.');
        }
      } catch (error) {
        // No existing application found
      }
    };

    checkExistingApplication();
  }, [user, navigate]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const partnerData: Partner = {
        user: user!,
        status: 'PENDING',
        businessType: formData.businessType as 'INSTALLER' | 'DISTRIBUTOR' | 'FINANCIAL_CUSTOMER',
        companyName: formData.companyName,
        contactPerson: formData.contactPerson,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        country: formData.country,
        businessDescription: formData.businessDescription,
        experience: formData.experience,
        certifications: formData.certifications,
        references: formData.references
      };

      const response = await apiService.submitPartnerApplication(partnerData);
      toast.success(response.message);
      navigate('/partner-program');
    } catch (error: any) {
      console.error('Failed to submit partner application:', error);
      toast.error(error.message || 'Failed to submit partner application');
    } finally {
      setLoading(false);
    }
  };

  if (existingApplication) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
        <div className="container mx-auto px-4 py-8">
          <Card className="max-w-2xl mx-auto bg-white/80 border-horizop-gold/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span>Partner Application Already Submitted</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-horizop-navy">
                  You have already submitted a partner application for <strong>{existingApplication.companyName}</strong>.
                </p>
                <div className="flex items-center space-x-2">
                  <Badge className={existingApplication.status === 'APPROVED' ? 'bg-green-500' : 
                                   existingApplication.status === 'REJECTED' ? 'bg-red-500' : 'bg-yellow-500'}>
                    {existingApplication.status}
                  </Badge>
                  <span className="text-sm text-horizop-navy/70">
                    Status: {existingApplication.status}
                  </span>
                </div>
                {existingApplication.adminNotes && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-horizop-navy mb-2">Admin Notes:</h4>
                    <p className="text-sm text-horizop-navy/70">{existingApplication.adminNotes}</p>
                  </div>
                )}
                <div className="flex space-x-4">
                  <Button onClick={() => navigate('/profile')}>
                    View in Profile
                  </Button>
                  <Button variant="outline" onClick={() => navigate('/partner-program')}>
                    Back to Partner Program
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-horizop-navy mb-2">Partner Application</h1>
            <p className="text-horizop-navy/70">
              Join our partner network and help accelerate the transition to sustainable energy
            </p>
          </div>

          <Card className="bg-white/80 border-horizop-gold/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-6 w-6 text-horizop-gold" />
                <span>Application Form</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-horizop-navy">Company Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange('companyName', e.target.value)}
                        required
                        placeholder="Enter your company name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select value={formData.businessType} onValueChange={(value) => handleInputChange('businessType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="INSTALLER">Installer</SelectItem>
                          <SelectItem value="DISTRIBUTOR">Distributor</SelectItem>
                          <SelectItem value="FINANCIAL_CUSTOMER">Financial Customer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contactPerson">Contact Person *</Label>
                      <Input
                        id="contactPerson"
                        value={formData.contactPerson}
                        onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                        required
                        placeholder="Full name of primary contact"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        placeholder="contact@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input
                      id="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                      required
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-horizop-navy">Address Information</h3>
                  
                  <div>
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      required
                      placeholder="123 Main Street"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        required
                        placeholder="City"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="state">State/Province *</Label>
                      <Input
                        id="state"
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        required
                        placeholder="State"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="zipCode">ZIP/Postal Code *</Label>
                      <Input
                        id="zipCode"
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        required
                        placeholder="12345"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="country">Country *</Label>
                    <Input
                      id="country"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      required
                      placeholder="United States"
                    />
                  </div>
                </div>

                {/* Business Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-horizop-navy">Business Details</h3>
                  
                  <div>
                    <Label htmlFor="businessDescription">Business Description *</Label>
                    <Textarea
                      id="businessDescription"
                      value={formData.businessDescription}
                      onChange={(e) => handleInputChange('businessDescription', e.target.value)}
                      required
                      placeholder="Describe your business, services, and target market..."
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="experience">Relevant Experience *</Label>
                    <Textarea
                      id="experience"
                      value={formData.experience}
                      onChange={(e) => handleInputChange('experience', e.target.value)}
                      required
                      placeholder="Describe your experience in the energy or EV charging industry..."
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="certifications">Certifications & Licenses</Label>
                    <Textarea
                      id="certifications"
                      value={formData.certifications}
                      onChange={(e) => handleInputChange('certifications', e.target.value)}
                      placeholder="List any relevant certifications, licenses, or qualifications..."
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="references">References</Label>
                    <Textarea
                      id="references"
                      value={formData.references}
                      onChange={(e) => handleInputChange('references', e.target.value)}
                      placeholder="Provide references from previous clients or partners..."
                      rows={3}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/partner-program')}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
                  >
                    {loading ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PartnerApplication; 