const SHANGHAI = 'Asia/Shanghai';

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: SHANGHAI,
});

const isoFormatter = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: SHANGHAI,
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

/** 给 <time datetime> 用的 YYYY-MM-DD，固定按东八区，避免构建机时区导致差一天 */
export function isoDate(date: Date): string {
  return isoFormatter.format(date);
}

export function year(date: Date): string {
  return String(date.getFullYear());
}
