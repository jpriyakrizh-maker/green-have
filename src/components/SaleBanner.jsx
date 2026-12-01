export default function SaleBanner({ onShop }) {
  return (
    <div className="sale" id="sale">
      <h3>Spring Sale – Up to 30% Off.</h3>
      <p>Bring new life to your space with our limited-time offers.</p>
      <button className="btn p" style={{ marginTop: 14, width: 'fit-content' }} onClick={onShop}>Shop the Sale</button>
    </div>
  );
}
