export default function Newsletter({ onSubscribe }) {
  return (
    <section className="news">
      <h2 style={{ fontSize: 20 }}>Join the GreenHaven Community</h2>
      <p style={{ color: 'var(--mut)', marginTop: -14 }}>Enter your email address to get the newsletter.</p>
      <form onSubmit={(e) => { e.preventDefault(); e.target.reset(); onSubscribe(); }}>
        <input type="email" placeholder="Email" required />
        <button className="add" style={{ padding: '11px 22px' }}>Subscribe</button>
      </form>
    </section>
  );
}
