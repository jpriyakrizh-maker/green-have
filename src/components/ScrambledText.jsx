import { useEffect, useRef, useState } from 'react';

const CHARS = '.:*+#@%&';

export default function ScrambledText({ children, radius = 90 }) {
  const ref = useRef(null);
  const text = String(children);
  const [out, setOut] = useState(text.split(''));
  const busy = useRef({});

  useEffect(() => {
    const el = ref.current;
    const parent = el.parentElement;
    const move = (e) => {
      [...el.children].forEach((s, i) => {
        const r = s.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        if (d < radius && !busy.current[i] && text[i] !== ' ') {
          busy.current[i] = 1;
          let n = 0;
          const t = setInterval(() => {
            n++;
            setOut((o) => { const c = [...o]; c[i] = n > 6 ? text[i] : CHARS[Math.random() * CHARS.length | 0]; return c; });
            if (n > 6) { clearInterval(t); busy.current[i] = 0; }
          }, 45);
        }
      });
    };
    parent.addEventListener('pointermove', move);
    return () => parent.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    let n = 0;
    const t = setInterval(() => {
      n++;
      setOut(text.split('').map((c, i) => (c === ' ' || i < n * 2 ? c : CHARS[Math.random() * CHARS.length | 0])));
      if (n * 2 > text.length) clearInterval(t);
    }, 45);
    return () => clearInterval(t);
  }, []);

  return <p className="scr" ref={ref}>{out.map((c, i) => <span key={i}>{c}</span>)}</p>;
}
