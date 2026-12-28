import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { StoreProvider } from './context/StoreContext';
import { HomePage, ShopPage, ProductPage, CartPage, CheckoutPage, OrderConfirmationPage, WishlistPage, BrandsPage, InfoPage } from './pages/Pages';
import { BlogPage, BlogPostPage } from './pages/BlogPage';
import './styles.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function Layout() {
  return <><ScrollToTop /><Header /><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/shop" element={<ShopPage />} />
    <Route path="/product/:id" element={<ProductPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/checkout" element={<CheckoutPage />} />
    <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
    <Route path="/wishlist" element={<WishlistPage />} />
    <Route path="/brands" element={<BrandsPage />} />
    <Route path="/blogs" element={<BlogPage />} />
    <Route path="/blogs/:slug" element={<BlogPostPage />} />
    <Route path="/about" element={<InfoPage page="about" />} />
    <Route path="/contact" element={<InfoPage page="contact" />} />
    <Route path="/faq" element={<InfoPage page="faq" />} />
    <Route path="/shipping" element={<InfoPage page="shipping" />} />
    <Route path="/returns" element={<InfoPage page="returns" />} />
    <Route path="/privacy" element={<InfoPage page="privacy" />} />
    <Route path="/terms" element={<InfoPage page="terms" />} />
    <Route path="*" element={<main className="page-container inner-page"><div className="empty-state"><span className="eyebrow">404 / LOST YOUR WAY?</span><h1>Nothing to <em>see here.</em></h1><p>That page seems to have wandered off.</p><a href="/" className="button button-dark">Back to home</a></div></main>} />
  </Routes><Footer /></>;
}

export default function App() {
  return <StoreProvider><BrowserRouter><Layout /></BrowserRouter></StoreProvider>;
}