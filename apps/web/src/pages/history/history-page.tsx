import { useState } from 'react';
import { Link } from 'react-router';
import { DiliBadge } from '../../components/dili-badge';
import { HistoryThumbnail } from '../../components/illustrations';
import { ServiceIcon } from '../../components/service-icon';
import { historyItems, serviceLabels, type HistoryFilter } from '../../lib/dili-mock';
import { formatCop } from '../../lib/format';

const filterOptions: Array<{ id: HistoryFilter; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'car', label: 'Carros' },
  { id: 'moto', label: 'Motos' },
  { id: 'delivery', label: 'Envíos' },
];

export function HistoryPage() {
  const [filter, setFilter] = useState<HistoryFilter>('all');

  const filteredItems =
    filter === 'all'
      ? historyItems
      : historyItems.filter((item) => item.service === filter);
  const totalMiles = filteredItems.reduce((sum, item) => sum + item.miles, 0);

  return (
    <div className="flex flex-1 flex-col px-5 pb-28 pt-6 lg:pb-10">
      <header className="flex items-center justify-between gap-3">
        <h1 className="font-display text-[32px] font-extrabold uppercase leading-none tracking-[-0.02em] text-dili-ink">
          Historial
        </h1>
        <DiliBadge />
      </header>

      <div
        role="tablist"
        aria-label="Filtrar historial por servicio"
        className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar"
      >
        {filterOptions.map((option) => {
          const active = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option.id)}
              className={`h-10 shrink-0 rounded-full px-4 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 ${
                active
                  ? 'bg-dili-dark text-white'
                  : 'bg-dili-surface text-dili-ink hover:bg-[#ECECEF]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-[12.5px]">
        <p className="text-dili-muted">{filteredItems.length} viajes y envíos</p>
        <p className="font-semibold tabular-nums text-dili-ink">
          +{totalMiles} millas ganadas
        </p>
      </div>

      <ul className="mt-4 space-y-3">
        {filteredItems.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-dili-border bg-white p-4 shadow-card"
          >
            <div className="flex items-start gap-3">
              <HistoryThumbnail service={item.service} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium text-dili-muted">
                  {item.passenger}
                </p>
                <p className="mt-0.5 truncate text-[16px] font-semibold leading-snug text-dili-ink">
                  {item.destination}
                </p>
                <p className="mt-0.5 text-[11.5px] text-dili-muted">{item.datetime}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <p className="text-[16px] font-bold leading-none tabular-nums text-dili-ink">
                  {formatCop(item.price)}
                </p>
                <span className="rounded-full bg-dili-yellow px-2.5 py-1 text-[11px] font-bold leading-none tabular-nums text-dili-dark">
                  +{item.miles} millas
                </span>
              </div>
            </div>

            <div className="my-3.5 h-px bg-dili-border" />

            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-[13px] font-medium text-dili-ink">
                <ServiceIcon service={item.service} className="h-[18px] w-[18px]" strokeWidth={1.8} />
                {serviceLabels[item.service]}
              </span>
              <Link
                to={`/quote?service=${item.service}`}
                className="inline-flex h-9 items-center rounded-full bg-dili-yellow px-4 text-[12.5px] font-semibold text-dili-dark transition-colors hover:bg-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
              >
                Volver a pedir
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
