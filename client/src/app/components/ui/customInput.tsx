import * as React from 'react';
import { HTMLProps, useState } from 'react';
import {
  FieldValues,
  Path,
  UseFormRegister,
  RegisterOptions,
} from 'react-hook-form';
import { cn } from '@/lib/utils';
import { ErrorMessage } from '@hookform/error-message';

interface Props<T extends FieldValues> extends HTMLProps<HTMLInputElement> {
  id: Path<T>;
  label: string;
  type: string;
  register: UseFormRegister<T>;
  required?: boolean;
  error?: string;
  validate?: RegisterOptions<T>;
}

function getLabelPositionClasses(isNotEmpty: boolean, error?: string): string {
  if (isNotEmpty && error) return 'top-[20%] text-xs';
  if (isNotEmpty && !error) return 'top-1/4 text-xs';
  if (!isNotEmpty && error) return 'top-1/2 text-base';
  return 'top-3/4 text-base';
}

export function CustomInput<T extends FieldValues>({
  id,
  label,
  type,
  register,
  required,
  error,
  validate,
}: Props<T>) {
  const [isNotEmpty, setIsNotEmpty] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handlePasswordToggle = () => {
    setIsPasswordVisible((prevState) => !prevState);
  };

  const inputType =
    type === 'password' && !isPasswordVisible ? 'password' : 'text';

  return (
    <div className="relative w-64">
      <input
        id={id}
        type={inputType}
        className={cn(
          'peer px-3 pb-1 pt-2 w-full border border-gray-300 rounded-sm text-md focus:outline-none font-normal truncate text-gray-700',
          type === 'password' ? 'pr-14' : 'pr-3',
        )}
        placeholder=""
        {...register(id, {
          required: required ? `${label} is required` : false,
          ...validate,
        })}
        onChange={(e) => setIsNotEmpty(e.target.value !== '')}
      />
      <label
        htmlFor={id}
        className={cn(
          'absolute left-3 transform -translate-y-3/4 text-gray-400 transition-all font-normal',
          getLabelPositionClasses(isNotEmpty, error),
        )}
      >
        {label}
      </label>

      {type === 'password' && isNotEmpty && (
        <button
          type="button"
          onClick={handlePasswordToggle}
          className={cn(
            'absolute right-3 transform -translate-y-1/2 text-gray-400',
            error ? 'top-1/3' : 'top-1/2',
          )}
        >
          {isPasswordVisible ? 'Hide' : 'Show'}
        </button>
      )}

      {error && (
        <div className="mt-1 text-center text-red-500 text-sm font-medium">
          <ErrorMessage errors={{ [id]: { message: error } }} name={id} />
        </div>
      )}
    </div>
  );
}
