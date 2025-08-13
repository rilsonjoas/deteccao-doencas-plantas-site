interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'accent';
  icon?: React.ReactNode;
}

export default function MetricCard({ 
  title, 
  value, 
  subtitle, 
  color = 'primary',
  icon 
}: MetricCardProps) {
  const getColorVariable = (color: string) => {
    switch (color) {
      case 'primary': return 'var(--color-primary)';
      case 'secondary': return 'var(--color-secondary)';
      case 'success': return 'var(--color-success)';
      case 'warning': return 'var(--color-warning)';
      case 'accent': return 'var(--color-accent)';
      default: return 'var(--color-primary)';
    }
  };

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      {icon && (
        <div style={{ 
          color: getColorVariable(color), 
          fontSize: 'var(--font-size-3xl)',
          marginBottom: 'var(--space-md)'
        }}>
          {icon}
        </div>
      )}
      
      <h3 style={{ 
        color: getColorVariable(color),
        marginBottom: 'var(--space-sm)',
        fontSize: 'var(--font-size-lg)'
      }}>
        {title}
      </h3>
      
      <p style={{ 
        fontSize: 'var(--font-size-4xl)',
        fontWeight: '700',
        margin: 'var(--space-md) 0',
        color: getColorVariable(color)
      }}>
        {typeof value === 'number' ? `${value.toFixed(2)}%` : value}
      </p>
      
      {subtitle && (
        <p style={{ 
          color: 'var(--color-foreground-secondary)',
          fontSize: 'var(--font-size-sm)',
          margin: 0
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
