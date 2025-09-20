import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { apiService } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, CreditCard, Truck, MapPin, User, Lock } from 'lucide-react';

interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface PurchaseFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

const PurchaseFlow: React.FC<PurchaseFlowProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { cart, getCartTotal, clearCart } = useCart();

  const [currentStep, setCurrentStep] = useState(1);
  const [address, setAddress] = useState<Address>({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });
  const [shippingType, setShippingType] = useState<'STANDARD' | 'EXPRESS'>('STANDARD');
  const [paymentMethod, setPaymentMethod] = useState<'STRIPE' | 'FLOUCI'>('STRIPE');
  const [isProcessing, setIsProcessing] = useState(false);

  const totalAmount = getCartTotal();
  const shippingCost = shippingType === 'EXPRESS' ? 
    (totalAmount > 500 ? 25 : 35) : 
    (totalAmount > 500 ? 0 : 15);
  const finalTotal = totalAmount + shippingCost;

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(1);
      setAddress({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      });
      setShippingType('STANDARD');
      setPaymentMethod('STRIPE');
    }
  }, [isOpen]);

  const handleAddressValidation = async (address: Address) => {
    // Mock address validation - in real implementation, this would call a validation API
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        // Simulate validation success for demo
        resolve(true);
      }, 1000);
    });
  };

  const handlePurchase = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to complete your purchase');
      navigate('/login');
      return;
    }

    setIsProcessing(true);

    try {
      // Validate address
      const isAddressValid = await handleAddressValidation(address);
      if (!isAddressValid) {
        toast.error('Please enter a valid shipping address');
        setIsProcessing(false);
        return;
      }

      // Real purchase API call
      console.log('User email for purchase:', user?.email);
      const purchaseData = {
        userEmail: user?.email,
        items: cart.map(item => ({
          productId: item.productId || 1, // Fallback ID
          quantity: item.quantity
        })),
        shippingAddress: address.street,
        shippingCity: address.city,
        shippingState: address.state,
        shippingZipCode: address.zipCode,
        shippingCountry: address.country,
        shippingType: shippingType,
        paymentMethod: paymentMethod
      };
      console.log('Purchase data:', purchaseData);

      // Call real API
      const response = await apiService.createOrder(purchaseData);
      
      toast.success('Purchase completed successfully!');
      clearCart();
      onClose();
      // Use real order ID from API response
      navigate('/purchase-success', { state: { orderId: response.orderId } });

    } catch (error) {
      toast.error('Purchase failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-horizop-navy mb-2">Authentication Required</h2>
        <p className="text-gray-600">Please log in to continue with your purchase</p>
      </div>
      
      {!isAuthenticated ? (
        <div className="space-y-4">
          <Button 
            onClick={() => navigate('/login')} 
            className="w-full bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
          >
            <User className="mr-2 h-4 w-4" />
            Log In
          </Button>
          <Button 
            onClick={() => navigate('/register')} 
            variant="outline" 
            className="w-full"
          >
            Create Account
          </Button>
        </div>
      ) : (
        <div className="text-center">
          <div className="bg-green-100 p-4 rounded-lg">
            <User className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-green-800 font-medium">Welcome, {user?.firstName}!</p>
            <p className="text-green-600 text-sm">You're ready to continue</p>
          </div>
          <Button onClick={nextStep} className="mt-4 bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90">
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-horizop-navy mb-2">Shipping Address</h2>
        <p className="text-gray-600">Enter your shipping address</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="street">Street Address</Label>
          <Input
            id="street"
            value={address.street}
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
            placeholder="123 Main St"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
              placeholder="City"
            />
          </div>
          <div>
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              value={address.state}
              onChange={(e) => setAddress({ ...address, state: e.target.value })}
              placeholder="State"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="zipCode">ZIP Code</Label>
            <Input
              id="zipCode"
              value={address.zipCode}
              onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
              placeholder="12345"
            />
          </div>
          <div>
            <Label htmlFor="country">Country</Label>
            <Input
              id="country"
              value={address.country}
              onChange={(e) => setAddress({ ...address, country: e.target.value })}
              placeholder="Country"
            />
          </div>
        </div>
      </div>
      
      <div className="flex justify-between">
        <Button onClick={prevStep} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button 
          onClick={nextStep} 
          disabled={!address.street || !address.city || !address.state || !address.zipCode || !address.country}
          className="bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
        >
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-horizop-navy mb-2">Shipping Options</h2>
        <p className="text-gray-600">Choose your shipping method</p>
      </div>
      
      <div className="space-y-4">
        <Card 
          className={`cursor-pointer transition-all ${
            shippingType === 'STANDARD' ? 'ring-2 ring-horizop-gold' : ''
          }`}
          onClick={() => setShippingType('STANDARD')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-horizop-gold" />
                <div>
                  <h3 className="font-semibold">Standard Shipping</h3>
                  <p className="text-sm text-gray-600">5-7 business days</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {totalAmount > 500 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card 
          className={`cursor-pointer transition-all ${
            shippingType === 'EXPRESS' ? 'ring-2 ring-horizop-gold' : ''
          }`}
          onClick={() => setShippingType('EXPRESS')}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-horizop-gold" />
                <div>
                  <h3 className="font-semibold">Express Shipping</h3>
                  <p className="text-sm text-gray-600">2-3 business days</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">${shippingCost.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex justify-between">
        <Button onClick={prevStep} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={nextStep} className="bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90">
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-horizop-navy mb-2">Payment & Review</h2>
        <p className="text-gray-600">Review your order and choose payment method</p>
      </div>
      
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping ({shippingType.toLowerCase()}):</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-4">
          <Label>Payment Method</Label>
          <div className="grid grid-cols-2 gap-4">
            <Card 
              className={`cursor-pointer transition-all ${
                paymentMethod === 'STRIPE' ? 'ring-2 ring-horizop-gold' : ''
              }`}
              onClick={() => setPaymentMethod('STRIPE')}
            >
              <CardContent className="p-4 text-center">
                <CreditCard className="h-8 w-8 text-horizop-gold mx-auto mb-2" />
                <p className="font-semibold">Stripe</p>
                <p className="text-sm text-gray-600">Credit/Debit Cards</p>
              </CardContent>
            </Card>
            
            <Card 
              className={`cursor-pointer transition-all ${
                paymentMethod === 'FLOUCI' ? 'ring-2 ring-horizop-gold' : ''
              }`}
              onClick={() => setPaymentMethod('FLOUCI')}
            >
              <CardContent className="p-4 text-center">
                <Lock className="h-8 w-8 text-horizop-gold mx-auto mb-2" />
                <p className="font-semibold">Flouci</p>
                <p className="text-sm text-gray-600">Digital Wallet</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between">
        <Button onClick={prevStep} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button 
          onClick={handlePurchase} 
          disabled={isProcessing}
          className="bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
        >
          {isProcessing ? 'Processing...' : `Pay $${finalTotal.toFixed(2)}`}
        </Button>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-horizop-navy">Complete Purchase</h1>
          <Button onClick={onClose} variant="ghost" size="sm">
            ×
          </Button>
        </div>
        
        <div className="mb-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step <= currentStep 
                    ? 'bg-horizop-gold text-horizop-navy' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-12 h-1 mx-2 ${
                    step < currentStep ? 'bg-horizop-gold' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
        
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </div>
    </div>
  );
};

export default PurchaseFlow; 