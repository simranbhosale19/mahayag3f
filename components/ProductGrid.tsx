const products = [
  { name: 'Stainless Chassis', volume: '18,200 units', state: 'In Stock' },
  { name: 'Hydraulic Valves', volume: '5,400 units', state: 'Reorder' },
  { name: 'Control Modules', volume: '12,950 units', state: 'Stable' },
];

export default function ProductGrid() {
  return (
    <div className="product-grid product-grid--responsive">
      {products.map((product) => (
        <div key={product.name} className="product-card">
          <h4>{product.name}</h4>
          <p>{product.volume} available</p>
          <span className="chip">{product.state}</span>
        </div>
      ))}
    </div>
  );
}
