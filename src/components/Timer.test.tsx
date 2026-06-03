import { render, screen } from '@testing-library/react';
import Timer from './Timer';

describe('Timer', () => {
  test('не рендерится, если timeLimitMs === 0', () => {
    render(<Timer timeLimitMs={0} startTime={null} onTimeOut={jest.fn()} isActive={false} />);
    expect(screen.queryByText(/⏱️/)).not.toBeInTheDocument();
  });

  test('отображает корректное оставшееся время', () => {
    const startTime = performance.now();
    render(<Timer timeLimitMs={3000} startTime={startTime} onTimeOut={jest.fn()} isActive={true} />);
    expect(screen.getByText(/⏱️/)).toBeInTheDocument();
    // начальное время ~3.0 с (допуск из-за обновления)
    expect(screen.getByText(/3.0 с/)).toBeInTheDocument();
  });

  test('вызывает onTimeOut по истечении времени', () => {
    const onTimeOut = jest.fn();
    // Use a non-zero startTime far in the past so elapsed time immediately exceeds the limit.
    // startTime must be truthy (non-zero) to pass the !startTime check in the effect.
    const startTime = 1;
    render(<Timer timeLimitMs={1000} startTime={startTime} onTimeOut={onTimeOut} isActive={true} />);
    // The effect runs immediately and calls updateRemaining() which should detect
    // that elapsed time exceeds the limit and call onTimeOut
    expect(onTimeOut).toHaveBeenCalledTimes(1);
  });
});