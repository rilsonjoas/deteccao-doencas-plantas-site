'use client';

import Link from 'next/link';
import { FiHome, FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <main style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      textAlign: 'center',
      padding: 'var(--space-2xl)'
    }}>
      <div>
        <div style={{ 
          fontSize: '6rem', 
          marginBottom: 'var(--space-lg)',
          color: 'var(--color-primary)'
        }}>
          🌿
        </div>
        
        <h1 style={{ 
          fontSize: 'var(--font-size-4xl)', 
          marginBottom: 'var(--space-md)',
          color: 'var(--color-foreground)'
        }}>
          Página não encontrada
        </h1>
        
        <p style={{ 
          fontSize: 'var(--font-size-lg)', 
          marginBottom: 'var(--space-xl)',
          color: 'var(--color-foreground-secondary)',
          maxWidth: '500px'
        }}>
          A página que você está procurando não existe ou foi movida. 
          Que tal explorar nossa pesquisa sobre detecção de doenças em plantas?
        </p>
        
        <div style={{ 
          display: 'flex', 
          gap: 'var(--space-md)', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link href="/" className="btn btn-primary">
            <FiHome size={20} style={{ marginRight: 'var(--space-xs)' }} />
            Ir para Home
          </Link>
          
          <button 
            onClick={() => window.history.back()} 
            className="btn btn-outline"
          >
            <FiArrowLeft size={20} style={{ marginRight: 'var(--space-xs)' }} />
            Voltar
          </button>
        </div>
      </div>
    </main>
  );
}
