export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-gray-600 dark:text-gray-400">
        <p>
          © {new Date().getFullYear()} StackPay · Built on Stacks
        </p>
      </div>
    </footer>
  );
}
