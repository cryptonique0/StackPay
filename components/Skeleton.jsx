'use client';

export default function Skeleton({ width = '100%', height = '20px', variant = 'rect', count = 1 }) {
  const variantClasses = {
    rect: 'rounded',
    circle: 'rounded-full',
    text: 'rounded h-4',
  };

  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`bg-gray-200 ${variantClasses[variant]}`}
          style={{ width, height: variant === 'text' ? '16px' : height }}
        ></div>
      ))}
    </div>
  );
}
