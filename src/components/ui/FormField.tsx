import React from 'react';
import { FORM_CONTROL_STYLES } from '../../config/designSystem';

interface FormFieldProps {
  id: string;
  label: string;
  tone?: 'light' | 'dark';
  helperText?: string;
  errorText?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable accessible form field wrapper pairing explicit label, control slot,
 * and helper/error messaging with centralized F02.1 form tokens.
 */
export function FormField({
  id,
  label,
  tone = 'light',
  helperText,
  errorText,
  required = false,
  className = '',
  children,
}: FormFieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className={FORM_CONTROL_STYLES.label[tone]}>
        {label}
        {required && (
          <span
            aria-hidden="true"
            className={tone === 'dark' ? 'text-champagne ml-1' : 'text-champagne-text ml-1'}
          >
            *
          </span>
        )}
      </label>
      {children}
      {errorText ? (
        <p role="alert" className={FORM_CONTROL_STYLES.error[tone]}>
          {errorText}
        </p>
      ) : (
        helperText && <p className={FORM_CONTROL_STYLES.helper[tone]}>{helperText}</p>
      )}
    </div>
  );
}
