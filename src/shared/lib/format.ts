// Display formatting with the browser's locale. Pages call these instead of hand-rolling Intl.

export const formatNumber = (value: number) => new Intl.NumberFormat().format(value);

export const formatDate = (value: string | number | Date) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value));

export const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(value);

export const formatPercent = (value: number) =>
  new Intl.NumberFormat(undefined, {
    style: 'percent',
    maximumFractionDigits: 1,
    signDisplay: 'exceptZero',
  }).format(value);
