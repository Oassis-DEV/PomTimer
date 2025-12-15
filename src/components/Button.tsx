import React, { type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'icon' | 'active-mode' | 'inactive-mode';
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    fullWidth = false,
    className = '',
    ...props
}) => {
    let baseClass = 'btn';
    if (variant) baseClass += ` btn-${variant}`;
    if (fullWidth) baseClass += ' w-full';

    return (
        <button className={`${baseClass} ${className}`} {...props}>
            {children}
        </button>
    );
};
