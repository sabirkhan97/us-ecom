import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { money } from '../lib/format';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(product.id);
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`} className="product-image-link"><img src={product.image} alt={product.name} loading="lazy" /></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button className={`quick-wish${saved ? ' is-saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => toggleWishlist(product.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
      <button className="quick-add" onClick={() => addToCart(product.id)}><ShoppingBag size={16} /><span>Quick add</span></button>
    </div>
    <div className="product-meta"><span>{product.brand}</span><span className="product-rating"><Star size={12} fill="currentColor" /> {product.rating.toFixed(1)}</span></div>
    <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
    <div className="product-price"><strong>{money(product.price)}</strong>{product.compareAt && <del>{money(product.compareAt)}</del>}</div>
  </article>;
}
