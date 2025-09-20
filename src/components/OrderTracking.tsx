import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Search, Package, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface OrderTrackingInfo {
  orderId: string;
  trackingNumber: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
  shippingAddress: string;
  shippingType: string;
  totalAmount: number;
  estimatedDelivery?: string;
}

interface OrderTrackingProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [trackingInput, setTrackingInput] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [trackingInfo, setTrackingInfo] = useState<OrderTrackingInfo | null>(null);
  const [searchType, setSearchType] = useState<'tracking' | 'order'>('tracking');

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'shipped':
        return <Truck className="h-5 w-5 text-blue-500" />;
      case 'processing':
      case 'confirmed':
        return <Package className="h-5 w-5 text-yellow-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-gray-500" />;
      case 'cancelled':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
      case 'confirmed':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getEstimatedDelivery = (shippingType: string, createdAt: string) => {
    const orderDate = new Date(createdAt);
    const deliveryDays = shippingType === 'EXPRESS' ? 3 : 7;
    const estimatedDate = new Date(orderDate);
    estimatedDate.setDate(estimatedDate.getDate() + deliveryDays);
    return estimatedDate.toLocaleDateString();
  };

  const handleTrackOrder = async () => {
    if (!trackingInput.trim()) {
      toast.error('Please enter a tracking number or order ID');
      return;
    }

    setIsSearching(true);

    try {
      // Mock API call - in real implementation, this would call the backend
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock tracking data
      const mockTrackingInfo: OrderTrackingInfo = {
        orderId: searchType === 'order' ? trackingInput : 'ORD-12345',
        trackingNumber: searchType === 'tracking' ? trackingInput : 'HORIZOP-ABC123',
        status: 'SHIPPED',
        paymentStatus: 'COMPLETED',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        shippingAddress: '123 Main St, New York, NY 10001, USA',
        shippingType: 'STANDARD',
        totalAmount: 649.00,
        estimatedDelivery: getEstimatedDelivery('STANDARD', new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString())
      };

      setTrackingInfo(mockTrackingInfo);
      toast.success('Order found successfully');

    } catch (error) {
      toast.error('Order not found. Please check your tracking number or order ID.');
      setTrackingInfo(null);
    } finally {
      setIsSearching(false);
    }
  };

  const renderTrackingForm = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-horizop-navy mb-2">Track Your Order</h2>
        <p className="text-gray-600">Enter your tracking number or order ID to track your order</p>
      </div>

      <div className="space-y-4">
        <div className="flex space-x-2">
          <Button
            variant={searchType === 'tracking' ? 'default' : 'outline'}
            onClick={() => setSearchType('tracking')}
            className="flex-1"
          >
            Tracking Number
          </Button>
          <Button
            variant={searchType === 'order' ? 'default' : 'outline'}
            onClick={() => setSearchType('order')}
            className="flex-1"
          >
            Order ID
          </Button>
        </div>

        <div>
          <Label htmlFor="tracking-input">
            {searchType === 'tracking' ? 'Tracking Number' : 'Order ID'}
          </Label>
          <div className="flex space-x-2 mt-1">
            <Input
              id="tracking-input"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder={searchType === 'tracking' ? 'HORIZOP-ABC123' : 'ORD-12345'}
              className="flex-1"
            />
            <Button
              onClick={handleTrackOrder}
              disabled={isSearching || !trackingInput.trim()}
              className="bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
            >
              {isSearching ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-horizop-navy" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTrackingInfo = () => {
    if (!trackingInfo) return null;

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-horizop-navy mb-2">Order Tracking</h2>
          <p className="text-gray-600">Your order details and tracking information</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5 text-horizop-gold" />
                <span>Order Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-semibold">{trackingInfo.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tracking Number:</span>
                <span className="font-semibold">{trackingInfo.trackingNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Order Date:</span>
                <span className="font-semibold">
                  {new Date(trackingInfo.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-semibold text-horizop-gold">
                  ${trackingInfo.totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Status:</span>
                <Badge variant={trackingInfo.paymentStatus === 'COMPLETED' ? 'default' : 'secondary'}>
                  {trackingInfo.paymentStatus}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Truck className="h-5 w-5 text-horizop-gold" />
                <span>Shipping Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(trackingInfo.status)}
                  <Badge className={getStatusColor(trackingInfo.status)}>
                    {trackingInfo.status}
                  </Badge>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping Method:</span>
                <span className="font-semibold">{trackingInfo.shippingType}</span>
              </div>
              {trackingInfo.estimatedDelivery && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Delivery:</span>
                  <span className="font-semibold">{trackingInfo.estimatedDelivery}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated:</span>
                <span className="font-semibold">
                  {new Date(trackingInfo.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shipping Address */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-horizop-gold" />
              <span>Shipping Address</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">{trackingInfo.shippingAddress}</p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <Button
            onClick={() => {
              setTrackingInfo(null);
              setTrackingInput('');
            }}
            variant="outline"
          >
            Track Another Order
          </Button>
          <Button
            onClick={() => {
              // In real implementation, this would open customer support
              toast.info('Contact customer support for additional help');
            }}
            className="bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
          >
            Need Help?
          </Button>
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-horizop-navy">Order Tracking</h1>
          <Button onClick={onClose} variant="ghost" size="sm">
            ×
          </Button>
        </div>

        {trackingInfo ? renderTrackingInfo() : renderTrackingForm()}
      </div>
    </div>
  );
};

export default OrderTracking; 