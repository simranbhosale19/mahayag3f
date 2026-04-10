import ProductGrid from '../../components/ProductGrid';
import StatsCard from '../../components/StatsCard';

const inventorySummary = [
  { label: 'Stock Value', value: '$1.8M', delta: '+5.2%' },
  { label: 'Days on Hand', value: '18 days', delta: '-1.1 days' },
  { label: 'Critical Items', value: '12', delta: '-2' },
];

export default function InventoryPage() {
  return (
    <main>
      <section className="section">
        <div className="header-row">
          <div>
            <p className="badge">Inventory</p>
            <h1>Stock Levels & Material Flow</h1>
            <p className="hero-copy">
              Review inventory status from raw material supply through finished goods storage.
            </p>
          </div>
          <span className="badge">Supply chain visibility</span>
        </div>

        <div className="stats-grid stats-grid--responsive section--spaced">
          {inventorySummary.map((item) => (
            <StatsCard key={item.label} label={item.label} value={item.value} delta={item.delta} />
          ))}
        </div>
      </section>

      <section className="section section--spaced">
        <div className="header-row">
          <div>
            <h2>Inventory Health</h2>
            <p>Current material and product stock conditions.</p>
          </div>
        </div>
        <div className="product-grid product-grid--responsive section--spaced">
          <ProductGrid />
        </div>
      </section>
    </main>
  );
}
