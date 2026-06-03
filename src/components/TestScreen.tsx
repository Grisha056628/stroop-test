import React, { useState, useEffect, useCallback } from 'react';
import { AppState } from '../types';
import { getColorPalette } from '../utils/colors';
import StimulusDisplay from './StimulusDisplay';
import ColorButtons from './ColorButtons';
import Timer from './Timer';

interface TestScreenProps {
  state: AppState;
  onAnswer: (colorCode: string, rt: number) => void;
  onTimeout: () => void;
  onNextStimulus: () => void;
  setWaiting: (waiting: boolean) => void;
}

const TestScreen: React.FC<TestScreenProps> = ({
  state,
  onAnswer,
  onTimeout,
  onNextStimulus,
  setWaiting,
}) => {
  const { stimuli, currentStimulusIndex, waitingForNext, timeLimitMs, colorsCount, totalStimuliCount } = state;
  const currentStimulus = stimuli[currentStimulusIndex];
  const colors = getColorPalette(colorsCount);
  const progressPercent = ((currentStimulusIndex + 1) / totalStimuliCount) * 100;
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (!waitingForNext && currentStimulus) {
      setStartTime(performance.now());
    } else {
      setStartTime(null);
    }
  }, [currentStimulusIndex, waitingForNext, currentStimulus]);

  useEffect(() => {
    if (waitingForNext) {
      const delay = 350 + Math.random() * 150;
      const timeoutId = setTimeout(() => {
        onNextStimulus();
        setWaiting(false);
      }, delay);
      return () => clearTimeout(timeoutId);
    }
  }, [waitingForNext, onNextStimulus, setWaiting]);

  const handleAnswer = useCallback(
    (colorCode: string) => {
      if (waitingForNext || !startTime) return;
      const rt = performance.now() - startTime;
      onAnswer(colorCode, rt);
    },
    [waitingForNext, startTime, onAnswer]
  );

  return (
    <div className="card test-screen">
      <div className="test-header">
        <div className="progress-text">
          Стимул {currentStimulusIndex + 1} / {totalStimuliCount}
        </div>
        <Timer
          timeLimitMs={timeLimitMs}
          startTime={startTime}
          onTimeOut={onTimeout}
          isActive={!waitingForNext}
        />
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>
      <StimulusDisplay word={currentStimulus.word} colorCode={currentStimulus.colorCode} />
      <ColorButtons colors={colors} onSelect={handleAnswer} disabled={waitingForNext} />
      {waitingForNext && (
        <div className="waiting-message">⏳ готовим следующий...</div>
      )}
    </div>
  );
};

export default TestScreen;