import { blogs } from '../data/content';

export default function Blog({ onOpen }) {
  return (
    <section className="blog" id="blog" style={{ paddingTop: 0 }}>
      <h2>Blog</h2>
      <div className="grid">
        {blogs.map((b, i) => (
          <div className="card" key={b.title} style={{ cursor: 'pointer' }} onClick={() => onOpen(i)}>
            <img src={b.image} alt={b.title} />
            <div><h4>{b.title}</h4><p>{b.summary}</p><a className="rm">Read more →</a></div>
          </div>
        ))}
      </div>
    </section>
  );
}
