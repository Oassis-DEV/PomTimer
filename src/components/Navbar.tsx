import React from 'react';
import { Button } from './Button';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
                <span className="logo-icon">🍅</span>
                <span className="logo-text">PomTimer</span>
            </Link>

            <div className="navbar-links">
                <Link to="/about">
                    <Button variant="inactive-mode">About</Button>
                </Link>
                <Link to="/links">
                    <Button variant="inactive-mode">Links</Button>
                </Link>
            </div>

            <div className="navbar-actions">
                <Button variant="icon" title="History">
                    {/* Clock/History Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </Button>
                <Button variant="icon" title="Profile">
                    {/* User/Profile Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </Button>
            </div>
        </nav>
    );
};
