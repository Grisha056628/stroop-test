import React, { useState, useEffect, useRef } from 'react';

interface TimerProps {
  timeLimitMs: number;
  startTime: number | null;
  onTimeOut: () => void;
  isActive: boolean;
}

const Timer: React.FC<TimerProps> = ({ timeLimitMs, startTime, onTimeOut, isActive }) => {
  const [remainingMs, setRemainingMs] = useState<number>(timeLimitMs);
  const intervalRef = useRef<number | undefined>(undefined);
  const timeoutFiredRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isActive || timeLimitMs === 0 || !startTime) {
      setRemainingMs(timeLimitMs);
      timeoutFiredRef.current = false;
      return;
    }

    timeoutFiredRef.current = false;

    const updateRemaining = () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, timeLimitMs - elapsed);
      setRemainingMs(remaining);
      if (remaining <= 0 && !timeoutFiredRef.current) {
        timeoutFiredRef.current = true;
        onTimeOut();
      }
    };

    updateRemaining();
    intervalRef.current = window.setInterval(updateRemaining, 50);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startTime, timeLimitMs, isActive, onTimeOut]);

  if (timeLimitMs === 0) return null;

  const seconds = (remainingMs / 1000).toFixed(1);
  const isUrgent = remainingMs < 500;
  return (
    <div className="timer" style={{ color: isUrgent ? '#ef4444' : '#cbd5e1' }}>
      ⏱️ {seconds} с
    </div>
  );
};

export default Timer;