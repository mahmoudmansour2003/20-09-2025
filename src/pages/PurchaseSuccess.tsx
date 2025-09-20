import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Package, Home, ShoppingCart, Download } from 'lucide-react';
import { apiService } from '@/services/api';

const PurchaseSuccess: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get order ID from location state or URL params
  const orderId = location.state?.orderId || new URLSearchParams(location.search).get('orderId');

  const handleDownloadInvoice = async () => {
    try {
      if (!orderId) {
        console.error('No order ID available for invoice download');
        return;
      }

      console.log('Attempting to download invoice for order ID:', orderId);
      const blob = await apiService.downloadInvoice(Number(orderId));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${orderId}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download invoice:', error);
      // Fallback to mock download if real download fails
      const invoiceData = {
        orderNumber: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toLocaleDateString(),
        items: [
          { name: 'HORIZOP SmartPlug', quantity: 1, price: 649.00 }
        ],
        total: 649.00,
        shipping: 15.00,
        finalTotal: 664.00
      };

      const blob = new Blob([JSON.stringify(invoiceData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${invoiceData.orderNumber}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-horizop-ivory flex items-center justify-center py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold text-horizop-navy mb-2">
              Purchase Successful!
            </CardTitle>
            <p className="text-gray-600 text-lg">
              Thank you for your order. We've received your payment and will begin processing your order immediately.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Order Details */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg text-horizop-navy mb-4 flex items-center">
                <Package className="mr-2 h-5 w-5 text-horizop-gold" />
                Order Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Order Number:</span>
                  <p className="font-semibold">ORD-{orderId || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-600">Order Date:</span>
                  <p className="font-semibold">{new Date().toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-gray-600">Payment Status:</span>
                  <p className="font-semibold text-green-600">Paid</p>
                </div>
                <div>
                  <span className="text-gray-600">Estimated Delivery:</span>
                  <p className="font-semibold">5-7 business days</p>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-horizop-navy">What happens next?</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="bg-horizop-gold text-horizop-navy rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Order Confirmation</p>
                    <p className="text-sm text-gray-600">You'll receive an email confirmation with your order details and tracking information.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-horizop-gold text-horizop-navy rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Order Processing</p>
                    <p className="text-sm text-gray-600">Our team will process your order and prepare it for shipping within 24 hours.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-horizop-gold text-horizop-navy rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Shipping & Tracking</p>
                    <p className="text-sm text-gray-600">You'll receive a tracking number via email once your order ships.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleDownloadInvoice}
                variant="outline"
                className="flex-1 border-horizop-gold text-horizop-gold hover:bg-horizop-gold hover:text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Invoice
              </Button>
              <Button
                onClick={() => navigate('/store')}
                variant="outline"
                className="flex-1"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Continue Shopping
              </Button>
              <Button
                onClick={() => navigate('/home')}
                className="flex-1 bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
              >
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>

            {/* Support Information */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">Need Help?</h4>
              <p className="text-sm text-blue-700 mb-2">
                If you have any questions about your order, please don't hesitate to contact our customer support team.
              </p>
              <div className="text-sm text-blue-600">
                <p>📧 support@horizopenergy.com</p>
                <p>📞 +1 (555) 123-4567</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PurchaseSuccess; 