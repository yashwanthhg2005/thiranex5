import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './store';
import { Header, Footer, Toast } from './components';
import { 
  Home, Products, ProductDetails, Category, 
  Search, Cart, Wishlist, About, NotFound 
} from './pages';

const App: React.FC = () => {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          {/* Sticky responsive navigation */}
          <Header />
          
          {/* Main content body */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/category/:category" element={<Category />} />
              <Route path="/search" element={<Search />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/about" element={<About />} />
              
              {/* Client-side 404 Routing */}
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </main>
          
          {/* Global Footer */}
          <Footer />
          
          {/* Global Toast Alert Notifications */}
          <Toast />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
};

export default App;
