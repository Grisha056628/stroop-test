import { render, screen, fireEvent } from '@testing-library/react';
import TestScreen from './TestScreen';
import { AppState } from '../types';

const mockState: AppState = {
  screen: 'testing',
  difficulty: 'medium',
  stimuli: [
    { id: 0, word: 'КРАСНЫЙ', colorCode: '#ef4444', isCongruent: true },
    { id: 1, word: 'СИНИЙ', colorCode: '#3b82f6', isCongruent: false },
  ],
  answers: [],
  currentStimulusIndex: 0,
  waitingForNext: false,
  colorsCount: 5,
  congruentRatio: 0.5,
  timeLimitMs: 4000,
  totalStimuliCount: 2,
};

describe('TestScreen', () => {
  const mockOnAnswer = jest.fn();
  const mockOnTimeout = jest.fn();
  const mockOnNextStimulus = jest.fn();
  const mockSetWaiting = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Restore performance.now if it was mocked
    if (jest.isMockFunction(performance.now)) {
      jest.restoreAllMocks();
    }
  });

  test('отображает текущий стимул и кнопки цветов', () => {
    render(
      <TestScreen
        state={mockState}
        onAnswer={mockOnAnswer}
        onTimeout={mockOnTimeout}
        onNextStimulus={mockOnNextStimulus}
        setWaiting={mockSetWaiting}
      />
    );
    // КРАСНЫЙ отображается дважды: как стимул и как кнопка
    const redElements = screen.getAllByText('КРАСНЫЙ');
    expect(redElements.length).toBe(2);
    expect(screen.getByText('СИНИЙ')).toBeInTheDocument();
    expect(screen.getByText('ЗЕЛЁНЫЙ')).toBeInTheDocument();
  });

  test('вызывает onAnswer с правильным цветом при клике на кнопку', () => {
    jest.spyOn(performance, 'now').mockReturnValue(1000);
    render(
      <TestScreen
        state={mockState}
        onAnswer={mockOnAnswer}
        onTimeout={mockOnTimeout}
        onNextStimulus={mockOnNextStimulus}
        setWaiting={mockSetWaiting}
      />
    );
    // КРАСНЫЙ отображается дважды: в стимуле и в кнопке — выбираем кнопку
    const redButtons = screen.getAllByText('КРАСНЫЙ');
    // Второй элемент — это кнопка (первый — стимул)
    fireEvent.click(redButtons[1]);
    expect(mockOnAnswer).toHaveBeenCalledWith('#ef4444', expect.any(Number));
  });

  test('показывает сообщение ожидания после ответа', () => {
    const stateWithWaiting = { ...mockState, waitingForNext: true };
    render(
      <TestScreen
        state={stateWithWaiting}
        onAnswer={mockOnAnswer}
        onTimeout={mockOnTimeout}
        onNextStimulus={mockOnNextStimulus}
        setWaiting={mockSetWaiting}
      />
    );
    expect(screen.getByText(/готовим следующий/i)).toBeInTheDocument();
  });
});