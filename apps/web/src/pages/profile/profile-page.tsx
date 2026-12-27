import { useState } from 'react';
import {
  LuChevronRight,
  LuMusic,
  LuPlus,
  LuSnowflake,
  LuStar,
  LuVolumeX,
} from 'react-icons/lu';
import { Link } from 'react-router';
import { Avatar } from '../../components/avatar';
import { BackButton } from '../../components/back-button';
import { SectionTitle } from '../../components/section-title';
import { Toggle } from '../../components/toggle';
import { currentUser, musicPreference, subprofiles } from '../../lib/dili-mock';
import { formatMiles } from '../../lib/format';

export function ProfilePage() {
  const [airOn, setAirOn] = useState(true);
  const [silenceOn, setSilenceOn] = useState(false);

  return (
    <div className="min-h-dvh bg-dili-bg">
      <div className="mx-auto min-h-dvh w-full max-w-[480px] bg-white pb-10 lg:border-x lg:border-dili-border">
        <header className="sticky top-0 z-20 grid grid-cols-[44px_1fr_44px] items-center border-b border-dili-border bg-white/95 px-5 py-3 backdrop-blur">
          <BackButton to="/" label="Volver al inicio" tone="surface" />
          <h1 className="text-center font-display text-[22px] font-extrabold uppercase leading-none tracking-[-0.01em] text-dili-ink">
            Mi perfil
          </h1>
          <span aria-hidden="true" />
        </header>

        <div className="px-5 pt-5">
          <section
            aria-label="Datos del usuario"
            className="flex items-center gap-4 rounded-[20px] bg-dili-surface p-4"
          >
            <Avatar name={currentUser.name} size="xl" ring />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-[26px] font-extrabold uppercase leading-none tracking-[-0.01em] text-dili-ink">
                {currentUser.name}
              </h2>
              <p className="mt-1.5 text-[13px] font-medium tabular-nums text-dili-muted">
                {currentUser.phone}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <span className="inline-flex h-7 items-center gap-1 rounded-full bg-dili-dark px-3 text-[12px] font-semibold text-white">
                  <LuStar className="h-3.5 w-3.5 fill-dili-yellow text-dili-yellow" aria-hidden="true" />
                  <span className="tabular-nums">{currentUser.rating.toFixed(2)}</span>
                </span>
                <span className="inline-flex h-7 items-center rounded-full bg-dili-yellow px-3 text-[12px] font-semibold tabular-nums text-dili-dark">
                  {formatMiles(currentUser.miles)} millas
                </span>
              </div>
            </div>
          </section>

          <section className="mt-6" aria-labelledby="preferencias-title">
            <SectionTitle id="preferencias-title">Preferencias al viajar</SectionTitle>

            <div className="mt-3 divide-y divide-dili-border rounded-2xl bg-dili-surface px-4">
              <div className="flex items-center gap-3 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-dili-ink shadow-[0_2px_8px_rgba(17,17,17,0.05)]">
                  <LuSnowflake className="h-[19px] w-[19px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium leading-tight text-dili-ink">
                    Aire acondicionado
                  </p>
                  <p className="mt-0.5 text-[12px] text-dili-muted">Encendido al abordar</p>
                </div>
                <Toggle checked={airOn} onChange={setAirOn} label="Aire acondicionado" />
              </div>

              <div className="flex items-center gap-3 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-dili-ink shadow-[0_2px_8px_rgba(17,17,17,0.05)]">
                  <LuVolumeX className="h-[19px] w-[19px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium leading-tight text-dili-ink">
                    Viaje en silencio
                  </p>
                  <p className="mt-0.5 text-[12px] text-dili-muted">Sin conversación</p>
                </div>
                <Toggle
                  checked={silenceOn}
                  onChange={setSilenceOn}
                  label="Viaje en silencio"
                />
              </div>

              <div className="flex items-center gap-3 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-dili-ink shadow-[0_2px_8px_rgba(17,17,17,0.05)]">
                  <LuMusic className="h-[19px] w-[19px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium leading-tight text-dili-ink">Música</p>
                  <p className="mt-0.5 text-[12px] text-dili-muted">Volumen y estilo</p>
                </div>
                <button
                  type="button"
                  className="flex shrink-0 items-center gap-0.5 rounded-full px-1 py-1 text-[13px] font-semibold text-dili-ink transition-colors hover:text-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
                >
                  {musicPreference}
                  <LuChevronRight className="h-4 w-4 text-dili-muted" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          <section className="mt-6" aria-labelledby="subperfiles-title">
            <div className="flex items-center justify-between gap-3">
              <SectionTitle id="subperfiles-title">Subperfiles familiares</SectionTitle>
              <button
                type="button"
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-dili-dark px-3.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
              >
                <LuPlus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                Nuevo
              </button>
            </div>

            <ul className="mt-3 space-y-2.5">
              {subprofiles.map((profile) => (
                <li
                  key={profile.id}
                  className="flex items-center gap-3 rounded-2xl bg-dili-surface p-3"
                >
                  <Avatar name={profile.name} size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="truncate text-[14px] font-semibold leading-tight text-dili-ink">
                        {profile.name}
                      </p>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-dili-ink">
                        {profile.relation}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] tabular-nums text-dili-muted">
                      {profile.phone}
                    </p>
                    <p className="mt-0.5 truncate text-[11.5px] text-dili-muted">
                      {profile.pickupNote}
                    </p>
                  </div>
                  <Link
                    to={`/quote?service=car&passenger=${profile.id}`}
                    className="inline-flex h-9 shrink-0 items-center rounded-full bg-dili-yellow px-3.5 text-[12.5px] font-semibold text-dili-dark transition-colors hover:bg-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
                  >
                    Pedir
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
