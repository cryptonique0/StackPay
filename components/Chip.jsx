export default function Chip({ label, onDelete, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-800',
    yellow: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${colors[color]}`}>
      {label}
      {onDelete && (
        <button onClick={onDelete} className="hover:opacity-70">
          ×
        </button>
      )}
    </span>
  );
}
