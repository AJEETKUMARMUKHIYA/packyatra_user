// src/utils/datePricing.js

/**
 * Safely parse a Date object, ISO timestamp, or YYYY-MM-DD string into a local Date.
 */
export const parseDateSafely = (value) => {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? null
      : new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    const ymdMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (ymdMatch) {
      const year = Number(ymdMatch[1]);
      const month = Number(ymdMatch[2]) - 1;
      const day = Number(ymdMatch[3]);
      return new Date(year, month, day);
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
    }
  }
  return null;
};

/**
 * Format a Date to a local YYYY-MM-DD key without UTC shift.
 */
export const toLocalDateKey = (value) => {
  const d = parseDateSafely(value);
  if (!d) return "";
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const isSameLocalDate = (a, b) => {
  const da = parseDateSafely(a);
  const db = parseDateSafely(b);
  if (!da || !db) return false;
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
};

/**
 * Saturday (6) and Sunday (0) carry a +10% weekend surcharge.
 */
export const isWeekendDate = (value) => {
  const d = parseDateSafely(value);
  if (!d) return false;
  const day = d.getDay();
  return day === 0 || day === 6;
};

/**
 * Month-end rush window: 28th of the current month through the 2nd of the next month
 * (i.e. day of month >= 28 or <= 2) carries a +15% surcharge.
 */
export const isMonthEndDate = (value) => {
  const d = parseDateSafely(value);
  if (!d) return false;
  const dom = d.getDate();
  return dom >= 28 || dom <= 2;
};

/**
 * Calculate weekend (+10%), month-end (+15%), and final price from a base/current price.
 */
export const getDatePricingAdjustment = (basePrice, dateValue) => {
  const numericBase = Math.max(0, Math.round(Number(basePrice) || 0));
  const parsedDate = parseDateSafely(dateValue);

  if (!parsedDate) {
    return {
      basePrice: numericBase,
      isWeekend: false,
      isMonthEnd: false,
      weekendPercent: 0,
      monthEndPercent: 0,
      totalPercent: 0,
      weekendSurcharge: 0,
      monthEndSurcharge: 0,
      totalSurcharge: 0,
      finalPrice: numericBase,
    };
  }

  const isWeekend = isWeekendDate(parsedDate);
  const isMonthEnd = isMonthEndDate(parsedDate);
  const weekendPercent = isWeekend ? 10 : 0;
  const monthEndPercent = isMonthEnd ? 15 : 0;
  const totalPercent = weekendPercent + monthEndPercent;

  const weekendSurcharge = Math.round(numericBase * (weekendPercent / 100));
  const monthEndSurcharge = Math.round(numericBase * (monthEndPercent / 100));
  const totalSurcharge = weekendSurcharge + monthEndSurcharge;
  const finalPrice = numericBase + totalSurcharge;

  return {
    basePrice: numericBase,
    isWeekend,
    isMonthEnd,
    weekendPercent,
    monthEndPercent,
    totalPercent,
    weekendSurcharge,
    monthEndSurcharge,
    totalSurcharge,
    finalPrice,
  };
};

/**
 * Build a full-month 7-column (Sun-Sat) calendar matrix for the given year & 0-indexed month.
 */
export const buildMonthCalendarCells = (year, month) => {
  const firstDay = new Date(year, month, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sun ... 6 = Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
};
