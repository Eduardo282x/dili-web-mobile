import { useState, type FormEvent } from 'react';
import { LuSearch, LuStar } from 'react-icons/lu';
import { Link, useNavigate } from 'react-router';
import { Avatar } from '../../components/avatar';
import { DiliBadge } from '../../components/dili-badge';
import { DeliveryPromoArt, HeroCarArt, MotoPromoArt } from '../../components/illustrations';
import { SectionTitle } from '../../components/section-title';
import { ServiceIcon } from '../../components/service-icon';
import { currentUser, promotions } from '../../lib/dili-mock';
import { formatMiles } from '../../lib/format';

const quickActions = [
  { id: 'car', label: 'CARROS' },
  { id: 'moto', label: 'MOTOS' },
  { id: 'delivery', label: 'ENVÍOS' },
] as const;

export function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate('/quote');
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-28 pt-5 lg:pb-10">
      <header className="flex items-start justify-between gap-3">
        <Link
          to="/profile"
          aria-label="Ver mi perfil"
          className="group flex min-w-0 items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
        >
          <Avatar name={currentUser.name} size="lg" />
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-semibold leading-tight text-dili-ink transition-colors group-hover:text-dili-yellow-hover">
              {currentUser.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[12px] text-dili-muted">
              <LuStar className="h-3.5 w-3.5 fill-dili-yellow text-dili-yellow" aria-hidden="true" />
              <span className="font-semibold tabular-nums text-dili-ink">
                {currentUser.rating.toFixed(2)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatMiles(currentUser.miles)} millas</span>
            </span>
          </span>
        </Link>
        <DiliBadge className="mt-1" />
      </header>

      <form onSubmit={handleSearch} role="search" className="relative mt-5">
        <LuSearch
          className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-dili-muted"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          enterKeyHint="search"
          placeholder="¿A dónde te llevamos?"
          aria-label="¿A dónde te llevamos?"
          className="h-[52px] w-full rounded-full bg-dili-surface pl-11 pr-4 text-[15px] text-dili-ink outline-none transition-shadow placeholder:text-dili-muted focus:ring-2 focus:ring-dili-yellow"
        />
      </form>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {quickActions.map(({ id, label }) => (
          <Link
            key={id}
            to={`/quote?service=${id}`}
            className="flex h-[104px] flex-col items-center justify-center gap-2.5 rounded-[18px] bg-dili-yellow px-2 transition-all hover:bg-dili-yellow-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
          >
            <ServiceIcon service={id} className="h-8 w-8 text-dili-dark" strokeWidth={1.7} />
            <span className="font-display text-[20px] font-extrabold uppercase leading-none tracking-[0.01em] text-dili-dark">
              {label}
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-7" aria-labelledby="publicidad-title">
        <SectionTitle id="publicidad-title">Publicidad</SectionTitle>

        <Link
          to="/quote?service=car"
          className="relative mt-3 flex min-h-[200px] flex-col overflow-hidden rounded-[20px] bg-gradient-to-br from-[#FFD54F] via-dili-yellow to-[#E5A400] p-5 shadow-card transition-transform active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
        >
          <span
            className="pointer-events-none absolute -left-10 -top-12 h-36 w-36 rounded-full border-[18px] border-white/15"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.32),transparent_65%)]"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-[42%] top-5 h-3 w-3 rotate-45 border-2 border-white/70"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-4 left-[57%] h-2 w-2 rounded-full bg-dili-dark/20"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[64%]">
            <p className="font-display text-[32px] font-extrabold leading-[0.92] tracking-[-0.01em] text-dili-dark">
              ¡TU 1er VIAJE
              <br />
              GRATIS!
            </p>
            <p className="mt-2.5 max-w-[180px] text-[13px] font-medium leading-snug text-dili-dark/80">
              Viaja con Dili gratis en tu primer recorrido
            </p>
            <span className="mt-4 inline-flex h-9 items-center rounded-full bg-dili-dark px-4 text-[12px] font-semibold text-white">
              ¡Aprovecha hoy!
            </span>
          </div>

          <HeroCarArt className="pointer-events-none absolute -bottom-1 -right-2 h-[66%] w-[58%] max-w-[225px]" />
        </Link>
      </section>

      <section className="mt-7" aria-labelledby="promociones-title">
        <SectionTitle id="promociones-title">Promociones</SectionTitle>

        <div className="-mx-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
          {promotions.map((promo) => (
            <Link
              key={promo.id}
              to={`/quote?service=${promo.service}`}
              className="relative flex h-[196px] w-[86%] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[20px] bg-[#20242B] p-5 text-white shadow-card transition-transform active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
            >
              {promo.art === 'delivery' ? (
                <DeliveryPromoArt className="absolute inset-0 h-full w-full" />
              ) : (
                <MotoPromoArt className="absolute inset-0 h-full w-full" />
              )}
              <span
                className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/55 to-transparent"
                aria-hidden="true"
              />
              <span className="relative z-10 max-w-[88%]">
                <span className="block font-display text-[26px] font-extrabold uppercase leading-[0.95] tracking-[-0.01em]">
                  {promo.title}
                </span>
                <span className="mt-1.5 block text-[12.5px] font-medium leading-snug text-white/85">
                  {promo.subtitle}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
