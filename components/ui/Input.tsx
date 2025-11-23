'use client';

import { useState } from 'react';

interface InputProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'textarea';
  rows?: number;
  placeholder?: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
}

export default function Input({
  label,
  name,
  value,
  onChange,
  type = 'text',
  rows = 4,
  placeholder,
  error,
  helpText,
  required = false,
  disabled = false,
  maxLength,
  showCharCount = false,
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const isFloating = isFocused || hasValue;

  const baseInputStyles = `
    w-full px-4 border rounded-lg transition-all duration-200
    bg-white dark:bg-gray-800
    text-gray-900 dark:text-gray-100
    focus:outline-none focus:ring-2
    ${error 
      ? 'border-red-400 focus:ring-red-300 focus:border-red-500' 
      : 'border-gray-300 dark:border-gray-600 focus:ring-indigo-500 focus:border-transparent'
    }
    ${disabled ? 'opacity-60 cursor-not-allowed' : ''}
    ${isFloating ? 'pt-6 pb-2' : 'py-3'}
  `;

  const labelStyles = `
    absolute left-4 transition-all duration-200 pointer-events-none z-10
    ${isFloating 
      ? 'top-2 text-xs text-indigo-600 dark:text-indigo-400 font-medium' 
      : 'top-3.5 text-base text-gray-500 dark:text-gray-400'
    }
  `;

  return (
    <div className="relative">
      <label htmlFor={name} className={labelStyles}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={rows}
          placeholder={isFloating ? placeholder : ' '}
          disabled={disabled}
          maxLength={maxLength}
          className={`${baseInputStyles} resize-none`}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFloating ? placeholder : ' '}
          disabled={disabled}
          maxLength={maxLength}
          className={baseInputStyles}
        />
      )}

      <div className="flex items-center justify-between mt-1">
        <div className="flex-1">
          {error && (
            <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
          )}
          {helpText && !error && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{helpText}</p>
          )}
        </div>
        
        {showCharCount && maxLength && (
          <p className={`text-xs ${
            value.length > maxLength * 0.9 
              ? 'text-orange-500' 
              : 'text-gray-400 dark:text-gray-500'
          }`}>
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

