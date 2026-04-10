import StatsCard from '../../components/StatsCard';

const maintenanceSummary = [
  { label: 'Upcoming Work Orders', value: '8', delta: '+1' },
  { label: 'Planned Downtime', value: '4h 20m', delta: '-12%' },
  { label: 'Service Compliance', value: '97%', delta: '+2%' },
];

const maintenanceTasks = [
  { area: 'Robotic Weld Cell', schedule: 'Today • 14:00', owner: 'M. Kim', status: 'Scheduled' },
  { area: 'Paint Booth', schedule: 'Tomorrow • 09:00', owner: 'A. Singh', status: 'Pending' },
  { area: 'Conveyor Drive', schedule: 'Today • 17:30', owner: 'L. Torres', status: 'In Progress' },
  { area: 'Cooling Unit', schedule: 'Wed • 11:00', owner: 'S. Patel', status: 'Scheduled' },
];

export default function MaintenancePage() {
  return (
    <main>
      <section className="section">
        <div className="header-row">
          <div>
            <p className="badge">Maintenance</p>
            <h1>Planned Work & Reliability</h1>
            <p className="hero-copy">
              Manage equipment service events, maintenance tasks, and reliability planning.
            </p>
          </div>
          <span className="badge">Preventive maintenance</span>
        </div>

        <div className="stats-grid stats-grid--responsive section--spaced">
          {maintenanceSummary.map((item) => (
            <StatsCard key={item.label} label={item.label} value={item.value} delta={item.delta} />
          ))}
        </div>
      </section>

      <section className="section section--spaced">
        <div className="header-row">
          <div>
            <h2>Maintenance Schedule</h2>
            <p>Upcoming service tasks for the production facility.</p>
          </div>
        </div>
        <div className="table-wrapper table-wrapper--spaced">
          <table>
            <thead>
              <tr>
                <th>Area</th>
                <th>Schedule</th>
                <th>Owner</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceTasks.map((task) => (
                <tr key={task.area + task.schedule}>
                  <td>{task.area}</td>
                  <td>{task.schedule}</td>
                  <td>{task.owner}</td>
                  <td>
                    <span className="badge-chip">{task.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
