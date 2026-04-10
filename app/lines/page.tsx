import MachineTable from '../../components/MachineTable';
import StatsCard from '../../components/StatsCard';
import StatusCard from '../../components/StatusCard';

const metrics = [
  { label: 'Line Utilization', value: '92%', delta: '+3.6%' },
  { label: 'Throughput', value: '1200 units/h', delta: '+4.8%' },
  { label: 'Defect Rate', value: '0.8%', delta: '-0.2%' },
];

const statusItems = [
  { title: 'Active Lines', value: '9', description: 'High-efficiency mode' },
  { title: 'Idle Lines', value: '2', description: 'Waiting for material' },
  { title: 'Alerts', value: '4', description: 'Quality or safety warnings' },
];

export default function LinesPage() {
  return (
    <main>
      <section className="section">
        <div className="header-row">
          <div>
            <p className="badge">Production Lines</p>
            <h1>Line Performance and Status</h1>
            <p className="hero-copy">
              Track individual line health, output rates, and bottleneck alerts across the factory floor.
            </p>
          </div>
          <span className="badge">24/7 monitoring</span>
        </div>

        <div className="card-row card-row--spaced section--spaced">
          {statusItems.map((item) => (
            <StatusCard key={item.title} title={item.title} value={item.value} description={item.description} />
          ))}
        </div>

        <div className="section section--spaced">
          <div className="header-row">
            <div>
              <h2>Line KPIs</h2>
              <p>Overview of current line performance and throughput efficiency.</p>
            </div>
          </div>
          <div className="stats-grid stats-grid--responsive section--spaced">
            {metrics.map((metric) => (
              <StatsCard key={metric.label} label={metric.label} value={metric.value} delta={metric.delta} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--spaced">
        <div className="header-row">
          <div>
            <h2>Line Status Board</h2>
            <p>Detailed operational state for each production asset.</p>
          </div>
        </div>
        <div className="table-wrapper table-wrapper--spaced">
          <MachineTable />
        </div>
      </section>
    </main>
  );
}
