import { ArrowRight } from 'lucide-react';
export default function NewsletterStrip() {
  return <section className="newsletter-strip"><div><span className="eyebrow">GOOD THINGS, OCCASIONALLY</span><h2>Find a little more <em>good.</em></h2><p>Get first looks at new brands, fresh drops, and the things we love.</p></div><form onSubmit={(e) => { e.preventDefault(); alert('You’re on the list! Connect an email provider to collect subscribers.'); }}><input type="email" placeholder="Enter your email address" aria-label="Email address" required /><button type="submit">Join the list <ArrowRight size={17} /></button></form></section>;
}
