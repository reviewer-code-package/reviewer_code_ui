/** Les dates de l'API sont des chaînes ISO `YYYY-MM-DD`. */
export type IsoDate = string;

export function todayIso(): IsoDate {
  return toIsoDate(new Date());
}

export function toIsoDate(date: Date): IsoDate {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: IsoDate, days: number): IsoDate {
  const [year, month, day] = date.split('-').map(Number);
  return toIsoDate(new Date(year, month - 1, day + days));
}

export function formatDate(date: IsoDate): string {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}
