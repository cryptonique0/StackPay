export default function IconButton({ icon, onClick, variant = 'default', size = 'md', ...props }) {
  const variants = {
    default: 'bg-gray-100 hover:bg-gray-200 text-gray-700',
    primary: 'bg-blue-100 hover:bg-blue-200 text-blue-700',
    danger: 'bg-red-100 hover:bg-red-200 text-red-700',
  };

  const sizes = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-3',
  };

  return (
    <button
      onClick={onClick}
      className={`rounded-lg transition-colors ${variants[variant]} ${sizes[size]}`}
      {...props}
    >
      {icon}
    </button>
  );
}
