'use client';

import React, { FC, ChangeEvent, InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  name: string;
  type?: string;
  value?: string;
  error?:string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  hasError?:boolean;
  className?: string;
}

const InputField: FC<InputFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  hasError=false,
  className,
  error,
  ...props
}) => {
  return (
    <div className="flex flex-col">
      {label && (
        <label htmlFor={name} className="mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        
        onChange={onChange}
        required={required}
        className={`border ${hasError ?'border-red-500':'border-gray-300'}  rounded px-4 py-2 w-full focus:outline-none ${className || ''}` }
        {...props}
      />
       {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

    </div>
  );
};

export default InputField;
