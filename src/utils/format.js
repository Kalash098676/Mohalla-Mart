export function formatINR(n) {
  const num = Math.round((n + Number.EPSILON) * 100) / 100;
  return "₹" + num.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export function uid(prefix) {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

export function todayISO() {
  return new Date().toISOString();
}
