import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { Stimulus, Answer } from '../types';
import { calculateMetrics } from '../utils/metrics';

interface ResultsScreenProps {
  stimuli: Stimulus[];
  answers: Answer[];
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ stimuli, answers, onRestart }) => {
  const metrics = calculateMetrics(stimuli, answers);
  const { totalStimuli, correctCount, errorCount, meanRT, interferenceIndex, chartData } = metrics;

  const histogramData = () => {
    const bins = [0, 500, 1000, 1500, 2000, 2500, 3000, 4000];
    const counts = new Array(bins.length - 1).fill(0);
    chartData.forEach((point) => {
      const rt = point.rt!;
      for (let i = 0; i < bins.length - 1; i++) {
        if (rt >= bins[i] && rt < bins[i + 1]) {
          counts[i]++;
          break;
        }
      }
    });
    return bins.slice(0, -1).map((bin, idx) => ({
      range: `${bin}-${bins[idx + 1]} мс`,
      count: counts[idx],
    }));
  };

  return (
    <div className="card results-screen">
      <h2 className="results-title">📊 Результаты Stroop-теста</h2>
      <div className="stats-grid">
        <div className="result-stat"><div className="stat-value">{totalStimuli}</div><div>Всего стимулов</div></div>
        <div className="result-stat correct-stat"><div className="stat-value">{correctCount}</div><div>Правильных</div></div>
        <div className="result-stat error-stat"><div className="stat-value">{errorCount}</div><div>Ошибок</div></div>
        <div className="result-stat"><div className="stat-value">{meanRT.toFixed(0)} <span className="stat-unit">мс</span></div><div>Среднее время</div></div>
        <div className="result-stat"><div className="stat-value">{interferenceIndex.toFixed(0)} <span className="stat-unit">мс</span></div><div>Интерференция</div></div>
      </div>

      <h3>📈 Время реакции по попыткам</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            type="number" 
            dataKey="trial" 
            name="Попытка" 
            stroke="#94a3b8" 
            domain={['dataMin', 'dataMax']}
            label={{ value: 'Номер попытки', position: 'bottom', fill: '#94a3b8' }}
          />
          <YAxis 
            type="number" 
            dataKey="rt" 
            name="Время, мс" 
            stroke="#94a3b8"
            label={{ value: 'Время реакции (мс)', angle: -90, position: 'left', fill: '#94a3b8', dy: -75, offset: 10 }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} 
            formatter={(v) => `${v} мс`}
            labelFormatter={(label) => `Попытка ${label}`}
          />
          <Line 
            type="monotone" 
            dataKey="rt" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={{ r: 4, fill: '#3b82f6', strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <h3>📊 Гистограмма времени реакции</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={histogramData()} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="range" stroke="#94a3b8" angle={-15} textAnchor="end" height={60} />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px' }} />
          <defs>
            <linearGradient id="histogramGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <Bar dataKey="count" fill="url(#histogramGradient)" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="restart-button-container">
        <button onClick={onRestart} className="btn btn-primary restart-btn">🔄 Пройти снова</button>
      </div>
    </div>
  );
};

export default ResultsScreen;