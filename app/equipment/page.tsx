import AnalyticsChart from '../../components/AnalyticsChart';
import MachineTable from '../../components/MachineTable';
import StatsCard from '../../components/StatsCard';

const equipmentStats = [
  { label: 'Avg. Equipment Age', value: '5.7 yrs', delta: '+0.3 yrs' },
  { label: 'Service Score', value: '92%', delta: '+1.2%' },
  { label: 'Failure Risk', value: '6%', delta: '-0.9%' },
];

export default function EquipmentPage() {
  return (
    <main>
      <section className="section">
        <div className="header-row">
          <div>
            <p className="badge">Equipment</p>
            <h1>Asset Health & Diagnostics</h1>
            <p className="hero-copy">
              Monitor machine reliability, cycle time trends, and preventive maintenance readiness.
            </p>
          </div>
          <span className="badge">Live equipment telemetry</span>
        </div>

        <div className="stats-grid stats-grid--responsive section--spaced">
          {equipmentStats.map((stat) => (
            <StatsCard key={stat.label} label={stat.label} value={stat.value} delta={stat.delta} />
          ))}
        </div>
      </section>

      <section className="section section--spaced">
        <div className="header-row">
          <div>
            <h2>Operational Trend</h2>
            <p>Equipment throughput and utilization over the last 24 hours.</p>
          </div>
        </div>
        <div className="chart chart--spaced">
          <AnalyticsChart />
        </div>
      </section>

      <section className="section section--spaced">
        <div className="header-row">
          <div>
            <h2>Equipment Table</h2>
            <p>Current live status for the primary manufacturing assets.</p>
          </div>
        </div>
        <div className="table-wrapper table-wrapper--spaced">
          <MachineTable />
        </div>
      </section>
    </main>
  );
}
