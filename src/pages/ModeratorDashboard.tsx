import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { apiService, Comment, SupportRequest, Partner } from '@/services/api';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { 
  Shield, 
  MessageSquare, 
  HelpCircle, 
  Building, 
  Eye, 
  Edit, 
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type TabType = 'dashboard' | 'comments' | 'support' | 'partners';

const ModeratorDashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pendingComments: 0,
    totalComments: 0,
    openSupportRequests: 0,
    totalSupportRequests: 0,
    pendingPartners: 0,
    totalPartners: 0,
    recentActivity: [] as string[]
  });
  const [comments, setComments] = useState<Comment[]>([]);
  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>([]);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'MODERATOR' && user.role !== 'ADMIN') {
      toast.error('Access denied. Moderator privileges required.');
      navigate('/');
      return;
    }

    loadData();
  }, [user, navigate]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load dashboard stats
      const dashboardStats = await apiService.getModeratorDashboardStats();
      setStats(dashboardStats);

      // Load comments
      const commentsData = await apiService.getModeratorComments();
      setComments(commentsData);

      // Load support requests
      const supportData = await apiService.getModeratorSupportRequests();
      setSupportRequests(supportData);

      // Load partners
      const partnersData = await apiService.getModeratorPartners();
      setPartners(partnersData);

    } catch (error) {
      console.error('Failed to load moderator data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleViewItem = (item: any) => {
    setSelectedItem(item);
    setIsViewDialogOpen(true);
  };

  const handleCommentStatusUpdate = async (id: number, status: string) => {
    try {
      await apiService.updateModeratorCommentStatus(id, status);
      toast.success('Comment status updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update comment status:', error);
      toast.error('Failed to update comment status');
    }
  };

  const handleDeleteComment = async (id: number) => {
    try {
      await apiService.deleteModeratorComment(id);
      toast.success('Comment deleted successfully');
      loadData();
    } catch (error) {
      console.error('Failed to delete comment:', error);
      toast.error('Failed to delete comment');
    }
  };

  const handleSupportRequestUpdate = async (id: number, updates: Partial<SupportRequest>) => {
    try {
      await apiService.updateModeratorSupportRequest(id, updates);
      toast.success('Support request updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update support request:', error);
      toast.error('Failed to update support request');
    }
  };

  const handlePartnerStatusUpdate = async (id: number, status: string, adminNotes: string) => {
    try {
      await apiService.updateModeratorPartnerStatus(id, status, adminNotes, user.id!);
      toast.success('Partner status updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update partner status:', error);
      toast.error('Failed to update partner status');
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500';
      case 'APPROVED': return 'bg-green-500';
      case 'REJECTED': return 'bg-red-500';
      case 'OPEN': return 'bg-yellow-500';
      case 'IN_PROGRESS': return 'bg-blue-500';
      case 'RESOLVED': return 'bg-green-500';
      case 'CLOSED': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Pending Comments</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.pendingComments}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <HelpCircle className="h-8 w-8 text-orange-500" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Open Support</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.openSupportRequests}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Pending Partners</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.pendingPartners}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Total Activity</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.totalComments + stats.totalSupportRequests + stats.totalPartners}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-white/80 border-horizop-gold/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-6 w-6 text-horizop-gold" />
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
    </div>
  );

  const renderCommentsTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MessageSquare className="h-6 w-6 text-horizop-gold" />
          <span>Comment Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Content</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {comments.map((comment) => (
              <TableRow key={comment.id}>
                <TableCell className="font-medium">
                  {comment.user?.firstName} {comment.user?.lastName}
                </TableCell>
                <TableCell className="max-w-xs truncate">{comment.content}</TableCell>
                <TableCell>
                  <Select 
                    value={comment.status} 
                    onValueChange={(value) => handleCommentStatusUpdate(comment.id!, value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="APPROVED">Approved</SelectItem>
                      <SelectItem value="REJECTED">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>{new Date(comment.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(comment)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteComment(comment.id!)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderSupportRequestsTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <HelpCircle className="h-6 w-6 text-horizop-gold" />
          <span>Support Request Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {supportRequests.map((request) => (
              <TableRow key={request.id}>
                <TableCell className="font-medium">
                  {request.user?.firstName} {request.user?.lastName}
                </TableCell>
                <TableCell className="max-w-xs truncate">{request.subject}</TableCell>
                <TableCell>
                  <Select 
                    value={request.priority} 
                    onValueChange={(value) => handleSupportRequestUpdate(request.id!, { priority: value })}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LOW">Low</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="URGENT">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Select 
                    value={request.status} 
                    onValueChange={(value) => handleSupportRequestUpdate(request.id!, { status: value })}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="OPEN">Open</SelectItem>
                      <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                      <SelectItem value="RESOLVED">Resolved</SelectItem>
                      <SelectItem value="CLOSED">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Select 
                    value={request.category} 
                    onValueChange={(value) => handleSupportRequestUpdate(request.id!, { category: value })}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TECHNICAL">Technical</SelectItem>
                      <SelectItem value="BILLING">Billing</SelectItem>
                      <SelectItem value="GENERAL">General</SelectItem>
                      <SelectItem value="PRODUCT">Product</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>{new Date(request.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(request)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderPartnersTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Building className="h-6 w-6 text-horizop-gold" />
          <span>Partner Application Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Business Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {partners.map((partner) => (
              <TableRow key={partner.id}>
                <TableCell className="font-medium">{partner.companyName}</TableCell>
                <TableCell>{partner.contactPerson}</TableCell>
                <TableCell>
                  <Badge className="bg-blue-500">{partner.businessType}</Badge>
                </TableCell>
                <TableCell>
                  <Select 
                    value={partner.status} 
                    onValueChange={(value) => handlePartnerStatusUpdate(partner.id!, value, '')}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="APPROVED">Approved</SelectItem>
                      <SelectItem value="REJECTED">Rejected</SelectItem>
                      <SelectItem value="SUSPENDED">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>{new Date(partner.createdAt!).toLocaleDateString()}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(partner)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-horizop-ivory to-horizop-gold/10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-horizop-gold mx-auto"></div>
              <p className="mt-4 text-horizop-navy">Loading moderator dashboard...</p>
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
          <h1 className="text-4xl font-bold text-horizop-navy mb-2">Moderator Dashboard</h1>
          <p className="text-horizop-navy/70">Manage comments, support tickets, and partner applications</p>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabType)} className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="comments">Comments</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
            <TabsTrigger value="partners">Partners</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {renderDashboard()}
          </TabsContent>

          <TabsContent value="comments" className="space-y-6">
            {renderCommentsTable()}
          </TabsContent>

          <TabsContent value="support" className="space-y-6">
            {renderSupportRequestsTable()}
          </TabsContent>

          <TabsContent value="partners" className="space-y-6">
            {renderPartnersTable()}
          </TabsContent>
        </Tabs>

        {/* View Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>View Details</DialogTitle>
            </DialogHeader>
            {selectedItem && (
              <div className="space-y-4">
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                  {JSON.stringify(selectedItem, null, 2)}
                </pre>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ModeratorDashboard; 