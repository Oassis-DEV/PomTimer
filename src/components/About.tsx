import React from 'react';
import { Button } from './Button';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
    return (
        <div className="timer-card" style={{ maxWidth: '600px', alignItems: 'flex-start', textAlign: 'left', lineHeight: '1.6' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                About PomTimer
            </h2>

            <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                PomTimer is a modern, focus-enhancing application designed to help you manage your time effectively using the Pomodoro Technique.
            </p>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Why this exists</h3>
                <p style={{ marginBottom: '1rem' }}>
                    This application was built as a side project to explore and demonstrate modern web development practices.
                    Its primary purpose is to serve as a practical playground for mastering:
                </p>
                <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.5rem' }}>
                    {[
                        'React 18+ & TypeScript',
                        'Vite Build Tooling',
                        'Advanced Hooks & Context API',
                        'Modern CSS & Glassmorphism',
                        'Agentic AI Collaboration'
                    ].map((item, index) => (
                        <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ color: 'var(--accent)' }}>✓</span> {item}
                        </li>
                    ))}
                </ul>
            </div>

            <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 'auto' }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <Button variant="primary">Back to Timer</Button>
                </Link>
            </div>
        </div>
    );
};
