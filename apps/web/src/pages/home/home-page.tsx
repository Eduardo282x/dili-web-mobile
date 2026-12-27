import { FiArrowRight, FiMapPin, FiShield, FiUsers } from 'react-icons/fi';
import { Link } from 'react-router';

const highlights = [
  {
    icon: FiMapPin,
    title: 'Viajes en tiempo real',
    description:
      'Base preparada para integrar mapas (Leaflet + OpenStreetMap) y ubicación en vivo con Socket.IO.',
  },
  {
    icon: FiUsers,
    title: 'Pasajeros y conductores',
    description:
      'La lógica de usuarios vive en packages/shared y se reutiliza en web y móvil.',
  },
  {
    icon: FiShield,
    title: 'Soporte y monitoreo',
    description:
      'El panel administrativo es exclusivo de la versión web.',
  },
];

export function HomePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-500 p-6 text-white shadow-sm sm:p-8">
        <p className="text-sm font-medium uppercase tracking-widest text-sky-100">
          Transporte de pasajeros
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Dili
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-sky-50 sm:text-base">
          Monorepo con React para web y React Native (Expo) para Android e iOS.
          Las vistas de usuario se construyen mobile-first y comparten servicios,
          contratos y estado.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/users"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-50"
          >
            Gestionar usuarios
            <FiArrowRight aria-hidden="true" />
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Ir al panel admin
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {highlights.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-lg text-sky-600">
              <Icon aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
