import { Link } from 'react-router';
import { FiArrowRight, FiCompass, FiDatabase, FiSliders } from 'react-icons/fi';

const HIGHLIGHTS = [
  {
    icon: FiDatabase,
    heading: 'Cliente PokéAPI con Caché',
    body: 'Consultas paginadas y por especie con caché en memoria para navegar sin recargas innecesarias.',
  },
  {
    icon: FiSliders,
    heading: 'Interacción Dinámica',
    body: 'Cambio entre tarjetas horizontales y tabla, filtros por tipo, ordenamiento por stats y selector aleatorio.',
  },
  {
    icon: FiCompass,
    heading: 'Fichas por Pestañas',
    body: 'Enrutamiento SPA en /pokemon/:id con vista de resumen, habilidades, sprites y buscador de movimientos.',
  },
];

const InfoPage = () => {
  return (
    <section className="mx-auto max-w-4xl px-4 py-9 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-xs">
        <div className="border-b border-line bg-gradient-to-r from-crimson-soft via-surface to-surface-alt p-6 sm:p-8">
          <span className="inline-block rounded-full bg-crimson px-3 py-0.5 font-mono text-[11px] font-bold text-white uppercase">
            Portales Web II · React SPA
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-primary">
            Acerca de PokéAtlas
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            PokéAtlas es una aplicación web tipo dashboard desarrollada con React 19, Vite, React
            Router y Tailwind CSS v4. Permite explorar la Pokédex desde PokéAPI v2, filtrar y
            ordenar especies, guardar favoritos en el navegador y consultar fichas técnicas por
            pestañas.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: IconComponent, heading, body }) => (
              <div
                key={heading}
                className="rounded-2xl border border-line-soft bg-surface-alt p-4"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-crimson-soft text-crimson">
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
