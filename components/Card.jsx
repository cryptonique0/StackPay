'use client';

export default function Card({ children, title, subtitle, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ${className}`}>
      {(title || subtitle) && (
        <div className="p-6 border-b">
          {title && <h3 className="text-xl font-bold text-gray-800">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}
