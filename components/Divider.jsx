export default function Divider({ text, className = '' }) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <div className="flex-grow border-t border-gray-300"></div>
      {text && (
        <>
          <span className="flex-shrink mx-4 text-gray-600 text-sm">{text}</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </>
      )}
    </div>
  );
}
