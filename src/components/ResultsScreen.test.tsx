import { render, screen, fireEvent } from '@testing-library/react';
import ResultsScreen from './ResultsScreen';
import { Stimulus, Answer } from '../types';

const mockStimuli: Stimulus[] = [
  { id: 0, word: 'КРАСНЫЙ', colorCode: '#ef4444', isCongruent: true },
  { id: 1, word: 'СИНИЙ', colorCode: '#3b82f6', isCongruent: false },
];
const mockAnswers: Answer[] = [
  { stimulusId: 0, isCorrect: true, reactionTimeMs: 500 },
  { stimulusId: 1, isCorrect: false, reactionTimeMs: 700 },
];

describe('ResultsScreen', () => {
  test('отображает метрики: всего стимулов, правильные, ошибки, среднее время, интерференция', () => {
    render(<ResultsScreen stimuli={mockStimuli} answers={mockAnswers} onRestart={jest.fn()} />);
    // Всего стимулов = 2
    expect(screen.getByText('2')).toBeInTheDocument();
    // Правильных = 1, ошибок = 1 — используем getAllByText для числа '1'
    const ones = screen.getAllByText('1');
    expect(ones.length).toBeGreaterThanOrEqual(2);
    // Среднее время = 500 мс (только правильные ответы), отображается как "500" + "мс" в span
    expect(screen.getByText('500')).toBeInTheDocument();
    // Интерференция: неконгруэнтных правильных ответов нет (isCorrect=false),
    // поэтому meanIncongruent = 0, meanCongruent = 500, interferenceIndex = 0 - 500 = -500
    expect(screen.getByText('-500')).toBeInTheDocument();
  });

  test('кнопка "Пройти снова" вызывает onRestart', () => {
    const onRestart = jest.fn();
    render(<ResultsScreen stimuli={mockStimuli} answers={mockAnswers} onRestart={onRestart} />);
    const button = screen.getByRole('button', { name: /пройти снова/i });
    fireEvent.click(button);
    expect(onRestart).toHaveBeenCalled();
  });

  test('рендерит графики (проверка наличия контейнера)', () => {
    render(<ResultsScreen stimuli={mockStimuli} answers={mockAnswers} onRestart={jest.fn()} />);
    // Recharts создаёт элементы с ролью графиков, можно проверить хотя бы заголовки
    expect(screen.getByText(/Время реакции по попыткам/i)).toBeInTheDocument();
    expect(screen.getByText(/Гистограмма времени реакции/i)).toBeInTheDocument();
  });
});