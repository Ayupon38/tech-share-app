const VARIANTS = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  outline: 'border border-blue-500 text-blue-500 hover:bg-blue-50',
  danger: 'border border-red-500 text-red-500 hover:bg-red-50',
  dark: 'bg-gray-800 text-white hover:bg-gray-900',
  plain: 'text-gray-500 hover:text-gray-800',
};

export default function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={`px-4 py-2 rounded-lg font-bold disabled:opacity-50 disabled:cursor-wait ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}