import {
  useUsersFilterStore,
  useUsersQuery,
  type UserRole,
} from '@dili/shared';
import { FiSearch } from 'react-icons/fi';
import { UsersForm } from './users-form';

const roleLabels: Record<UserRole, string> = {
  passenger: 'Pasajero',
  driver: 'Conductor',
  admin: 'Administrador',
};

const roleFilters: Array<{ value: UserRole | 'all'; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'passenger', label: 'Pasajeros' },
  { value: 'driver', label: 'Conductores' },
  { value: 'admin', label: 'Administradores' },
];

export function UsersPage() {
  const search = useUsersFilterStore((state) => state.search);
  const role = useUsersFilterStore((state) => state.role);
  const setSearch = useUsersFilterStore((state) => state.setSearch);
  const setRole = useUsersFilterStore((state) => state.setRole);

  const usersQuery = useUsersQuery({ search, role });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Usuarios</h1>
        <p className="mt-1 text-sm text-slate-600">
          Filtros y formulario respaldados por <code>packages/shared</code>.
        </p>
      </div>

      <UsersForm />

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Buscar usuarios</span>
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por nombre, correo, teléfono o cédula"
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
          </label>

          <label className="sm:w-48">
            <span className="sr-only">Filtrar por rol</span>
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as UserRole | 'all')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            >
              {roleFilters.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {usersQuery.isLoading && (
          <p className="text-sm text-slate-500">Cargando usuarios...</p>
        )}

        {usersQuery.isError && (
          <p role="alert" className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            No se pudieron cargar los usuarios desde la API.
          </p>
        )}

        {usersQuery.isSuccess && usersQuery.data.length === 0 && (
          <p className="text-sm text-slate-500">No hay usuarios para mostrar.</p>
        )}

        {usersQuery.isSuccess && usersQuery.data.length > 0 && (
          <ul className="divide-y divide-slate-100">
            {usersQuery.data.map((user) => (
              <li key={user.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {user.email} · {user.phone} · {user.nationalId}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                  {roleLabels[user.role]}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
