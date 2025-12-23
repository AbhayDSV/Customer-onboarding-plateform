import React, { forwardRef } from 'react';
import './Select.css';

const Select = forwardRef(({
    label,
    options = [],
    value,
    onChange,
    error,
    helperText,
    required = false,
    disabled = false,
    placeholder = 'Select an option',
    className = '',
    ...props
}, ref) => {
    const selectClass = [
        'select-field',
        error ? 'select-error' : '',
        className
    ].filter(Boolean).join(' ');

    return (
        <div className="select-wrapper">
            {label && (
                <label className="select-label">
                    {label}
                    {required && <span className="select-required">*</span>}
                </label>
            )}
            <select
                ref={ref}
                className={selectClass}
                value={value}
                onChange={onChange}
                disabled={disabled}
                required={required}
                {...props}
            >
                <option value="" disabled>
                    {placeholder}
                </option>
                {options.map((option, index) => (
                    <option
                        key={option.value || index}
                        value={option.value}
                    >
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <span className="select-error-text">{error}</span>}
            {helperText && !error && <span className="select-helper-text">{helperText}</span>}
        </div>
    );
});

Select.displayName = 'Select';

export default Select;
