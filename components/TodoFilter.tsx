'use client';

import { FilterType } from '@/types';

export default function TodoFilter({
  currentFilter,
  onFilterChange,
  counts,
}: {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}) {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            currentFilter === filter.key
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {filter.label}
          <span className="ml-1 text-[10px] opacity-60">({counts[filter.key]})</span>
        </button>
      ))}
    </div>
  );
}
