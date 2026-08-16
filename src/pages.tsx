import React, { useState, useEffect } from 'react';
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Heart, ShoppingCart, Filter, ArrowUpDown, 
  ChevronRight, Trash2, ArrowLeft, Send, Sparkles, Shield, Truck, RotateCcw,
  Check, Info, X
} from 'lucide-react';
import { products } from './data';
import { useCart, useWishlist } from './store';
import { Category as CategoryType } from './types';
import { ProductCard, Rating, QuantitySelector, DemoCheckoutModal } from './components';

// ==========================================
// HOME PAGE
// ==========================================
export const Home: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    document.title = 'NOVA — Modern Products for Modern Living';
    window.scrollTo(0, 0);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const featured = products.filter(p => p.featured).slice(0, 8);
  const categoriesList = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80', count: 4, desc: 'Laptops, sound, smart wear' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80', count: 4, desc: 'Premium organic essentials' },
    { name: 'Home', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80', count: 4, desc: 'Architectural desk & living decor' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80', count: 4, desc: 'Patina cardholders & sunglasses' },
    { name: 'Sports', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&auto=format&fit=crop&q=80', count: 4, desc: 'Intelligent home cardio tools' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?w=600&auto=format&fit=crop&q=80', count: 4, desc: 'Organic hyaluronic serums' }
  ];

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative bg-charcoal-100 py-20 md:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 z-10 text-left">
            <span className="px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase bg-accent-100 text-accent-700 rounded-full inline-block">
              Premium Lifestyle Essentials
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-charcoal-950 leading-[1.1]">
              Discover products <br />made for modern life.
            </h1>
            <p className="text-base sm:text-lg text-charcoal-700 max-w-lg leading-relaxed">
              Explore thoughtfully selected essentials, technology, fashion, and lifestyle products designed for everyday living. Elevate your routines with minimal complexity.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                to="/products"
                className="px-8 py-4 bg-charcoal-950 text-white font-medium rounded-xl hover:bg-accent-600 transition-colors shadow-lg shadow-charcoal-950/10 flex items-center gap-2 group"
              >
                Shop Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="#categories"
                className="px-8 py-4 bg-white border border-charcoal-200 text-charcoal-950 font-medium rounded-xl hover:bg-charcoal-100 hover:border-charcoal-300 transition-all"
              >
                Explore Categories
              </a>
            </div>
          </div>

          <div className="relative aspect-4/3 lg:aspect-square w-full rounded-2xl overflow-hidden shadow-2xl bg-charcoal-200">
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=80"
              alt="NOVA Lifestyle Showcase"
              className="w-full h-full object-cover"
            />
            {/* Minimal overlay box */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent-600">Featured collection</p>
                <p className="text-base font-bold text-charcoal-950 mt-0.5">The Minimalist Capsule</p>
              </div>
              <Link to="/products" className="text-sm font-bold text-charcoal-950 hover:text-accent-600 flex items-center gap-1">
                Explore <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-charcoal-950">Shop by Category</h2>
          <p className="text-sm text-charcoal-700">
            Find premium essentials curated specifically for different aspects of modern lifestyles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.map((cat) => (
            <Link 
              key={cat.name}
              to={`/category/${cat.name.toLowerCase()}`}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6 bg-charcoal-950"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/20 to-transparent"></div>
              <div className="relative text-left z-10">
                <span className="text-xs font-semibold text-accent-200 tracking-wider">
                  {cat.count} Products
                </span>
                <h3 className="text-xl font-bold text-white mt-1 mb-2 tracking-tight group-hover:text-accent-200 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-charcoal-100 font-light opacity-90">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 gap-4">
          <div className="text-left space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal-950">Featured Essentials</h2>
            <p className="text-sm text-charcoal-700">Explore some of our most loved, premium products.</p>
          </div>
          <Link 
            to="/products"
            className="text-sm font-semibold text-accent-700 hover:text-accent-800 flex items-center gap-1.5 hover:underline"
          >
            Browse entire catalog <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Value Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-charcoal-950 text-white rounded-3xl overflow-hidden p-8 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-7 space-y-6">
            <span className="px-3 py-1 bg-accent-600 text-white font-semibold text-[10px] tracking-widest uppercase rounded-md inline-block">
              Designed for longevity
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Upgrade your everyday.</h2>
            <p className="text-charcoal-100 font-light text-sm md:text-base max-w-lg leading-relaxed">
              We focus on premium lifestyle products without unnecessary complexity. Crafted with sustainable materials, smart details, and minimalist aesthetics.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
              <div className="flex gap-2 items-center">
                <Truck size={18} className="text-accent-200" />
                <span className="text-xs font-medium text-charcoal-100">Free Worldwide Delivery</span>
              </div>
              <div className="flex gap-2 items-center">
                <Shield size={18} className="text-accent-200" />
                <span className="text-xs font-medium text-charcoal-100">2 Year Guarantee</span>
              </div>
              <div className="flex gap-2 items-center">
                <RotateCcw size={18} className="text-accent-200" />
                <span className="text-xs font-medium text-charcoal-100">30-Day Free Returns</span>
              </div>
            </div>
            <div className="pt-2">
              <Link 
                to="/products"
                className="px-6 py-3 bg-white text-charcoal-950 hover:bg-accent-200 transition-colors font-semibold rounded-xl text-sm inline-flex items-center gap-2"
              >
                Explore Collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 hidden lg:block aspect-square w-full rounded-2xl overflow-hidden bg-charcoal-800">
            <img 
              src="https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800&auto=format&fit=crop&q=80" 
              alt="ErgoDraft Chair design process"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-charcoal-100 border-y border-charcoal-200/50 py-16 text-center">
        <div className="max-w-xl mx-auto px-4 space-y-4">
          <Sparkles className="mx-auto text-accent-600" size={28} />
          <h2 className="text-2xl font-bold tracking-tight text-charcoal-950">Get the latest from NOVA</h2>
          <p className="text-sm text-charcoal-700">
            Subscribe to receive launch details, exclusive portfolio collections, and editorial content directly to your inbox.
          </p>

          {subscribed ? (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-sm font-semibold animate-fade-in flex items-center justify-center gap-2">
              <Check size={18} /> Awesome! You have successfully subscribed to NOVA updates.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 bg-white border border-charcoal-200 rounded-xl text-sm text-charcoal-950 placeholder-charcoal-700 focus:outline-none focus:ring-2 focus:ring-accent-600 flex-grow"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-charcoal-950 hover:bg-accent-600 text-white font-medium rounded-xl text-sm transition-colors flex items-center justify-center gap-1.5"
              >
                Subscribe <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

// ==========================================
// SHOP / PRODUCTS PAGE
// ==========================================
export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [minRating, setMinRating] = useState<string>('0');
  const [sortBy, setSortBy] = useState<string>('Featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    document.title = 'Shop Products — NOVA';
    window.scrollTo(0, 0);
  }, []);

  // Sync category search parameters
  const queryParam = searchParams.get('q') || '';
  useEffect(() => {
    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, [queryParam]);

  const categories: ('All' | CategoryType)[] = ['All', 'Electronics', 'Fashion', 'Home', 'Accessories', 'Sports', 'Beauty'];

  // Apply filters and sorting
  const filteredProducts = products
    .filter((product) => {
      // Category Match
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;

      // Price Match
      if (minPrice && product.price < parseFloat(minPrice)) return false;
      if (maxPrice && product.price > parseFloat(maxPrice)) return false;

      // Rating Match
      if (product.rating < parseFloat(minRating)) return false;

      // Search Query Match (checks title, category, description)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesFeatures = product.features.some(f => f.toLowerCase().includes(query));
        if (!matchesName && !matchesCat && !matchesDesc && !matchesFeatures) return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'PriceLowHigh') return a.price - b.price;
      if (sortBy === 'PriceHighLow') return b.price - a.price;
      if (sortBy === 'Rating') return b.rating - a.rating;
      if (sortBy === 'Newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // Default Featured (No change as standard list handles weight)
    });

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setMinRating('0');
    setSortBy('Featured');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      <div className="mb-8 border-b border-charcoal-200/40 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-charcoal-950 tracking-tight">Product Catalog</h1>
          <p className="text-sm text-charcoal-700 mt-1">
            Showing {filteredProducts.length} of {products.length} lifestyle products
          </p>
        </div>

        {/* Sorting controls */}
        <div className="flex items-center gap-3">
          <ArrowUpDown size={16} className="text-charcoal-700" />
          <span className="text-sm font-semibold text-charcoal-750">Sort By</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 bg-white border border-charcoal-200 rounded-xl text-sm font-medium text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-accent-600"
          >
            <option value="Featured">Featured</option>
            <option value="PriceLowHigh">Price: Low to High</option>
            <option value="PriceHighLow">Price: High to Low</option>
            <option value="Rating">Highest Rated</option>
            <option value="Newest">Newest Additions</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="flex items-center justify-between border-b border-charcoal-200/50 pb-3">
            <span className="font-bold text-charcoal-950 flex items-center gap-2">
              <Filter size={16} /> Filters
            </span>
            <button
              onClick={handleClearFilters}
              className="text-xs font-semibold text-accent-700 hover:text-accent-850 hover:underline cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Search filter input */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">Search</label>
            <input
              type="text"
              placeholder="Keyword..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchParams(e.target.value ? { q: e.target.value } : {});
              }}
              className="w-full px-3 py-2.5 bg-white border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-600 placeholder-charcoal-700"
            />
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">Category</label>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left px-3 py-2 text-sm rounded-lg transition-colors font-medium ${
                    selectedCategory === cat
                      ? 'bg-charcoal-950 text-white'
                      : 'hover:bg-charcoal-100 text-charcoal-750'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">Price Range ($)</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-600"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-600"
              />
            </div>
          </div>

          {/* Rating filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">Min Rating</label>
            <div className="flex items-center gap-2">
              {[0, 3, 4, 4.5].map((val) => (
                <button
                  key={val}
                  onClick={() => setMinRating(val.toString())}
                  className={`flex-grow px-2 py-1.5 text-xs font-bold border rounded-lg transition-all ${
                    parseFloat(minRating) === val
                      ? 'bg-accent-600 text-white border-accent-600 shadow-sm'
                      : 'border-charcoal-200 text-charcoal-750 hover:bg-charcoal-100'
                  }`}
                >
                  {val === 0 ? 'Any' : `${val}★`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-charcoal-100 rounded-3xl border border-charcoal-200/30 max-w-md mx-auto space-y-4">
              <div className="text-charcoal-700 font-bold text-4xl">📭</div>
              <h3 className="text-lg font-bold text-charcoal-950">No products found</h3>
              <p className="text-sm text-charcoal-700 max-w-xs mx-auto">
                No items match your search. Try resetting your filter settings or search terms.
              </p>
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 bg-charcoal-950 text-white rounded-xl text-xs font-semibold hover:bg-accent-600 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// ==========================================
// PRODUCT DETAILS PAGE
// ==========================================
export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'Features' | 'Specs' | 'Reviews'>('Features');

  // Find product by id
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} — NOVA`;
      window.scrollTo(0, 0);
      
      // Select default states
      setSelectedColor(product.colors[0]);
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize('');
      }
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return <NotFound />;
  }

  const isWishlisted = isInWishlist(product.id);
  const hasDiscount = product.originalPrice > product.price;
  const discountPct = hasDiscount 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize || undefined);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize || undefined);
    navigate('/cart');
  };

  // Find related products (same category, excludes current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-charcoal-700 mb-8 uppercase tracking-widest">
        <Link to="/" className="hover:text-accent-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/products" className="hover:text-accent-600 transition-colors">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-accent-600 transition-colors">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-charcoal-950 truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
        {/* Left Side: Product Image */}
        <div className="bg-charcoal-100 rounded-3xl overflow-hidden aspect-square border border-charcoal-200/30 group">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80';
            }}
          />
        </div>

        {/* Right Side: Options & Purchase */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="px-3 py-1 bg-charcoal-150 text-charcoal-700 font-bold text-[10px] uppercase tracking-widest rounded-md inline-block">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-charcoal-950 tracking-tight leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-3">
              <Rating rating={product.rating} count={product.reviews.length} size={16} />
              <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="flex items-baseline gap-3.5 py-4 border-y border-charcoal-200/30">
            <span className="text-3xl font-bold text-charcoal-950">${product.price}</span>
            {hasDiscount && (
              <>
                <span className="text-base text-charcoal-700 line-through">${product.originalPrice}</span>
                <span className="px-2.5 py-1 text-xs font-bold bg-accent-600 text-white rounded-md shadow-sm">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm leading-relaxed text-charcoal-700">{product.description}</p>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <span className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
              Color: <span className="font-normal capitalize text-charcoal-950">{selectedColor.replace('#', '')}</span>
            </span>
            <div className="flex items-center gap-2.5">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    selectedColor === color
                      ? 'border-charcoal-950 ring-2 ring-accent-100 ring-offset-2 scale-110'
                      : 'border-charcoal-200 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Select color ${color}`}
                >
                  {selectedColor === color && (
                    <Check 
                      size={14} 
                      className={color === '#ffffff' || color === '#fafaf9' ? 'text-charcoal-950' : 'text-white'} 
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2.5">
              <span className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                Size: <span className="font-normal text-charcoal-950">{selectedSize}</span>
              </span>
              <div className="flex items-center gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-10 h-10 px-3 text-xs font-bold rounded-lg border transition-all ${
                      selectedSize === size
                        ? 'bg-charcoal-950 border-charcoal-950 text-white shadow-sm'
                        : 'border-charcoal-200 text-charcoal-750 hover:bg-charcoal-100 hover:border-charcoal-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity and Actions */}
          {product.inStock && (
            <div className="space-y-4 pt-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-700">Quantity</span>
                  <QuantitySelector quantity={quantity} onChange={setQuantity} />
                </div>

                <div className="flex-grow flex gap-3 pt-4 sm:pt-0">
                  <button
                    onClick={handleAddToCart}
                    className="flex-grow px-6 py-3.5 bg-white border border-charcoal-950 text-charcoal-950 hover:bg-charcoal-100 font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <ShoppingCart size={18} /> Add to Cart
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-grow px-6 py-3.5 bg-charcoal-950 text-white hover:bg-accent-600 font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-full py-3.5 border rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 ${
              isWishlisted
                ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                : 'border-charcoal-200 text-charcoal-750 hover:bg-charcoal-100 hover:text-charcoal-950'
            }`}
          >
            <Heart size={18} className={isWishlisted ? 'fill-red-600 text-red-600' : ''} />
            {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>

      {/* Tabs description section */}
      <section className="mb-20">
        <div className="flex border-b border-charcoal-200/50">
          {(['Features', 'Specs', 'Reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3.5 text-sm font-semibold tracking-wide border-b-2 transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'border-charcoal-950 text-charcoal-950'
                  : 'border-transparent text-charcoal-700 hover:text-charcoal-950'
              }`}
            >
              {tab === 'Reviews' ? `Reviews (${product.reviews.length})` : tab}
            </button>
          ))}
        </div>

        <div className="py-8 animate-fade-in">
          {activeTab === 'Features' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-charcoal-700">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 bg-accent-600 rounded-full"></div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'Specs' && (
            <div className="max-w-xl border border-charcoal-200/40 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {Object.entries(product.specs).map(([key, val], idx) => (
                    <tr 
                      key={key} 
                      className={`text-sm ${idx % 2 === 0 ? 'bg-charcoal-100/50' : 'bg-white'} border-b border-charcoal-200/20`}
                    >
                      <th className="px-4 py-3.5 font-semibold text-charcoal-900 w-1/3">{key}</th>
                      <td className="px-4 py-3.5 text-charcoal-700">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div className="space-y-6 max-w-3xl">
              {product.reviews.length === 0 ? (
                <p className="text-sm text-charcoal-700">No reviews yet. Be the first to share your thoughts!</p>
              ) : (
                product.reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-charcoal-200/30 pb-6 last:border-b-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-charcoal-950 text-sm">{rev.author}</h4>
                      <span className="text-xs text-charcoal-700 font-light">{rev.date}</span>
                    </div>
                    <Rating rating={rev.rating} size={12} />
                    <p className="text-sm text-charcoal-700 leading-relaxed font-light">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-charcoal-200/40 pt-16">
          <h3 className="text-2xl font-bold tracking-tight text-charcoal-950 mb-8">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

// ==========================================
// CATEGORY FILTER PAGE
// ==========================================
export const Category: React.FC = () => {
  const { category } = useParams<{ category: string }>();

  // Find exact uppercase category
  const displayCategory = category 
    ? category.charAt(0).toUpperCase() + category.slice(1) 
    : '';

  useEffect(() => {
    document.title = `${displayCategory} Collection — NOVA`;
    window.scrollTo(0, 0);
  }, [displayCategory]);

  const catProducts = products.filter(
    (p) => p.category.toLowerCase() === category?.toLowerCase()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      <div className="mb-12 border-b border-charcoal-200/40 pb-6 flex items-baseline justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-charcoal-950 tracking-tight">
            {displayCategory}
          </h1>
          <p className="text-sm text-charcoal-700 mt-1">
            Discover our carefully selected {displayCategory.toLowerCase()} products
          </p>
        </div>
        <Link 
          to="/products"
          className="text-xs font-bold text-accent-700 hover:text-accent-850 flex items-center gap-1 hover:underline"
        >
          View all products <ChevronRight size={14} />
        </Link>
      </div>

      {catProducts.length === 0 ? (
        <div className="text-center py-20 bg-charcoal-100 rounded-3xl">
          <h3 className="text-lg font-semibold text-charcoal-950">Invalid Category</h3>
          <p className="text-sm text-charcoal-700 mt-1 mb-4">No products found in this category.</p>
          <Link to="/products" className="px-5 py-2.5 bg-charcoal-950 text-white rounded-xl text-xs font-semibold">
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {catProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

// ==========================================
// SEARCH RESULTS PAGE
// ==========================================
export const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  useEffect(() => {
    document.title = `Search Results: "${query}" — NOVA`;
    window.scrollTo(0, 0);
  }, [query]);

  const searchResults = products.filter((product) => {
    const term = query.toLowerCase().trim();
    if (!term) return false;
    
    return (
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.features.some((f) => f.toLowerCase().includes(term))
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      <div className="mb-12 border-b border-charcoal-200/40 pb-6">
        <h1 className="text-3xl font-extrabold text-charcoal-950 tracking-tight">Search Results</h1>
        <p className="text-sm text-charcoal-700 mt-1">
          {searchResults.length} results found for &ldquo;<span className="font-semibold text-charcoal-950">{query}</span>&rdquo;
        </p>
      </div>

      {searchResults.length === 0 ? (
        <div className="text-center py-20 bg-charcoal-100 rounded-3xl max-w-md mx-auto space-y-4">
          <p className="text-sm text-charcoal-700">We couldn&apos;t find any items matching your query.</p>
          <Link to="/products" className="px-5 py-2.5 bg-charcoal-950 text-white rounded-xl text-xs font-semibold inline-block">
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {searchResults.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

// ==========================================
// CART PAGE
// ==========================================
export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    document.title = 'Shopping Cart — NOVA';
    window.scrollTo(0, 0);
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingThreshold = 150;
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 15;
  const taxCost = subtotal * 0.08; // 8% Tax
  const total = subtotal + shippingCost + taxCost;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-charcoal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-charcoal-700 text-3xl">
          🛒
        </div>
        <h1 className="text-2xl font-bold text-charcoal-950 tracking-tight">Your cart is empty</h1>
        <p className="text-sm text-charcoal-700 mt-2 max-w-sm mx-auto">
          Explore thoughtfully selected essentials, technology, fashion, and lifestyle products to fill it up.
        </p>
        <Link 
          to="/products"
          className="mt-6 px-6 py-3 bg-charcoal-950 hover:bg-accent-600 text-white rounded-xl text-sm font-semibold transition-colors inline-block"
        >
          Shop Our Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      <h1 className="text-3xl font-extrabold text-charcoal-950 tracking-tight mb-8">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart items list */}
        <div className="lg:col-span-8 space-y-4">
          <div className="hidden md:grid grid-cols-12 text-xs font-bold uppercase tracking-wider text-charcoal-700 pb-3 border-b border-charcoal-250 px-4">
            <span className="col-span-6">Product</span>
            <span className="col-span-2 text-center">Price</span>
            <span className="col-span-2 text-center">Quantity</span>
            <span className="col-span-2 text-right">Subtotal</span>
          </div>

          <div className="divide-y divide-charcoal-200/50">
            {cart.map((item, index) => {
              const itemTotal = item.product.price * item.quantity;
              return (
                <div 
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${index}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 items-center px-4 hover:bg-charcoal-100/30 rounded-xl transition-colors"
                >
                  {/* Info details */}
                  <div className="col-span-1 md:col-span-6 flex gap-4">
                    <div className="w-20 h-20 bg-charcoal-100 rounded-xl overflow-hidden flex-shrink-0 border border-charcoal-200/20">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1 text-left flex flex-col justify-center">
                      <Link to={`/products/${item.product.id}`} className="font-semibold text-sm text-charcoal-950 hover:text-accent-600 transition-colors">
                        {item.product.name}
                      </Link>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-charcoal-700">
                        <span className="flex items-center gap-1">
                          Color: 
                          <span 
                            className="w-3 h-3 rounded-full border border-charcoal-200 inline-block" 
                            style={{ backgroundColor: item.selectedColor }}
                          ></span>
                        </span>
                        {item.selectedSize && <span>Size: <strong className="text-charcoal-950">{item.selectedSize}</strong></span>}
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 text-left md:text-center text-sm font-semibold text-charcoal-950">
                    <span className="md:hidden text-xs font-normal text-charcoal-700 block mb-0.5">Price</span>
                    ${item.product.price}
                  </div>

                  {/* Quantity selector */}
                  <div className="col-span-2 flex md:justify-center items-center">
                    <div className="w-fit">
                      <QuantitySelector 
                        quantity={item.quantity} 
                        onChange={(val) => updateCartQuantity(item.product.id, item.selectedColor, item.selectedSize, val)} 
                      />
                    </div>
                  </div>

                  {/* Subtotal & trash */}
                  <div className="col-span-2 flex items-center justify-between md:justify-end gap-4 text-right text-sm font-semibold text-charcoal-950">
                    <div>
                      <span className="md:hidden text-xs font-normal text-charcoal-700 block mb-0.5">Subtotal</span>
                      ${itemTotal}
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      className="p-2 text-charcoal-700 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-charcoal-200/50 flex justify-between">
            <Link 
              to="/products"
              className="px-5 py-3 border border-charcoal-200 text-charcoal-950 hover:bg-charcoal-100 font-semibold rounded-xl text-sm transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary box */}
        <div className="lg:col-span-4 bg-white border border-charcoal-200/40 p-6 rounded-2xl shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-charcoal-950 border-b border-charcoal-100 pb-3">Order Summary</h3>
          
          <div className="space-y-2.5 text-sm text-charcoal-750">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-charcoal-950">${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between">
              <span>Shipping</span>
              {shippingCost === 0 ? (
                <span className="text-emerald-600 font-semibold">Free</span>
              ) : (
                <span className="font-semibold text-charcoal-950">${shippingCost.toFixed(2)}</span>
              )}
            </div>

            <div className="flex justify-between">
              <span>Sales Tax (8%)</span>
              <span className="font-semibold text-charcoal-950">${taxCost.toFixed(2)}</span>
            </div>

            {shippingCost > 0 && (
              <div className="p-3 bg-accent-50 rounded-xl text-xs text-accent-800 flex items-start gap-2">
                <Info size={14} className="flex-shrink-0 mt-0.5" />
                <span>Add <strong>${(shippingThreshold - subtotal).toFixed(2)}</strong> more in products to qualify for free shipping.</span>
              </div>
            )}
          </div>

          <div className="border-t border-charcoal-100 pt-4 flex justify-between font-bold text-base text-charcoal-950">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => setCheckoutOpen(true)}
            className="w-full py-4 bg-charcoal-950 text-white hover:bg-accent-600 font-semibold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {/* Demo Checkout Modal */}
      <DemoCheckoutModal 
        isOpen={checkoutOpen} 
        onClose={() => setCheckoutOpen(false)} 
        totalAmount={total} 
      />
    </div>
  );
};

// ==========================================
// WISHLIST PAGE
// ==========================================
export const Wishlist: React.FC = () => {
  const { wishlist, toggleWishlist, moveToCart } = useWishlist();

  useEffect(() => {
    document.title = 'Saved Wishlist — NOVA';
    window.scrollTo(0, 0);
  }, []);

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-charcoal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-charcoal-700 text-3xl">
          ♡
        </div>
        <h1 className="text-2xl font-bold text-charcoal-950 tracking-tight">Your wishlist is empty</h1>
        <p className="text-sm text-charcoal-700 mt-2 max-w-sm mx-auto">
          Save your favorite lifestyle items here to purchase later or keep track of stock.
        </p>
        <Link 
          to="/products"
          className="mt-6 px-6 py-3 bg-charcoal-950 hover:bg-accent-600 text-white rounded-xl text-sm font-semibold transition-colors inline-block"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
      <h1 className="text-3xl font-extrabold text-charcoal-950 tracking-tight mb-8">My Wishlist</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => {
          const defaultColor = product.colors[0];
          const defaultSize = product.sizes ? product.sizes[0] : undefined;
          
          return (
            <div 
              key={product.id}
              className="relative group bg-white border border-charcoal-200/40 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col h-full"
            >
              {/* Image box */}
              <div className="relative aspect-square w-full bg-charcoal-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute right-3 top-3 p-2 rounded-full bg-white/95 text-red-500 shadow-md hover:scale-105 active:scale-95 transition-transform"
                  aria-label="Remove from wishlist"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Info detail */}
              <div className="p-4 flex flex-col flex-grow text-left">
                <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal-700 mb-0.5">{product.category}</span>
                <Link to={`/products/${product.id}`} className="font-semibold text-charcoal-950 hover:text-accent-600 transition-colors text-sm line-clamp-1 mb-2">
                  {product.name}
                </Link>
                <div className="text-sm font-bold text-charcoal-950 mb-4">${product.price}</div>
                
                {/* CTA actions */}
                <div className="mt-auto pt-3 border-t border-charcoal-100 flex flex-col gap-2">
                  <button
                    onClick={() => moveToCart(product, defaultColor, defaultSize)}
                    disabled={!product.inStock}
                    className="w-full py-2 bg-charcoal-950 text-white hover:bg-accent-600 disabled:bg-charcoal-100 disabled:text-charcoal-700 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingCart size={14} /> Move to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ==========================================
// ABOUT PAGE
// ==========================================
export const About: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    document.title = 'About Us — NOVA';
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-left space-y-16">
      <div className="text-center max-w-xl mx-auto space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-charcoal-950">Our Story</h1>
        <p className="text-sm text-charcoal-700">Modern products. Better living.</p>
      </div>

      {/* Brand Ethos */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-charcoal-950">Who We Are</h2>
          <p className="text-sm leading-relaxed text-charcoal-700">
            Founded in 2026, NOVA is a modern design collective and concept lifestyle retail brand. We believe that the objects we surround ourselves with daily shape our experiences, clarity, and mood.
          </p>
          <p className="text-sm leading-relaxed text-charcoal-700">
            Our mission is simple: to offer a highly curated selection of premium electronics, clean fashion garments, functional home tools, and accessories that bridge aesthetic simplicity with durable utility. No clutter, no noise—just pure, high-quality essentials.
          </p>
        </div>
        <div className="aspect-video md:aspect-square bg-charcoal-100 rounded-3xl overflow-hidden border border-charcoal-200/30 shadow-md">
          <img 
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80" 
            alt="Sneakers craftsmanship detail" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Core values */}
      <section className="bg-charcoal-100 border border-charcoal-200/50 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <h3 className="font-bold text-base text-charcoal-950">Minimalist Design</h3>
          <p className="text-xs text-charcoal-700 leading-relaxed">
            Stripping away the excess. Every line, color, and function has a deliberate purpose in our design ecosystem.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-base text-charcoal-950">Premium Quality</h3>
          <p className="text-xs text-charcoal-700 leading-relaxed">
            Crafted for longevity. We work directly with responsible manufacturers who prioritize sustainable full-grain fabrics and premium components.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-base text-charcoal-950">Accessible Ethics</h3>
          <p className="text-xs text-charcoal-700 leading-relaxed">
            We bypass middlemen markups, bringing high-end designs directly to you at fair prices with complete carbon offset delivery.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-white border border-charcoal-200/40 p-8 rounded-3xl max-w-xl mx-auto shadow-sm">
        <h2 className="text-xl font-bold tracking-tight text-charcoal-950 mb-2">Get in Touch</h2>
        <p className="text-xs text-charcoal-700 mb-6">Have questions or feedback? Drop us a line below.</p>
        
        {submitted ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-sm font-semibold animate-fade-in flex items-center justify-center gap-2">
            <Check size={18} /> Message sent successfully! We will reply within 24 hours.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-charcoal-700 mb-1">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-charcoal-100/50 border border-charcoal-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-600"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-charcoal-700 mb-1">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-charcoal-100/50 border border-charcoal-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-600"
                placeholder="jane@example.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-charcoal-700 mb-1">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-charcoal-100/50 border border-charcoal-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent-600 resize-none"
                placeholder="Write your thoughts..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-charcoal-950 hover:bg-accent-600 text-white font-medium rounded-xl text-sm transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        )}
      </section>
    </div>
  );
};

// ==========================================
// NOT FOUND (404) PAGE
// ==========================================
export const NotFound: React.FC = () => {
  useEffect(() => {
    document.title = 'Page Not Found (404) — NOVA';
  }, []);

  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center space-y-6">
      <h1 className="text-8xl font-black text-charcoal-200 tracking-widest">404</h1>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-charcoal-950">Lost in minimalism?</h2>
        <p className="text-sm text-charcoal-700 leading-relaxed max-w-xs mx-auto">
          The page you are looking for does not exist, has been archived, or moved to another URL location.
        </p>
      </div>
      <div className="pt-2">
        <Link
          to="/"
          className="px-6 py-3 bg-charcoal-950 hover:bg-accent-600 text-white rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-2"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};
