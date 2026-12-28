import { useState } from 'react';
import { LuCreditCard, LuPlus, LuWallet } from 'react-icons/lu';
import { DiliBadge } from '../../components/dili-badge';
import { ServiceIcon } from '../../components/service-icon';
import {
  currentUser,
  quickRechargeAmounts,
  walletMovements,
  type WalletMovement,
} from '../../lib/dili-mock';
import { formatCop, formatSignedCop } from '../../lib/format';

function MovementIcon({
  icon,
  className,
}: {
  icon: WalletMovement['icon'];
  className?: string;
}) {
  if (icon === 'card') {
    return <LuCreditCard className={className} strokeWidth={1.8} aria-hidden="true" />;
  }
  return <ServiceIcon service={icon} className={className} strokeWidth={1.8} />;
}

export function WalletPage() {
  const [balance, setBalance] = useState<number>(currentUser.balance);
  const [movements, setMovements] = useState<WalletMovement[]>(walletMovements);

  function handleRecharge(amount: number) {
    setBalance((prev) => prev + amount);
    setMovements((prev) => [
      {
        id: `recharge-${Date.now()}-${prev.length}`,
        title: 'Recarga con tarjeta',
        datetime: 'Hoy · Ahora',
        amount,
        icon: 'card',
      },
      ...prev,
    ]);
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-28 pt-6 lg:pb-10">
      <header className="flex items-center justify-between gap-3">
        <h1 className="font-display text-[32px] font-extrabold uppercase leading-none tracking-[-0.02em] text-dili-ink">
          Billetera
        </h1>
        <DiliBadge />
      </header>

      <section
        aria-label="Saldo disponible"
        className="relative mt-5 overflow-hidden rounded-[20px] bg-dili-dark p-5 text-white shadow-card"
      >
        <span
          className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full bg-white/[0.04]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-dili-yellow/[0.06]"
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
            Saldo disponible
          </p>
          <p className="text-[12px] font-medium text-dili-yellow">{currentUser.name}</p>
        </div>

        <p
          aria-live="polite"
          className="relative mt-4 text-[44px] font-bold leading-none tracking-[-0.02em] tabular-nums text-white"
        >
          {formatCop(balance)}
        </p>

        <div className="relative mt-6 grid grid-cols-2 gap-2.5">
          <a
            href="#recarga-rapida"
            className="flex h-12 items-center justify-center gap-1.5 rounded-full bg-dili-yellow px-3 text-[13px] font-semibold text-dili-dark transition-colors hover:bg-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dili-dark"
          >
            <LuPlus className="h-4 w-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            Recargar saldo
          </a>
          <button
            type="button"
            className="flex h-12 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 text-[13px] font-semibold text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-dili-dark"
          >
            <LuWallet className="h-[17px] w-[17px] shrink-0" strokeWidth={1.9} aria-hidden="true" />
            Efectivo / Saldo
          </button>
        </div>
      </section>

      <section
        id="recarga-rapida"
        aria-labelledby="recarga-rapida-title"
        className="mt-6 scroll-mt-4"
      >
        <h2
          id="recarga-rapida-title"
          className="font-display text-[18px] font-bold uppercase leading-none tracking-[0.01em] text-dili-muted"
        >
          Recarga rápida
        </h2>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {quickRechargeAmounts.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => handleRecharge(amount)}
              className="flex h-[76px] flex-col items-center justify-center rounded-[14px] bg-dili-surface px-1 transition-colors hover:bg-[#ECECEF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
            >
              <span className="text-[15px] font-bold leading-none tracking-[-0.01em] tabular-nums text-dili-ink">
                +{formatCop(amount)}
              </span>
              <span className="mt-1.5 text-[11px] text-dili-muted">Recargar</span>
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="movimientos-title" className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="movimientos-title"
            className="font-display text-[18px] font-bold uppercase leading-none tracking-[0.01em] text-dili-muted"
          >
            Movimientos recientes
          </h2>
          <p className="shrink-0 text-[12px] font-medium tabular-nums text-dili-muted">
            {movements.length} movimientos
          </p>
        </div>

        <ul className="mt-2 divide-y divide-dili-border">
          {movements.map((movement) => {
            const positive = movement.amount > 0;
            return (
              <li key={movement.id} className="flex items-center gap-3 py-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-dili-surface text-dili-ink">
                  <MovementIcon icon={movement.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium text-dili-ink">
                    {movement.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-dili-muted">{movement.datetime}</p>
                </div>
                <p
                  className={`shrink-0 text-[15px] font-bold tabular-nums ${
                    positive ? 'text-dili-success' : 'text-dili-ink'
                  }`}
                >
                  {formatSignedCop(movement.amount)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
