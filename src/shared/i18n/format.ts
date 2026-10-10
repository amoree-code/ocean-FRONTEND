import { useLocale } from './use-locale';

const formatNumber = (locale: string, value: number) => new Intl.NumberFormat(locale).format(value);

const formatDate = (locale: string, value: string | number | Date) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(value));

const formatCurrency = (locale: string, value: number, currency: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);

const formatPercent = (locale: string, value: number) =>
  new Intl.NumberFormat(locale, {
    style: 'percent',
    maximumFractionDigits: 1,
    signDisplay: 'exceptZero',
  }).format(value);

export function useFormat() {
  const { locale } = useLocale();
  return {
    number: (value: number) => formatNumber(locale, value),
    date: (value: string | number | Date) => formatDate(locale, value),
    percent: (value: number) => formatPercent(locale, value),
    currency: (value: number, currency: string) => formatCurrency(locale, value, currency),
  };
}
