export function formatDate(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatTime(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTime(timestamp) {
  if (!timestamp) return "";
  return `${formatDate(timestamp)} at ${formatTime(timestamp)}`;
}

export function isToday(timestamp) {
  if (!timestamp) return false;
  const date = new Date(timestamp * 1000);
  const today = new Date();
  return date.toDateString() === today.toDateString();
}

export function isTomorrow(timestamp) {
  if (!timestamp) return false;
  const date = new Date(timestamp * 1000);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return date.toDateString() === tomorrow.toDateString();
}

export function isOverdue(timestamp) {
  if (!timestamp) return false;
  return timestamp < Math.floor(Date.now() / 1000);
}

export function getRelativeTime(timestamp) {
  if (!timestamp) return "";

  const now = Math.floor(Date.now() / 1000);
  const diff = timestamp - now;
  const absDiff = Math.abs(diff);

  if (absDiff < 60) return "Just now";
  if (absDiff < 3600)
    return `${Math.floor(absDiff / 60)}m ${diff > 0 ? "left" : "ago"}`;
  if (absDiff < 86400)
    return `${Math.floor(absDiff / 3600)}h ${diff > 0 ? "left" : "ago"}`;
  if (absDiff < 604800)
    return `${Math.floor(absDiff / 86400)}d ${diff > 0 ? "left" : "ago"}`;

  return formatDate(timestamp);
}

export function getDayName(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export function toUnixTimestamp(date) {
  return Math.floor(new Date(date).getTime() / 1000);
}
