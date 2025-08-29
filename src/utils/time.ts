export const isDueWithin24h = (dueAt?: string): boolean => {
  if (!dueAt) return false;
  const dueDate = new Date(dueAt).getTime();
  const now = Date.now();
  const diff = dueDate - now;
  return diff > 0 && diff <= 24 * 3600 * 1000;
};
