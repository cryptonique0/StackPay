'use client';
import { useState } from 'react';
import Badge from './Badge';

export default function FilterPanel({ filters, onFilterChange }) {
  const [activeFilters, setActiveFilters] = useState({});

  const handleFilterToggle = (filterKey, value) => {
    const updated = { ...activeFilters };
    
    if (updated[filterKey] === value) {
      delete updated[filterKey];
    } else {
      updated[filterKey] = value;
    }
    
    setActiveFilters(updated);
    if (onFilterChange) onFilterChange(updated);
  };

  const clearFilters = () => {
    setActiveFilters({});
    if (onFilterChange) onFilterChange({});
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">Filters</h3>
        {Object.keys(activeFilters).length > 0 && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        {filters.map((filter) => (
          <div key={filter.key}>
            <h4 className="text-sm font-medium text-gray-700 mb-2">{filter.label}</h4>
            <div className="space-y-2">
              {filter.options.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                >
                  <input
                    type="checkbox"
                    checked={activeFilters[filter.key] === option.value}
                    onChange={() => handleFilterToggle(filter.key, option.value)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option.label}</span>
                  {option.count && (
                    <Badge variant="default" size="sm">
                      {option.count}
                    </Badge>
                  )}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
