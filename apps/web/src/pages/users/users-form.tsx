import { zodResolver } from '@hookform/resolvers/zod';
import {
  createUserSchema,
  useCreateUserMutation,
  type UserFormValues,
} from '@dili/shared';
import { useForm } from 'react-hook-form';
import { FiUserPlus } from 'react-icons/fi';

const roleOptions: Array<{ value: UserFormValues['role']; label: string }> = [
  { value: 'passenger', label: 'Pasajero' },
  { value: 'driver', label: 'Conductor' },
  { value: 'admin', label: 'Administrador' },
];

export function UsersForm() {
  const createUser = useCreateUserMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      nationalId: '',
      email: '',
      phone: '',
      role: 'passenger',
    },
  });

  const onSubmit = (values: UserFormValues) => {
    createUser.mutate(values, {
      onSuccess: () => reset(),
    });
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <FiUserPlus className="text-sky-600" aria-hidden="true" />
        <h2 className="text-base font-semibold text-slate-900">Nuevo usuario</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="user-first-name" className="mb-1 block text-sm font-medium text-slate-700">
            Nombres
          </label>
          <input
            id="user-first-name"
            type="text"
            autoComplete="given-name"
            {...register('firstName')}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.firstName && (
            <p className="mt-1 text-xs text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="user-last-name" className="mb-1 block text-sm font-medium text-slate-700">
            Apellidos
          </label>
          <input
            id="user-last-name"
            type="text"
            autoComplete="family-name"
            {...register('lastName')}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.lastName && (
            <p className="mt-1 text-xs text-red-600">{errors.lastName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="user-national-id" className="mb-1 block text-sm font-medium text-slate-700">
            Cédula
          </label>
          <input
            id="user-national-id"
            type="text"
            autoComplete="off"
            {...register('nationalId')}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.nationalId && (
            <p className="mt-1 text-xs text-red-600">{errors.nationalId.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="user-email" className="mb-1 block text-sm font-medium text-slate-700">
            Correo
          </label>
          <input
            id="user-email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="user-phone" className="mb-1 block text-sm font-medium text-slate-700">
            Teléfono
          </label>
          <input
            id="user-phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="user-role" className="mb-1 block text-sm font-medium text-slate-700">
            Rol
          </label>
          <select
            id="user-role"
            {...register('role')}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          >
            {roleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.role && <p className="mt-1 text-xs text-red-600">{errors.role.message}</p>}
        </div>
      </div>

      {createUser.isError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          No se pudo crear el usuario. Verifica la conexión con la API.
        </p>
      )}

      <button
        type="submit"
        disabled={createUser.isPending}
        className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {createUser.isPending ? 'Guardando...' : 'Agregar usuario'}
      </button>
    </form>
  );
}
