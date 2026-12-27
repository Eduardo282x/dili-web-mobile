const groupThousands = (value: number, separator: string): string =>
  Math.abs(Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, separator);

export function formatCop(value: number): string {
  const sign = value < 0 ? '-' : '';
  return `${sign}$${groupThousands(value, '.')}`;
}

export function formatSignedCop(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}$${groupThousands(value, '.')}`;
}

export function formatMiles(value: number): string {
  return groupThousands(value, ',');
}

export function formatClock(date = new Date()): string {
  const hours24 = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const suffix = hours24 >= 12 ? 'p. m.' : 'a. m.';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${minutes} ${suffix}`;
}
