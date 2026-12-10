const SiteFooter = () => (
  <footer className="mt-10 border-t border-line bg-surface text-ink-muted">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs sm:flex-row sm:px-6">
      <div className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-crimson" />
        <span className="font-semibold text-ink-primary">PokéAtlas — Portales Web II</span>
      </div>
      <p>
        Información obtenida de{' '}
        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-crimson hover:underline"
        >
          PokéAPI v2
        </a>
      </p>
    </div>
  </footer>
);

export default SiteFooter;
