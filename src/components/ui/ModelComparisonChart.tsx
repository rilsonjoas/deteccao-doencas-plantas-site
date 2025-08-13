'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ModelResult } from '@/lib/types';

interface ModelComparisonChartProps {
  data: ModelResult[];
  title: string;
  type?: 'bar' | 'pie';
}

const COLORS = [
  'var(--color-primary)',
  'var(--color-secondary)', 
  'var(--color-accent)',
  'var(--color-success)',
  'var(--color-warning)',
  '#8b5cf6',
  '#f97316',
  '#ef4444',
  '#10b981',
  '#3b82f6'
];

export default function ModelComparisonChart({ data, title, type = 'bar' }: ModelComparisonChartProps) {
  const chartData = data.map((model) => ({
    name: model.name,
    accuracy: model.accuracy,
    f1Score: model.f1Score,
    dataset: model.dataset
  }));

  if (type === 'pie') {
    return (
      <div className="card">
        <h3 style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>{title}</h3>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, accuracy }) => `${name}: ${accuracy.toFixed(1)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="accuracy"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => [`${value.toFixed(2)}%`, 'Acurácia']}
              labelStyle={{ color: 'var(--color-foreground)' }}
              contentStyle={{ 
                backgroundColor: 'var(--color-background-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>{title}</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis 
            dataKey="name" 
            stroke="var(--color-foreground-secondary)"
            fontSize={12}
            tick={{ fill: 'var(--color-foreground-secondary)' }}
          />
          <YAxis 
            stroke="var(--color-foreground-secondary)"
            fontSize={12}
            tick={{ fill: 'var(--color-foreground-secondary)' }}
          />
          <Tooltip 
            formatter={(value: number, name: string) => [
              `${value.toFixed(2)}%`, 
              name === 'accuracy' ? 'Acurácia' : 'F1-Score'
            ]}
            labelStyle={{ color: 'var(--color-foreground)' }}
            contentStyle={{ 
              backgroundColor: 'var(--color-background-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)'
            }}
          />
          <Legend 
            formatter={(value) => value === 'accuracy' ? 'Acurácia' : 'F1-Score'}
            wrapperStyle={{ color: 'var(--color-foreground-secondary)' }}
          />
          <Bar 
            dataKey="accuracy" 
            fill="var(--color-primary)" 
            name="accuracy"
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            dataKey="f1Score" 
            fill="var(--color-secondary)" 
            name="f1Score"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
