'use client';

import Link from 'next/link';
import { FiGithub, FiMail, FiExternalLink } from 'react-icons/fi';
import { IoLeafOutline } from 'react-icons/io5';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--color-background-secondary)',
      borderTop: '1px solid var(--color-border)',
      marginTop: 'var(--space-3xl)'
    }}>
      <div className="container">
        <div style={{ padding: 'var(--space-3xl) 0' }}>
          <div className="grid grid-cols-3 gap-lg">
            {/* Sobre o Projeto */}
            <div>
              <h4 style={{ 
                color: 'var(--color-primary)', 
                marginBottom: 'var(--space-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-sm)'
              }}>
                <IoLeafOutline size={24} />
                PlantDiseaseAI
              </h4>
              <p style={{ 
                color: 'var(--color-foreground-secondary)',
                lineHeight: 'var(--line-height-relaxed)',
                marginBottom: 'var(--space-lg)'
              }}>
                Pesquisa acadêmica sobre detecção de doenças em plantas usando 
                técnicas de Machine Learning e Deep Learning.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                <a
                  href="https://github.com/rilsonjoas/deteccao-doencas-plantas-ia"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    transition: 'color var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-foreground-secondary)'}
                >
                  <FiGithub size={20} />
                </a>
                <a
                  href="mailto:rilsonjoas10@gmail.com"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    transition: 'color var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-foreground-secondary)'}
                >
                  <FiMail size={20} />
                </a>
              </div>
            </div>

            {/* Links Rápidos */}
            <div>
              <h4 style={{ 
                color: 'var(--color-foreground)', 
                marginBottom: 'var(--space-lg)'
              }}>
                Links Rápidos
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                <Link
                  href="/"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-fast)'
                  }}
                >
                  Início
                </Link>
                <Link
                  href="/metodologia"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-fast)'
                  }}
                >
                  Metodologia
                </Link>
                <Link
                  href="/resultados"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-fast)'
                  }}
                >
                  Resultados
                </Link>
              </div>
            </div>

            {/* Recursos */}
            <div>
              <h4 style={{ 
                color: 'var(--color-foreground)', 
                marginBottom: 'var(--space-lg)'
              }}>
                Recursos
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                <a
                  href="https://github.com/rilsonjoas/deteccao-doencas-plantas-ia"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-fast)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-xs)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-foreground-secondary)'}
                >
                  Código da Pesquisa
                  <FiExternalLink size={14} />
                </a>
                <a
                  href="https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--color-foreground-secondary)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-fast)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-xs)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-foreground-secondary)'}
                >
                  Dataset (Kaggle)
                  <FiExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Divisor */}
          <div style={{
            height: '1px',
            backgroundColor: 'var(--color-border)',
            margin: 'var(--space-3xl) 0 var(--space-xl) 0'
          }} />

          {/* Copyright */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-md)'
          }}>
            <p style={{ 
              margin: 0, 
              color: 'var(--color-foreground-tertiary)',
              fontSize: 'var(--font-size-sm)'
            }}>
              © 2024 Rilson Joás & Ryan Eskinazi. Pesquisa acadêmica para fins educacionais.
            </p>
            <p style={{ 
              margin: 0, 
              color: 'var(--color-foreground-tertiary)',
              fontSize: 'var(--font-size-sm)'
            }}>
              Desenvolvido com React e Next.js
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .grid.grid-cols-3 {
            grid-template-columns: 1fr;
            gap: var(--space-2xl);
          }
          
          div[style*="justify-content: space-between"] {
            flex-direction: column;
            text-align: center;
            gap: var(--space-md);
          }
        }
      `}</style>
    </footer>
  );
}
