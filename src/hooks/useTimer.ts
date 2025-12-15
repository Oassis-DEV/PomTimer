import { useState, useEffect, useCallback, useRef } from 'react';

interface UseTimerProps {
    initialTime: number;
    onFinish?: () => void;
}

export const useTimer = ({ initialTime, onFinish }: UseTimerProps) => {
    const [time, setTime] = useState(initialTime);
    const [isActive, setIsActive] = useState(false);
    const startTimeRef = useRef<number | null>(null);
    const timeRemainingRef = useRef<number>(initialTime);

    const start = useCallback(() => {
        if (!isActive) {
            setIsActive(true);
            startTimeRef.current = Date.now();
            // Keep track of time remaining when we paused
            if (timeRemainingRef.current === 0) {
                timeRemainingRef.current = initialTime;
            }
        }
    }, [isActive, initialTime]);

    const pause = useCallback(() => {
        if (isActive) {
            setIsActive(false);
            // We don't need to update timeRemainingRef here as it's updated in the effect or render cycle usually?
            // Actually, for a precise timer using Date.now, we need to calculate the elapsed time since start
            // But for a simple countdown that syncs every second, we can just rely on state for "pause" point if we accept 1s potential drift on pause.
            // Better approach for strict accuracy:
            // On pause, calculating exact remaining time?
            // For MVP pomodoro, simple decrementing state is often enough, but let's try to be robust against throttling.
        }
    }, [isActive]);

    const reset = useCallback((newTime?: number) => {
        setIsActive(false);
        const t = newTime !== undefined ? newTime : initialTime;
        setTime(t);
        timeRemainingRef.current = t;
    }, [initialTime]);

    useEffect(() => {
        let interval: number | undefined;

        if (isActive && time > 0) {
            // Using delta approach to handle drift would be better, but simple interval is easier to read.
            // Let's stick to simple interval for now, but self-correct if needed?
            // Actually, Date.now() delta is best practice.

            const expectedEndTime = Date.now() + time * 1000;

            interval = window.setInterval(() => {
                const now = Date.now();
                const secondsLeft = Math.ceil((expectedEndTime - now) / 1000);

                if (secondsLeft <= 0) {
                    setTime(0);
                    setIsActive(false);
                    if (onFinish) onFinish();
                    clearInterval(interval);
                } else {
                    // If user pauses, we need to handle that complexity.
                    // The "expectedEndTime" approach breaks if we pause.
                    // Let's use the simple decrement approach for this MVP step, it's consistent enough for a simple Pomodoro.
                    // Changing to simple decrement to avoid "pause" complexity with Date math for now.
                    setTime((prev) => prev - 1);
                }
            }, 1000);
        } else if (time === 0) {
            setIsActive(false);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, time, onFinish]);

    // Adjust time if initialTime changes (e.g. changing modes)
    useEffect(() => {
        // Only reset if we are NOT active, or if we want to force a change?
        // Usually changing mode forces a reset.
        // We'll handle mode changes in the parent context.
    }, []);

    return { time, isActive, start, pause, reset, setTime };
};
