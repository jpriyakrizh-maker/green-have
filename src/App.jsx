import { useState } from 'react';
import { products } from './data/products';
import { marqueeTop, marqueeBottom } from './data/content';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Stats from './components/Stats';
import Categories from './components/Categories';
import Products from './components/Products';
import SaleBanner from './components/SaleBanner';
import HowItWorks from './components/HowItWorks';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Faq from './components/Faq';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BlogModal from './components/BlogModal';
import Toast from './components/Toast';

export default function App() {
  const [items, setItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [post, setPost] = useState(null);
  const [toast, setToast] = useState('');

  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 1700); };

  const goTo = (target, cat) => {
    if (cat !== undefined) { setCategory(cat); if (cat === '') setQuery(''); }
    if (target === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  const addToCart = (p) => {
    setItems((it) => it.find((x) => x.id === p.id)
      ? it.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x))
      : [...it, { ...p, qty: 1 }]);
    flash(p.name + ' added to cart');
  };
  const changeQty = (id, d) =>
    setItems((it) => it.map((x) => (x.id === id ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0));

  const count = items.reduce((a, x) => a + x.qty, 0);
  const total = items.reduce((a, x) => a + x.qty * x.price, 0);
  const list = products.filter(
    (p) => (!category || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())
  );
  const clear = () => { setCategory(''); setQuery(''); };
  const onFooterLink = (l) => (l.action === 'mail' ? flash('Email us: hello@greenhaven.com') : goTo(l.target, l.category));

  return (
    <>
      <Navbar count={count} query={query} setQuery={setQuery} goTo={goTo} openCart={() => setShowCart(true)} />
      <Hero goTo={goTo} />
      <Marquee words={marqueeTop} />
      <Stats />
      <Categories active={category} onSelect={(c) => goTo('products', c)} />
      <Products list={list} category={category} query={query} clear={clear} onAdd={addToCart} />
      <Marquee words={marqueeBottom} reverse alt />
      <SaleBanner onShop={() => goTo('products', '')} />
      <HowItWorks />
      <WhyChoose />
      <Testimonials />
      <Blog onOpen={setPost} />
      <Faq />
      <Newsletter onSubscribe={() => flash('Subscribed!')} />
      <Footer onLink={onFooterLink} />
      {showCart && (
        <CartDrawer items={items} count={count} total={total} onClose={() => setShowCart(false)}
          onChange={changeQty} onCheckout={() => { setItems([]); setShowCart(false); flash('Order placed! Thank you 🌱'); }} />
      )}
      {post !== null && <BlogModal index={post} onClose={() => setPost(null)} />}
      <Toast message={toast} />
    </>
  );
}
