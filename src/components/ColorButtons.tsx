import React from 'react';
import { ColorOption } from '../types';

interface ColorButtonsProps {
  colors: ColorOption[];
  onSelect: (colorCode: string) => void;
  disabled: boolean;
}

const ColorButtons: React.FC<ColorButtonsProps> = ({ colors, onSelect, disabled }) => {
  return (
    <div className="color-buttons-container">
      {colors.map((color) => (
        <button
          key={color.code}
          onClick={() => onSelect(color.code)}
          disabled={disabled}
          className="color-btn"
          style={{ backgroundColor: color.code }}
        >
          {color.name}
        </button>
      ))}
    </div>
  );
};

export default ColorButtons;