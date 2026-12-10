import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { FiHeart, FiMenu, FiSearch, FiX } from 'react-icons/fi';
import { usePokedex } from '../context/PokedexContext';

const MENU_ITEMS = [
  { text: 'Explorar', href: '/' },
  { text: 'Favoritos', href: '/favoritos' },
  { text: 'Acerca', href: '/acerca' },
];

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { favoriteIds } = usePokedex();

  const onSearchSubmit = (e) => {
    e.preventDefault();
    const cleanedTerm = searchTerm.trim().toLowerCase().replace(/^#/, '');
    if (!cleanedTerm) return;
    navigate(`/pokemon/${encodeURIComponent(cleanedTerm)}`);
    setSearchTerm('');
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-t-4 border-t-crimson border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink-primary focus:outline-none"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-crimson text-xs font-bold text-white shadow-xs">
            PA
          </span>
          <span>
            Poké<span className="text-crimson">Atlas</span>
          </span>
        </NavLink>

        <nav className="order-2 hidden items-center gap-1.5 md:flex" aria-label="Menú principal">
          {MENU_ITEMS.map(({ text, href }) => (
            <NavLink
              key={href}
              to={href}
              end={href === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-crimson text-white shadow-xs'
                    : 'text-ink-secondary hover:bg-canvas hover:text-ink-primary'
                }`
              }
            >
              <span>{text}</span>
              {href === '/favoritos' && favoriteIds.length > 0 && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-crimson-soft px-1.5 py-0.5 font-mono text-[11px] font-semibold text-crimson">
                  <FiHeart size={10} />
                  {favoriteIds.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={onSearchSubmit} className="order-3 flex w-full items-center md:w-64">
          <div className="relative w-full">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Ir a nombre o #ID..."
              aria-label="Buscar Pokémon por nombre o número"
              className="w-full rounded-full border border-line bg-surface-alt py-1.5 pr-9 pl-4 text-sm text-ink-primary placeholder:text-ink-muted focus:border-crimson focus:bg-surface focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Ejecutar búsqueda"
              className="absolute inset-y-0 right-1 flex items-center px-2.5 text-ink-muted hover:text-crimson cursor-pointer"
            >
              <FiSearch size={15} />
            </button>
          </div>
        </form>

        <button
          type="button"
          onClick={() => setDrawerOpen((open) => !open)}
          aria-label={drawerOpen ? 'Cerrar navegación' : 'Abrir navegación'}
          aria-expanded={drawerOpen}
          className="order-2 flex size-9 items-center justify-center rounded-full border border-line text-ink-primary hover:bg-canvas md:hidden cursor-pointer"
        >
          {drawerOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      {drawerOpen && (
        <nav className="border-t border-line bg-surface px-4 py-3 md:hidden" aria-label="Menú móvil">
          <ul className="flex flex-col gap-1.5">
            {MENU_ITEMS.map(({ text, href }) => (
              <li key={href}>
                <NavLink
                  to={href}
                  end={href === '/'}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-semibold ${
                      isActive ? 'bg-crimson-soft text-crimson' : 'text-ink-secondary hover:bg-canvas'
                    }`
                  }
                >
                  <span>{text}</span>
                  {href === '/favoritos' && favoriteIds.length > 0 && (
                    <span className="font-mono text-xs font-semibold text-crimson">
                      {favoriteIds.length}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
