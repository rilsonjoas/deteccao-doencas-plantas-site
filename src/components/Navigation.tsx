'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

export default function Navigation() {
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Verificar preferência do sistema ou localStorage
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      setIsDark(false);
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const navItems = [
    { href: '/', label: 'Início' },
    { href: '/metodologia', label: 'Metodologia' },
    { href: '/resultados', label: 'Resultados' }
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: 'var(--color-background-secondary)',
      borderBottom: '1px solid var(--color-border)',
      backdropFilter: 'blur(8px)',
      zIndex: 1000,
      transition: 'all var(--transition-normal)'
    }}>
      <div className="container">
        <div className="flex justify-between items-center" style={{ padding: 'var(--space-md) 0' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none' }}>
            <h2 style={{ 
              margin: 0, 
              color: 'var(--color-primary)',
              fontSize: 'var(--font-size-lg)',
              fontWeight: '600'
            }}>
              🌿 PlantDiseaseAI
            </h2>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--space-lg)' 
          }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  textDecoration: 'none',
                  color: pathname === item.href ? 'var(--color-primary)' : 'var(--color-foreground-secondary)',
                  fontWeight: pathname === item.href ? '600' : '400',
                  transition: 'color var(--transition-fast)',
                  fontSize: 'var(--font-size-base)'
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="desktop-actions" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--space-md)' 
          }}>
            <button
              onClick={toggleTheme}
              style={{
                background: 'var(--color-background-tertiary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-sm)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-foreground)'
              }}
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            
            <a
              href="https://github.com/rilsonjoas/deteccao-doencas-plantas-ia"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ fontSize: 'var(--font-size-sm)' }}
            >
              Ver Código
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="mobile-actions" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--space-sm)' 
          }}>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-foreground)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--space-sm)'
              }}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--space-md)',
            paddingBottom: 'var(--space-md)'
          }}>
            <div className="flex flex-col gap-md">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    textDecoration: 'none',
                    color: pathname === item.href ? 'var(--color-primary)' : 'var(--color-foreground-secondary)',
                    fontWeight: pathname === item.href ? '600' : '400',
                    transition: 'color var(--transition-fast)',
                    fontSize: 'var(--font-size-lg)',
                    padding: 'var(--space-sm) 0'
                  }}
                >
                  {item.label}
                </Link>
              ))}
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 'var(--space-md)', 
                marginTop: 'var(--space-md)',
                paddingTop: 'var(--space-md)',
                borderTop: '1px solid var(--color-border)'
              }}>
                <button
                  onClick={toggleTheme}
                  style={{
                    background: 'var(--color-background-tertiary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-sm)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-foreground)'
                  }}
                  aria-label="Toggle theme"
                >
                  {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
                </button>
                
                <a
                  href="https://github.com/rilsonjoas/deteccao-doencas-plantas-ia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ 
                    fontSize: 'var(--font-size-base)',
                    flex: 1
                  }}
                >
                  Ver Código no GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <style jsx>{`
        /* Mobile First - Hide desktop elements by default */
        .desktop-nav {
          display: none !important;
        }
        .desktop-actions {
          display: none !important;
        }
        .mobile-actions {
          display: flex !important;
        }

        /* Desktop - Show desktop elements, hide mobile */
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .desktop-actions {
            display: flex !important;
          }
          .mobile-actions {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
