const API_BASE_URL = 'http://localhost:8084/api';

export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  companyName: string;
  role: 'INSTALLER' | 'DISTRIBUTOR' | 'FINANCIAL_CUSTOMER' | 'ADMIN';
  installerCertificationNumber?: string;
  primaryServiceArea?: string;
  yearsOfExperience?: number;
  primaryDistributionRegion?: string;
  estimatedAnnualSalesVolume?: string;
  numberOfActiveClients?: number;
  areaOfInterest?: string;
  estimatedInvestmentCapital?: string;
  preferredContactMethod?: string;
  emailVerified?: boolean;
}

export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  image: string;
  productType: 'SMART_PLUG' | 'FAST_PLUG' | 'MOBILE_CHARGER' | 'ACCESSORY';
  tag: string;
  path: string;
  active: boolean;
  stockQuantity: number;
  availableForPurchase: boolean;
  availableForReservation: boolean;
  standardShipping: boolean;
  expressShipping: boolean;
  standardShippingCost: number;
  expressShippingCost: number;
  features: string;
}

export interface Order {
  id?: number;
  user: User;
  totalAmount: number;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingZipCode: string;
  shippingCountry: string;
  shippingType: 'STANDARD' | 'EXPRESS';
  shippingCost: number;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  trackingNumber?: string;
  createdAt: string;
  updatedAt?: string;
  paymentMethod: string;
  paymentStatus: 'PENDING' | 'COMPLETED' | 'FAILED';
  paymentTransactionId?: string;
  orderItems: OrderItem[];
}

export interface OrderItem {
  id?: number;
  order: Order;
  product: Product;
  quantity: number;
  price: number;
}

export interface Comment {
  id?: number;
  userId: number;
  user: User;
  productId?: number;
  content: string;
  rating?: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  updatedAt?: string;
}

export interface SupportRequest {
  id?: number;
  userId: number;
  user: User;
  subject: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  category: 'TECHNICAL' | 'BILLING' | 'GENERAL' | 'PRODUCT';
  createdAt: string;
  updatedAt?: string;
  assignedTo?: number;
  resolution?: string;
}

export interface Quote {
  id?: number;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  postcode: string;
  houseNumber: string;
  placeName: string;
  businessOrPrivate: string;
  wallOrPost: string;
  dynamicLoadBalancing: string;
  crawlSpace?: string;
  numberOfCars: string;
  distanceToMeter: string;
  meterBoxAppearance: string;
  hasWifi: string;
  remarks?: string;
  status?: string;
  estimatedPrice?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Reservation {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  companyName?: string;
  productName: string;
  productType: string;
  productVariant?: string;
  estimatedPrice: number;
  status?: string;
  requestedDeliveryDate?: string;
  deliveryAddress: string;
  specialRequirements?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Partner {
  id?: number;
  user: User;
  companyName: string;
  businessType: 'INSTALLER' | 'DISTRIBUTOR' | 'FINANCIAL_CUSTOMER';
  contactPerson: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  businessDescription: string;
  experience: string;
  certifications: string;
  references: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
  adminNotes?: string;
  createdAt?: string;
  updatedAt?: string;
  reviewedBy?: User;
  reviewedAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ApiResponse<T> {
  message: string;
  user?: T;
  error?: string;
  emailSent?: boolean;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface SearchFilters {
  search?: string;
  role?: string;
  status?: string;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      console.log('Making API request to:', url);
      const response = await fetch(url, config);
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Error response:', errorData);
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Response data:', data);
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Test API connection
  async testConnection(): Promise<{ message: string; status: string }> {
    return this.request<{ message: string; status: string }>('/auth/test');
  }

  // ===== AUTHENTICATION =====
  async registerUser(user: User): Promise<any> {
    return this.request<any>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  }

  async loginUser(credentials: LoginRequest): Promise<ApiResponse<User>> {
    return this.request<ApiResponse<User>>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async resendVerificationEmail(email: string): Promise<ApiResponse<null>> {
    return this.request<ApiResponse<null>>('/auth/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async verifyEmail(token: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/auth/verify-email?token=${token}`, {
      method: 'GET',
    });
  }

  async forgotPassword(email: string): Promise<ApiResponse<null>> {
    return this.request<ApiResponse<null>>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token: string, newPassword: string): Promise<ApiResponse<null>> {
    return this.request<ApiResponse<null>>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  }

  async validateResetToken(token: string): Promise<{ valid: boolean; message: string }> {
    return this.request<{ valid: boolean; message: string }>(`/auth/validate-reset-token?token=${token}`, {
      method: 'GET',
    });
  }

  // ===== USER MANAGEMENT =====
  async getAllUsers(filters?: SearchFilters): Promise<PaginatedResponse<User>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<User>>(`/admin/users?${params.toString()}`);
  }

  async getUserById(id: number): Promise<User> {
    return this.request<User>(`/admin/users/${id}`);
  }

  async updateUser(id: number, user: Partial<User>): Promise<User> {
    return this.request<User>(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(user),
    });
  }

  async deleteUser(id: number): Promise<void> {
    return this.request<void>(`/admin/users/${id}`, {
      method: 'DELETE',
    });
  }

  async updateUserProfile(userData: Partial<User>): Promise<User> {
    return this.request<User>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    return this.request<{ message: string }>('/users/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  // ===== PRODUCT MANAGEMENT =====
  async getAllProducts(filters?: SearchFilters): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<Product>>(`/admin/products?${params.toString()}`);
  }

  async getProductById(id: number): Promise<Product> {
    return this.request<Product>(`/admin/products/${id}`);
  }

  async createProduct(product: Product): Promise<Product> {
    return this.request<Product>('/admin/products', {
      method: 'POST',
      body: JSON.stringify(product),
    });
  }

  async updateProduct(id: number, product: Partial<Product>): Promise<Product> {
    return this.request<Product>(`/admin/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(product),
    });
  }

  async deleteProduct(id: number): Promise<void> {
    return this.request<void>(`/admin/products/${id}`, {
      method: 'DELETE',
    });
  }

  async updateProductStock(id: number, stockQuantity: number): Promise<Product> {
    return this.request<Product>(`/admin/products/${id}/stock`, {
      method: 'PUT',
      body: JSON.stringify({ stockQuantity }),
    });
  }

  // ===== ORDER MANAGEMENT =====
  async getAllOrders(filters?: SearchFilters): Promise<PaginatedResponse<Order>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<Order>>(`/admin/orders?${params.toString()}`);
  }

  async getOrderById(id: number): Promise<Order> {
    return this.request<Order>(`/admin/orders/${id}`);
  }

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    return this.request<Order>(`/admin/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async updatePaymentStatus(id: number, paymentStatus: string): Promise<Order> {
    return this.request<Order>(`/admin/orders/${id}/payment-status`, {
      method: 'PUT',
      body: JSON.stringify({ paymentStatus }),
    });
  }

  async updateOrderTracking(id: number, trackingNumber: string): Promise<Order> {
    return this.request<Order>(`/admin/orders/${id}/tracking`, {
      method: 'PUT',
      body: JSON.stringify({ trackingNumber }),
    });
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    return this.request<Order[]>(`/orders/user/${userId}`);
  }

  async createOrder(orderData: any): Promise<{ orderId: number; trackingNumber?: string; totalAmount: number; status: string; message: string }> {
    return this.request<{ orderId: number; trackingNumber?: string; totalAmount: number; status: string; message: string }>('/orders/purchase/initiate', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async downloadInvoice(orderId: number): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}/invoice`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to download invoice: ${response.statusText}`);
    }

    return response.blob();
  }

  // ===== COMMENT MANAGEMENT =====
  async getAllComments(filters?: SearchFilters): Promise<PaginatedResponse<Comment>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<Comment>>(`/admin/comments?${params.toString()}`);
  }

  async getCommentById(id: number): Promise<Comment> {
    return this.request<Comment>(`/admin/comments/${id}`);
  }

  async updateCommentStatus(id: number, status: string): Promise<Comment> {
    return this.request<Comment>(`/admin/comments/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteComment(id: number): Promise<void> {
    return this.request<void>(`/admin/comments/${id}`, {
      method: 'DELETE',
    });
  }

  async createComment(comment: { userId: number; productId?: number; content: string; rating?: number }): Promise<Comment> {
    return this.request<Comment>('/comments', {
      method: 'POST',
      body: JSON.stringify(comment),
    });
  }

  async getProductComments(productId: number): Promise<Comment[]> {
    return this.request<Comment[]>(`/products/${productId}/comments`);
  }

  // ===== SUPPORT REQUEST MANAGEMENT =====
  async getAllSupportRequests(filters?: SearchFilters): Promise<PaginatedResponse<SupportRequest>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<SupportRequest>>(`/admin/support-requests?${params.toString()}`);
  }

  async getSupportRequestById(id: number): Promise<SupportRequest> {
    return this.request<SupportRequest>(`/admin/support-requests/${id}`);
  }

  async updateSupportRequest(id: number, request: Partial<SupportRequest>): Promise<SupportRequest> {
    return this.request<SupportRequest>(`/admin/support-requests/${id}`, {
      method: 'PUT',
      body: JSON.stringify(request),
    });
  }

  async assignSupportRequest(id: number, assignedTo: number): Promise<SupportRequest> {
    return this.request<SupportRequest>(`/admin/support-requests/${id}/assign`, {
      method: 'PUT',
      body: JSON.stringify({ assignedTo }),
    });
  }

  async createSupportRequest(request: Partial<SupportRequest>): Promise<SupportRequest> {
    return this.request<SupportRequest>('/support-requests', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getUserSupportRequests(userId: number): Promise<SupportRequest[]> {
    return this.request<SupportRequest[]>(`/support-requests/user/${userId}`);
  }

  // ===== QUOTE MANAGEMENT =====
  async getAllQuotes(filters?: SearchFilters): Promise<PaginatedResponse<Quote>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<Quote>>(`/admin/quotes?${params.toString()}`);
  }

  async getQuoteById(id: number): Promise<Quote> {
    return this.request<Quote>(`/admin/quotes/${id}`);
  }

  async updateQuote(id: number, quote: Partial<Quote>): Promise<Quote> {
    return this.request<Quote>(`/admin/quotes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(quote),
    });
  }

  async createQuote(quote: Quote): Promise<Quote> {
    return this.request<Quote>('/quotes', {
      method: 'POST',
      body: JSON.stringify(quote),
    });
  }

  async getQuotesByStatus(status: string): Promise<Quote[]> {
    return this.request<Quote[]>(`/quotes/status/${status}`, {
      method: 'GET',
    });
  }

  async searchQuotes(term: string): Promise<Quote[]> {
    return this.request<Quote[]>(`/quotes/search?term=${encodeURIComponent(term)}`, {
      method: 'GET',
    });
  }

  // ===== RESERVATION MANAGEMENT =====
  async getAllReservations(filters?: SearchFilters): Promise<PaginatedResponse<Reservation>> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }
    return this.request<PaginatedResponse<Reservation>>(`/admin/reservations?${params.toString()}`);
  }

  async getReservationById(id: number): Promise<Reservation> {
    return this.request<Reservation>(`/admin/reservations/${id}`);
  }

  async updateReservation(id: number, reservation: Partial<Reservation>): Promise<Reservation> {
    return this.request<Reservation>(`/admin/reservations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(reservation),
    });
  }

  async createReservation(reservation: Reservation): Promise<Reservation> {
    return this.request<Reservation>('/reservations', {
      method: 'POST',
      body: JSON.stringify(reservation),
    });
  }

  async getReservationsByStatus(status: string): Promise<Reservation[]> {
    return this.request<Reservation[]>(`/reservations/status/${status}`, {
      method: 'GET',
    });
  }

  async getReservationsByProductType(productType: string): Promise<Reservation[]> {
    return this.request<Reservation[]>(`/reservations/product-type/${productType}`, {
      method: 'GET',
    });
  }

  async searchReservations(term: string): Promise<Reservation[]> {
    return this.request<Reservation[]>(`/reservations/search?term=${encodeURIComponent(term)}`, {
      method: 'GET',
    });
  }

  // ===== DASHBOARD STATISTICS =====
  async getDashboardStats(): Promise<{
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
    pendingOrders: number;
    totalProducts: number;
    lowStockProducts: number;
    totalQuotes: number;
    pendingQuotes: number;
    totalReservations: number;
    pendingReservations: number;
    totalComments: number;
    pendingComments: number;
    totalSupportRequests: number;
    openSupportRequests: number;
  }> {
    return this.request<any>('/admin/dashboard/stats');
  }

  async getEnhancedDashboardStats(): Promise<{
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
    pendingOrders: number;
    totalProducts: number;
    lowStockProducts: number;
    totalQuotes: number;
    pendingQuotes: number;
    totalReservations: number;
    pendingReservations: number;
    totalComments: number;
    pendingComments: number;
    totalSupportRequests: number;
    openSupportRequests: number;
    monthlyRevenue: number;
    monthlyOrders: number;
    monthlyUsers: number;
    averageOrderValue: number;
    topSellingProducts: string[];
    recentActivity: string[];
  }> {
    return this.request<any>('/admin/dashboard/enhanced-stats');
  }

  // ===== NOTIFICATIONS =====
  async sendNotification(userId: number, message: string, type: string): Promise<{ message: string }> {
    return this.request<{ message: string }>('/admin/notifications/send', {
      method: 'POST',
      body: JSON.stringify({ userId, message, type }),
    });
  }

  async sendBulkNotification(userIds: number[], message: string, type: string): Promise<{ message: string }> {
    return this.request<{ message: string }>('/admin/notifications/bulk-send', {
      method: 'POST',
      body: JSON.stringify({ userIds, message, type }),
    });
  }

  // ===== PARTNER MANAGEMENT =====
  async submitPartnerApplication(partner: Partner): Promise<{ message: string; partner: Partner }> {
    return this.request<{ message: string; partner: Partner }>('/partners/apply', {
      method: 'POST',
      body: JSON.stringify(partner),
    });
  }

  async getPartnerByUserId(userId: number): Promise<Partner> {
    return this.request<Partner>(`/partners/user/${userId}`);
  }

  async updatePartnerApplication(id: number, partner: Partial<Partner>): Promise<Partner> {
    return this.request<Partner>(`/partners/${id}`, {
      method: 'PUT',
      body: JSON.stringify(partner),
    });
  }

  async checkPartnerStatus(userId: number): Promise<{ isPartner: boolean; partner: Partner | null }> {
    return this.request<{ isPartner: boolean; partner: Partner | null }>(`/partners/check-status/${userId}`);
  }

  // Admin Partner Management
  async getAllPartners(): Promise<Partner[]> {
    return this.request<Partner[]>(`/partners/admin/all`);
  }

  async getPartnersByStatus(status: string): Promise<Partner[]> {
    return this.request<Partner[]>(`/partners/admin/status/${status}`);
  }

  async getPartnerById(id: number): Promise<Partner> {
    return this.request<Partner>(`/partners/admin/${id}`);
  }

  async updatePartnerStatus(id: number, status: string, adminNotes: string, reviewedBy: number): Promise<{ message: string; partner: Partner }> {
    return this.request<{ message: string; partner: Partner }>(`/partners/admin/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, adminNotes, reviewedBy }),
    });
  }

  async deletePartner(id: number): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/partners/admin/${id}`, {
      method: 'DELETE',
    });
  }

  // ===== MODERATOR API =====
  async getModeratorDashboardStats(): Promise<{
    pendingComments: number;
    totalComments: number;
    openSupportRequests: number;
    totalSupportRequests: number;
    pendingPartners: number;
    totalPartners: number;
    recentActivity: string[];
  }> {
    return this.request<any>('/moderator/dashboard/stats');
  }

  async getModeratorComments(): Promise<Comment[]> {
    return this.request<Comment[]>(`/moderator/comments`);
  }

  async updateModeratorCommentStatus(id: number, status: string): Promise<{ message: string; comment: Comment }> {
    return this.request<{ message: string; comment: Comment }>(`/moderator/comments/${id}/moderate`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteModeratorComment(id: number): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/moderator/comments/${id}/moderate`, {
      method: 'DELETE',
    });
  }

  async getModeratorSupportRequests(): Promise<SupportRequest[]> {
    return this.request<SupportRequest[]>(`/moderator/support-requests`);
  }

  async updateModeratorSupportRequest(id: number, updates: Partial<SupportRequest>): Promise<{ message: string; supportRequest: SupportRequest }> {
    return this.request<{ message: string; supportRequest: SupportRequest }>(`/moderator/support-requests/${id}/moderate`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async getModeratorPartners(): Promise<Partner[]> {
    return this.request<Partner[]>(`/moderator/partners`);
  }

  async getModeratorPendingPartners(): Promise<Partner[]> {
    return this.request<Partner[]>(`/moderator/partners/pending`);
  }

  async updateModeratorPartnerStatus(id: number, status: string, adminNotes: string, reviewedBy: number): Promise<{ message: string; partner: Partner }> {
    return this.request<{ message: string; partner: Partner }>(`/moderator/partners/${id}/moderate`, {
      method: 'PUT',
      body: JSON.stringify({ status, adminNotes, reviewedBy }),
    });
  }
}

export const apiService = new ApiService();