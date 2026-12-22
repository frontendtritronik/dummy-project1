export interface WeatherMetricBadgeProps {
  label: string;
  value: string;
  tone?: 'info' | 'warm' | 'cool';
}

export function WeatherMetricBadge({
  label,
  value,
  tone = 'info',
}: WeatherMetricBadgeProps) {
  return (
    <div className={`metric-badge metric-badge--${tone}`}>
      <span className="metric-badge__label">{label}</span>
      <strong className="metric-badge__value">{value}</strong>
    </div>
  );
}
