import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import {
  FiCompass,
  FiHeart,
  FiInfo,
  FiMenu,
  FiSearch,
  FiShuffle,
  FiX,
} from 'react-icons/fi';
import { usePokedex } from '../context/PokedexContext';

const SIDEBAR_LINKS = [
  { text: 'Explorar', href: '/', icon: FiCompass },
  { text: 'Favoritos', href: '/favoritos', icon: FiHeart },
  { text: 'Acerca', href: '/acerca', icon: FiInfo },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { favoriteIds } = usePokedex();

  const handleDirectSearch = (e) => {
    e.preventDefault();
    const cleaned = searchTerm.trim().toLowerCase().replace(/^#/, '');
    if (!cleaned) return;
    navigate(`/pokemon/${encodeURIComponent(cleaned)}`);
    setSearchTerm('');
    setMobileOpen(false);
  };

  const handleRandomPokemon = () => {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    navigate(`/pokemon/${randomId}`);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between px-5 pt-6 pb-5">
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 focus:outline-none"
          >
            <img src="./pokeball.svg" alt="PokéAtlas" className="size-8" />
            <div>
              <span className="block text-lg leading-none font-extrabold tracking-tight text-ink-primary">
                Poké<span className="text-crimson">Atlas</span>
              </span>
              <span className="font-mono text-[10px] font-medium text-ink-muted uppercase">
                Enciclopedia SPA
              </span>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Cerrar menú lateral"
            className="flex size-8 items-center justify-center rounded-lg text-ink-muted hover:bg-canvas hover:text-ink-primary lg:hidden cursor-pointer"
          >
            <FiX size={18} />
          </button>
        </div>

        <form onSubmit={handleDirectSearch} className="px-4 pb-4">
          <div className="relative">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar nombre o #ID..."
              aria-label="Buscar Pokémon por nombre o número"
              className="w-full rounded-xl border border-line bg-surface-alt py-2 pr-9 pl-3.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-crimson focus:bg-surface focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="absolute inset-y-0 right-1 flex items-center px-2.5 text-ink-muted hover:text-crimson cursor-pointer"
            >
              <FiSearch size={15} />
            </button>
          </div>
        </form>

        <nav className="space-y-1 px-3" aria-label="Navegación principal">
          {SIDEBAR_LINKS.map(({ text, href, icon: Icon }) => (
            <NavLink
              key={href}
              to={href}
              end={href === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-crimson text-white shadow-xs'
                    : 'text-ink-secondary hover:bg-canvas hover:text-ink-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <Icon size={16} />
                    <span>{text}</span>
                  </span>
                  {href === '/favoritos' && favoriteIds.length > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-crimson-soft text-crimson'
                      }`}
                    >
                      {favoriteIds.length}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-5 px-4">
          <button
            type="button"
            onClick={handleRandomPokemon}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-crimson-border bg-crimson-soft px-3.5 py-2.5 text-xs font-bold text-crimson transition-colors hover:bg-crimson hover:text-white cursor-pointer"
          >
            <FiShuffle size={14} />
            <span>Pokémon Aleatorio</span>
          </button>
        </div>
      </div>

      <div className="border-t border-line px-5 py-4 text-[11px] text-ink-muted">
        <p className="font-semibold text-ink-primary">PokéAtlas — Portales Web II</p>
        <p className="mt-0.5">
          Fuente:{' '}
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
    </div>
  );

  return (
    <>
      {/* Barra compacta solo en móvil/tablet */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú lateral"
          className="flex size-9 items-center justify-center rounded-xl border border-line text-ink-primary hover:bg-canvas cursor-pointer"
        >
          <FiMenu size={18} />
        </button>

        <NavLink to="/" className="flex items-center gap-2 text-base font-extrabold text-ink-primary">
          <img src="./pokeball.svg" alt="PokéAtlas" className="size-6" />
          <span>
            Poké<span className="text-crimson">Atlas</span>
          </span>
        </NavLink>

        <button
          type="button"
          onClick={handleRandomPokemon}
          aria-label="Pokémon aleatorio"
          title="Pokémon aleatorio"
          className="flex size-9 items-center justify-center rounded-xl border border-crimson-border bg-crimson-soft text-crimson cursor-pointer"
        >
          <FiShuffle size={15} />
        </button>
      </header>

      {/* Sidebar fijo en escritorio */}
      <aside className="hidden w-64 shrink-0 border-r border-line bg-surface lg:fixed lg:inset-y-0 lg:left-0 lg:block">
        {sidebarContent}
      </aside>

      {/* Drawer en móvil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink-primary/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-surface shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
