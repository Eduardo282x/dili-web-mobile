import { LuCar, LuClock, LuHouse, LuWallet } from 'react-icons/lu';
import { NavLink, Outlet } from 'react-router';
import { currentUser } from '../lib/dili-mock';
import { Avatar } from './avatar';
import { DiliBadge } from './dili-badge';

const navItems = [
  { to: '/', label: 'Inicio', icon: LuHouse, end: true },
  { to: '/trip', label: 'Viajes', icon: LuCar, end: false },
  { to: '/history', label: 'Historial', icon: LuClock, end: false },
  { to: '/wallet', label: 'Billetera', icon: LuWallet, end: false },
];

export function AppLayout() {
  return (
    <div className="min-h-dvh bg-dili-bg lg:flex">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-dili-dark px-5 py-7 lg:flex">
        <NavLink
          to="/"
          className="flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-dili-dark"
        >
          <DiliBadge />
          <span className="text-[12px] font-medium leading-tight text-white/55">
            Movilidad
            <br />
            y envíos
          </span>
        </NavLink>

        <nav aria-label="Navegación principal" className="mt-10 flex flex-col gap-1.5">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow ${
                  isActive
                    ? 'bg-white/[0.07] text-dili-yellow'
                    : 'text-[#A3A3A3] hover:bg-white/[0.04] hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/profile"
          className="mt-auto flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow"
        >
          <Avatar name={currentUser.name} size="sm" />
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-semibold text-white">
              {currentUser.name}
            </span>
            <span className="block text-[11px] text-white/50">Ver mi perfil</span>
          </span>
        </NavLink>
      </aside>

      <div className="flex min-h-dvh w-full flex-col lg:pl-64">
        <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-1 flex-col bg-white lg:border-x lg:border-dili-border">
          <Outlet />
        </main>
      </div>

      <nav
        aria-label="Navegación principal"
        className="fixed inset-x-0 bottom-0 z-40 bg-dili-dark lg:hidden"
      >
        <div className="mx-auto grid max-w-[480px] grid-cols-4 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow ${
                  isActive ? 'text-dili-yellow' : 'text-[#9CA3AF] hover:text-white'
                }`
              }
            >
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.9} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
