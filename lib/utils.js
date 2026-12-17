export function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}

export function formatPhoneHref(phone) {
  const cleaned = String(phone || "").replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function formatWhatsAppUrl(number, message = "") {
  const digits = String(number || "").replace(/\D/g, "");
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}
