import { Link } from 'react-router';
import { FiArrowRight, FiCompass, FiDatabase, FiLayers } from 'react-icons/fi';

const HIGHLIGHTS = [
  {
    icon: FiDatabase,
    heading: 'Consumo de API y Caché',
    body: 'Cliente REST conectado a PokéAPI v2 con caché en memoria para acelerar consultas repetidas.',
  },
  {
    icon: FiCompass,
    heading: 'Rutas Dinámicas SPA',
    body: 'Enrutamiento con React Router v7 permitiendo acceso directo a cada ficha mediante /pokemon/:id.',
  },
  {
    icon: FiLayers,
    heading: 'Interfaz Responsive',
    body: 'Estilos con Tailwind CSS v4 en paleta carmesí y pizarra clara, con insignias codificadas por tipo.',
  },
];

const InfoPage = () => {
  return (
    <section className="mx-auto max-w-4xl px-4 py-9 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xs">
        <div className="border-b border-line bg-gradient-to-r from-crimson-soft via-surface to-surface-alt p-6 sm:p-8">
          <span className="inline-block rounded-full bg-crimson px-3 py-0.5 font-mono text-[11px] font-semibold text-white uppercase">
            Portales Web II · React SPA
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-primary">
            Acerca de PokéAtlas
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            PokéAtlas es una aplicación de página única desarrollada con React 19, Vite y Tailwind
            CSS. Permite explorar el catálogo completo de Pokémon, gestionar una lista local de
            favoritos y revisar estadísticas detalladas de cada especie.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: IconComponent, heading, body }) => (
              <div
                key={heading}
                className="rounded-xl border border-line-soft bg-surface-alt p-4"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-crimson-soft text-crimson">
                  <IconComponent size={17} />
                </div>
                <h2 className="mt-3 text-sm font-bold text-ink-primary">{heading}</h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-end">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-ink-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-crimson"
            >
              <span>Volver al explorador</span>
              <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoPage;
