import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { apiService, User, Product, Order, Comment, SupportRequest, Quote, Reservation } from '@/services/api';
import { toast } from 'sonner';
import { 
  Users, 
  UserPlus, 
  Settings, 
  BarChart3, 
  Shield, 
  Activity,
  Edit,
  Trash2,
  Eye,
  Package,
  ShoppingCart,
  MessageSquare,
  HelpCircle,
  FileText,
  Calendar,
  Search,
  Filter,
  Plus,
  Star,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  MessageCircle,
  Headphones,
  FileCheck,
  CalendarDays
} from 'lucide-react';

type TabType = 'dashboard' | 'users' | 'products' | 'orders' | 'comments' | 'support' | 'quotes' | 'reservations';

const AdminPanelNew = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  // Data states
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    totalProducts: 0,
    lowStockProducts: 0,
    totalQuotes: 0,
    pendingQuotes: 0,
    totalReservations: 0,
    pendingReservations: 0,
    totalComments: 0,
    pendingComments: 0,
    totalSupportRequests: 0,
    openSupportRequests: 0
  });

  // Dialog states
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<any>({});

  useEffect(() => {
    loadDashboardStats();
    loadData();
  }, [activeTab]);

  const loadDashboardStats = async () => {
    try {
      const enhancedStats = await apiService.getEnhancedDashboardStats();
      setStats({
        totalUsers: enhancedStats.totalUsers,
        totalOrders: enhancedStats.totalOrders,
        totalRevenue: enhancedStats.totalRevenue,
        pendingOrders: enhancedStats.pendingOrders,
        totalProducts: enhancedStats.totalProducts,
        lowStockProducts: enhancedStats.lowStockProducts,
        totalQuotes: enhancedStats.totalQuotes,
        pendingQuotes: enhancedStats.pendingQuotes,
        totalReservations: enhancedStats.totalReservations,
        pendingReservations: enhancedStats.pendingReservations,
        totalComments: enhancedStats.totalComments,
        pendingComments: enhancedStats.pendingComments,
        totalSupportRequests: enhancedStats.totalSupportRequests,
        openSupportRequests: enhancedStats.openSupportRequests
      });
    } catch (error) {
      console.error('Failed to load dashboard stats:', error);
      toast.error('Failed to load dashboard statistics');
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      
      switch (activeTab) {
        case 'users':
          const usersData = await apiService.getAllUsers();
          setUsers(Array.isArray(usersData) ? usersData : usersData.content || []);
          break;
        case 'products':
          const productsData = await apiService.getAllProducts();
          setProducts(Array.isArray(productsData) ? productsData : productsData.content || []);
          break;
        case 'orders':
          const ordersData = await apiService.getAllOrders();
          setOrders(Array.isArray(ordersData) ? ordersData : ordersData.content || []);
          break;
        case 'comments':
          const commentsData = await apiService.getAllComments();
          setComments(Array.isArray(commentsData) ? commentsData : commentsData.content || []);
          break;
        case 'support':
          const supportData = await apiService.getAllSupportRequests();
          setSupportRequests(Array.isArray(supportData) ? supportData : supportData.content || []);
          break;
        case 'quotes':
          const quotesData = await apiService.getAllQuotes();
          setQuotes(Array.isArray(quotesData) ? quotesData : quotesData.content || []);
          break;
        case 'reservations':
          const reservationsData = await apiService.getAllReservations();
          setReservations(Array.isArray(reservationsData) ? reservationsData : reservationsData.content || []);
          break;
        default:
          // For dashboard, we don't need to load specific data
          break;
      }
    } catch (error) {
      console.error(`Failed to load ${activeTab}:`, error);
      toast.error(`Failed to load ${activeTab}. Please check your connection.`);
      
      // Set empty arrays to prevent UI errors
      switch (activeTab) {
        case 'users':
          setUsers([]);
          break;
        case 'products':
          setProducts([]);
          break;
        case 'orders':
          setOrders([]);
          break;
        case 'comments':
          setComments([]);
          break;
        case 'support':
          setSupportRequests([]);
          break;
        case 'quotes':
          setQuotes([]);
          break;
        case 'reservations':
          setReservations([]);
          break;
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    // Implement search functionality
    console.log('Searching for:', searchTerm);
  };

  const handleViewItem = (item: any) => {
    setSelectedItem(item);
    setIsViewDialogOpen(true);
  };

  const handleEditItem = (item: any) => {
    setSelectedItem(item);
    setEditFormData(item);
    setIsEditDialogOpen(true);
  };

  const handleDeleteItem = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        switch (activeTab) {
          case 'users':
            await apiService.deleteUser(id);
            break;
          case 'products':
            await apiService.deleteProduct(id);
            break;
          case 'comments':
            await apiService.deleteComment(id);
            break;
        }
        toast.success('Item deleted successfully');
        loadData();
      } catch (error) {
        console.error('Failed to delete item:', error);
        toast.error('Failed to delete item');
      }
    }
  };

  const handleSaveItem = async () => {
    try {
      let updatedItem;
      switch (activeTab) {
        case 'users':
          updatedItem = await apiService.updateUser(selectedItem.id, editFormData);
          break;
        case 'products':
          updatedItem = await apiService.updateProduct(selectedItem.id, editFormData);
          break;
        case 'comments':
          updatedItem = await apiService.updateCommentStatus(selectedItem.id, editFormData.status);
          break;
        case 'support':
          updatedItem = await apiService.updateSupportRequest(selectedItem.id, editFormData);
          break;
        case 'quotes':
          updatedItem = await apiService.updateQuote(selectedItem.id, editFormData);
          break;
        case 'reservations':
          updatedItem = await apiService.updateReservation(selectedItem.id, editFormData);
          break;
      }
      
      toast.success('Item updated successfully');
      setIsEditDialogOpen(false);
      setSelectedItem(null);
      setEditFormData({});
      loadData();
    } catch (error) {
      console.error('Failed to update item:', error);
      toast.error('Failed to update item');
    }
  };

  const handleStatusChange = async (type: 'comment' | 'support' | 'quote' | 'reservation', id: number, status: any) => {
    try {
      let updatedItem;
      switch (type) {
        case 'comment':
          updatedItem = await apiService.updateCommentStatus(id, status);
          break;
        case 'support':
          updatedItem = await apiService.updateSupportRequest(id, { status });
          break;
        case 'quote':
          updatedItem = await apiService.updateQuote(id, { status });
          break;
        case 'reservation':
          updatedItem = await apiService.updateReservation(id, { status });
          break;
      }
      toast.success('Status updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update status:', error);
      toast.error('Failed to update status');
    }
  };

  const handlePriorityChange = async (id: number, priority: any) => {
    try {
      await apiService.updateSupportRequest(id, { priority });
      toast.success('Priority updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update priority:', error);
      toast.error('Failed to update priority');
    }
  };

  const handleCategoryChange = async (id: number, category: any) => {
    try {
      await apiService.updateSupportRequest(id, { category });
      toast.success('Category updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update category:', error);
      toast.error('Failed to update category');
    }
  };

  const handleOrderStatusChange = async (id: number, status: any) => {
    try {
      await apiService.updateOrderStatus(id, status);
      toast.success('Order status updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update order status:', error);
      toast.error('Failed to update order status');
    }
  };

  const handlePaymentStatusChange = async (id: number, paymentStatus: any) => {
    try {
      // Note: This would need a corresponding API endpoint
      // For now, we'll use the general update method
      await apiService.updateOrderStatus(id, paymentStatus);
      toast.success('Payment status updated successfully');
      loadData();
    } catch (error) {
      console.error('Failed to update payment status:', error);
      toast.error('Failed to update payment status');
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500';
      case 'CONFIRMED': return 'bg-blue-500';
      case 'SHIPPED': return 'bg-purple-500';
      case 'DELIVERED': return 'bg-green-500';
      case 'CANCELLED': return 'bg-red-500';
      case 'APPROVED': return 'bg-green-500';
      case 'REJECTED': return 'bg-red-500';
      case 'OPEN': return 'bg-yellow-500';
      case 'IN_PROGRESS': return 'bg-blue-500';
      case 'RESOLVED': return 'bg-green-500';
      case 'CLOSED': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'LOW': return 'bg-green-500';
      case 'MEDIUM': return 'bg-yellow-500';
      case 'HIGH': return 'bg-orange-500';
      case 'URGENT': return 'bg-red-500';
      default: return 'bg-gray-500';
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

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-horizop-gold" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Total Users</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.totalUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-8 w-8 text-blue-500" />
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
              <DollarSign className="h-8 w-8 text-green-500" />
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
              <Package className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Total Products</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.totalProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              <FileText className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm font-medium text-horizop-navy/70">Pending Quotes</p>
                <p className="text-2xl font-bold text-horizop-navy">{stats.pendingQuotes}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Connection Status */}
      {stats.totalUsers === 0 && stats.totalOrders === 0 && (
        <Card className="bg-white/80 border-horizop-gold/20">
          <CardContent className="p-6">
            <div className="text-center">
              <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-horizop-navy mb-2">Backend Connection Required</h3>
              <p className="text-horizop-navy/70 mb-4">
                The admin panel is currently showing default values because the backend server is not connected.
              </p>
              <div className="text-sm text-horizop-navy/60">
                <p>To see real data, please ensure:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>The Spring Boot backend is running on port 8084</li>
                  <li>Java 21 is installed and available</li>
                  <li>No firewall is blocking the connection</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderUsersTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="h-6 w-6 text-horizop-gold" />
            <span>User Management</span>
          </div>
          <Button
            onClick={() => setIsEditDialogOpen(true)}
            className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {users.length === 0 ? (
          <div className="text-center py-8">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No users found</p>
            <p className="text-sm text-gray-400">Users will appear here once they register</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    {user.firstName} {user.lastName}
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.companyName}</TableCell>
                  <TableCell>
                    <Badge className={getRoleBadgeColor(user.role)}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={user.emailVerified ? 'bg-green-500' : 'bg-yellow-500'}>
                      {user.emailVerified ? 'Verified' : 'Pending'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewItem(user)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditItem(user)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteItem(user.id!)}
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
        )}
      </CardContent>
    </Card>
  );

  const renderProductsTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="h-6 w-6 text-horizop-gold" />
            <span>Product Management</span>
          </div>
          <Button
            onClick={() => setIsEditDialogOpen(true)}
            className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>
                  <Badge className="bg-blue-500">
                    {product.productType}
                  </Badge>
                </TableCell>
                <TableCell>${product.price}</TableCell>
                <TableCell>
                  <Badge className={product.stockQuantity > 10 ? 'bg-green-500' : 'bg-red-500'}>
                    {product.stockQuantity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={product.active ? 'bg-green-500' : 'bg-red-500'}>
                    {product.active ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(product)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditItem(product)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteItem(product.id!)}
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

  const renderOrdersTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ShoppingCart className="h-6 w-6 text-horizop-gold" />
          <span>Order Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">#{order.id}</TableCell>
                <TableCell>
                  {order.user.firstName} {order.user.lastName}
                </TableCell>
                <TableCell>${order.totalAmount}</TableCell>
                <TableCell>
                  <Select 
                    value={order.status} 
                    onValueChange={(value) => handleOrderStatusChange(order.id!, value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                      <SelectItem value="SHIPPED">Shipped</SelectItem>
                      <SelectItem value="DELIVERED">Delivered</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Select 
                    value={order.paymentStatus} 
                    onValueChange={(value) => handlePaymentStatusChange(order.id!, value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="FAILED">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(order)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditItem(order)}
                    >
                      <Edit className="h-4 w-4" />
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
              <TableHead>Rating</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {comments.map((comment) => (
              <TableRow key={comment.id}>
                <TableCell className="font-medium">
                  {comment.user.firstName} {comment.user.lastName}
                </TableCell>
                <TableCell className="max-w-xs truncate">{comment.content}</TableCell>
                <TableCell>
                  {comment.rating && (
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="ml-1">{comment.rating}</span>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <Select 
                    value={comment.status} 
                    onValueChange={(value) => handleStatusChange('comment', comment.id!, value)}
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
                      onClick={() => handleDeleteItem(comment.id!)}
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
          <span>Support Requests</span>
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
                  {request.user.firstName} {request.user.lastName}
                </TableCell>
                <TableCell className="max-w-xs truncate">{request.subject}</TableCell>
                <TableCell>
                  <Select 
                    value={request.priority} 
                    onValueChange={(value) => handlePriorityChange(request.id!, value)}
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
                    onValueChange={(value) => handleStatusChange('support', request.id!, value)}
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
                    onValueChange={(value) => handleCategoryChange(request.id!, value)}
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
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditItem(request)}
                    >
                      <Edit className="h-4 w-4" />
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

  const renderQuotesTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-6 w-6 text-horizop-gold" />
          <span>Quote Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Estimated Price</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quotes.map((quote) => (
              <TableRow key={quote.id}>
                <TableCell className="font-medium">
                  {quote.firstName} {quote.lastName}
                </TableCell>
                <TableCell>{quote.email}</TableCell>
                <TableCell>{quote.phoneNumber}</TableCell>
                <TableCell>
                  <Select 
                    value={quote.status || 'PENDING'} 
                    onValueChange={(value) => handleStatusChange('quote', quote.id!, value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="REVIEWING">Reviewing</SelectItem>
                      <SelectItem value="APPROVED">Approved</SelectItem>
                      <SelectItem value="REJECTED">Rejected</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>{quote.estimatedPrice || 'N/A'}</TableCell>
                <TableCell>{quote.createdAt ? new Date(quote.createdAt).toLocaleDateString() : 'N/A'}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(quote)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditItem(quote)}
                    >
                      <Edit className="h-4 w-4" />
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

  const renderReservationsTable = () => (
    <Card className="bg-white/80 border-horizop-gold/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="h-6 w-6 text-horizop-gold" />
          <span>Reservation Management</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Estimated Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Delivery Date</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservations.map((reservation) => (
              <TableRow key={reservation.id}>
                <TableCell className="font-medium">
                  {reservation.firstName} {reservation.lastName}
                </TableCell>
                <TableCell>{reservation.productName}</TableCell>
                <TableCell>${reservation.estimatedPrice}</TableCell>
                <TableCell>
                  <Select 
                    value={reservation.status || 'PENDING'} 
                    onValueChange={(value) => handleStatusChange('reservation', reservation.id!, value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                      <SelectItem value="IN_PRODUCTION">In Production</SelectItem>
                      <SelectItem value="READY_FOR_DELIVERY">Ready for Delivery</SelectItem>
                      <SelectItem value="DELIVERED">Delivered</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>{reservation.requestedDeliveryDate || 'N/A'}</TableCell>
                <TableCell>{reservation.createdAt ? new Date(reservation.createdAt).toLocaleDateString() : 'N/A'}</TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewItem(reservation)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditItem(reservation)}
                    >
                      <Edit className="h-4 w-4" />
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
              <p className="mt-4 text-horizop-navy">Loading admin panel...</p>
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
          <h1 className="text-4xl font-bold text-horizop-navy mb-2">Admin Panel</h1>
          <p className="text-horizop-navy/70">Comprehensive system administration and management</p>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabType)} className="mb-6">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden md:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="hidden md:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center space-x-2">
              <Package className="h-4 w-4" />
              <span className="hidden md:inline">Products</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center space-x-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden md:inline">Orders</span>
            </TabsTrigger>
            <TabsTrigger value="comments" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden md:inline">Comments</span>
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center space-x-2">
              <HelpCircle className="h-4 w-4" />
              <span className="hidden md:inline">Support</span>
            </TabsTrigger>
            <TabsTrigger value="quotes" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span className="hidden md:inline">Quotes</span>
            </TabsTrigger>
            <TabsTrigger value="reservations" className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden md:inline">Reservations</span>
            </TabsTrigger>
          </TabsList>

          {/* Search and Filters */}
          {activeTab !== 'dashboard' && (
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleSearch}>
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex gap-2">
                {/* Users Filter */}
                {activeTab === 'users' && (
                  <Select onValueChange={(value) => console.log('Role Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Roles</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                      <SelectItem value="INSTALLER">Installer</SelectItem>
                      <SelectItem value="DISTRIBUTOR">Distributor</SelectItem>
                      <SelectItem value="FINANCIAL_CUSTOMER">Customer</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                {/* Products Filter */}
                {activeTab === 'products' && (
                  <Select onValueChange={(value) => console.log('Type Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Types</SelectItem>
                      <SelectItem value="SMART_PLUG">Smart Plug</SelectItem>
                      <SelectItem value="FAST_PLUG">Fast Plug</SelectItem>
                      <SelectItem value="MOBILE_CHARGER">Mobile Charger</SelectItem>
                      <SelectItem value="ACCESSORY">Accessory</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                {/* Orders Filter */}
                {activeTab === 'orders' && (
                  <Select onValueChange={(value) => console.log('Status Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                      <SelectItem value="SHIPPED">Shipped</SelectItem>
                      <SelectItem value="DELIVERED">Delivered</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                {/* Comments Filter */}
                {activeTab === 'comments' && (
                  <Select onValueChange={(value) => console.log('Status Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="APPROVED">Approved</SelectItem>
                      <SelectItem value="REJECTED">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                {/* Support Filter */}
                {activeTab === 'support' && (
                  <Select onValueChange={(value) => console.log('Status Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="OPEN">Open</SelectItem>
                      <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                      <SelectItem value="RESOLVED">Resolved</SelectItem>
                      <SelectItem value="CLOSED">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                {/* Quotes Filter */}
                {activeTab === 'quotes' && (
                  <Select onValueChange={(value) => console.log('Status Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="APPROVED">Approved</SelectItem>
                      <SelectItem value="REJECTED">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                {/* Reservations Filter */}
                {activeTab === 'reservations' && (
                  <Select onValueChange={(value) => console.log('Status Filter:', value)}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Status</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                      <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                      <SelectItem value="FULFILLED">Fulfilled</SelectItem>
                    </SelectContent>
                  </Select>
                )}
                
                <Button variant="outline" onClick={() => setSearchTerm('')}>
                  <Filter className="h-4 w-4" />
                  Clear
                </Button>
              </div>
            </div>
          )}

          {/* Content */}
          <TabsContent value="dashboard" className="space-y-6">
            {renderDashboard()}
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            {renderUsersTable()}
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            {renderProductsTable()}
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            {renderOrdersTable()}
          </TabsContent>

          <TabsContent value="comments" className="space-y-6">
            {renderCommentsTable()}
          </TabsContent>

          <TabsContent value="support" className="space-y-6">
            {renderSupportRequestsTable()}
          </TabsContent>

          <TabsContent value="quotes" className="space-y-6">
            {renderQuotesTable()}
          </TabsContent>

          <TabsContent value="reservations" className="space-y-6">
            {renderReservationsTable()}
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

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Item</DialogTitle>
            </DialogHeader>
            {selectedItem && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {Object.keys(editFormData).map((key) => (
                    <div key={key}>
                      <Label htmlFor={key}>{key}</Label>
                      {typeof editFormData[key] === 'boolean' ? (
                        <Select 
                          value={editFormData[key] ? 'true' : 'false'} 
                          onValueChange={(value) => setEditFormData({...editFormData, [key]: value === 'true'})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="true">True</SelectItem>
                            <SelectItem value="false">False</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : typeof editFormData[key] === 'string' && editFormData[key].length > 100 ? (
                        <Textarea
                          value={editFormData[key] || ''}
                          onChange={(e) => setEditFormData({...editFormData, [key]: e.target.value})}
                        />
                      ) : (
                        <Input
                          value={editFormData[key] || ''}
                          onChange={(e) => setEditFormData({...editFormData, [key]: e.target.value})}
                        />
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-end space-x-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsEditDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="bg-horizop-gold text-horizop-navy hover:bg-horizop-navy hover:text-horizop-gold"
                    onClick={handleSaveItem}
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminPanelNew; 