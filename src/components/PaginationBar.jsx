const PER_PAGE_OPTIONS = [12, 20, 40, 60];

const PaginationBar = ({ currentPage, onSelectPage, pageSize, onSelectPageSize, totalRecords }) => {
  const pageCount = Math.max(1, Math.ceil(totalRecords / pageSize));

  const buildVisiblePages = (maxButtons = 5) => {
    let first = Math.max(1, currentPage - Math.floor(maxButtons / 2));
    let last = first + maxButtons - 1;
    if (last > pageCount) {
      last = pageCount;
      first = Math.max(1, last - maxButtons + 1);
    }
    return Array.from({ length: last - first + 1 }, (_, idx) => first + idx);
  };

  const visiblePages = buildVisiblePages(5);
  const firstItem = totalRecords ? (currentPage - 1) * pageSize + 1 : 0;
  const lastItem = Math.min(currentPage * pageSize, totalRecords);

  const baseBtn =
    'flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 font-mono text-xs font-semibold transition-colors';
  const activeBtn = 'bg-crimson text-white shadow-xs';
  const idleBtn =
    'border border-line bg-surface text-ink-secondary hover:border-crimson/40 hover:text-crimson cursor-pointer';
  const mutedBtn =
    'border border-line-soft bg-surface-alt text-ink-muted/40 cursor-not-allowed';

  return (
    <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-3.5 shadow-xs sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-ink-muted">
        <label htmlFor="items-per-page" className="font-medium text-ink-secondary">
          Por página:
        </label>
        <select
          id="items-per-page"
          value={pageSize}
          onChange={(e) => {
            onSelectPageSize(Number(e.target.value));
            onSelectPage(1);
          }}
          className="rounded-full border border-line bg-surface-alt px-3 py-1 font-mono text-xs font-semibold text-ink-primary focus:border-crimson focus:outline-none"
        >
          {PER_PAGE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className="font-mono text-ink-muted">
          Mostrando {firstItem}–{lastItem} de {totalRecords}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onSelectPage(1)}
          disabled={currentPage === 1}
          className={`${baseBtn} ${currentPage === 1 ? mutedBtn : idleBtn}`}
          aria-label="Ir al inicio"
        >
          «
        </button>
        <button
          type="button"
          onClick={() => onSelectPage(currentPage - 1)}
          disabled={currentPage === 1}
          className={`${baseBtn} ${currentPage === 1 ? mutedBtn : idleBtn}`}
          aria-label="Anterior"
        >
          ‹
        </button>

        {visiblePages.map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onSelectPage(pageNum)}
            disabled={pageNum === currentPage}
            className={`${baseBtn} ${pageNum === currentPage ? activeBtn : idleBtn}`}
            aria-label={`Página ${pageNum}`}
            aria-current={pageNum === currentPage ? 'page' : undefined}
          >
            {pageNum}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onSelectPage(currentPage + 1)}
          disabled={currentPage === pageCount}
          className={`${baseBtn} ${currentPage === pageCount ? mutedBtn : idleBtn}`}
          aria-label="Siguiente"
        >
          ›
        </button>
        <button
          type="button"
          onClick={() => onSelectPage(pageCount)}
          disabled={currentPage === pageCount}
          className={`${baseBtn} ${currentPage === pageCount ? mutedBtn : idleBtn}`}
          aria-label="Ir al final"
        >
          »
        </button>
      </div>
    </div>
  );
};

export default PaginationBar;
