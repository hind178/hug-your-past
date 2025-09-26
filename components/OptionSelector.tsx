
import React from 'react';
import type { Option } from '../types';

interface OptionSelectorProps {
  label: string;
  options: Option[];
  selectedValue: string;
  onChange: (value: string) => void;
}

export const OptionSelector: React.FC<OptionSelectorProps> = ({ label, options, selectedValue, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-3">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onChange(option.id)}
            className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ease-in-out border-2 ${
              selectedValue === option.id
                ? 'bg-purple-600 border-purple-600 text-white font-semibold shadow-lg'
                : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:border-gray-500'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};
