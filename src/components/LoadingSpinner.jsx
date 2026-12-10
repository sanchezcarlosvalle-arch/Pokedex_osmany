const LoadingSpinner = ({ message = 'Obteniendo registros...' }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center" role="status">
    <div className="size-11 animate-spin rounded-full border-4 border-line border-t-crimson" />
    <p className="mt-4 font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
      {message}
    </p>
  </div>
);

export default LoadingSpinner;
