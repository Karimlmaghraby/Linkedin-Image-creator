
import React from 'react';

interface SelectInputProps<T extends string> {
  label: string;
  value: T;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: T; label: string }[];
}

const SelectInput = <T extends string,>({ label, value, onChange, options }: SelectInputProps<T>) => {
  return (
    <div>
      <label htmlFor={label} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <select
        id={label}
        name={label}
        value={value}
        onChange={onChange}
        className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
