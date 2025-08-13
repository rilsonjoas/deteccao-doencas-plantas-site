'use client';

import { FiDatabase, FiCpu, FiCheckCircle, FiCode } from 'react-icons/fi';
import { IoLeafOutline } from 'react-icons/io5';
import { MdScience, MdTimeline } from 'react-icons/md';
import { methodologySections, datasetInfo } from '@/lib/data';

export default function MetodologiaPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--color-background) 0%, var(--color-background-secondary) 100%)',
        textAlign: 'center'
      }}>
        <div className="container">
          <div className="fade-in">
            <MdScience size={64} style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-lg)' }} />
            <h1 style={{ 
              fontSize: 'var(--font-size-4xl)',
              marginBottom: 'var(--space-lg)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Metodologia Experimental
            </h1>
            <p style={{ 
              fontSize: 'var(--font-size-lg)',
              color: 'var(--color-foreground-secondary)',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: 'var(--line-height-relaxed)'
            }}>
              Abordagem sistemática para comparação entre modelos clássicos de Machine Learning 
              e Redes Neurais Convolucionais na detecção de doenças em plantas
            </p>
          </div>
        </div>
      </section>

      {/* Visão Geral */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Visão Geral da Metodologia</h2>
            <p className="text-secondary">
              Estrutura experimental rigorosa para garantir resultados confiáveis e reprodutíveis
            </p>
          </div>

          <div className="grid grid-cols-4 gap-lg">
            <div className="card text-center">
              <FiDatabase size={48} style={{ color: 'var(--color-primary)', margin: '0 auto var(--space-md)' }} />
              <h4>1. Pré-processamento</h4>
              <p className="text-secondary">
                Criação de bases brutas e processadas
              </p>
            </div>
            <div className="card text-center">
              <FiCpu size={48} style={{ color: 'var(--color-secondary)', margin: '0 auto var(--space-md)' }} />
              <h4>2. Algoritmos</h4>
              <p className="text-secondary">
                Implementação de modelos clássicos e CNN
              </p>
            </div>
            <div className="card text-center">
              <FiCheckCircle size={48} style={{ color: 'var(--color-success)', margin: '0 auto var(--space-md)' }} />
              <h4>3. Validação</h4>
              <p className="text-secondary">
                Cross-validation e métricas robustas
              </p>
            </div>
            <div className="card text-center">
              <MdTimeline size={48} style={{ color: 'var(--color-accent)', margin: '0 auto var(--space-md)' }} />
              <h4>4. Análise</h4>
              <p className="text-secondary">
                Comparação e interpretação dos resultados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seções Detalhadas */}
      {methodologySections.map((section, index) => (
        <section 
          key={index} 
          className="section" 
          style={{ backgroundColor: index % 2 === 1 ? 'var(--color-background-secondary)' : 'transparent' }}
        >
          <div className="container">
            <div className="grid grid-cols-1 gap-lg">
              <div className="card">
                <h3 style={{ 
                  color: 'var(--color-primary)', 
                  marginBottom: 'var(--space-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-md)'
                }}>
                  {index === 0 && <FiDatabase size={24} />}
                  {index === 1 && <FiCpu size={24} />}
                  {index === 2 && <FiCheckCircle size={24} />}
                  {section.title}
                </h3>
                
                <p style={{ 
                  fontSize: 'var(--font-size-lg)',
                  marginBottom: 'var(--space-xl)',
                  lineHeight: 'var(--line-height-relaxed)'
                }}>
                  {section.description}
                </p>

                <div className="grid grid-cols-1 gap-md">
                  {section.details.map((detail, detailIndex) => (
                    <div 
                      key={detailIndex}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--space-md)',
                        padding: 'var(--space-md)',
                        backgroundColor: 'var(--color-background-tertiary)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <FiCheckCircle 
                        size={20} 
                        style={{ 
                          color: 'var(--color-success)', 
                          marginTop: '2px',
                          flexShrink: 0
                        }} 
                      />
                      <p style={{ margin: 0, lineHeight: 'var(--line-height-relaxed)' }}>
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Base de Dados Detalhada */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>
              <IoLeafOutline style={{ 
                color: 'var(--color-primary)', 
                marginRight: 'var(--space-sm)',
                verticalAlign: 'middle'
              }} />
              Base de Dados Utilizada
            </h2>
            <p className="text-secondary">
              Detalhes técnicos sobre o dataset utilizado na pesquisa
            </p>
          </div>

          <div className="grid grid-cols-2 gap-lg">
            <div className="card">
              <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-lg)' }}>
                {datasetInfo.name}
              </h4>
              <p style={{ marginBottom: 'var(--space-lg)', lineHeight: 'var(--line-height-relaxed)' }}>
                {datasetInfo.description}
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="text-secondary">Fonte:</span>
                  <strong>{datasetInfo.source}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="text-secondary">Formato:</span>
                  <strong>{datasetInfo.format}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="text-secondary">Total de Imagens:</span>
                  <strong>{datasetInfo.totalImages.toLocaleString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="text-secondary">Classes:</span>
                  <strong>{datasetInfo.classes}</strong>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="card text-center" style={{ backgroundColor: 'var(--color-background-tertiary)' }}>
                <h3 style={{ color: 'var(--color-primary)', margin: '0 0 var(--space-sm) 0' }}>
                  {datasetInfo.trainImages.toLocaleString()}
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-secondary)' }}>
                  Imagens de Treino
                </p>
              </div>
              
              <div className="card text-center" style={{ backgroundColor: 'var(--color-background-tertiary)' }}>
                <h3 style={{ color: 'var(--color-secondary)', margin: '0 0 var(--space-sm) 0' }}>
                  {datasetInfo.validationImages.toLocaleString()}
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-secondary)' }}>
                  Imagens de Validação
                </p>
              </div>
              
              <div className="card text-center" style={{ backgroundColor: 'var(--color-background-tertiary)' }}>
                <h3 style={{ color: 'var(--color-success)', margin: '0 0 var(--space-sm) 0' }}>
                  512
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-secondary)' }}>
                  Features de Cor
                </p>
              </div>
              
              <div className="card text-center" style={{ backgroundColor: 'var(--color-background-tertiary)' }}>
                <h3 style={{ color: 'var(--color-accent)', margin: '0 0 var(--space-sm) 0' }}>
                  5
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-secondary)' }}>
                  Features de Textura
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Algoritmos Detalhados */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Algoritmos Implementados</h2>
            <p className="text-secondary">
              Detalhes técnicos sobre cada modelo utilizado na comparação
            </p>
          </div>

          <div className="grid grid-cols-2 gap-lg">
            <div className="card">
              <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-lg)' }}>
                <FiCpu style={{ marginRight: 'var(--space-sm)', verticalAlign: 'middle' }} />
                Modelos Clássicos
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div style={{
                  padding: 'var(--space-md)',
                  backgroundColor: 'var(--color-background-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <h5 style={{ color: 'var(--color-secondary)', margin: '0 0 var(--space-sm) 0' }}>
                    K-Nearest Neighbors (KNN)
                  </h5>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    Testado com k = 3, 5, 7. Classificação baseada na proximidade 
                    no espaço de características.
                  </p>
                </div>

                <div style={{
                  padding: 'var(--space-md)',
                  backgroundColor: 'var(--color-background-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <h5 style={{ color: 'var(--color-secondary)', margin: '0 0 var(--space-sm) 0' }}>
                    Árvore de Decisão
                  </h5>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    DecisionTreeClassifier do Scikit-learn com divisões baseadas 
                    em critérios de impureza.
                  </p>
                </div>

                <div style={{
                  padding: 'var(--space-md)',
                  backgroundColor: 'var(--color-background-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <h5 style={{ color: 'var(--color-secondary)', margin: '0 0 var(--space-sm) 0' }}>
                    Naive Bayes
                  </h5>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    GaussianNB assumindo independência condicional entre características
                    e distribuição gaussiana.
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <h4 style={{ color: 'var(--color-success)', marginBottom: 'var(--space-lg)' }}>
                <FiCode style={{ marginRight: 'var(--space-sm)', verticalAlign: 'middle' }} />
                Rede Neural Convolucional
              </h4>
              
              <div style={{
                padding: 'var(--space-lg)',
                backgroundColor: 'var(--color-background-tertiary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)'
              }}>
                <h5 style={{ color: 'var(--color-success)', margin: '0 0 var(--space-lg) 0' }}>
                  Arquitetura CNN Customizada
                </h5>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  <div>
                    <strong>4 Blocos Convolucionais:</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: 'var(--font-size-sm)' }}>
                      Cada bloco com camadas Conv2D, BatchNormalization, MaxPooling e Dropout
                    </p>
                  </div>
                  
                  <div>
                    <strong>Camadas Densas:</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: 'var(--font-size-sm)' }}>
                      Fully connected layers para classificação final
                    </p>
                  </div>
                  
                  <div>
                    <strong>Data Augmentation:</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: 'var(--font-size-sm)' }}>
                      Rotações, zooms, cisalhamentos e espelhamentos em tempo real
                    </p>
                  </div>
                  
                  <div>
                    <strong>Otimização:</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: 'var(--font-size-sm)' }}>
                      Adam optimizer com categorical cross-entropy loss
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Métricas de Avaliação */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Métricas de Avaliação</h2>
            <p className="text-secondary">
              Critérios utilizados para comparar o desempenho dos modelos
            </p>
          </div>

          <div className="grid grid-cols-3 gap-lg">
            <div className="card text-center">
              <div style={{ 
                fontSize: '3rem', 
                marginBottom: 'var(--space-md)',
                color: 'var(--color-primary)'
              }}>
                🎯
              </div>
              <h4>Acurácia</h4>
              <p className="text-secondary">
                Proporção de predições corretas sobre o total de predições realizadas
              </p>
            </div>

            <div className="card text-center">
              <div style={{ 
                fontSize: '3rem', 
                marginBottom: 'var(--space-md)',
                color: 'var(--color-secondary)'
              }}>
                ⚖️
              </div>
              <h4>F1-Score Ponderado</h4>
              <p className="text-secondary">
                Média harmônica entre precisão e recall, ponderada pelo número de instâncias de cada classe
              </p>
            </div>

            <div className="card text-center">
              <div style={{ 
                fontSize: '3rem', 
                marginBottom: 'var(--space-md)',
                color: 'var(--color-accent)'
              }}>
                ⏱️
              </div>
              <h4>Tempo de Execução</h4>
              <p className="text-secondary">
                Tempo médio de execução em segundos para cada uma das 50 execuções dos modelos clássicos
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
