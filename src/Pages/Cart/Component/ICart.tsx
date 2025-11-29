import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../../Store/Store';
import { removeItem, updateQuantity, clearCart } from '../../Store/CartSlice';
import {
  Trash2, Plus, Minus, ArrowLeft, ShieldCheck, Truck, CreditCard,
  Leaf, CheckCircle, Info, Home, Phone, Mail, MapPin, Landmark,
  ShoppingBag, Lock, ChevronRight, Package, CreditCard as CardIcon
} from 'lucide-react';
import {
  FaGooglePay, FaCcVisa, FaCcMastercard, FaCcAmex, FaPaypal, FaRupeeSign
} from 'react-icons/fa';
import { SiPhonepe } from 'react-icons/si';
import { RiBankLine } from 'react-icons/ri';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import gsap from 'gsap';

const Cart: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  // Refs for animation
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cartListRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const checkoutFormRef = useRef<HTMLDivElement>(null);

  // Cart state
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Checkout state
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState<string | null>(null);

  // Form data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    postalCode: '400001',
    country: 'India'
  });

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = deliveryOption === 'express' ? 99 : 49;
  const tax = subtotal * 0.05;
  const total = subtotal + shippingFee + tax;

  // Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(headerRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      if (!showCheckout && cartItems.length > 0) {
        // Cart List Animation
        gsap.from(cartListRef.current?.children || [], {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.2
        });

        // Summary Animation
        gsap.from(summaryRef.current, {
          x: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.4
        });
      }

      if (showCheckout) {
        // Checkout Form Animation
        gsap.from(checkoutFormRef.current?.children || [], {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out'
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [showCheckout, cartItems.length]);

  const handleRemove = (id: number) => {
    dispatch(removeItem(id));
    toast.error('Item removed from cart!');
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ id, quantity }));
    } else {
      handleRemove(id);
    }
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.error('Cart cleared!');
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
    setShowCheckout(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardDetails({
      ...cardDetails,
      [name]: value
    });
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    return parts.length ? parts.join(' ') : value;
  };

  const simulatePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsPaymentSuccess(true);

      setTimeout(() => {
        dispatch(clearCart());
        setShowCheckout(false);
        toast.success('Order placed successfully!');
      }, 3000);
    }, 3000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    simulatePayment();
  };

  useEffect(() => {
    if (isPaymentSuccess) {
      window.scrollTo(0, 0);
    }
  }, [isPaymentSuccess]);

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-amber-100 selection:text-amber-900">
      <ToastContainer position="top-right" autoClose={2000} theme="colored" />

      {/* Modern Header */}
      <header ref={headerRef} className="bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 text-white">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Anand<span className="text-green-600">Agro</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-500">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>100% Secure Payment</span>
            </div>
            <div className="w-px h-6 bg-gray-200 hidden md:block" />
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5 text-gray-600" />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Payment Success Overlay */}
      {isPaymentSuccess && (
        <div className="fixed inset-0 z-[60] bg-white/90 backdrop-blur-md flex items-center justify-center">
          <div className="text-center animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
            <p className="text-gray-500 mb-8">Thank you for your order. Redirecting...</p>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!showCheckout ? (
          // Cart View
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                <p className="text-gray-500 mt-1">
                  You have {cartItems.length} items in your cart
                </p>
              </div>
              <button
                onClick={() => navigate('/')}
                className="group flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-amber-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Continue Shopping
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100">
                <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingBag className="w-16 h-16 text-gray-300" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                  Looks like you haven't added any items yet. Explore our premium collection of organic jaggery.
                </p>
                <button
                  onClick={() => navigate('/products')}
                  className="px-8 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all hover:shadow-lg hover:-translate-y-0.5"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-6" ref={cartListRef}>
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="divide-y divide-gray-100">
                      {cartItems.map((item) => (
                        <div key={item.id} className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 group hover:bg-gray-50/50 transition-colors">
                          <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0 relative">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover mix-blend-multiply"
                            />
                          </div>

                          <div className="flex-1 flex flex-col justify-between">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                                <p className="text-sm text-gray-500">500g Pack • Organic</p>
                              </div>
                              <p className="text-lg font-bold text-gray-900">₹{item.price.toFixed(2)}</p>
                            </div>

                            <div className="flex items-center justify-between mt-4 sm:mt-0">
                              <div className="flex items-center gap-4">
                                <div className="flex items-center bg-gray-100 rounded-xl p-1">
                                  <button
                                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-gray-600 shadow-sm hover:text-amber-600 transition-colors"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="w-10 text-center font-semibold text-gray-900 text-sm">{item.quantity}</span>
                                  <button
                                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-gray-600 shadow-sm hover:text-amber-600 transition-colors"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>
                                <button
                                  onClick={() => handleRemove(item.id)}
                                  className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                              <p className="font-bold text-amber-600">₹{(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                      <button
                        onClick={handleClearCart}
                        className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                      >
                        Clear Cart
                      </button>
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1" ref={summaryRef}>
                  <div className="bg-white rounded-3xl shadow-lg shadow-gray-200/50 p-8 sticky top-24 border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span className="font-medium text-green-600">
                          {shippingFee === 0 ? 'Free' : `₹${shippingFee.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Tax (5%)</span>
                        <span className="font-medium text-gray-900">₹{tax.toFixed(2)}</span>
                      </div>
                      <div className="h-px bg-gray-100 my-4" />
                      <div className="flex justify-between items-end">
                        <span className="text-lg font-bold text-gray-900">Total</span>
                        <div className="text-right">
                          <span className="text-3xl font-bold text-gray-900">₹{total.toFixed(2)}</span>
                          <p className="text-xs text-gray-500 mt-1">Including all taxes</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleProceedToCheckout}
                      className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 group"
                    >
                      Checkout
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="mt-6 flex items-center justify-center gap-4 text-gray-400">
                      <FaCcVisa className="text-2xl" />
                      <FaCcMastercard className="text-2xl" />
                      <FaGooglePay className="text-2xl" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Checkout View
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <button
                onClick={() => setShowCheckout(false)}
                className="flex items-center text-gray-500 hover:text-gray-900 transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Cart
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Secure Checkout</h1>
            </div>

            <div className="grid md:grid-cols-3 gap-8" ref={checkoutFormRef}>
              <div className="md:col-span-2 space-y-6">
                <form onSubmit={handleSubmitOrder} id="checkout-form" className="space-y-6">
                  {/* Contact Info */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                        <Phone className="w-4 h-4" />
                      </div>
                      Contact Details
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text" placeholder="First Name" required
                        className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                        value={formData.firstName} onChange={handleInputChange} name="firstName"
                      />
                      <input
                        type="text" placeholder="Last Name" required
                        className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                        value={formData.lastName} onChange={handleInputChange} name="lastName"
                      />
                      <input
                        type="email" placeholder="Email Address" required
                        className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all col-span-2"
                        value={formData.email} onChange={handleInputChange} name="email"
                      />
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <MapPin className="w-4 h-4" />
                      </div>
                      Shipping Address
                    </h2>
                    <div className="space-y-4">
                      <input
                        type="text" placeholder="Address Line 1" required
                        className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                        value={formData.address} onChange={handleInputChange} name="address"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text" placeholder="City" required
                          className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                          value={formData.city} onChange={handleInputChange} name="city"
                        />
                        <input
                          type="text" placeholder="Postal Code" required
                          className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                          value={formData.postalCode} onChange={handleInputChange} name="postalCode"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      Payment Method
                    </h2>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {['card', 'upi', 'netbanking', 'cod'].map((method) => (
                        <div
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3 ${paymentMethod === method
                              ? 'border-green-500 bg-green-50/50'
                              : 'border-gray-100 hover:border-gray-200'
                            }`}
                        >
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === method ? 'border-green-500' : 'border-gray-300'
                            }`}>
                            {paymentMethod === method && <div className="w-2 h-2 bg-green-500 rounded-full" />}
                          </div>
                          <span className="font-medium capitalize">{method === 'cod' ? 'Cash on Delivery' : method}</span>
                        </div>
                      ))}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                        <input
                          type="text" placeholder="Card Number"
                          className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                          value={formatCardNumber(cardDetails.cardNumber)}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: formatCardNumber(e.target.value).replace(/\s/g, '') })}
                          maxLength={19}
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text" placeholder="MM/YY"
                            className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                            value={cardDetails.expiry} onChange={handleCardChange} name="expiry"
                          />
                          <input
                            type="text" placeholder="CVV"
                            className="w-full px-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-amber-500 focus:ring-0 transition-all"
                            value={cardDetails.cvv} onChange={handleCardChange} name="cvv"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              </div>

              <div className="md:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
                  <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-3 mb-6">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.title} x {item.quantity}</span>
                        <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 pt-4 mb-6">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    type="submit" form="checkout-form"
                    disabled={isProcessing}
                    className="w-full py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isProcessing ? 'Processing...' : `Pay ₹${total.toFixed(2)}`}
                  </button>
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <Lock className="w-3 h-3" />
                    Secure SSL Encryption
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
