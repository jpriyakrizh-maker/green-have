import { steps } from '../data/content';

export default function HowItWorks() {
  return (
    <section>
      <h2>How It Works</h2>
      <div className="steps">
        {steps.map((s) => (
          <div className="step" key={s.title}><i>{s.icon}</i><h4>{s.title}</h4><p>{s.text}</p></div>
        ))}
      </div>
    </section>
  );
}
