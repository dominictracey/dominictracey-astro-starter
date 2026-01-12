import { formatDate } from '../utils/formatDate';

export default function DateBadge({ date, title, className = '' }) {
  if (!date) {
    return null;
  }

  const formatted = formatDate(date);

  if (!formatted) {
    return null;
  }

  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700',
        'dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200',
        className
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {title && <span className="opacity-70">{title}</span>}
      <span>{formatted}</span>
    </span>
  );
}
