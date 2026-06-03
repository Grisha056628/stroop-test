import React, { useState } from 'react';
import { Difficulty } from '../types';

interface SetupScreenProps {
  onStart: (difficulty: Difficulty, colorsCount: number, congruentRatio: number, timeLimitMs: number) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('medium');

  const getParams = (diff: Difficulty) => {
    switch (diff) {
      case 'easy': return { colorsCount: 3, congruentRatio: 0.7, timeLimitMs: 0 };
      case 'medium': return { colorsCount: 5, congruentRatio: 0.5, timeLimitMs: 4000 };
      case 'hard': return { colorsCount: 7, congruentRatio: 0.3, timeLimitMs: 2000 };
    }
  };

  const difficulties = [
    { id: 'easy', label: '🟢 Лёгкий', description: '3 цвета, 70% совпадений, без ограничения времени' },
    { id: 'medium', label: '🟠 Средний', description: '5 цветов, 50% совпадений, 4 секунды на ответ' },
    { id: 'hard', label: '🔴 Сложный', description: '7 цветов, 30% совпадений, 2 секунды на ответ' },
  ] as const;

  return (
    <div className="card setup-screen">
      <h1 className="setup-title">🧠 Stroop-тест</h1>
      <p className="setup-description">
        Называйте <strong>цвет шрифта</strong>, игнорируя значение слова
      </p>
      <div className="difficulty-buttons">
        {difficulties.map((level) => (
          <button
            key={level.id}
            onClick={() => setSelectedDifficulty(level.id)}
            className={`btn ${selectedDifficulty === level.id ? 'btn-primary' : 'btn-secondary'}`}
          >
            <span className="difficulty-label">{level.label}</span>
            <span className="difficulty-description">{level.description}</span>
          </button>
        ))}
      </div>
      <button
        onClick={() => {
          const { colorsCount, congruentRatio, timeLimitMs } = getParams(selectedDifficulty);
          onStart(selectedDifficulty, colorsCount, congruentRatio, timeLimitMs);
        }}
        className="btn btn-primary start-test-btn"
      >
        Начать тест
      </button>
    </div>
  );
};

export default SetupScreen;