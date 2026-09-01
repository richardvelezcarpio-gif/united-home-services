import { useLocation } from "react-router-dom";

const whatsappUrl = "https://wa.me/13472344706?text=Hello%2C%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20United%20Home%20Services.";

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const isPublicPage = pathname === "/" || pathname === "/services" || pathname.startsWith("/services/") || ["/about", "/resources", "/contact"].includes(pathname);

  if (!isPublicPage) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with United Home Services on WhatsApp"
      className="fixed right-4 bottom-20 md:right-6 md:bottom-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-4 focus:ring-green-200"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8 fill-current">
        <path d="M19.11 17.21c-.26-.13-1.52-.75-1.76-.84-.24-.09-.41-.13-.59.13-.17.26-.67.84-.82 1.01-.15.17-.3.2-.56.07-.26-.13-1.09-.4-2.08-1.28-.77-.68-1.29-1.53-1.44-1.79-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.07-.13-.59-1.42-.8-1.94-.21-.51-.43-.44-.59-.45h-.5c-.17 0-.45.07-.69.32-.24.26-.91.88-.91 2.15s.93 2.5 1.06 2.67c.13.17 1.83 2.79 4.43 3.91.62.27 1.1.43 1.48.55.62.2 1.19.17 1.64.1.5-.08 1.52-.62 1.74-1.23.22-.6.22-1.12.15-1.23-.06-.1-.23-.16-.49-.29Z" />
        <path d="M26.66 5.29A14.86 14.86 0 0 0 3.28 23.2L1.17 30.9l7.88-2.07A14.85 14.85 0 0 0 26.66 5.29Zm-10.5 22.04c-2.27 0-4.5-.61-6.44-1.77l-.46-.27-4.68 1.23 1.25-4.56-.3-.47A12.29 12.29 0 1 1 16.16 27.33Z" />
      </svg>
    </a>
  );
}
