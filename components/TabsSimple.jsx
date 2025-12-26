'use client';
import { useState } from 'react';

export default function TabsSimple({ items, initial = 0, onChange }) {
  const [active, setActive] = useState(initial);

  const select = (idx) => {
    setActive(idx);
    onChange && onChange(idx);
  };

  return (
    <div>
      <div className="flex border-b border-gray-200 dark:border-gray-800">
        {items.map((item, idx) => (
          <button
            key={item.label}
            onClick={() => select(idx)}
            className={`px-4 py-2 -mb-px border-b-2 transition-colors ${
              active === idx
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="pt-4">{items[active]?.content}</div>
    </div>
  );
}
