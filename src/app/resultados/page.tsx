'use client';

import { useState } from 'react';
import { FiTrendingUp, FiTarget, FiClock, FiBarChart } from 'react-icons/fi';
import { MdScience } from 'react-icons/md';
import ModelComparisonChart from '@/components/ui/ModelComparisonChart';
import MetricCard from '@/components/ui/MetricCard';
import { researchData, getBestResults } from '@/lib/data';
import { formatPercentage } from '@/lib/utils';

export default function ResultadosPage() {
  const [selectedDataset, setSelectedDataset] = useState<'all' | 'bruto' | 'processado' | 'cnn'>('all');
  
  const { cnn, bestClassicoBruto, bestClassicoProcessado } = getBestResults();
  
  const getFilteredData = () => {
    switch (selectedDataset) {
      case 'bruto':
        return researchData.filter(model => model.dataset === 'bruto');
      case 'processado':
        return researchData.filter(model => model.dataset === 'processado');
      case 'cnn':
        return [cnn];
      default:
        return [cnn, bestClassicoBruto, bestClassicoProcessado];
    }
  };

  const brutosData = researchData.filter(model => model.dataset === 'bruto');
  const processadosData = researchData.filter(model => model.dataset === 'processado');

  return (
    <main>
      {/* Hero Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--color-background) 0%, var(--color-background-secondary) 100%)',
        textAlign: 'center'
      }}>
        <div className="container">
          <div className="fade-in">
            <FiTrendingUp size={64} style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-lg)' }} />
            <h1 style={{ 
              fontSize: 'var(--font-size-4xl)',
              marginBottom: 'var(--space-lg)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-success))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Resultados e Análise
            </h1>
            <p style={{ 
              fontSize: 'var(--font-size-lg)',
              color: 'var(--color-foreground-secondary)',
              maxWidth: '800px',
              margin: '0 auto',
              lineHeight: 'var(--line-height-relaxed)'
            }}>
              Análise comparativa detalhada dos resultados obtidos pelos diferentes modelos 
              de Machine Learning aplicados à detecção de doenças em plantas
            </p>
          </div>
        </div>
      </section>

      {/* Principais Resultados */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Principais Resultados</h2>
            <p className="text-secondary">
              Performance dos melhores modelos em cada categoria
            </p>
          </div>

          <div className="grid grid-cols-3 gap-lg">
            <MetricCard
              title="CNN (Deep Learning)"
              value={cnn.accuracy}
              subtitle={`F1-Score: ${formatPercentage(cnn.f1Score)}`}
              color="success"
              icon={<FiTarget />}
            />
            <MetricCard
              title="KNN (k=3) - Base Bruta"
              value={bestClassicoBruto.accuracy}
              subtitle={`F1-Score: ${formatPercentage(bestClassicoBruto.f1Score)}`}
              color="secondary"
              icon={<FiBarChart />}
            />
            <MetricCard
              title="Árvore de Decisão - Base Processada"
              value={bestClassicoProcessado.accuracy}
              subtitle={`F1-Score: ${formatPercentage(bestClassicoProcessado.f1Score)}`}
              color="accent"
              icon={<MdScience />}
            />
          </div>

          {/* Diferença de Performance */}
          <div className="card text-center" style={{ marginTop: 'var(--space-xl)' }}>
            <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-md)' }}>
              Superioridade da CNN
            </h4>
            <p style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '700', color: 'var(--color-success)', margin: 'var(--space-md) 0' }}>
              +{(cnn.accuracy - bestClassicoBruto.accuracy).toFixed(2)} pontos percentuais
            </p>
            <p className="text-secondary">
              A CNN superou o melhor modelo clássico (KNN k=3) por uma margem significativa
            </p>
          </div>
        </div>
      </section>

      {/* Filtros de Visualização */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-xl)' }}>
            <h2>Análise Comparativa Detalhada</h2>
            <p className="text-secondary">
              Explore os resultados por categoria de dados
            </p>
          </div>

          {/* Botões de Filtro */}
          <div style={{ 
            display: 'flex', 
            gap: 'var(--space-md)', 
            justifyContent: 'center',
            marginBottom: 'var(--space-3xl)',
            flexWrap: 'wrap'
          }}>
            {[
              { key: 'all' as const, label: 'Melhores Modelos' },
              { key: 'bruto' as const, label: 'Base Bruta (Cor)' },
              { key: 'processado' as const, label: 'Base Processada (Cor+Textura)' },
              { key: 'cnn' as const, label: 'CNN' }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedDataset(filter.key)}
                className={selectedDataset === filter.key ? 'btn btn-primary' : 'btn btn-secondary'}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Gráfico Dinâmico */}
          <ModelComparisonChart
            data={getFilteredData()}
            title={`Comparação de Performance - ${
              selectedDataset === 'all' ? 'Melhores Modelos' :
              selectedDataset === 'bruto' ? 'Base Bruta (Cor)' :
              selectedDataset === 'processado' ? 'Base Processada (Cor+Textura)' :
              'CNN'
            }`}
          />
        </div>
      </section>

      {/* Análise por Base de Dados */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Análise por Base de Dados</h2>
            <p className="text-secondary">
              Impacto do pré-processamento no desempenho dos modelos clássicos
            </p>
          </div>

          <div className="grid grid-cols-2 gap-lg">
            <ModelComparisonChart
              data={brutosData}
              title="Base Bruta (Características de Cor)"
            />
            <ModelComparisonChart
              data={processadosData}
              title="Base Processada (Cor + Textura)"
            />
          </div>
        </div>
      </section>

      {/* Análise de Performance */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Análise de Performance Detalhada</h2>
            <p className="text-secondary">
              Tempo de execução e eficiência computacional
            </p>
          </div>

          <div className="grid grid-cols-2 gap-lg">
            <div className="card">
              <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-lg)' }}>
                <FiClock style={{ marginRight: 'var(--space-sm)', verticalAlign: 'middle' }} />
                Tempo de Execução (Modelos Clássicos)
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {researchData
                  .filter(model => model.type === 'classico' && model.executionTime)
                  .sort((a, b) => (a.executionTime || 0) - (b.executionTime || 0))
                  .slice(0, 5)
                  .map((model, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: 'var(--space-sm) var(--space-md)',
                        backgroundColor: 'var(--color-background-tertiary)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)'
                      }}
                    >
                      <span>{model.name} ({model.dataset})</span>
                      <strong style={{ color: 'var(--color-secondary)' }}>
                        {model.executionTime?.toFixed(2)}s
                      </strong>
                    </div>
                  ))}
              </div>
            </div>

            <div className="card">
              <h4 style={{ color: 'var(--color-success)', marginBottom: 'var(--space-lg)' }}>
                Principais Conclusões
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div style={{
                  padding: 'var(--space-md)',
                  backgroundColor: 'var(--color-background-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <h5 style={{ color: 'var(--color-success)', margin: '0 0 var(--space-sm) 0' }}>
                    CNN: Melhor Performance
                  </h5>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    Acurácia de 95.13% supera significativamente todos os modelos clássicos
                  </p>
                </div>

                <div style={{
                  padding: 'var(--space-md)',
                  backgroundColor: 'var(--color-background-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <h5 style={{ color: 'var(--color-secondary)', margin: '0 0 var(--space-sm) 0' }}>
                    KNN: Melhor Clássico
                  </h5>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    KNN (k=3) com características de cor alcançou 88.52% de acurácia
                  </p>
                </div>

                <div style={{
                  padding: 'var(--space-md)',
                  backgroundColor: 'var(--color-background-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <h5 style={{ color: 'var(--color-accent)', margin: '0 0 var(--space-sm) 0' }}>
                    Impacto da Textura
                  </h5>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>
                    Características de textura beneficiaram Naive Bayes (+14%) mas prejudicaram KNN (-51%)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabela de Resultados Completa */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Resultados Completos</h2>
            <p className="text-secondary">
              Tabela detalhada com todos os resultados obtidos
            </p>
          </div>

          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              fontSize: 'var(--font-size-sm)'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                  <th style={{ 
                    padding: 'var(--space-md)', 
                    textAlign: 'left',
                    color: 'var(--color-foreground)',
                    fontWeight: '600'
                  }}>
                    Modelo
                  </th>
                  <th style={{ 
                    padding: 'var(--space-md)', 
                    textAlign: 'center',
                    color: 'var(--color-foreground)',
                    fontWeight: '600'
                  }}>
                    Dataset
                  </th>
                  <th style={{ 
                    padding: 'var(--space-md)', 
                    textAlign: 'center',
                    color: 'var(--color-foreground)',
                    fontWeight: '600'
                  }}>
                    Acurácia (%)
                  </th>
                  <th style={{ 
                    padding: 'var(--space-md)', 
                    textAlign: 'center',
                    color: 'var(--color-foreground)',
                    fontWeight: '600'
                  }}>
                    F1-Score (%)
                  </th>
                  <th style={{ 
                    padding: 'var(--space-md)', 
                    textAlign: 'center',
                    color: 'var(--color-foreground)',
                    fontWeight: '600'
                  }}>
                    Tempo (s)
                  </th>
                </tr>
              </thead>
              <tbody>
                {[cnn, ...researchData.filter(m => m.type === 'classico')].map((model, index) => (
                  <tr 
                    key={index}
                    style={{ 
                      borderBottom: '1px solid var(--color-border)',
                      backgroundColor: model.type === 'cnn' ? 'var(--color-background-tertiary)' : 'transparent'
                    }}
                  >
                    <td style={{ 
                      padding: 'var(--space-md)',
                      fontWeight: model.type === 'cnn' ? '600' : '400',
                      color: model.type === 'cnn' ? 'var(--color-success)' : 'var(--color-foreground)'
                    }}>
                      {model.name}
                    </td>
                    <td style={{ 
                      padding: 'var(--space-md)', 
                      textAlign: 'center',
                      textTransform: 'capitalize'
                    }}>
                      {model.dataset === 'imagens' ? 'Imagens (CNN)' : 
                       model.dataset === 'bruto' ? 'Bruto (Cor)' : 
                       'Processado (Cor+Textura)'}
                    </td>
                    <td style={{ 
                      padding: 'var(--space-md)', 
                      textAlign: 'center',
                      fontWeight: '600',
                      color: model.type === 'cnn' ? 'var(--color-success)' : 'var(--color-foreground)'
                    }}>
                      {formatPercentage(model.accuracy)}
                    </td>
                    <td style={{ 
                      padding: 'var(--space-md)', 
                      textAlign: 'center',
                      fontWeight: '600',
                      color: model.type === 'cnn' ? 'var(--color-success)' : 'var(--color-foreground)'
                    }}>
                      {formatPercentage(model.f1Score)}
                    </td>
                    <td style={{ 
                      padding: 'var(--space-md)', 
                      textAlign: 'center'
                    }}>
                      {model.executionTime ? `${model.executionTime.toFixed(2)}` : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Conclusões */}
      <section className="section" style={{ backgroundColor: 'var(--color-background-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 'var(--space-3xl)' }}>
            <h2>Conclusões da Pesquisa</h2>
            <p className="text-secondary">
              Principais insights obtidos através da análise comparativa
            </p>
          </div>

          <div className="grid grid-cols-1 gap-lg">
            <div className="card">
              <h4 style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-lg)' }}>
                Principais Conclusões
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <p style={{ lineHeight: 'var(--line-height-relaxed)' }}>
                  <strong>A Rede Neural Convolucional demonstrou superioridade clara</strong>, 
                  alcançando uma acurácia de 95.13% e provando ser a abordagem mais adequada 
                  para o desenvolvimento de uma solução robusta e escalável para detecção de 
                  doenças em plantas.
                </p>

                <p style={{ lineHeight: 'var(--line-height-relaxed)' }}>
                  <strong>Entre os modelos clássicos, o KNN se destacou</strong> quando alimentado 
                  com características de cor, superando a Árvore de Decisão e o Naive Bayes, 
                  alcançando 88.52% de acurácia.
                </p>

                <p style={{ lineHeight: 'var(--line-height-relaxed)' }}>
                  <strong>O pré-processamento teve impacto crucial e não-uniforme</strong>. 
                  Enquanto a adição de características de textura beneficiou o Naive Bayes 
                  (+14 pontos percentuais), prejudicou severamente o KNN (-51 pontos percentuais), 
                  ressaltando a importância de alinhar a técnica de pré-processamento com a 
                  natureza do algoritmo.
                </p>

                <p style={{ lineHeight: 'var(--line-height-relaxed)' }}>
                  <strong>Para aplicação prática em agricultura de precisão</strong>, onde a 
                  precisão do diagnóstico é primordial, o investimento no desenvolvimento e 
                  treinamento de uma CNN é amplamente justificado pelos ganhos de desempenho 
                  de quase 7 pontos percentuais sobre o melhor modelo clássico.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
