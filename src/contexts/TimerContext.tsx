import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { useTimer } from '../hooks/useTimer';

type TimerMode = 'focus' | 'short' | 'long';

interface TimerSettings {
    focus: number;
    short: number;
    long: number;
}

interface TimerContextType {
    mode: TimerMode;
    timeLeft: number;
    isActive: boolean;
    startTimer: () => void;
    pauseTimer: () => void;
    resetTimer: () => void;
    setMode: (mode: TimerMode) => void;
    settings: TimerSettings;
    updateSettings: (newSettings: TimerSettings) => void;
    progress: number; // 0 to 1
}

const defaultSettings: TimerSettings = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
};

const TimerContext = createContext<TimerContextType | undefined>(undefined);

export const TimerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [mode, setModeState] = useState<TimerMode>('focus');
    const [settings, setSettings] = useState<TimerSettings>(defaultSettings);

    const getDuration = (m: TimerMode) => settings[m];

    const handleFinish = () => {
        // Play sound or notification here
        console.log('Timer Finished');
    };

    const { time, isActive, start, pause, reset } = useTimer({
        initialTime: getDuration(mode),
        onFinish: handleFinish,
    });

    // When mode changes, reset the timer to the new mode's duration
    const setMode = (newMode: TimerMode) => {
        setModeState(newMode);
        reset(settings[newMode]);
    };

    // When settings change, if we are in that mode and not active, update the time
    const updateSettings = (newSettings: TimerSettings) => {
        setSettings(newSettings);
        if (!isActive) {
            if (mode === 'focus') reset(newSettings.focus);
            if (mode === 'short') reset(newSettings.short);
            if (mode === 'long') reset(newSettings.long);
        }
    };

    const totalTime = settings[mode];
    const progress = 1 - (time / totalTime);

    return (
        <TimerContext.Provider
            value={{
                mode,
                timeLeft: time,
                isActive,
                startTimer: start,
                pauseTimer: pause,
                resetTimer: () => reset(settings[mode]),
                setMode,
                settings,
                updateSettings,
                progress,
            }}
        >
            {children}
        </TimerContext.Provider>
    );
};

export const useTimerContext = () => {
    const context = useContext(TimerContext);
    if (!context) {
        throw new Error('useTimerContext must be used within a TimerProvider');
    }
    return context;
};
