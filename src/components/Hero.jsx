import ScrambledText from './ScrambledText';

export default function Hero({ goTo }) {
  return (
    <header className="hero">
      <span className="chip">Spring Collection 2026</span>
      <h1>Bring Nature Home</h1>
      <ScrambledText>Premium plants, gardening tools, and outdoor essentials.</ScrambledText>
      <div className="btns">
        <button className="btn p" onClick={() => goTo('products', '')}>Shop Now</button>
        <button className="btn" onClick={() => goTo('categories')}>Explore Collections</button>
      </div>
      <div className="perks">
        <div>Free shipping over {'\u20B9'}999</div>
        <div>30-day plant guarantee</div>
        <div>Expert care support</div>
      </div>
    </header>
  );
}