import { LuCar, LuCarTaxiFront, LuShoppingBag } from 'react-icons/lu';
import { TbMotorbike } from 'react-icons/tb';
import type { ServiceId } from '../lib/dili-mock';

const serviceIcons = {
  car: LuCar,
  moto: TbMotorbike,
  delivery: LuShoppingBag,
  taxi: LuCarTaxiFront,
} as const;

interface ServiceIconProps {
  service: ServiceId;
  className?: string;
  strokeWidth?: number;
}

export function ServiceIcon({
  service,
  className = 'h-5 w-5',
  strokeWidth = 1.8,
}: ServiceIconProps) {
  const Icon = serviceIcons[service];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
