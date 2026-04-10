import AnalyticsChart from '../components/AnalyticsChart';
import MachineTable from '../components/MachineTable';
import ProductGrid from '../components/ProductGrid';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import StatusCard from '../components/StatusCard';

const metrics = [
  { label: 'Production Output', value: '52,400 units', delta: '+8.5%' },
  { label: 'Overall Equipment Effectiveness', value: '89.4%', delta: '+2.4%' },
  { label: 'Energy Intensity', value: '1.2 kWh/unit', delta: '-4.1%' },
];

const statusItems = [
  { title: 'Active Lines', value: '12', description: 'Running without interruptions' },
  { title: 'Quality Yield', value: '98.7%', description: 'Inspection pass rate' },
  { title: 'Maintenance', value: '3 scheduled', description: 'Next service in 18h' },
];

const productionSummary = [
  { label: 'Shift 1', value: '14,600' },
  { label: 'Shift 2', value: '16,300' },
  { label: 'Shift 3', value: '21,500' },
];

export default function Home() {
  return (
    <main>
      <div className="header-row">
        <div>
          <p className="badge">Manufacturing & Industrial Operations</p>
          <h1>Smart Production Control Center</h1>
          <p className="hero-copy">
            Monitor equipment health, production line status, inventory flow, and energy performance in a single industrial frontend.
          </p>
        </div>
        <div className="badge">Live factory insights</div>
      </div>

      <div className="grid grid-2">
        <article className="sidebar">
          <Sidebar />
        </article>

        <section className="section">
          <div className="card-row card-row--spaced">
            {statusItems.map((item) => (
              <StatusCard key={item.title} title={item.title} value={item.value} description={item.description} />
            ))}
          </div>

          <div className="section section--spaced">
            <div className="header-row">
              <div>
                <h2>Production KPIs</h2>
                <p>Key metrics for throughput, equipment efficiency, and power consumption.</p>
              </div>
              <span className="badge">Updated 5 minutes ago</span>
            </div>
            <div className="stats-grid stats-grid--responsive">
              {metrics.map((metric) => (
                <StatsCard key={metric.label} label={metric.label} value={metric.value} delta={metric.delta} />
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="grid grid-3 align-stretch">
        <section className="section span-2">
          <div className="header-row">
            <div>
              <h2>Production Flow</h2>
              <p>Shift-by-shift output and line performance over the last 24 hours.</p>
            </div>
            <div className="row-gap-12">
              {productionSummary.map((item) => (
                <div key={item.label} className="badge-chip">
                  <strong>{item.value}</strong> {item.label}
                </div>
              ))}
            </div>
          </div>
          <div className="chart chart--spaced">
            <AnalyticsChart />
          </div>
        </section>

        <section className="section">
          <div className="header-row">
            <div>
              <h2>Inventory Health</h2>
              <p>Stock levels from raw material to finished goods.</p>
            </div>
          </div>
          <div className="section section--spaced">
            <ProductGrid />
          </div>
        </section>
      </div>

      <section className="section">
        <div className="header-row">
          <div>
            <h2>Machine Fleet Status</h2>
            <p>Live status, cycle time, and maintenance actions for production assets.</p>
          </div>
          <span className="badge">5 machines offline</span>
        </div>

        <div className="table-wrapper table-wrapper--spaced">
          <MachineTable />
        </div>
      </section>
    </main>
  );
}
