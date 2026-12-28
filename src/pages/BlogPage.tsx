import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Clock3, Search } from 'lucide-react';
import blogData from '../data/blogs.json';

type BlogSection = {
  heading: string;
  paragraphs: string[];
};

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  featured?: boolean;
  content: BlogSection[];
};

const posts = blogData as BlogPost[];
const categories = ['All stories', ...Array.from(new Set(posts.map((post) => post.category)))];

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${date}T12:00:00`));
}

function BlogStyles() {
  return <style>{`
    .blog-page { padding-top: 30px; padding-bottom: 100px; }
    .blog-breadcrumb { display:flex; align-items:center; gap:8px; color:var(--muted); font-size:10px; margin:8px 0 34px; }
    .blog-breadcrumb a:hover { color:var(--text); }
    .blog-breadcrumb svg { opacity:.55; }
    .blog-intro { display:flex; align-items:flex-end; justify-content:space-between; gap:30px; padding:28px 0 42px; }
    .blog-intro h1 { margin:15px 0 14px; font-size:clamp(48px,6vw,74px); line-height:.98; font-weight:600; letter-spacing:-.075em; }
    .blog-intro h1 em, .blog-feature-copy h2 em, .blog-detail-title em { color:#8ea84a; }
    .blog-intro p { max-width:530px; margin:0; color:var(--muted); font-size:13px; line-height:1.85; }
    .blog-intro-mark { width:100px; height:100px; flex-shrink:0; display:grid; place-items:center; border-radius:50%; background:var(--accent); color:var(--accent-ink); font-size:42px; transform:rotate(10deg); }
    .blog-featured { display:grid; grid-template-columns:1.1fr .9fr; min-height:390px; margin:8px 0 68px; background:var(--surface-2); }
    .blog-feature-image { min-height:390px; overflow:hidden; }
    .blog-feature-image img { width:100%; height:100%; min-height:390px; object-fit:cover; transition:transform .6s ease; }
    .blog-featured:hover .blog-feature-image img { transform:scale(1.025); }
    .blog-feature-copy { display:flex; flex-direction:column; align-items:flex-start; justify-content:center; padding:clamp(25px,5vw,62px); }
    .blog-feature-copy h2 { max-width:510px; margin:16px 0 14px; font-size:clamp(28px,3.3vw,43px); line-height:1.12; font-weight:600; }
    .blog-feature-copy p { color:var(--muted); font-size:12px; line-height:1.85; margin:0 0 24px; }
    .blog-meta { display:flex; align-items:center; flex-wrap:wrap; gap:15px; color:var(--muted); font-size:10px; }
    .blog-meta span { display:inline-flex; align-items:center; gap:6px; }
    .blog-category-label { display:inline-flex; align-items:center; padding:7px 10px; background:var(--surface-3); color:var(--text); font-size:9px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; }
    .blog-feature-copy .blog-meta { margin-bottom:22px; }
    .blog-filter-row { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-bottom:27px; }
    .blog-category-list { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
    .blog-category-button { padding:10px 14px; border:1px solid var(--line); border-radius:30px; background:transparent; color:var(--muted); font-size:10px; cursor:pointer; transition:all .2s ease; }
    .blog-category-button:hover, .blog-category-button.active { border-color:var(--text); background:var(--text); color:var(--bg); }
    .blog-search { width:min(260px,100%); min-height:39px; display:flex; align-items:center; gap:8px; padding:0 12px; border:1px solid var(--line); background:var(--surface); color:var(--muted); }
    .blog-search input { width:100%; min-width:0; border:0; outline:0; background:transparent; color:var(--text); font-size:10px; }
    .blog-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:36px 18px; }
    .blog-card { min-width:0; }
    .blog-card-image { position:relative; display:block; aspect-ratio:1.34/1; overflow:hidden; background:var(--surface-2); }
    .blog-card-image img { width:100%; height:100%; object-fit:cover; transition:transform .55s ease; }
    .blog-card:hover .blog-card-image img { transform:scale(1.045); }
    .blog-card-image .blog-category-label { position:absolute; bottom:12px; left:12px; background:var(--bg); }
    .blog-card-copy { padding:17px 1px 0; }
    .blog-card-copy .blog-meta { margin-bottom:11px; }
    .blog-card h3 { margin:0 0 9px; font-size:20px; line-height:1.25; font-weight:650; letter-spacing:-.045em; }
    .blog-card h3 a:hover { color:#8ea84a; }
    .blog-card p { min-height:58px; margin:0 0 14px; color:var(--muted); font-size:11px; line-height:1.75; }
    .blog-read-link { display:inline-flex; align-items:center; gap:8px; padding-bottom:5px; border-bottom:1px solid var(--line); font-size:10px; font-weight:700; }
    .blog-read-link:hover { border-color:var(--text); }
    .blog-empty { grid-column:1/-1; padding:55px 20px; text-align:center; background:var(--surface-2); }
    .blog-empty h3 { margin-bottom:8px; font-size:22px; }
    .blog-empty p { color:var(--muted); font-size:12px; }
    .blog-bottom-cta { display:flex; align-items:center; justify-content:space-between; gap:25px; margin-top:78px; padding:35px 40px; background:var(--surface-2); }
    .blog-bottom-cta h2 { margin:10px 0 0; font-size:clamp(24px,3vw,34px); }
    .blog-bottom-cta p { margin:8px 0 0; color:var(--muted); font-size:11px; }
    .blog-article { max-width:900px; margin:0 auto; }
    .blog-back-link { display:inline-flex; align-items:center; gap:8px; margin-bottom:34px; color:var(--muted); font-size:11px; }
    .blog-back-link:hover { color:var(--text); }
    .blog-detail-heading { max-width:790px; margin:0 auto 30px; text-align:center; }
    .blog-detail-heading h1 { margin:17px 0 17px; font-size:clamp(39px,5.5vw,66px); line-height:1.03; font-weight:600; letter-spacing:-.075em; }
    .blog-detail-heading > p { max-width:650px; margin:0 auto 20px; color:var(--muted); font-size:13px; line-height:1.8; }
    .blog-detail-heading .blog-meta { justify-content:center; }
    .blog-detail-image { width:100%; max-height:540px; aspect-ratio:16/9; margin:0 auto 48px; overflow:hidden; background:var(--surface-2); }
    .blog-detail-image img { width:100%; height:100%; object-fit:cover; }
    .blog-article-body { max-width:690px; margin:0 auto; }
    .blog-article-body > p { color:var(--muted); font-size:14px; line-height:2; }
    .blog-article-section { margin:0 0 35px; }
    .blog-article-section h2 { margin:0 0 13px; font-size:25px; line-height:1.2; letter-spacing:-.045em; }
    .blog-article-section p { margin:0 0 14px; color:var(--muted); font-size:13px; line-height:2; }
    .blog-article-callout { margin:45px 0; padding:26px 30px; border-left:3px solid var(--accent); background:var(--surface-2); font-family:Georgia,serif; font-size:22px; line-height:1.5; }
    .blog-related { margin-top:85px; padding-top:45px; border-top:1px solid var(--line); }
    .blog-related-heading { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; margin-bottom:26px; }
    .blog-related-heading h2 { margin:10px 0 0; font-size:34px; }
    @media (max-width:900px) { .blog-featured { grid-template-columns:1fr 1fr; }.blog-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media (max-width:650px) {
      .blog-page { padding-top:22px; padding-bottom:70px; }
      .blog-intro { align-items:flex-start; padding:20px 0 28px; }
      .blog-intro h1 { font-size:52px; }
      .blog-intro p { font-size:11px; }
      .blog-intro-mark { width:61px; height:61px; font-size:27px; }
      .blog-featured { grid-template-columns:1fr; margin-bottom:50px; }
      .blog-feature-image, .blog-feature-image img { min-height:230px; height:230px; }
      .blog-feature-copy { padding:24px; }
      .blog-feature-copy h2 { font-size:30px; }
      .blog-filter-row { align-items:stretch; flex-direction:column; }
      .blog-category-list { flex-wrap:nowrap; overflow-x:auto; padding-bottom:7px; }
      .blog-category-button { flex-shrink:0; }
      .blog-search { width:100%; }
      .blog-grid { grid-template-columns:1fr 1fr; gap:27px 12px; }
      .blog-card h3 { font-size:15px; }
      .blog-card p { min-height:unset; font-size:10px; }
      .blog-card-copy .blog-meta { gap:7px; font-size:9px; }
      .blog-bottom-cta { align-items:flex-start; flex-direction:column; margin-top:55px; padding:25px; }
      .blog-detail-heading h1 { font-size:43px; }
      .blog-detail-heading > p { font-size:11px; }
      .blog-detail-image { aspect-ratio:4/3; margin-bottom:32px; }
      .blog-article-section h2 { font-size:21px; }
      .blog-article-section p { font-size:12px; }
      .blog-related-heading { align-items:flex-start; flex-direction:column; }
      .blog-related-heading h2 { font-size:28px; }
    }
    @media (max-width:390px) { .blog-grid { grid-template-columns:1fr; }.blog-card-image { aspect-ratio:1.5/1; } }
  `}</style>;
}

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All stories');
  const [search, setSearch] = useState('');
  const featured = posts.find((post) => post.featured) ?? posts[0];

  const filteredPosts = useMemo(() => posts.filter((post) => {
    const matchesCategory = activeCategory === 'All stories' || post.category === activeCategory;
    const searchText = `${post.title} ${post.excerpt} ${post.category} ${post.author}`.toLowerCase();
    return matchesCategory && searchText.includes(search.toLowerCase().trim()) && post.id !== featured?.id;
  }), [activeCategory, search, featured]);

  useEffect(() => { document.title = 'The Moxlino Journal | Moxlino Marketplace'; }, []);

  return <>
    <BlogStyles />
    <main className="page-container inner-page blog-page">
      <div className="blog-breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span>Journal</span></div>
      <section className="blog-intro">
        <div><span className="eyebrow">THE MOXLINO JOURNAL</span><h1>Good finds.<br /><em>Good reads.</em></h1><p>Ideas, inspiration, brand stories, and thoughtful guides for the things you bring into your everyday.</p></div>
        <div className="blog-intro-mark" aria-hidden="true">✳</div>
      </section>

      {featured && <Link to={`/blogs/${featured.slug}`} className="blog-featured">
        <div className="blog-feature-image"><img src={featured.image} alt={featured.title} /></div>
        <div className="blog-feature-copy">
          <span className="eyebrow">FEATURED STORY</span>
          <span className="blog-category-label">{featured.category}</span>
          <h2>{featured.title}</h2>
          <p>{featured.excerpt}</p>
          <div className="blog-meta"><span><CalendarDays size={13} />{formatDate(featured.publishedAt)}</span><span><Clock3 size={13} />{featured.readTime}</span></div>
          <span className="text-link">Read the story <ArrowUpRight size={16} /></span>
        </div>
      </Link>}

      <section aria-label="Browse blog articles">
        <div className="section-heading"><div><span className="eyebrow">FRESH FROM OUR JOURNAL</span><h2>Ideas worth <em>sharing.</em></h2></div><span className="shop-count"><strong>{filteredPosts.length.toString().padStart(2, '0')}</strong> STORIES</span></div>
        <div className="blog-filter-row">
          <div className="blog-category-list" aria-label="Filter by category">
            {categories.map((category) => <button key={category} type="button" className={`blog-category-button${activeCategory === category ? ' active' : ''}`} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <label className="blog-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search stories..." aria-label="Search blog stories" /></label>
        </div>
        <div className="blog-grid">
          {filteredPosts.length > 0 ? filteredPosts.map((post) => <article className="blog-card" key={post.id}>
            <Link to={`/blogs/${post.slug}`} className="blog-card-image"><img src={post.image} alt={post.title} loading="lazy" /><span className="blog-category-label">{post.category}</span></Link>
            <div className="blog-card-copy">
              <div className="blog-meta"><span><CalendarDays size={12} />{formatDate(post.publishedAt)}</span><span><Clock3 size={12} />{post.readTime}</span></div>
              <h3><Link to={`/blogs/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.excerpt}</p>
              <Link to={`/blogs/${post.slug}`} className="blog-read-link">Read article <ArrowRight size={14} /></Link>
            </div>
          </article>) : <div className="blog-empty"><h3>No stories found</h3><p>Try another search or choose a different category.</p><button className="button button-outline" onClick={() => { setSearch(''); setActiveCategory('All stories'); }}>Clear filters</button></div>}
        </div>
      </section>

      <section className="blog-bottom-cta"><div><span className="eyebrow">A GOOD THING IS A GOOD THING</span><h2>Find something new to love.</h2><p>Explore useful pieces and interesting brands picked for everyday life.</p></div><Link to="/shop" className="button button-dark">Explore the marketplace <ArrowUpRight size={16} /></Link></section>
    </main>
  </>;
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((item) => item.slug === slug);
  const relatedPosts = post ? posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 3) : [];
  const fallbackRelated = post && relatedPosts.length === 0 ? posts.filter((item) => item.slug !== post.slug).slice(0, 3) : relatedPosts;

  useEffect(() => {
    document.title = post ? `${post.title} | Moxlino Marketplace` : 'Story not found | Moxlino Marketplace';
    return () => { document.title = 'Moxlino Marketplace'; };
  }, [post]);

  if (!post) {
    return <><BlogStyles /><main className="page-container inner-page blog-page"><div className="blog-empty"><h3>We couldn't find that story.</h3><p>The article may have moved or the link may be incorrect.</p><Link to="/blogs" className="button button-dark">Back to the journal <ArrowRight size={16} /></Link></div></main></>;
  }

  return <>
    <BlogStyles />
    <main className="page-container inner-page blog-page">
      <div className="blog-breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><Link to="/blogs">Journal</Link><ChevronRight size={13} /><span>{post.category}</span></div>
      <article className="blog-article">
        <Link to="/blogs" className="blog-back-link"><ArrowLeft size={15} /> All stories</Link>
        <header className="blog-detail-heading">
          <span className="blog-category-label">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="blog-meta"><span>By {post.author}</span><span><CalendarDays size={13} />{formatDate(post.publishedAt)}</span><span><Clock3 size={13} />{post.readTime}</span></div>
        </header>
        <div className="blog-detail-image"><img src={post.image} alt={post.title} /></div>
        <div className="blog-article-body">
          {post.content.map((section, index) => <section className="blog-article-section" key={`${post.id}-${index}`}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => <p key={`${post.id}-${index}-${paragraphIndex}`}>{paragraph}</p>)}
          </section>)}
          <blockquote className="blog-article-callout">“Good finds make everyday moments feel a little more considered.”</blockquote>
          <Link to="/shop" className="text-link">Explore Moxlino Marketplace <ArrowUpRight size={16} /></Link>
        </div>
      </article>

      {fallbackRelated.length > 0 && <section className="blog-related">
        <div className="blog-related-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>You might also <em>like.</em></h2></div><Link to="/blogs" className="text-link">All stories <ArrowRight size={15} /></Link></div>
        <div className="blog-grid">{fallbackRelated.map((item) => <article className="blog-card" key={item.id}>
          <Link to={`/blogs/${item.slug}`} className="blog-card-image"><img src={item.image} alt={item.title} loading="lazy" /><span className="blog-category-label">{item.category}</span></Link>
          <div className="blog-card-copy"><div className="blog-meta"><span><CalendarDays size={12} />{formatDate(item.publishedAt)}</span><span><Clock3 size={12} />{item.readTime}</span></div><h3><Link to={`/blogs/${item.slug}`}>{item.title}</Link></h3><p>{item.excerpt}</p><Link to={`/blogs/${item.slug}`} className="blog-read-link">Read article <ArrowRight size={14} /></Link></div>
        </article>)}</div>
      </section>}
    </main>
  </>;
}

export default BlogPage;