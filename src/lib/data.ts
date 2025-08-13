import { ModelResult, DatasetInfo, Reference, MethodologySection } from './types';

export const researchData: ModelResult[] = [
  // CNN
  {
    name: 'CNN',
    accuracy: 95.13,
    f1Score: 95.00,
    dataset: 'imagens',
    type: 'cnn'
  },
  // Modelos clássicos - Base bruta (cor)
  {
    name: 'KNN (k=3)',
    accuracy: 88.52,
    f1Score: 88.39,
    executionTime: 9.12,
    dataset: 'bruto',
    type: 'classico'
  },
  {
    name: 'KNN (k=5)',
    accuracy: 85.95,
    f1Score: 85.79,
    executionTime: 9.14,
    dataset: 'bruto',
    type: 'classico'
  },
  {
    name: 'KNN (k=7)',
    accuracy: 85.16,
    f1Score: 84.98,
    executionTime: 9.16,
    dataset: 'bruto',
    type: 'classico'
  },
  {
    name: 'Árvore de Decisão',
    accuracy: 85.79,
    f1Score: 85.70,
    executionTime: 15.62,
    dataset: 'bruto',
    type: 'classico'
  },
  {
    name: 'Naive Bayes',
    accuracy: 41.34,
    f1Score: 41.79,
    executionTime: 1.18,
    dataset: 'bruto',
    type: 'classico'
  },
  // Modelos clássicos - Base processada (cor+textura)
  {
    name: 'Árvore de Decisão',
    accuracy: 86.08,
    f1Score: 85.99,
    executionTime: 16.76,
    dataset: 'processado',
    type: 'classico'
  },
  {
    name: 'Naive Bayes',
    accuracy: 55.42,
    f1Score: 53.32,
    executionTime: 1.06,
    dataset: 'processado',
    type: 'classico'
  },
  {
    name: 'KNN (k=3)',
    accuracy: 37.68,
    f1Score: 36.98,
    executionTime: 9.51,
    dataset: 'processado',
    type: 'classico'
  },
  {
    name: 'KNN (k=5)',
    accuracy: 30.53,
    f1Score: 29.85,
    executionTime: 9.38,
    dataset: 'processado',
    type: 'classico'
  },
  {
    name: 'KNN (k=7)',
    accuracy: 27.21,
    f1Score: 26.43,
    executionTime: 9.48,
    dataset: 'processado',
    type: 'classico'
  }
];

export const datasetInfo: DatasetInfo = {
  name: 'New Plant Diseases Dataset',
  source: 'Kaggle',
  description: 'Coleção de imagens em alta resolução de folhas de plantas, abrangendo 38 classes distintas que representam diferentes espécies e doenças, além de folhas saudáveis.',
  totalImages: 87000,
  classes: 38,
  format: '.jpg',
  trainImages: 70295,
  validationImages: 17572
};

export const references: Reference[] = [
  {
    title: 'Advancing plant leaf disease detection integrating machine learning and deep learning',
    authors: 'Sujatha, R., Krishnan, S., Chatterjee, J.M. et al.',
    year: 2024,
    url: 'https://www.nature.com/articles/s41598-024-72197-2',
    area: 'Detecção e classificação de doenças em folhas de plantas',
    dataset: 'Múltiplas bases de dados públicas, incluindo o PlantVillage Dataset',
    problem: 'Classificação multiclasse de imagens de folhas para identificar a doença correspondente',
    objective: 'Otimizar a precisão da classificação através de uma abordagem de ensemble learning',
    algorithms: 'CNNs para extrair características + classificadores de ML tradicionais'
  },
  {
    title: 'An efficient tomato diseases detection and classification methodology using CNN Deep Learning Network',
    authors: 'Kebir, S. T., Berrhail, F., & Didi, F.',
    year: 2024,
    url: 'https://ojs.brazilianjournals.com.br/ojs/index.php/BJT/article/view/69316',
    area: 'Detecção de doenças em plantas com foco em culturas específicas (tomate)',
    dataset: 'Dataset customizado com imagens de tomate',
    problem: 'Classificação multiclasse de imagens de folhas para identificar doenças',
    objective: 'Maximizar a acurácia da classificação para uma cultura específica',
    algorithms: 'CNN customizada projetada do zero'
  },
  {
    title: 'A Deep Learning Based Model for Plant Disease Detection',
    authors: 'Haris M, Tripathi A, Pandey SS, Tiwari H, Ansari AA',
    year: 2023,
    url: 'https://www.jneonatalsurg.com/index.php/jns/article/view/3655',
    area: 'Detecção de doenças através da combinação de processamento tradicional e deep learning',
    dataset: 'Conjunto de dados com imagens de 14 espécies de plantas, 38 classes de doenças',
    problem: 'Classificação multiclasse para diagnosticar uma entre 38 possíveis doenças',
    objective: 'Maximizar a acurácia combinando duas abordagens distintas',
    algorithms: 'Características clássicas (textura, cor, forma) combinadas com CNN'
  },
  {
    title: 'Detecção Automática de Doenças em Plantas Utilizando Redes Neurais Convolucionais e Transfer Learning com ResNet50',
    authors: 'A. Oneda; A. Cordeiro',
    year: 2021,
    url: 'http://revista.faesi.com.br/index.php/iguazu/article/view/148',
    area: 'Aplicação de técnicas de IA para detecção de doenças em plantas',
    dataset: 'PlantVillage Dataset',
    problem: 'Classificação multiclasse para validar eficácia de modelos de IA',
    objective: 'Avaliar performance de modelos utilizando Transfer Learning',
    algorithms: 'ResNet50 com Transfer Learning'
  }
];

export const methodologySections: MethodologySection[] = [
  {
    title: 'Pré-processamento e Geração das Bases de Dados',
    description: 'Para atender ao requisito de avaliação em uma base "bruta" e uma "pré-processada", foram criados dois datasets tabulares para os algoritmos clássicos.',
    details: [
      'Base de Dados 1 (Bruta): 70.295 amostras e 513 colunas com histograma de cores (512 características)',
      'Base de Dados 2 (Pré-processada): 70.295 amostras e 518 colunas adicionando 5 descritores de textura (propriedades de Haralick)',
      'Para a CNN: Data Augmentation em tempo real com rotações, zooms, cisalhamentos e espelhamentos'
    ]
  },
  {
    title: 'Algoritmos Avaliados',
    description: 'Foram testados e comparados diferentes algoritmos de machine learning clássicos e deep learning.',
    details: [
      'Árvore de Decisão (DecisionTreeClassifier do Scikit-learn)',
      'Naive Bayes (GaussianNB)',
      'K-Vizinhos Mais Próximos (KNN) com k = {3, 5, 7}',
      'CNN customizada com 4 blocos convolucionais e camadas densas'
    ]
  },
  {
    title: 'Esquema de Validação',
    description: 'Metodologia rigorosa para garantir a confiabilidade estatística dos resultados.',
    details: [
      'Modelos Clássicos: 5x10-fold cross-validation (50 execuções para cada algoritmo)',
      'CNN: Treinamento no conjunto de treino e avaliação no conjunto de validação por 20 épocas',
      'Métricas: Acurácia, F1-Score Ponderado e Tempo de Execução'
    ]
  }
];

// Função para obter os melhores resultados por categoria
export const getBestResults = () => {
  const cnn = researchData.find(model => model.type === 'cnn')!;
  const bestClassicoBruto = researchData
    .filter(model => model.type === 'classico' && model.dataset === 'bruto')
    .sort((a, b) => b.accuracy - a.accuracy)[0];
  const bestClassicoProcessado = researchData
    .filter(model => model.type === 'classico' && model.dataset === 'processado')
    .sort((a, b) => b.accuracy - a.accuracy)[0];

  return {
    cnn,
    bestClassicoBruto,
    bestClassicoProcessado
  };
};
