import React from 'react';
import { useTimerContext } from '../contexts/TimerContext';
import { Button } from './Button';

export const Controls: React.FC = () => {
    const {
        isActive,
        startTimer,
        pauseTimer,
        resetTimer,
        mode,
        setMode
    } = useTimerContext();

    const handleToggle = () => {
        if (isActive) {
            pauseTimer();
        } else {
            startTimer();
        }
    };

    return (
        <div className="controls-container">
            <div className="mode-selector">
                <Button
                    variant={mode === 'focus' ? 'active-mode' : 'inactive-mode'}
                    onClick={() => setMode('focus')}
                >
                    Focus
                </Button>
                <Button
                    variant={mode === 'short' ? 'active-mode' : 'inactive-mode'}
                    onClick={() => setMode('short')}
                >
                    Short
                </Button>
                <Button
                    variant={mode === 'long' ? 'active-mode' : 'inactive-mode'}
                    onClick={() => setMode('long')}
                >
                    Long
                </Button>
            </div>

            <div className="main-actions">
                <Button
                    className="main-action-btn"
                    variant={isActive ? 'secondary' : 'primary'}
                    onClick={handleToggle}
                    style={{ fontSize: '1.5rem', padding: '1rem 3rem' }}
                >
                    {isActive ? 'PAUSE' : 'START'}
                </Button>
            </div>

            {/* Optional: Only show reset if timer is not at initial state? For now, always visible or use icon */}
            <div className="secondary-actions">
                <Button variant="icon" onClick={resetTimer} title="Reset Timer">
                    ↻ Reset
                </Button>
            </div>
        </div>
    );
};
