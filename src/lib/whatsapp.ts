import { siteConfig } from "../config/site";
export const hasWhatsApp = () => /^\d{8,15}$/.test(siteConfig.whatsappNumber);
export const waLink = (message: string) => hasWhatsApp() ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}` : null;
