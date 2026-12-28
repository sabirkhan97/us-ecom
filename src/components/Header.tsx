import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, Sun, Moon, Heart, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { cartCount, theme, setTheme } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };
  const navClass = ({ isActive }: { isActive: boolean }) => `nav-link${isActive ? ' active' : ''}`;

  return <>
    <div className="announcement"><span>Thoughtful finds. Good brands. Better everyday.</span><Link to="/shop">Explore the edit <ArrowUpRight size={13} /></Link></div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu-button" aria-label="Open navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        <Link to="/" className="brand-lockup brand-header-logo" aria-label="Moxlino home">
          <img className="brand-logo-img brand-logo-light" src="public/images/moxlino-logo.png" alt="Moxlino" width="160" height="48" />
          <img className="brand-logo-img brand-logo-dark" src="public/images/moxlino-logo-dark.png" alt="Moxlino" width="160" height="48" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/shop" className={navClass}>Shop all</NavLink>
          <NavLink to="/shop?category=Home" className="nav-link">Home</NavLink>
          <NavLink to="/shop?category=Tech" className="nav-link">Tech</NavLink>
          <NavLink to="/shop?category=Apparel" className="nav-link">Apparel</NavLink>
          <NavLink to="/brands" className={navClass}>Brands</NavLink>
          <NavLink to="/blogs" className={navClass}>Journal</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search products" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>
          <Link className="icon-button wishlist-header" to="/wishlist" aria-label="Wishlist"><Heart size={19} /></Link>
          <button className="icon-button theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}</button>
          <Link className="cart-link" to="/cart"><ShoppingBag size={19} /><span>Bag</span><b>{cartCount}</b></Link>
        </div>
      </div>
      {searchOpen && <div className="search-drawer"><form onSubmit={submitSearch} className="search-form"><Search size={19} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands, categories…" /><button type="submit">Search</button><button type="button" className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button></form></div>}
      {mobileOpen && <div className="mobile-nav">
        <NavLink to="/shop" onClick={() => setMobileOpen(false)}>Shop all <ArrowUpRight size={16} /></NavLink>
        <NavLink to="/brands" onClick={() => setMobileOpen(false)}>Brands <ArrowUpRight size={16} /></NavLink>
        <NavLink to="/blogs" onClick={() => setMobileOpen(false)}>Journal <ArrowUpRight size={16} /></NavLink>
        <NavLink to="/shop?category=Home" onClick={() => setMobileOpen(false)}>Home & living <ArrowUpRight size={16} /></NavLink>
        <NavLink to="/shop?category=Tech" onClick={() => setMobileOpen(false)}>Tech <ArrowUpRight size={16} /></NavLink>
        <NavLink to="/shop?category=Apparel" onClick={() => setMobileOpen(false)}>Apparel <ArrowUpRight size={16} /></NavLink>
        <NavLink to="/about" onClick={() => setMobileOpen(false)}>Our story <ArrowUpRight size={16} /></NavLink>
      </div>}
    </header>
  </>;
}
