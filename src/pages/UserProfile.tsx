import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { apiService, User, SupportRequest } from '@/services/api';
import { 
  User as UserIcon, 
  Mail, 
  Building, 
  Shield, 
  Edit, 
  Save, 
  X,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

const UserProfile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [originalData, setOriginalData] = useState<Partial<User>>({});
  
  // Support ticket form state
  const [showSupportForm, setShowSupportForm] = useState(false);
  const [supportFormData, setSupportFormData] = useState({
    subject: '',
    description: '',
    priority: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT',
    category: 'GENERAL' as 'TECHNICAL' | 'BILLING' | 'GENERAL' | 'PRODUCT'
  });
  const [supportLoading, setSupportLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        companyName: user.companyName,
        role: user.role,
        // Role-specific fields
        installerCertificationNumber: user.installerCertificationNumber,
        primaryServiceArea: user.primaryServiceArea,
        yearsOfExperience: user.yearsOfExperience,
        primaryDistributionRegion: user.primaryDistributionRegion,
        estimatedAnnualSalesVolume: user.estimatedAnnualSalesVolume,
        numberOfActiveClients: user.numberOfActiveClients,
        areaOfInterest: user.areaOfInterest,
        estimatedInvestmentCapital: user.estimatedInvestmentCapital,
        preferredContactMethod: user.preferredContactMethod,
      });
      setOriginalData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        companyName: user.companyName,
        role: user.role,
        installerCertificationNumber: user.installerCertificationNumber,
        primaryServiceArea: user.primaryServiceArea,
        yearsOfExperience: user.yearsOfExperience,
        primaryDistributionRegion: user.primaryDistributionRegion,
        estimatedAnnualSalesVolume: user.estimatedAnnualSalesVolume,
        numberOfActiveClients: user.numberOfActiveClients,
        areaOfInterest: user.areaOfInterest,
        estimatedInvestmentCapital: user.estimatedInvestmentCapital,
        preferredContactMethod: user.preferredContactMethod,
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      const updatedUser = await apiService.updateUser(user.id, formData);
      updateUser(updatedUser);
      setOriginalData(formData);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(originalData);
    setIsEditing(false);
  };

  // Support ticket form handlers
  const handleSupportInputChange = (field: string, value: string) => {
    setSupportFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) {
      toast.error('Please log in to submit a support request');
      return;
    }

    setSupportLoading(true);
    try {
      const supportData: Partial<SupportRequest> = {
        subject: supportFormData.subject,
        description: supportFormData.description,
        priority: supportFormData.priority,
        category: supportFormData.category,
        userId: user.id
      };

      await apiService.createSupportRequest(supportData);
      toast.success('Support request submitted successfully!');
      setShowSupportForm(false);
      setSupportFormData({
        subject: '',
        description: '',
        priority: 'MEDIUM',
        category: 'GENERAL'
      });
    } catch (error: any) {
      console.error('Failed to submit support request:', error);
      toast.error(error.message || 'Failed to submit support request');
    } finally {
      setSupportLoading(false);
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-500';
      case 'INSTALLER': return 'bg-blue-500';
      case 'DISTRIBUTOR': return 'bg-green-500';
      case 'FINANCIAL_CUSTOMER': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'Administrator';
      case 'INSTALLER': return 'Solar Installer';
      case 'DISTRIBUTOR': return 'Distributor';
      case 'FINANCIAL_CUSTOMER': return 'Financial Customer';
      default: return role;
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-horizop-gold mx-auto"></div>
              <p className="mt-4 text-horizop-navy">Loading profile...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-horizop-navy mb-2">User Profile</h1>
          <p className="text-horizop-navy/70">Manage your account information and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview Card */}
          <div className="lg:col-span-1">
            <Card className="bg-white/80 border-horizop-gold/20">
              <CardHeader className="text-center">
                <div className="mx-auto w-24 h-24 bg-horizop-gold/20 rounded-full flex items-center justify-center mb-4">
                  <UserIcon className="w-12 h-12 text-horizop-navy" />
                </div>
                <CardTitle className="text-2xl text-horizop-navy">
                  {user.firstName} {user.lastName}
                </CardTitle>
                <Badge className={getRoleBadgeColor(user.role)}>
                  {getRoleDisplayName(user.role)}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-horizop-gold" />
                  <span className="text-sm text-horizop-navy/70">{user.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Building className="w-4 h-4 text-horizop-gold" />
                  <span className="text-sm text-horizop-navy/70">{user.companyName}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">Email Verified</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Details Card */}
          <div className="lg:col-span-2">
            <Card className="bg-white/80 border-horizop-gold/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-horizop-navy">Profile Information</CardTitle>
                  {!isEditing ? (
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="outline"
                      className="border-horizop-gold text-horizop-gold hover:bg-horizop-gold hover:text-horizop-navy"
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button
                        onClick={handleCancel}
                        variant="outline"
                        disabled={loading}
                      >
                        <X className="mr-2 h-4 w-4" />
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSave}
                        disabled={loading}
                        className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
                      >
                        <Save className="mr-2 h-4 w-4" />
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div>
                  <h3 className="text-lg font-semibold text-horizop-navy mb-4">Basic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      {isEditing ? (
                        <Input
                          id="firstName"
                          value={formData.firstName || ''}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className="border-horizop-gold/40 focus:border-horizop-gold"
                        />
                      ) : (
                        <p className="text-horizop-navy mt-1">{user.firstName}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      {isEditing ? (
                        <Input
                          id="lastName"
                          value={formData.lastName || ''}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className="border-horizop-gold/40 focus:border-horizop-gold"
                        />
                      ) : (
                        <p className="text-horizop-navy mt-1">{user.lastName}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      {isEditing ? (
                        <Input
                          id="email"
                          type="email"
                          value={formData.email || ''}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="border-horizop-gold/40 focus:border-horizop-gold"
                        />
                      ) : (
                        <p className="text-horizop-navy mt-1">{user.email}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="companyName">Company</Label>
                      {isEditing ? (
                        <Input
                          id="companyName"
                          value={formData.companyName || ''}
                          onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                          className="border-horizop-gold/40 focus:border-horizop-gold"
                        />
                      ) : (
                        <p className="text-horizop-navy mt-1">{user.companyName}</p>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Role-Specific Information */}
                {user.role === 'INSTALLER' && (
                  <div>
                    <h3 className="text-lg font-semibold text-horizop-navy mb-4">Installer Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="certification">Certification Number</Label>
                        {isEditing ? (
                          <Input
                            id="certification"
                            value={formData.installerCertificationNumber || ''}
                            onChange={(e) => setFormData({...formData, installerCertificationNumber: e.target.value})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.installerCertificationNumber || 'Not specified'}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="serviceArea">Primary Service Area</Label>
                        {isEditing ? (
                          <Input
                            id="serviceArea"
                            value={formData.primaryServiceArea || ''}
                            onChange={(e) => setFormData({...formData, primaryServiceArea: e.target.value})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.primaryServiceArea || 'Not specified'}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="experience">Years of Experience</Label>
                        {isEditing ? (
                          <Input
                            id="experience"
                            type="number"
                            value={formData.yearsOfExperience || ''}
                            onChange={(e) => setFormData({...formData, yearsOfExperience: parseInt(e.target.value) || undefined})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.yearsOfExperience || 'Not specified'} years</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {user.role === 'DISTRIBUTOR' && (
                  <div>
                    <h3 className="text-lg font-semibold text-horizop-navy mb-4">Distributor Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="region">Primary Distribution Region</Label>
                        {isEditing ? (
                          <Input
                            id="region"
                            value={formData.primaryDistributionRegion || ''}
                            onChange={(e) => setFormData({...formData, primaryDistributionRegion: e.target.value})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.primaryDistributionRegion || 'Not specified'}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="salesVolume">Estimated Annual Sales Volume</Label>
                        {isEditing ? (
                          <Input
                            id="salesVolume"
                            value={formData.estimatedAnnualSalesVolume || ''}
                            onChange={(e) => setFormData({...formData, estimatedAnnualSalesVolume: e.target.value})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.estimatedAnnualSalesVolume || 'Not specified'}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="clients">Number of Active Clients</Label>
                        {isEditing ? (
                          <Input
                            id="clients"
                            type="number"
                            value={formData.numberOfActiveClients || ''}
                            onChange={(e) => setFormData({...formData, numberOfActiveClients: parseInt(e.target.value) || undefined})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.numberOfActiveClients || 'Not specified'}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {user.role === 'FINANCIAL_CUSTOMER' && (
                  <div>
                    <h3 className="text-lg font-semibold text-horizop-navy mb-4">Investment Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="interest">Area of Interest</Label>
                        {isEditing ? (
                          <Textarea
                            id="interest"
                            value={formData.areaOfInterest || ''}
                            onChange={(e) => setFormData({...formData, areaOfInterest: e.target.value})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.areaOfInterest || 'Not specified'}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="capital">Estimated Investment Capital</Label>
                        {isEditing ? (
                          <Input
                            id="capital"
                            value={formData.estimatedInvestmentCapital || ''}
                            onChange={(e) => setFormData({...formData, estimatedInvestmentCapital: e.target.value})}
                            className="border-horizop-gold/40 focus:border-horizop-gold"
                          />
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.estimatedInvestmentCapital || 'Not specified'}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="contactMethod">Preferred Contact Method</Label>
                        {isEditing ? (
                          <Select 
                            value={formData.preferredContactMethod || ''} 
                            onValueChange={(value) => setFormData({...formData, preferredContactMethod: value})}
                          >
                            <SelectTrigger className="border-horizop-gold/40 focus:border-horizop-gold">
                              <SelectValue placeholder="Select contact method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="EMAIL">Email</SelectItem>
                              <SelectItem value="PHONE">Phone</SelectItem>
                              <SelectItem value="VIDEO_CALL">Video Call</SelectItem>
                              <SelectItem value="IN_PERSON">In Person</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="text-horizop-navy mt-1">{user.preferredContactMethod || 'Not specified'}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Support Ticket Section */}
            <Card className="bg-white/80 border-horizop-gold/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-6 w-6 text-horizop-gold" />
                  <span>Support & Help</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-horizop-navy/70">
                    Need help with your account, products, or services? Submit a support ticket and we'll get back to you as soon as possible.
                  </p>
                  
                  <Button 
                    onClick={() => setShowSupportForm(true)}
                    className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Submit Support Ticket
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Support Ticket Form Modal */}
      {showSupportForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-horizop-navy">Submit Support Ticket</h2>
                <Button
                  variant="outline"
                  onClick={() => setShowSupportForm(false)}
                  className="text-horizop-navy"
                >
                  ✕
                </Button>
              </div>

              <form onSubmit={handleSupportSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    value={supportFormData.subject}
                    onChange={(e) => handleSupportInputChange('subject', e.target.value)}
                    required
                    placeholder="Brief description of your issue"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={supportFormData.description}
                    onChange={(e) => handleSupportInputChange('description', e.target.value)}
                    required
                    placeholder="Please provide detailed information about your issue..."
                    rows={6}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="priority">Priority *</Label>
                    <Select 
                      value={supportFormData.priority} 
                      onValueChange={(value) => handleSupportInputChange('priority', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="MEDIUM">Medium</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                        <SelectItem value="URGENT">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select 
                      value={supportFormData.category} 
                      onValueChange={(value) => handleSupportInputChange('category', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TECHNICAL">Technical</SelectItem>
                        <SelectItem value="BILLING">Billing</SelectItem>
                        <SelectItem value="GENERAL">General</SelectItem>
                        <SelectItem value="PRODUCT">Product</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowSupportForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={supportLoading}
                    className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
                  >
                    {supportLoading ? 'Submitting...' : 'Submit Ticket'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile; 