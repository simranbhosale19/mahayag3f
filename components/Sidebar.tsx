import Link from 'next/link';

const menuItems = [
  { label: 'Dashboard', href: '/' },
  { label: 'Production Lines', href: '/lines' },
  { label: 'Equipment', href: '/equipment' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Maintenance', href: '/maintenance' },
];

export default function Sidebar() {
  return (
    <div>
      <h2>Navigation</h2>
      <div className="menu-list">
        {menuItems.map((item) => (
          <Link key={item.href} className="menu-item" href={item.href}>
            <span>{item.label}</span>
            <span>→</span>
          </Link>
        ))}
      </div>

      <div className="alert-list">
        <h2>Factory Alerts</h2>
        <div className="card alert-card">
          <p className="alert-copy">Temperature deviation detected in Assembly Line 3.</p>
          <div className="badge-chip alert-pill-warning">Review threshold</div>
        </div>
        <div className="card alert-card">
          <p className="alert-copy">Hydraulic pump inspection due in 8 hrs.</p>
          <div className="badge-chip alert-pill-accent">Schedule now</div>
        </div>
      </div>
    </div>
  );
}
