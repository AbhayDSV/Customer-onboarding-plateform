import React from 'react';
import './Card.css';

const Card = ({
    children,
    variant = 'default',
    hover = false,
    glass = false,
    className = '',
    onClick
}) => {
    const baseClass = 'card';
    const variantClass = `card-${variant}`;
    const hoverClass = hover ? 'card-hover' : '';
    const glassClass = glass ? 'card-glass' : '';

    const classes = [
        baseClass,
        variantClass,
        hoverClass,
        glassClass,
        className
    ].filter(Boolean).join(' ');

    return (
        <div className={classes} onClick={onClick}>
            {children}
        </div>
    );
};

export const CardHeader = ({ children, className = '' }) => (
    <div className={`card-header ${className}`}>
        {children}
    </div>
);

export const CardBody = ({ children, className = '' }) => (
    <div className={`card-body ${className}`}>
        {children}
    </div>
);

export const CardFooter = ({ children, className = '' }) => (
    <div className={`card-footer ${className}`}>
        {children}
    </div>
);

export default Card;
