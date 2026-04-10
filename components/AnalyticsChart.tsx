const dataPoints = [
  { label: '00:00', value: 120 },
  { label: '04:00', value: 160 },
  { label: '08:00', value: 210 },
  { label: '12:00', value: 190 },
  { label: '16:00', value: 240 },
  { label: '20:00', value: 220 },
  { label: '24:00', value: 260 },
];

function buildPath(points: { label: string; value: number }[]) {
  const max = Math.max(...points.map((point) => point.value));
  const min = Math.min(...points.map((point) => point.value));
  const range = max - min || 1;
  return points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * 100;
      const y = 100 - ((point.value - min) / range) * 100;
      return `${index === 0 ? 'M' : 'L'} ${x}% ${y}%`;
    })
    .join(' ');
}

export default function AnalyticsChart() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(56,189,248,0.65)" />
          <stop offset="100%" stopColor="rgba(15,23,42,0.1)" />
        </linearGradient>
      </defs>
      <path d={buildPath(dataPoints)} fill="none" stroke="url(#chartGradient)" strokeWidth="2.5" />
      <path
        d={`${buildPath(dataPoints)} L 100% 100% L 0 100% Z`}
        fill="rgba(56,189,248,0.16)"
      />
      {dataPoints.map((point, index) => {
        const x = (index / (dataPoints.length - 1)) * 100;
        const max = Math.max(...dataPoints.map((p) => p.value));
        const min = Math.min(...dataPoints.map((p) => p.value));
        const y = 100 - ((point.value - min) / (max - min || 1)) * 100;
        return <circle key={point.label} cx={`${x}%`} cy={`${y}%`} r="1.4" fill="#38bdf8" />;
      })}
    </svg>
  );
}
