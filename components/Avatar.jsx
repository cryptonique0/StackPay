export default function Avatar({ address, size = 'md' }) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 'bg-yellow-500'];
  const colorIndex = address ? address.charCodeAt(0) % colors.length : 0;

  return (
    <div className={`${sizes[size]} ${colors[colorIndex]} rounded-full flex items-center justify-center text-white font-bold`}>
      {address ? address.slice(0, 2).toUpperCase() : '??'}
    </div>
  );
}
