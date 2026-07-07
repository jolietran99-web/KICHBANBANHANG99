import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectionGroupProps {
  label: string;
  stepNumber: number;
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
}

export const SelectionGroup: React.FC<SelectionGroupProps> = ({
  label,
  stepNumber,
  options,
  selectedOption,
  onSelect
}) => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold text-emerald-900 mb-2">
        {stepNumber}. {label}
      </label>
      <div className="relative">
        <select
          value={selectedOption}
          onChange={(e) => onSelect(e.target.value)}
          className="block w-full pl-4 pr-10 py-3.5 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-xl bg-white shadow-sm appearance-none cursor-pointer text-gray-700 font-medium hover:border-emerald-400 transition-colors"
        >
          {options.map((option) => (
            <option key={option} value={option} className="py-2">
              {option}
            </option>
          ))}
        </select>
        {/* Custom Chevron Icon */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-emerald-600">
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};