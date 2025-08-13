export default function Loading() {
  return (
    <main style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 'var(--space-lg)'
    }}>
      <div 
        className="loading-spinner"
        style={{
          width: '60px',
          height: '60px',
          border: '3px solid var(--color-border)',
          borderTop: '3px solid var(--color-primary)',
          borderRadius: '50%'
        }} 
      />
      
      <p style={{ 
        color: 'var(--color-foreground-secondary)',
        fontSize: 'var(--font-size-lg)'
      }}>
        Carregando pesquisa...
      </p>
    </main>
  );
}
