interface StatsCardProps {
  label: string;
  value: string;
  delta: string;
}

export default function StatsCard({ label, value, delta }: StatsCardProps) {
  return (
    <div className="stats-card">
      <small>{label}</small>
      <strong>{value}</strong>
      <span className="stats-delta">{delta} vs last period</span>
    </div>
  );
}
