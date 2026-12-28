import { useState } from 'react';
import { LuBanknote, LuWallet } from 'react-icons/lu';
import { useNavigate, useSearchParams } from 'react-router';
import { Avatar } from '../../components/avatar';
import { BackButton } from '../../components/back-button';
import { BottomSheet } from '../../components/bottom-sheet';
import { DiliMap } from '../../components/dili-map';
import { ServiceIcon } from '../../components/service-icon';
import {
  currentUser,
  passengers,
  serviceOptions,
  type PassengerId,
  type ServiceId,
} from '../../lib/dili-mock';
import { formatCop } from '../../lib/format';

type PaymentMethod = 'balance' | 'cash';

const serviceIds: ServiceId[] = ['car', 'moto', 'delivery', 'taxi'];

function resolveService(value: string | null): ServiceId {
  return serviceIds.includes(value as ServiceId) ? (value as ServiceId) : 'car';
}

function resolvePassenger(value: string | null): PassengerId {
  return passengers.some((passenger) => passenger.id === value)
    ? (value as PassengerId)
    : 'yo';
}

export function QuotePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedService, setSelectedService] = useState<ServiceId>(() =>
    resolveService(searchParams.get('service')),
  );
  const [passengerId, setPassengerId] = useState<PassengerId>(() =>
    resolvePassenger(searchParams.get('passenger')),
  );
  const [payment, setPayment] = useState<PaymentMethod>('balance');

  return (
    <div className="min-h-dvh bg-dili-bg">
      <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col bg-white lg:border-x lg:border-dili-border">
        <div className="relative h-[37dvh] min-h-[240px] max-h-[380px] w-full shrink-0">
          <DiliMap center={[4.6702, -74.0532]} zoom={15} className="h-full w-full" />
          <BackButton to="/" tone="white" className="absolute left-4 top-4 z-20" />
        </div>

        <BottomSheet className="-mt-5 flex-1 pb-6">
          <div className="px-5">
            <div
              role="radiogroup"
              aria-label="Selecciona un servicio"
              className="space-y-2"
            >
              {serviceOptions.map((service) => {
                const selected = service.id === selectedService;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedService(service.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 ${
                      selected
                        ? 'border-dili-yellow bg-white shadow-card'
                        : 'border-transparent bg-dili-surface hover:bg-[#ECECEF]'
                    }`}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-dili-tint text-dili-dark">
                      <ServiceIcon
                        service={service.id}
                        className="h-6 w-6"
                        strokeWidth={1.7}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold leading-tight text-dili-ink">
                        {service.name}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-dili-muted">
                        {service.description}
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-right text-[16px] font-bold leading-none tabular-nums text-dili-ink">
                      {service.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5">
              <p id="passengers-label" className="text-[13px] font-medium text-dili-ink">
                ¿Quién viaja?
              </p>
              <div
                role="radiogroup"
                aria-labelledby="passengers-label"
                className="-mx-5 mt-2 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar"
              >
                {passengers.map((passenger) => {
                  const selected = passenger.id === passengerId;
                  return (
                    <button
                      key={passenger.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPassengerId(passenger.id)}
                      className={`flex h-11 shrink-0 items-center gap-2 rounded-full py-1 pl-1.5 pr-3.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 ${
                        selected
                          ? 'bg-dili-yellow text-dili-dark'
                          : 'bg-dili-surface text-dili-ink hover:bg-[#ECECEF]'
                      }`}
                    >
                      <Avatar name={passenger.fullName} size="sm" />
                      <span>{passenger.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="radiogroup"
              aria-label="Método de pago"
              className="mt-3 grid grid-cols-2 gap-2.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={payment === 'balance'}
                onClick={() => setPayment('balance')}
                className={`flex h-[52px] items-center justify-center gap-2 rounded-2xl border-2 px-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 ${
                  payment === 'balance'
                    ? 'border-dili-yellow bg-white text-dili-ink shadow-card'
                    : 'border-transparent bg-dili-surface text-dili-ink hover:bg-[#ECECEF]'
                }`}
              >
                <LuWallet className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span className="truncate tabular-nums">
                  Saldo · {formatCop(currentUser.balance)}
                </span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={payment === 'cash'}
                onClick={() => setPayment('cash')}
                className={`flex h-[52px] items-center justify-center gap-2 rounded-2xl border-2 px-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2 ${
                  payment === 'cash'
                    ? 'border-dili-yellow bg-white text-dili-ink shadow-card'
                    : 'border-transparent bg-dili-surface text-dili-ink hover:bg-[#ECECEF]'
                }`}
              >
                <LuBanknote className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span className="truncate">Efectivo</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('/trip')}
              className="mt-4 flex h-[54px] w-full items-center justify-center rounded-full bg-dili-yellow px-6 text-[14px] font-bold uppercase tracking-[0.05em] text-dili-dark transition-colors hover:bg-dili-yellow-hover active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
            >
              Confirmar Dili
            </button>
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}
