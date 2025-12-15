import React from 'react';
import { useTimerContext } from '../contexts/TimerContext';

const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

export const TimerDisplay: React.FC = () => {
    const { timeLeft, mode } = useTimerContext();

    return (
        <div className="timer-display-container">
            <div className="timer-text">
                {formatTime(timeLeft)}
            </div>
            <div className="timer-mode-label">
                {mode === 'focus' ? 'Focus Time' : mode === 'short' ? 'Short Break' : 'Long Break'}
            </div>
        </div>
    );
};
