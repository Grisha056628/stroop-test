import React from 'react';

interface StimulusDisplayProps {
  word: string;
  colorCode: string;
}

const StimulusDisplay: React.FC<StimulusDisplayProps> = ({ word, colorCode }) => {
  return (
    <div className="stimulus-word" style={{ color: colorCode }}>
      {word}
    </div>
  );
};

export default StimulusDisplay;