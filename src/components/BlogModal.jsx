import { blogs } from '../data/content';

export default function BlogModal({ index, onClose }) {
  const b = blogs[index];
  return (
    <div className="ov mid" onClick={onClose}>
      <div className="mdl" onClick={(e) => e.stopPropagation()}>
        <img src={b.image} alt="" />
        <h3>{b.title}</h3>
        <p>{b.summary}</p>
        <p>{b.body}</p>
        <button className="add" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
