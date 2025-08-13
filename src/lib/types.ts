// Tipos TypeScript para os dados da pesquisa

export interface ModelResult {
  name: string;
  accuracy: number;
  f1Score: number;
  executionTime?: number;
  dataset: 'bruto' | 'processado' | 'imagens';
  type: 'classico' | 'cnn';
}

export interface ComparisonData {
  classicos: ModelResult[];
  cnn: ModelResult;
}

export interface DatasetInfo {
  name: string;
  source: string;
  description: string;
  totalImages: number;
  classes: number;
  format: string;
  trainImages: number;
  validationImages: number;
}

export interface Reference {
  title: string;
  authors: string;
  year: number;
  url: string;
  area: string;
  dataset: string;
  problem: string;
  objective: string;
  algorithms: string;
}

export interface ChartDataPoint {
  name: string;
  accuracy: number;
  f1Score: number;
  dataset?: string;
  type?: string;
}

export interface MethodologySection {
  title: string;
  description: string;
  details: string[];
}

export interface ResultsSection {
  title: string;
  description: string;
  data: ModelResult[];
  analysis: string[];
}
