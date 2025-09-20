import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { apiService, Partner } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { 
  Building, 
  Users, 
  FileText, 
  MessageSquare, 
  HelpCircle, 
  Calendar,
  MapPin,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Award,
  Shield,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PartnerPortal: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [partner, setPartner] = useState<Partner | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    totalCustomers: 0,
    averageRating: 0,
    recentActivity: [] as string[]
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const checkPartnerStatus = async () => {
      try {
        const response = await apiService.checkPartnerStatus(user.id!);
        if (!response.isPartner) {
          toast.error('Access denied. You must be an approved partner to access this portal.');
          navigate('/partner-program');
          return;
        }
        setPartner(response.partner);
        loadPartnerStats();
      } catch (error) {
        console.error('Failed to check partner status:', error);
        toast.error('Failed to verify partner status');
        navigate('/partner-program');
      } finally {
        setLoading(false);
      }
    };

    checkPartnerStatus();
  }, [user, navigate]);

  const loadPartnerStats = async () => {
    try {
      // Mock partner statistics
      setStats({
        totalOrders: 45,
        totalRevenue: 12500.00,
        pendingOrders: 3,
        totalCustomers: 28,
        averageRating: 4.8,
        recentActivity: [
          'New order #1234 received',
          'Customer feedback submitted',
          'Installation completed for #1230',
          'Payment received for #1228'
        ]
      });
    } catch (error) {
      console.error('Failed to load partner stats:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-horizop-gold mx-auto"></div>
              <p className="mt-4 text-horizop-navy">Loading partner portal...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!partner) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-horizop-navy mb-2">Partner Portal</h1>
          <p className="text-horizop-navy/70">Welcome back, {partner.companyName}</p>
        </div>

        {/* Partner Info Card */}
        <Card className="bg-white/80 border-horizop-gold/20 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="h-6 w-6 text-horizop-gold" />
              <span>Partner Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-horizop-navy mb-2">Company Details</h3>
                <div className="space-y-2">
                  <p><strong>Company:</strong> {partner.companyName}</p>
                  <p><strong>Business Type:</strong> 
                    <Badge className="ml-2 bg-blue-500">{partner.businessType}</Badge>
                  </p>
                  <p><strong>Contact:</strong> {partner.contactPerson}</p>
                  <p><strong>Email:</strong> {partner.email}</p>
                  <p><strong>Phone:</strong> {partner.phoneNumber}</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-horizop-navy mb-2">Address</h3>
                <div className="space-y-2">
                  <p>{partner.address}</p>
                  <p>{partner.city}, {partner.state} {partner.zipCode}</p>
                  <p>{partner.country}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 border-horizop-gold/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <FileText className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-sm font-medium text-horizop-navy/70">Total Orders</p>
                  <p className="text-2xl font-bold text-horizop-navy">{stats.totalOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 border-horizop-gold/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-horizop-navy/70">Total Revenue</p>
                  <p className="text-2xl font-bold text-horizop-navy">${stats.totalRevenue.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 border-horizop-gold/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-8 w-8 text-yellow-500" />
                <div>
                  <p className="text-sm font-medium text-horizop-navy/70">Pending Orders</p>
                  <p className="text-2xl font-bold text-horizop-navy">{stats.pendingOrders}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 border-horizop-gold/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="text-sm font-medium text-horizop-navy/70">Total Customers</p>
                  <p className="text-2xl font-bold text-horizop-navy">{stats.totalCustomers}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Rating and Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white/80 border-horizop-gold/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-6 w-6 text-yellow-500" />
                <span>Performance Rating</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-horizop-navy">{stats.averageRating}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${i < Math.floor(stats.averageRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-horizop-navy/70 mt-2">Based on {stats.totalCustomers} customer reviews</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 border-horizop-gold/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-6 w-6 text-horizop-gold" />
                <span>Partner Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <Badge className="bg-green-500">APPROVED</Badge>
              </div>
              <p className="text-sm text-horizop-navy/70 mt-2">Your partner application has been approved</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-white/80 border-horizop-gold/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-6 w-6 text-horizop-gold" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-horizop-gold rounded-full"></div>
                  <span className="text-sm text-horizop-navy">{activity}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-horizop-navy mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold">
              <FileText className="mr-2 h-4 w-4" />
              View Orders
            </Button>
            <Button className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold">
              <MessageSquare className="mr-2 h-4 w-4" />
              Support Tickets
            </Button>
            <Button className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold">
              <Users className="mr-2 h-4 w-4" />
              Customer Management
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerPortal; 