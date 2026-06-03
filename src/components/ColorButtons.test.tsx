import { render, screen, fireEvent } from '@testing-library/react';
import ColorButtons from './ColorButtons';
import { ColorOption } from '../types';

const mockColors: ColorOption[] = [
  { name: 'КРАСНЫЙ', code: '#ef4444' },
  { name: 'СИНИЙ', code: '#3b82f6' },
];

describe('ColorButtons', () => {
  test('рендерит кнопки для каждого цвета', () => {
    render(<ColorButtons colors={mockColors} onSelect={jest.fn()} disabled={false} />);
    expect(screen.getByText('КРАСНЫЙ')).toBeInTheDocument();
    expect(screen.getByText('СИНИЙ')).toBeInTheDocument();
  });

  test('вызывает onSelect с правильным цветом при клике', () => {
    const mockOnSelect = jest.fn();
    render(<ColorButtons colors={mockColors} onSelect={mockOnSelect} disabled={false} />);
    fireEvent.click(screen.getByText('КРАСНЫЙ'));
    expect(mockOnSelect).toHaveBeenCalledWith('#ef4444');
  });

  test('кнопки disabled, когда disabled=true', () => {
    render(<ColorButtons colors={mockColors} onSelect={jest.fn()} disabled={true} />);
    const button = screen.getByText('КРАСНЫЙ');
    expect(button).toBeDisabled();
  });
});