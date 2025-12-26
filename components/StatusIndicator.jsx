export default function StatusIndicator({ status }) {
  const map = {
    active: { label: 'Active', class: 'bg-green-100 text-green-800' },
    paused: { label: 'Paused', class: 'bg-yellow-100 text-yellow-800' },
    cancelled: { label: 'Cancelled', class: 'bg-red-100 text-red-800' },
  };
  const cfg = map[status] || { label: 'Unknown', class: 'bg-gray-100 text-gray-800' };
  return <span className={`px-2 py-1 rounded text-xs font-medium ${cfg.class}`}>{cfg.label}</span>;
}
