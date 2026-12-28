import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Facebook, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return <footer className="site-footer">
    <div className="footer-top">
      <div className="footer-brand-block">
        <Link to="/" className="brand-lockup footer-logo" aria-label="Moxlino home">
          <img className="brand-logo-img" src="public/images/moxlino-logo-dark.png" alt="Moxlino" width="180" height="54" />
        </Link>
        <p>A little bit of everything.<br />A whole lot of good finds.</p>
        <div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a><a href="https://facebook.com" aria-label="Facebook"><Facebook size={17} /></a><a href="https://youtube.com" aria-label="YouTube"><Youtube size={17} /></a></div>
      </div>
      <div className="footer-column"><h4>Explore</h4><Link to="/shop">Shop all</Link><Link to="/brands">Our brands</Link><Link to="/blogs">Journal</Link><Link to="/shop?category=Home">Home & living</Link><Link to="/shop?category=Tech">Tech & gadgets</Link></div>
      <div className="footer-column"><h4>Help & info</h4><Link to="/about">About Moxlino</Link><Link to="/contact">Contact us</Link><Link to="/faq">FAQs</Link><Link to="/shipping">Shipping info</Link><Link to="/returns">Returns & exchanges</Link></div>
      <div className="footer-newsletter"><span className="eyebrow">THE GOOD FINDS LETTER</span><h3>A little good<br />in your inbox.</h3><p>New drops, thoughtful picks, and notes from our world.</p><form onSubmit={(e) => { e.preventDefault(); alert('Thanks for subscribing! Connect this form to an email service when you add a backend.'); }}><Mail size={17} /><input type="email" placeholder="Your email address" required /><button aria-label="Subscribe"><ArrowRight size={18} /></button></form><small>By subscribing, you agree to receive our emails. Unsubscribe anytime.</small></div>
    </div>
    <div className="footer-bottom"><span>© {year} Moxlino. All rights reserved.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><span className="footer-locale">United States · USD $</span></div></div>
  </footer>;
}
