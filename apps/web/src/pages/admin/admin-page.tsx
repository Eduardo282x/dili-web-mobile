import { FiActivity, FiLifeBuoy } from 'react-icons/fi';

export function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Panel administrativo</h1>
        <p className="mt-1 text-sm text-slate-600">
          Área exclusiva de la versión web para soporte y monitoreo.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-lg text-sky-600">
            <FiActivity aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">Monitoreo</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Espacio reservado para el seguimiento de viajes y ubicaciones en tiempo real.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-lg text-sky-600">
            <FiLifeBuoy aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">Soporte</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Espacio reservado para la gestión de incidencias de pasajeros y conductores.
          </p>
        </article>
      </div>
    </div>
  );
}
