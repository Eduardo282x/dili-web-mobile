import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  LuChevronDown,
  LuChevronUp,
  LuMessageCircle,
  LuPhone,
  LuStar,
} from 'react-icons/lu';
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

const SHEET_FIT_GAP = 16;

export function TripPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(0);
  const sheetRef = useRef<HTMLDivElement>(null);

  const measureSheet = useCallback(() => {
    const height = sheetRef.current?.offsetHeight;
    if (height) setSheetHeight(height);
  }, []);

  useLayoutEffect(() => {
    measureSheet();
    window.addEventListener('resize', measureSheet);
    return () => window.removeEventListener('resize', measureSheet);
  }, [measureSheet]);

  useEffect(() => {
    const timeoutId = window.setTimeout(measureSheet, 340);
    return () => window.clearTimeout(timeoutId);
  }, [collapsed, measureSheet]);

  const fitPaddingBottom =
    sheetHeight > 0 ? sheetHeight + SHEET_FIT_GAP : 440;

  return (
    <div className="min-h-dvh bg-dili-bg">
      <div className="relative mx-auto h-dvh w-full max-w-[480px] overflow-hidden bg-white lg:border-x lg:border-dili-border">
        <div className="absolute inset-0">
          <DiliMap
            center={TRIP_CAR_POSITION}
            zoom={15}
            route={TRIP_ROUTE}
            markers={TRIP_MARKERS}
            fitRoute
            fitPaddingBottom={fitPaddingBottom}
            className="h-full w-full"
          />
        </div>

        <BackButton to="/" tone="white" className="absolute left-4 top-4 z-20" />

        <div ref={sheetRef} className="absolute inset-x-0 bottom-0 z-30">
          <BottomSheet
            className="max-h-[calc(100dvh-140px)]"
            header={
              <button
                type="button"
                onClick={() => setCollapsed((prev) => !prev)}
                aria-expanded={!collapsed}
                aria-controls="trip-details"
                aria-label={
                  collapsed
                    ? 'Mostrar información del viaje'
                    : 'Ocultar información del viaje'
                }
                className="group flex w-full shrink-0 flex-col items-center rounded-t-[24px] pb-2 pt-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-dili-yellow"
              >
                <span
                  className="h-[5px] w-12 rounded-full bg-[#C9CBD1] transition-colors group-hover:bg-[#B4B7BF]"
                  aria-hidden="true"
                />
                <span className="mt-2 flex w-full items-center justify-between gap-3 px-5">
                  <span className="font-display text-[26px] font-extrabold uppercase leading-none tracking-[-0.02em] text-dili-ink">
                    En camino · {activeTrip.etaMinutes} min
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-dili-surface text-dili-ink transition-colors group-hover:bg-[#ECECEF]"
                    aria-hidden="true"
                  >
                    {collapsed ? (
                      <LuChevronUp className="h-[18px] w-[18px]" strokeWidth={2.2} />
                    ) : (
                      <LuChevronDown className="h-[18px] w-[18px]" strokeWidth={2.2} />
                    )}
                  </span>
                </span>
              </button>
            }
          >
            <div
              id="trip-details"
              inert={collapsed}
              aria-hidden={collapsed}
              className={`grid min-h-0 transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                collapsed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="max-h-[calc(100dvh-230px)] overflow-y-auto overscroll-contain px-5 pb-7 pt-2">
                  <p className="text-[13px] text-dili-muted">
                    {activeTrip.serviceLabel} · {activeTrip.priceLabel} ·{' '}
                    {activeTrip.paymentLabel}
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
                        <LuPhone
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </button>
                      <Link
                        to="/chat"
                        aria-label={`Chatear con ${activeTrip.driver.name}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dili-yellow text-dili-dark transition-colors hover:bg-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
                      >
                        <LuMessageCircle
                          className="h-[19px] w-[19px]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl border border-dili-border bg-dili-surface px-4">
                    <div className="flex items-center gap-3 py-3.5">
                      <span
                        className="flex h-4 w-4 shrink-0 items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-dili-dark" />
                      </span>
                      <p className="text-[14px] font-medium text-dili-ink">
                        {activeTrip.origin}
                      </p>
                    </div>
                    <div className="ml-7 h-px bg-dili-border" />
                    <div className="flex items-center gap-3 py-3.5">
                      <span
                        className="flex h-4 w-4 shrink-0 items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="h-3 w-3 rounded-[3px] bg-dili-yellow" />
                      </span>
                      <p className="text-[14px] font-semibold text-dili-ink">
                        {activeTrip.destination}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </BottomSheet>
        </div>
      </div>
    </div>
  );
}
