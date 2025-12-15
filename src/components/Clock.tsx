import React, { useState, useEffect } from 'react';

export const Clock: React.FC = () => {
    const [time, setTime] = useState(new Date());
    const [is24Hour, setIs24Hour] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date: Date) => {
        if (is24Hour) {
            return date.toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
            });
        }
        return date.toLocaleTimeString('en-US', {
            hour12: true,
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
        });
    };

    return (
        <div
            className="clock-display"
            onClick={() => setIs24Hour(!is24Hour)}
            title="Toggle 12h/24h format"
        >
            {formatTime(time)}
        </div>
    );
};
