import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, Package } from 'lucide-react';
import PurchaseFlow from '@/components/PurchaseFlow';

const Cart: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart, isCartEmpty } = useCart();
  const [isPurchaseFlowOpen, setIsPurchaseFlowOpen] = useState(false);

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      toast.success('Item removed from cart');
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (isCartEmpty()) {
      toast.error('Your cart is empty');
      return;
    }
    setIsPurchaseFlowOpen(true);
  };

  const handleContinueShopping = () => {
    navigate('/store');
  };

  const handleClearCart = () => {
    clearCart();
    toast.success('Cart cleared');
  };

  if (isCartEmpty()) {
    return (
      <div className="min-h-screen bg-horizop-ivory flex items-center justify-center">
        <div className="text-center">
          <div className="bg-white rounded-lg p-8 shadow-lg max-w-md mx-auto">
            <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-horizop-navy mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added any products to your cart yet.</p>
            <Button
              onClick={handleContinueShopping}
              className="bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-horizop-ivory">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <ShoppingCart className="h-8 w-8 text-horizop-gold" />
            <h1 className="text-3xl font-bold text-horizop-navy">Shopping Cart</h1>
            <Badge variant="secondary" className="text-sm">
              {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </Badge>
          </div>
          <Button
            onClick={handleClearCart}
            variant="outline"
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={`${item.id}-${JSON.stringify(item.options)}`} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image || '/images/placeholder-product.png'}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-horizop-navy">{item.name}</h3>
                      <p className="text-gray-600 text-sm">SKU: {item.id}</p>
                      {item.options && Object.keys(item.options).length > 0 && (
                        <div className="mt-1">
                          {Object.entries(item.options).map(([key, value]) => (
                            <Badge key={key} variant="outline" className="mr-1 text-xs">
                              {key}: {value}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-horizop-gold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <Button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      onClick={() => handleQuantityChange(item.id, 0)}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-horizop-gold" />
                  <span>Order Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div key={`${item.id}-${JSON.stringify(item.options)}`} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="font-semibold">
                      {getCartTotal() > 500 ? 'FREE' : '$15.00'}
                    </span>
                  </div>
                  <div className="border-t pt-2 flex justify-between text-lg font-bold text-horizop-navy">
                    <span>Total:</span>
                    <span className="text-horizop-gold">
                      ${(getCartTotal() + (getCartTotal() > 500 ? 0 : 15)).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-horizop-gold text-horizop-navy hover:bg-horizop-gold/90 py-3"
                    size="lg"
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Proceed to Checkout
                  </Button>
                  <Button
                    onClick={handleContinueShopping}
                    variant="outline"
                    className="w-full"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Continue Shopping
                  </Button>
                </div>

                {/* Shipping Info */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2">Shipping Information</h4>
                  <p className="text-xs text-gray-600 mb-2">
                    Free shipping on orders over $500
                  </p>
                  <p className="text-xs text-gray-600">
                    Standard shipping: 5-7 business days<br />
                    Express shipping: 2-3 business days
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Purchase Flow */}
      <PurchaseFlow 
        isOpen={isPurchaseFlowOpen} 
        onClose={() => setIsPurchaseFlowOpen(false)} 
      />
    </div>
  );
};

export default Cart; 