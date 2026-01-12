export function formatDate(input) {
  const date = input instanceof Date ? input : new Date(input);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mmm = monthNames[date.getMonth()];
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = String(date.getFullYear());

  return `${mmm}-${dd}-${yyyy}`;
}
