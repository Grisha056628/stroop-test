import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('при старте отображается экран выбора сложности', () => {
    render(<App />);
    expect(screen.getByText(/Stroop-тест/i)).toBeInTheDocument();
    expect(screen.getByText(/Лёгкий/i)).toBeInTheDocument();
    expect(screen.getByText(/Средний/i)).toBeInTheDocument();
    expect(screen.getByText(/Сложный/i)).toBeInTheDocument();
  });

  test('переключается на экран тестирования после нажатия "Начать тест"', () => {
    render(<App />);
    const startButton = screen.getByText(/Начать тест/i);
    fireEvent.click(startButton);
    // После старта должен отобразиться прогресс-бар и стимул
    expect(screen.getByText(/Стимул 1 \/ 30/i)).toBeInTheDocument();
  });

  test('отображает экран результатов после завершения всех стимулов', () => {
    // Mock performance.now to return a fixed value for deterministic timing
    jest.spyOn(performance, 'now').mockReturnValue(1000);

    render(<App />);
    // Выбираем лёгкий уровень (без таймера) и начинаем тест
    const easyButton = screen.getByText(/Лёгкий/i);
    fireEvent.click(easyButton);
    const startButton = screen.getByText(/Начать тест/i);
    fireEvent.click(startButton);

    // Проходим все 30 стимулов
    for (let i = 0; i < 30; i++) {
      // Нажимаем на первую доступную кнопку цвета
      const colorButton = screen.getByRole('button', { name: /КРАСНЫЙ/i });
      fireEvent.click(colorButton);
      // После ответа появляется "готовим следующий..." — ждём, пока пройдёт задержка
      act(() => {
        jest.advanceTimersByTime(500);
      });
    }

    // После прохождения всех стимулов должен появиться экран результатов
    expect(screen.getByText(/Результаты Stroop-теста/i)).toBeInTheDocument();
    jest.restoreAllMocks();
  });
});