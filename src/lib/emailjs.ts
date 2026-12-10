/**
 * Configuration EmailJS (clés publiques, destinées au navigateur).
 * Surchargeables via les variables NEXT_PUBLIC_EMAILJS_* (voir .env.example).
 */
export const emailjsConfig = {
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "tVwf529862r70eBiC",
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_cv2mlta",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_yf8lpme",
};
