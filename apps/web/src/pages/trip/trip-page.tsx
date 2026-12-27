import { LuMessageCircle, LuPhone, LuStar } from 'react-icons/lu';
import { Link } from 'react-router';
import { Avatar } from '../../components/avatar';
import { BackButton } from '../../components/back-button';
import { BottomSheet } from '../../components/bottom-sheet';
import { DiliMap, type DiliMarkerData, type LatLng } from '../../components/dili-map';
import { ServiceIcon } from '../../components/service-icon';
import { activeTrip } from '../../lib/dili-mock';

const TRIP_ROUTE: LatLng[] = [
  [4.6735, -74.0548],
  [4.6712, -74.054],
  [4.67, -74.0532],
  [4.6683, -74.0521],
  [4.6668, -74.0506],
];

const TRIP_CAR_POSITION: LatLng = [4.6704, -74.0534];

const TRIP_MARKERS: DiliMarkerData[] = [
  { id: 'origin', position: TRIP_ROUTE[0], kind: 'origin' },
  { id: 'car', position: TRIP_CAR_POSITION, kind: 'car' },
  { id: 'destination', position: TRIP_ROUTE[TRIP_ROUTE.length - 1], kind: 'destination' },
];

export function TripPage() {
  return (
    <div className="min-h-dvh bg-dili-bg">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-white lg:border-x lg:border-dili-border">
        <div className="relative h-[40dvh] min-h-[260px] max-h-[400px] w-full shrink-0">
          <DiliMap
            center={TRIP_CAR_POSITION}
            zoom={15}
            route={TRIP_ROUTE}
            markers={TRIP_MARKERS}
            fitRoute
            className="h-full w-full"
          />
          <BackButton to="/" tone="white" className="absolute left-4 top-4 z-20" />
        </div>

        <BottomSheet className="-mt-5 flex-1 pb-7">
          <div className="px-5">
            <p className="font-display text-[28px] font-extrabold uppercase leading-none tracking-[-0.02em] text-dili-ink">
              En camino · {activeTrip.etaMinutes} min
            </p>
            <p className="mt-1.5 text-[13px] text-dili-muted">
              {activeTrip.serviceLabel} · {activeTrip.priceLabel} · {activeTrip.paymentLabel}
            </p>

            <div className="mt-4 overflow-hidden rounded-2xl border border-dili-border bg-dili-surface">
              <div className="flex items-center gap-3.5 p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-dili-tint text-dili-dark">
                  <ServiceIcon service="car" className="h-7 w-7" strokeWidth={1.7} />
                </span>
                <div className="min-w-0">
                  <span className="inline-flex h-8 items-center rounded-lg border-2 border-dili-dark px-2.5 text-[15px] font-bold tracking-[0.04em] text-dili-ink tabular-nums">
                    {activeTrip.driver.plate}
                  </span>
                  <p className="mt-1 text-[13px] font-medium text-dili-muted">
                    {activeTrip.driver.car}
                  </p>
                </div>
              </div>

              <div className="mx-4 h-px bg-dili-border" />

              <div className="flex items-center gap-3 p-4">
                <Avatar name={activeTrip.driver.name} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold leading-tight text-dili-ink">
                    {activeTrip.driver.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[12px] text-dili-muted">
                    <LuStar
                      className="h-3.5 w-3.5 shrink-0 fill-dili-yellow text-dili-yellow"
                      aria-hidden="true"
                    />
                    <span className="font-semibold tabular-nums text-dili-ink">
                      {activeTrip.driver.rating.toFixed(2)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">Conductor Dili</span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Llamar a ${activeTrip.driver.name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dili-border bg-white text-dili-ink transition-colors hover:bg-dili-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
                >
                  <LuPhone className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                </button>
                <Link
                  to="/chat"
                  aria-label={`Chatear con ${activeTrip.driver.name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dili-yellow text-dili-dark transition-colors hover:bg-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
                >
                  <LuMessageCircle className="h-[19px] w-[19px]" strokeWidth={1.9} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-dili-border bg-dili-surface px-4">
              <div className="flex items-center gap-3 py-3.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-dili-dark" />
                </span>
                <p className="text-[14px] font-medium text-dili-ink">{activeTrip.origin}</p>
              </div>
              <div className="ml-7 h-px bg-dili-border" />
              <div className="flex items-center gap-3 py-3.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center" aria-hidden="true">
                  <span className="h-3 w-3 rounded-[3px] bg-dili-yellow" />
                </span>
                <p className="text-[14px] font-semibold text-dili-ink">
                  {activeTrip.destination}
                </p>
              </div>
            </div>
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}
