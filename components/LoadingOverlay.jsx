'use client';

export default function LoadingOverlay({ show, text = 'Loading...' }) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl p-4 flex items-center gap-3">
        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-gray-700 dark:text-gray-200">{text}</span>
      </div>
    </div>
  );
}
