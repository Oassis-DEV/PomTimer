import React from 'react';
import { Button } from './Button';
import { Link } from 'react-router-dom';

export const Links: React.FC = () => {
    return (
        <div className="timer-card" style={{ maxWidth: '600px', alignItems: 'flex-start', textAlign: 'left', lineHeight: '1.6' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                External Links
            </h2>

            <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                Connect with me and check out my other projects.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', marginBottom: '2rem' }}>
                <a
                    href="https://github.com/Oassis-DEV"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                >
                    <Button variant="secondary" fullWidth style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                        My GitHub Profile
                    </Button>
                </a>
            </div>

            <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: 'auto' }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <Button variant="primary">Back to Timer</Button>
                </Link>
            </div>
        </div>
    );
};
