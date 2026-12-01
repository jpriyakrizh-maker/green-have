import { stats } from '../data/content';

export default function Stats() {
  return (
    <section>
      <div className="stats">
        {stats.map((s) => <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
      </div>
    </section>
  );
}
