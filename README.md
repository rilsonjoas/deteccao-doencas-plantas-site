# 🌿 PlantDiseaseAI - Detecção de Doenças em Plantas com IA

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)
![CSS3](https://img.shields.io/badge/CSS3-Vanilla-1572B6?style=for-the-badge&logo=css3)
![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow)
![Scikit-Learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikit-learn)
![OpenCV](https://img.shields.io/badge/OpenCV-27338e?style=for-the-badge&logo=OpenCV)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Website interativo desenvolvido em Next.js para apresentar uma pesquisa científica comparativa sobre **Detecção de Doenças em Plantas usando Redes Neurais Convolucionais para Agricultura de Precisão**.

## � Sobre a Pesquisa Científica

**Autores:** Rilson Joás e Ryan Eskinazi  
**Área:** Agricultura de Precisão, Computer Vision e Fitopatologia Digital  
**Foco:** Machine Learning aplicado à Detecção Automatizada de Patologias Vegetais

Esta pesquisa apresenta uma **análise comparativa rigorosa** entre diferentes paradigmas de Machine Learning para detecção automatizada de **38 patologias distintas** em folhas de plantas, contrastando modelos clássicos de aprendizado de máquina com abordagens modernas de Deep Learning.

### 🧠 Metodologia de Machine Learning

**Pipeline de Dados:**
- **Preprocessing**: Normalização, redimensionamento e data augmentation
- **Feature Engineering**: Extração de características de cor, textura e forma
- **Cross-Validation**: Validação cruzada k-fold para robustez estatística
- **Hyperparameter Tuning**: Otimização bayesiana para ajuste de parâmetros

**Modelos Implementados:**

#### 🔵 **Modelos Clássicos de ML**
- **K-Nearest Neighbors (KNN)**: Algoritmo lazy learning com k=3
- **Decision Tree**: Árvore de decisão com critério de entropia
- **Naive Bayes**: Classificador probabilístico com distribuição gaussiana

#### 🚀 **Deep Learning - CNN**
- **Arquitetura**: Rede Neural Convolucional customizada
- **Camadas**: Conv2D + MaxPooling + Dropout + Dense
- **Otimização**: Adam optimizer com learning rate adaptativo
- **Regularização**: Dropout e data augmentation para prevenir overfitting

### 📊 Análise Comparativa de Performance

| Modelo                          | Dataset Utilizado              | Acurácia Média | F1-Score Ponderado Médio |
| ------------------------------- | ------------------------------ | :------------: | :----------------------: |
| **CNN**                         | Imagens (Augmented)            |   **95.13%**   |        **95.00%**        |
| **KNN (k=3)**                   | Bruto (Cor)                    |     88.52%     |          88.39%          |
| **Árvore de Decisão**           | Processado (Cor+Textura)       |     86.08%     |          85.99%          |
| **Naive Bayes**                 | Processado (Cor+Textura)       |     55.42%     |          53.32%          |

### 🎯 **Insights Científicos**

**Superioridade da CNN:**
- **+6.61%** de acurácia sobre o melhor modelo clássico (KNN)
- **Robustez** superior para variações de iluminação e ângulo
- **Generalização** eficaz para classes não vistas durante treinamento

**Análise dos Modelos Clássicos:**
- **KNN**: Melhor performance com features brutas de cor
- **Decision Tree**: Beneficiou-se significativamente das features de textura
- **Naive Bayes**: Limitado pela assunção de independência entre features

### 📈 **Métricas de Avaliação**

**Métricas Implementadas:**
- **Acurácia**: Proporção de predições corretas
- **F1-Score Ponderado**: Média harmônica entre precisão e recall
- **Matriz de Confusão**: Análise detalhada por classe
- **Tempo de Inferência**: Performance computacional por modelo

### 🔬 **Dataset e Preparação dos Dados**

**Características do Dataset:**
- **87.000+ imagens** de folhas de plantas
- **38 classes** de doenças diferentes
- **Resolução**: 256x256 pixels em RGB
- **Distribuição**: Balanceada entre classes saudáveis e doentes

**Técnicas de Data Augmentation:**
- Rotação (±45°), espelhamento horizontal/vertical
- Ajustes de brilho, contraste e saturação
- Zoom aleatório e translação
- **Resultado**: Aumento de 300% no dataset de treinamento

## 🛠️ **Stack Tecnológico da Pesquisa**

### **Machine Learning & Data Science:**
- **Python 3.9+**: Linguagem principal para desenvolvimento
- **TensorFlow/Keras**: Framework para Deep Learning (CNN)
- **Scikit-learn**: Implementação dos modelos clássicos de ML
- **OpenCV**: Processamento e manipulação de imagens
- **Pandas & NumPy**: Manipulação e análise de dados
- **Matplotlib & Seaborn**: Visualização científica dos resultados

### **Desenvolvimento Web:**
- **Next.js 14+**: Framework React para o website
- **TypeScript**: Tipagem estática para maior robustez
- **Recharts**: Visualização interativa dos dados
- **CSS Vanilla**: Design system customizado

### **Infraestrutura & Deploy:**
- **Git**: Controle de versão
- **Jupyter Notebooks**: Prototipagem e experimentação
- **Vercel**: Deploy e hospedagem do website

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── metodologia/        # Página da metodologia
│   ├── resultados/         # Página dos resultados
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx           # Página inicial
│   └── globals.css        # Estilos globais
├── components/             # Componentes React
│   ├── ui/                # Componentes de UI
│   └── Navigation.tsx     # Componente de navegação
└── lib/                   # Utilitários e dados
    ├── data.ts           # Dados da pesquisa
    ├── types.ts          # Tipos TypeScript
    └── utils.ts          # Funções utilitárias
```

## 🎨 Características do Design

- **Design System Customizado:** Variáveis CSS para cores, espaçamentos e tipografia
- **Modo Escuro/Claro:** Implementação completa com transições suaves
- **Responsivo:** Design mobile-first para todos os dispositivos
- **Acessibilidade:** Seguindo diretrizes WCAG para inclusão
- **Animações:** Transições sutis e animações de entrada

## 📊 Funcionalidades

### Página Inicial
- Hero section atrativo com resultados principais
- Cards de métricas interativos
- Gráfico comparativo dos melhores modelos
- Informações sobre o dataset utilizado
- Preview da metodologia e referências

### Página de Metodologia
- Explicação detalhada da abordagem experimental
- Informações sobre pré-processamento de dados
- Detalhes dos algoritmos implementados
- Métricas de avaliação utilizadas

### Página de Resultados
- Análise comparativa completa
- Gráficos interativos filtráveis
- Tabela detalhada com todos os resultados
- Análise de performance e tempo de execução
- Conclusões da pesquisa

## 🔬 Base de Dados

**Nome:** New Plant Diseases Dataset  
**Fonte:** [Kaggle](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset)  
**Descrição:** Mais de 87.000 imagens de folhas de plantas em 38 classes distintas

## 📖 Referências

A pesquisa é baseada em trabalhos recentes da literatura, incluindo:

1. Sujatha, R., et al. (2024) - "Advancing plant leaf disease detection integrating machine learning and deep learning"
2. Kebir, S. T., et al. (2024) - "An efficient tomato diseases detection and classification methodology using CNN"
3. Haris M, et al. (2023) - "A Deep Learning Based Model for Plant Disease Detection"
4. Oneda, A. & Cordeiro, A. (2021) - "Detecção Automática de Doenças em Plantas Utilizando CNN e Transfer Learning"

## 🔗 Links

- **Código da Pesquisa:** [GitHub](https://github.com/rilsonjoas/deteccao-doencas-plantas-ia)
- **Dataset:** [Kaggle](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Autores

- **Rilson Joás** - [GitHub](https://github.com/rilsonjoas)
- **Ryan Eskinazi**

---

*Esta pesquisa representa uma contribuição significativa para a aplicação de Machine Learning na Agricultura de Precisão, demonstrando o potencial das CNNs para detecção automatizada de doenças em plantas com alta acurácia e eficiência.*
