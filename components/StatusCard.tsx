interface StatusCardProps {
  title: string;
  value: string;
  description: string;
}

export default function StatusCard({ title, value, description }: StatusCardProps) {
  return (
    <div className="card status-card">
      <h3>{title}</h3>
      <strong className="status-card-value">{value}</strong>
      <p>{description}</p>
    </div>
  );
}
