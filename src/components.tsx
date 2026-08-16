import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  Search, Heart, ShoppingCart, Menu, X, Star, 
  Minus, Plus, Check, ArrowRight, Info, AlertTriangle
} from 'lucide-react';
import { useCart, useWishlist } from './store';
import { Product } from './types';

// ==========================================
// RATING COMPONENT
// ==========================================
export const Rating: React.FC<{ rating: number; count?: number; size?: number }> = ({ 
  rating, count, size = 16 
}) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center text-amber-500">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`f-${i}`} size={size} fill="currentColor" stroke="none" />
        ))}
        {hasHalfStar && (
          <div className="relative inline-block text-amber-500">
            {/* Half star can be represented by layering a full star behind a clipped one, or just a custom icon. 
                Using a split SVG for absolute pixel perfection: */}
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star">
              <defs>
                <linearGradient id="half">
                  <stop offset="50%" stopColor="currentColor" />
                  <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                </linearGradient>
              </defs>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half)" stroke="currentColor" />
            </svg>
          </div>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`e-${i}`} size={size} strokeWidth={2} />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-charcoal-700 ml-1">({count})</span>
      )}
    </div>
  );
};

// ==========================================
// TOAST NOTIFICATION COMPONENT
// ==========================================
export const Toast: React.FC = () => {
  const { toast } = useCart();
  
  if (!toast) return null;

  const bgClass = 
    toast.type === 'success' ? 'bg-charcoal-950 text-white' : 
    toast.type === 'error' ? 'bg-red-600 text-white' : 
    'bg-accent-600 text-white';

  const icon = 
    toast.type === 'success' ? <Check size={18} className="text-emerald-400" /> : 
    toast.type === 'error' ? <AlertTriangle size={18} className="text-white" /> : 
    <Info size={18} className="text-white" />;

  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl animate-slide-up ${bgClass} border border-charcoal-800 max-w-sm w-[90%]`}>
      <div className="flex-shrink-0">{icon}</div>
      <p className="text-sm font-medium tracking-wide">{toast.message}</p>
    </div>
  );
};

// ==========================================
// SEARCH BAR OVERLAY
// ==========================================
interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      onClose();
      setQuery('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-charcoal-950/80 backdrop-blur-md z-50 flex items-start justify-center pt-24 px-4">
      <div className="absolute inset-0" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-6 border border-charcoal-200/50 animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-charcoal-700 hover:text-charcoal-950 p-2 rounded-full hover:bg-charcoal-100 transition-colors"
          aria-label="Close search"
        >
          <X size={20} />
        </button>
        <h3 className="text-lg font-semibold tracking-tight text-charcoal-950 mb-4">Search NOVA Store</h3>
        <form onSubmit={handleSubmit} className="relative">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search by name, category, description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-charcoal-100 border-none rounded-xl text-charcoal-950 placeholder-charcoal-700 focus:outline-none focus:ring-2 focus:ring-accent-600 text-lg"
          />
          <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-700" />
        </form>
        <div className="mt-6 flex flex-wrap gap-2 items-center text-sm text-charcoal-700">
          <span>Popular:</span>
          {['Headphones', 'Sneakers', 'Lamp', 'Serum', 'Watch', 'Mat'].map((term) => (
            <button
              key={term}
              onClick={() => {
                navigate(`/search?q=${encodeURIComponent(term)}`);
                onClose();
              }}
              className="px-3 py-1 rounded-full bg-charcoal-100 hover:bg-accent-50 hover:text-accent-600 font-medium transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// PRODUCT CARD COMPONENT
// ==========================================
export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isAdding, setIsAdding] = useState(false);
  const navigate = useNavigate();

  const isWishlisted = isInWishlist(product.id);
  const hasDiscount = product.originalPrice > product.price;
  const discountPct = hasDiscount 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card navigation click trigger
    if (!product.inStock) return;
    
    setIsAdding(true);
    // Use default color (first index)
    const defaultColor = product.colors[0];
    const defaultSize = product.sizes ? product.sizes[0] : undefined;
    
    addToCart(product, 1, defaultColor, defaultSize);
    setTimeout(() => setIsAdding(false), 800);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div 
      onClick={() => navigate(`/products/${product.id}`)}
      className="group relative bg-white border border-charcoal-200/40 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      {/* Product Image Section */}
      <div className="relative aspect-square w-full bg-charcoal-100 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          onError={(e) => {
            // Fallback for broken images
            (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80';
          }}
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2 pointer-events-none">
          {product.isNew && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-accent-600 text-white rounded-md shadow-sm">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-charcoal-950 text-white rounded-md shadow-sm">
              -{discountPct}%
            </span>
          )}
          {!product.inStock && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-charcoal-700/80 backdrop-blur-xs text-white rounded-md">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute right-3 top-3 p-2.5 rounded-full bg-white/90 hover:bg-white shadow-md hover:scale-110 active:scale-95 text-charcoal-700 hover:text-red-500 transition-all duration-200 z-10"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart 
            size={18} 
            className={isWishlisted ? "fill-red-500 text-red-500 scale-110 transition-transform" : "transition-transform"} 
          />
        </button>
      </div>

      {/* Info Details Section */}
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-[11px] font-bold uppercase tracking-widest text-charcoal-700 mb-1 block">
          {product.category}
        </span>
        <h4 className="font-semibold text-charcoal-950 text-sm group-hover:text-accent-600 transition-colors line-clamp-1 mb-1">
          {product.name}
        </h4>

        {/* Rating */}
        <div className="mb-3">
          <Rating rating={product.rating} count={product.reviews.length} size={14} />
        </div>

        {/* Price & Cart CTA Row */}
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-charcoal-100">
          <div className="flex flex-col">
            {hasDiscount ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-charcoal-950">${product.price}</span>
                <span className="text-xs text-charcoal-700 line-through">${product.originalPrice}</span>
              </div>
            ) : (
              <span className="text-base font-bold text-charcoal-950">${product.price}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`p-2.5 rounded-xl border border-charcoal-200/80 transition-all duration-200 flex items-center justify-center gap-1.5 ${
              !product.inStock 
                ? 'bg-charcoal-100 text-charcoal-700 cursor-not-allowed border-none' 
                : isAdding
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white hover:bg-charcoal-950 hover:text-white hover:border-charcoal-950 active:scale-95 text-charcoal-950'
            }`}
            aria-label="Add to cart"
          >
            {isAdding ? (
              <Check size={16} className="animate-fade-in" />
            ) : (
              <ShoppingCart size={16} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// QUANTITY SELECTOR
// ==========================================
interface QuantitySelectorProps {
  quantity: number;
  onChange: (val: number) => void;
  max?: number;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({ 
  quantity, onChange, max = 99 
}) => {
  const handleDecrement = () => {
    if (quantity > 1) onChange(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div className="flex items-center bg-charcoal-100 rounded-xl px-2 py-1 border border-charcoal-200/40 w-fit">
      <button 
        onClick={handleDecrement}
        disabled={quantity <= 1}
        className="p-1.5 text-charcoal-700 hover:text-charcoal-950 disabled:opacity-30 disabled:hover:text-charcoal-700 transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus size={15} />
      </button>
      <span className="w-10 text-center text-sm font-semibold text-charcoal-950 select-none">
        {quantity}
      </span>
      <button 
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="p-1.5 text-charcoal-700 hover:text-charcoal-950 disabled:opacity-30 disabled:hover:text-charcoal-700 transition-colors"
        aria-label="Increase quantity"
      >
        <Plus size={15} />
      </button>
    </div>
  );
};

// ==========================================
// DEMO CHECKOUT MODAL
// ==========================================
interface DemoCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
}

export const DemoCheckoutModal: React.FC<DemoCheckoutModalProps> = ({ 
  isOpen, onClose, totalAmount 
}) => {
  const { clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', zip: '', cardName: '', cardNumber: '', cardExpiry: '', cardCvc: ''
  });
  const [step, setStep] = useState<1 | 2>(1); // 1: Info & Card, 2: Success
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormData({
        name: '', email: '', address: '', city: '', zip: '', cardName: '', cardNumber: '', cardExpiry: '', cardCvc: ''
      });
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.address.trim()) newErrors.address = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.trim()) newErrors.zip = 'ZIP code is required';
    if (!formData.cardName.trim()) newErrors.cardName = 'Name on card is required';
    if (!formData.cardNumber.trim() || formData.cardNumber.replace(/\s/g, '').length < 16) {
      newErrors.cardNumber = 'Valid 16-digit card number is required';
    }
    if (!formData.cardExpiry.trim()) newErrors.cardExpiry = 'Required';
    if (!formData.cardCvc.trim() || formData.cardCvc.length < 3) newErrors.cardCvc = 'Required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setStep(2);
      clearCart();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-charcoal-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" onClick={step === 1 ? onClose : undefined}></div>
      
      <div className="relative bg-white w-full max-w-xl rounded-2xl shadow-2xl p-6 border border-charcoal-200/50 max-h-[90vh] overflow-y-auto animate-fade-in">
        
        {step === 1 ? (
          <>
            <button 
              onClick={onClose}
              className="absolute right-4 top-4 text-charcoal-700 hover:text-charcoal-950 p-2 rounded-full hover:bg-charcoal-100 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-charcoal-950">Demo Checkout</h3>
              <p className="text-sm text-charcoal-700 mt-1">
                NOVA is a portfolio project. Experience the complete checkout flow with this mock form.
              </p>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-5">
              {/* Shipping Info */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-charcoal-700 border-b border-charcoal-100 pb-1.5">
                  Shipping Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-charcoal-700 mb-1">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.name ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                      placeholder="Jane Doe"
                    />
                    {errors.name && <span className="text-[10px] text-red-500">{errors.name}</span>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-charcoal-700 mb-1">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.email ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                      placeholder="jane@example.com"
                    />
                    {errors.email && <span className="text-[10px] text-red-500">{errors.email}</span>}
                  </div>
                </div>
                <div>
                  <label htmlFor="address" className="block text-xs font-semibold text-charcoal-700 mb-1">Street Address</label>
                  <input
                    id="address"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.address ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                    placeholder="123 Modern Living St"
                  />
                  {errors.address && <span className="text-[10px] text-red-500">{errors.address}</span>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-charcoal-700 mb-1">City</label>
                    <input
                      id="city"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.city ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                      placeholder="San Francisco"
                    />
                    {errors.city && <span className="text-[10px] text-red-500">{errors.city}</span>}
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-xs font-semibold text-charcoal-700 mb-1">ZIP / Postal Code</label>
                    <input
                      id="zip"
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.zip ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                      placeholder="94103"
                    />
                    {errors.zip && <span className="text-[10px] text-red-500">{errors.zip}</span>}
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-charcoal-700 border-b border-charcoal-100 pb-1.5">
                  Payment Details (Demo Cards Only)
                </h4>
                <div>
                  <label htmlFor="cardName" className="block text-xs font-semibold text-charcoal-700 mb-1">Name on Card</label>
                  <input
                    id="cardName"
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.cardName ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                    placeholder="Jane Doe"
                  />
                  {errors.cardName && <span className="text-[10px] text-red-500">{errors.cardName}</span>}
                </div>
                <div>
                  <label htmlFor="cardNumber" className="block text-xs font-semibold text-charcoal-700 mb-1">Card Number</label>
                  <input
                    id="cardNumber"
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.cardNumber ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                    placeholder="4111 2222 3333 4444"
                    maxLength={19}
                  />
                  {errors.cardNumber && <span className="text-[10px] text-red-500">{errors.cardNumber}</span>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cardExpiry" className="block text-xs font-semibold text-charcoal-700 mb-1">Expiration Date</label>
                    <input
                      id="cardExpiry"
                      type="text"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.cardExpiry ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.cardExpiry && <span className="text-[10px] text-red-500">{errors.cardExpiry}</span>}
                  </div>
                  <div>
                    <label htmlFor="cardCvc" className="block text-xs font-semibold text-charcoal-700 mb-1">CVC / CVV</label>
                    <input
                      id="cardCvc"
                      type="password"
                      name="cardCvc"
                      value={formData.cardCvc}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 bg-charcoal-100/50 border ${errors.cardCvc ? 'border-red-500' : 'border-charcoal-200/40'} rounded-lg text-sm`}
                      placeholder="•••"
                      maxLength={4}
                    />
                    {errors.cardCvc && <span className="text-[10px] text-red-500">{errors.cardCvc}</span>}
                  </div>
                </div>
              </div>

              {/* Total display & submit button */}
              <div className="pt-4 border-t border-charcoal-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-charcoal-750 block">Amount to charge:</span>
                  <span className="text-lg font-bold text-charcoal-950">${totalAmount.toFixed(2)}</span>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-charcoal-950 text-white hover:bg-accent-600 transition-colors font-medium rounded-xl text-sm"
                >
                  Pay & Complete Order
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check size={32} />
            </div>
            <h3 className="text-2xl font-bold text-charcoal-950">Thank you, {formData.name}!</h3>
            <p className="text-charcoal-700 text-sm max-w-sm mx-auto">
              Your mock order has been completed successfully. Since this is a demo e-commerce store, no charges were processed and no shipping will occur.
            </p>
            <div className="p-4 bg-accent-50 rounded-xl max-w-sm mx-auto text-left text-xs text-accent-800 flex items-start gap-3">
              <Info size={16} className="flex-shrink-0 mt-0.5" />
              <span>
                <strong>Developer Note:</strong> Local storage states for Cart have been successfully cleared. You can review full project details and source code in the GitHub repository.
              </span>
            </div>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-3 bg-charcoal-950 text-white hover:bg-charcoal-900 rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2"
            >
              Return to Store <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// HEADER NAVIGATION COMPONENT
// ==========================================
export const Header: React.FC = () => {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Sync menu open with scroll locking
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'About', path: '/about' }
  ];

  const categoriesList = [
    'Electronics', 'Fashion', 'Home', 'Accessories', 'Sports', 'Beauty'
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-charcoal-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link 
              to="/" 
              className="text-2xl font-bold tracking-widest text-charcoal-950 hover:text-accent-600 transition-colors"
            >
              NOVA
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => 
                    `text-[14px] font-medium tracking-wide transition-colors ${
                      isActive ? 'text-accent-600' : 'text-charcoal-700 hover:text-charcoal-950'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              {/* Categories Dropdown in Desktop Nav */}
              <div className="relative group">
                <button className="text-[14px] font-medium tracking-wide text-charcoal-700 hover:text-charcoal-950 flex items-center gap-1.5 transition-colors cursor-pointer">
                  Categories
                  <svg className="w-4 h-4 transition-transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </button>
                {/* Dropdown menu */}
                <div className="absolute top-full left-0 mt-1 bg-white border border-charcoal-200/40 rounded-xl shadow-lg py-2 w-48 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                  {categoriesList.map((cat) => (
                    <Link
                      key={cat}
                      to={`/category/${cat.toLowerCase()}`}
                      className="block px-4 py-2 text-sm text-charcoal-700 hover:bg-charcoal-100 hover:text-charcoal-950 transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Desktop Action Icons */}
            <div className="hidden md:flex items-center gap-5">
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-1.5 text-charcoal-700 hover:text-charcoal-950 transition-colors"
                aria-label="Search products"
              >
                <Search size={20} />
              </button>

              <Link 
                to="/wishlist" 
                className="p-1.5 text-charcoal-700 hover:text-charcoal-950 transition-colors relative"
                aria-label="View Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link 
                to="/cart" 
                className="p-1.5 text-charcoal-700 hover:text-charcoal-950 transition-colors relative"
                aria-label="View Cart"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-accent-600 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Actions and Burger Toggle */}
            <div className="flex md:hidden items-center gap-4">
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-1.5 text-charcoal-700 hover:text-charcoal-950"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              <Link to="/cart" className="p-1.5 text-charcoal-700 hover:text-charcoal-950 relative" aria-label="Cart">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-accent-600 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-charcoal-700 hover:text-charcoal-950 focus:outline-none"
                aria-label="Open menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay Container */}
      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-charcoal-950/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          {/* Drawer Menu Panel */}
          <div className="relative flex-grow max-w-xs bg-white w-full h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-fade-in">
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-charcoal-100 pb-4">
                <span className="text-xl font-bold tracking-widest text-charcoal-950">NOVA</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-charcoal-750 hover:text-charcoal-950"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Main Links */}
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-semibold text-charcoal-900 hover:text-accent-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                
                {/* Wishlist Link inside Mobile Menu */}
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-semibold text-charcoal-900 hover:text-accent-600 transition-colors flex items-center justify-between"
                >
                  <span>Wishlist</span>
                  {wishlistCount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              </nav>

              {/* Mobile Categories list */}
              <div className="space-y-3 pt-4 border-t border-charcoal-100">
                <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal-700">Categories</h4>
                <div className="grid grid-cols-2 gap-2">
                  {categoriesList.map((cat) => (
                    <Link
                      key={cat}
                      to={`/category/${cat.toLowerCase()}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 bg-charcoal-100/60 text-charcoal-700 hover:bg-accent-50 hover:text-accent-600 rounded-lg text-sm font-medium transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Info details */}
            <div className="pt-6 border-t border-charcoal-100 text-xs text-charcoal-700">
              <p className="font-semibold text-charcoal-950">NOVA Lifestyle Store</p>
              <p className="mt-1">Modern products. Better living.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ==========================================
// FOOTER COMPONENT
// ==========================================
export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-charcoal-200/50 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-charcoal-200/30">
          {/* Logo & Slogan Column */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <span className="text-xl font-bold tracking-widest text-charcoal-950">NOVA</span>
            <p className="text-charcoal-700 text-sm max-w-sm">
              Modern products. Better living. Explore thoughtfully selected essentials, technology, fashion, and lifestyle products designed for everyday living.
            </p>
          </div>

          {/* Quick links Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal-900">Navigation</h4>
            <ul className="space-y-2 text-sm text-charcoal-700">
              <li><Link to="/" className="hover:text-accent-600 transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-accent-600 transition-colors">Shop Catalog</Link></li>
              <li><Link to="/about" className="hover:text-accent-600 transition-colors">About Us</Link></li>
              <li><Link to="/wishlist" className="hover:text-accent-600 transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          {/* Categories Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal-900">Shop Categories</h4>
            <ul className="space-y-2 text-sm text-charcoal-700">
              {['Electronics', 'Fashion', 'Home', 'Accessories', 'Sports', 'Beauty'].map((cat) => (
                <li key={cat}>
                  <Link 
                    to={`/category/${cat.toLowerCase()}`} 
                    className="hover:text-accent-600 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row copyrights */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-charcoal-700">
          <span>&copy; {new Date().getFullYear()} NOVA Store. All rights reserved.</span>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-charcoal-950 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-charcoal-950 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-charcoal-950 transition-colors">Vercel Deployment</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
