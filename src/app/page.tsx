'use client';

import Link from 'next/link';
import { FiArrowRight, FiTarget, FiLayers, FiTrendingUp } from 'react-icons/fi';
import { IoLeafOutline } from 'react-icons/io5';
import { MdScience } from 'react-icons/md';
import MetricCard from '@/components/ui/MetricCard';
import ModelComparisonChart from '@/components/ui/ModelComparisonChart';
import { getBestResults, datasetInfo, references } from '@/lib/data';

export default function Home() {
  const { cnn, bestClassicoBruto, bestClassicoProcessado } = getBestResults();
  const highlightData = [cnn, bestClassicoBruto, bestClassicoProcessado];

  return (
    <main>
      {/* Hero Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--color-background) 0%, var(--color-background-secondary) 100%)',
        textAlign: 'center'
      }}>
        <div className="container">
          <div className="fade-in">
            <div style={{ fontSize: '4rem', marginBottom: 'var(--space-lg)' }}>
              🌿
            </div>
            <h1 style={{ 
              fontSize: 'var(--font-size-5xl)',
              marginBottom: 'var(--space-lg)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Detecção de Doenças em Plantas com IA
            </h1>
            <p style={{ 
              fontSize: 'var(--font-size-xl)',
              color: 'var(--color-foreground-secondary)',
              maxWidth: '800px',
              margin: '0 auto var(--space-xl)',
              lineHeight: 'var(--line-height-relaxed)'
            }}>
              Análise comparativa entre <strong>Redes Neurais Convolucionais</strong> e 
              modelos clássicos de Machine Learning para agricultura de precisão
            </p>
            
            <div style={{ 
              display: 'flex', 
              gap: 'var(--space-md)', 
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: 'var(--space-2xl)'
            }}>
              <Link href="/metodologia" className="btn btn-primary">
                <FiLayers style={{ marginRight: 'var(--space-xs)' }} />
                Explorar Metodologia
              </Link>
              <Link href="/resultados" className="btn btn-secondary">
                <FiTrendingUp style={{ marginRight: 'var(--space-xs)' }} />
                Ver Resultados
              </Link>
            </div>

            {/* Autores */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-md)',
              padding: 'var(--space-md) var(--space-lg)',
              backgroundColor: 'var(--color-background-tertiary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)'
            }}>
              <MdScience size={20} style={{ color: 'var(--color-primary)' }} />
              <span style={{ color: 'var(--color-foreground-secondary)' }}>
                <strong>Pesquisadores:</strong> Rilson Joás & Ryan Eskinazi
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Resultados Principais */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Principais Resultados</h2>
            <p className="text-secondary">
              Comparação de performance entre diferentes abordagens de Machine Learning
            </p>
          </div>

          <div className="grid grid-cols-3 gap-lg">
            <MetricCard
              title="CNN (Deep Learning)"
              value={cnn.accuracy}
              subtitle="Melhor performance geral"
              color="success"
              icon={<FiTarget />}
            />
            <MetricCard
              title="KNN (k=3) - Base Bruta"
              value={bestClassicoBruto.accuracy}
              subtitle="Melhor modelo clássico"
              color="secondary"
              icon={<FiLayers />}
            />
            <MetricCard
              title="Árvore de Decisão"
              value={bestClassicoProcessado.accuracy}
              subtitle="Base pré-processada"
              color="accent"
              icon={<FiTrendingUp />}
            />
          </div>
        </div>
      </section>

      {/* Gráfico Comparativo */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-secondary)' }}>
        <div className="container">
          <ModelComparisonChart
            data={highlightData}
            title="Comparação dos Principais Modelos"
          />
        </div>
      </section>

      {/* Sobre o Dataset */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2 gap-lg" style={{ alignItems: 'center' }}>
            <div>
              <h2>
                <IoLeafOutline style={{ 
                  color: 'var(--color-primary)', 
                  marginRight: 'var(--space-sm)',
                  verticalAlign: 'middle'
                }} />
                Base de Dados
              </h2>
              <h3 style={{ color: 'var(--color-primary)' }}>{datasetInfo.name}</h3>
              <p>{datasetInfo.description}</p>
              
              <div className="grid grid-cols-2 gap-md" style={{ marginTop: 'var(--space-lg)' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                  <h4 style={{ color: 'var(--color-secondary)' }}>
                    {datasetInfo.totalImages.toLocaleString()}
                  </h4>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    Total de Imagens
                  </p>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                  <h4 style={{ color: 'var(--color-accent)' }}>
                    {datasetInfo.classes}
                  </h4>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    Classes de Doenças
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-lg)' }}>Detalhes Técnicos</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-secondary">Fonte:</span>
                  <span>{datasetInfo.source}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-secondary">Formato:</span>
                  <span>{datasetInfo.format}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-secondary">Treino:</span>
                  <span>{datasetInfo.trainImages.toLocaleString()} imagens</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="text-secondary">Validação:</span>
                  <span>{datasetInfo.validationImages.toLocaleString()} imagens</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metodologia Preview */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Abordagem Metodológica</h2>
            <p className="text-secondary">
              Comparação rigorosa entre técnicas clássicas e modernas de IA
            </p>
          </div>

          <div className="grid grid-cols-3 gap-lg">
            <div className="card text-center">
              <div style={{ 
                fontSize: '3rem', 
                marginBottom: 'var(--space-md)',
                color: 'var(--color-primary)'
              }}>
                🔬
              </div>
              <h4>Pré-processamento</h4>
              <p className="text-secondary">
                Criação de bases brutas e pré-processadas com características de cor e textura
              </p>
            </div>

            <div className="card text-center">
              <div style={{ 
                fontSize: '3rem', 
                marginBottom: 'var(--space-md)',
                color: 'var(--color-secondary)'
              }}>
                🧠
              </div>
              <h4>Algoritmos</h4>
              <p className="text-secondary">
                Comparação entre KNN, Árvore de Decisão, Naive Bayes e CNN customizada
              </p>
            </div>

            <div className="card text-center">
              <div style={{ 
                fontSize: '3rem', 
                marginBottom: 'var(--space-md)',
                color: 'var(--color-accent)'
              }}>
                📊
              </div>
              <h4>Validação</h4>
              <p className="text-secondary">
                5x10-fold cross-validation para modelos clássicos e validação rigorosa para CNN
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-3xl)' }}>
            <Link href="/metodologia" className="btn btn-primary">
              Metodologia Completa
              <FiArrowRight style={{ marginLeft: 'var(--space-xs)' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* Referências Preview */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Fundamentação Teórica</h2>
            <p className="text-secondary">
              Baseado em pesquisas recentes e datasets consolidados
            </p>
          </div>

          <div className="grid grid-cols-2 gap-lg">
            {references.slice(0, 2).map((ref, index) => (
              <div key={index} className="card">
                <h5 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-sm)' }}>
                  {ref.title}
                </h5>
                <p style={{ 
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-foreground-secondary)',
                  marginBottom: 'var(--space-sm)'
                }}>
                  {ref.authors} ({ref.year})
                </p>
                <p style={{ fontSize: 'var(--font-size-sm)' }}>
                  {ref.area}
                </p>
                <a 
                  href={ref.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: 'var(--font-size-sm)' }}
                >
                  Ver artigo <FiArrowRight style={{ verticalAlign: 'middle' }} />
                </a>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
            <a
              href="https://github.com/rilsonjoas/deteccao-doencas-plantas-ia"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Ver Código Completo no GitHub
              <FiArrowRight style={{ marginLeft: 'var(--space-xs)' }} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
