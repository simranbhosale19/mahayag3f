const machines = [
  { name: 'Press Unit A1', status: 'Online', cycleTime: '18s', uptime: '99.1%', action: 'Inspect' },
  { name: 'Welding Cell B2', status: 'Offline', cycleTime: '—', uptime: '93.7%', action: 'Repair' },
  { name: 'Coating Line C4', status: 'Online', cycleTime: '22s', uptime: '97.8%', action: 'Monitor' },
  { name: 'CNC Mill D3', status: 'Idle', cycleTime: '—', uptime: '96.4%', action: 'Start' },
  { name: 'Laser Cutter E5', status: 'Online', cycleTime: '12s', uptime: '99.6%', action: 'Optimize' },
];

export default function MachineTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Machine</th>
          <th>Status</th>
          <th>Cycle Time</th>
          <th>Uptime</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {machines.map((machine) => (
          <tr key={machine.name}>
            <td>{machine.name}</td>
            <td>
              <span className={`status-dot status-dot--${machine.status.toLowerCase()}`} />
              <span className="status-label">{machine.status}</span>
            </td>
            <td>{machine.cycleTime}</td>
            <td>{machine.uptime}</td>
            <td>
              <span className="badge-chip">{machine.action}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
