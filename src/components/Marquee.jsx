export default function Marquee({ words, reverse = false, alt = false }) {
  const half = [...words, ...words];
  const all = [...half, ...half];
  return (
    <div className={'mq' + (alt ? ' mq2' : '')}>
      <div className={'mqi' + (reverse ? ' rev' : '')}>
        {all.map((w, i) => <span key={i}>{w} ✦</span>)}
      </div>
    </div>
  );
}
