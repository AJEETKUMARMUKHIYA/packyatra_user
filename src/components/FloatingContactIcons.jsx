import React from "react";
import { Phone } from "lucide-react";
import "../styles/FloatingContactIcons.css";

const FloatingContactIcons = () => {
  return (
    <div className="floating-icons">
      {/* Call */}
      <a
        href="tel:08047291107"
        className="icon call-icon"
        aria-label="Call PackYatra 24/7 Support"
        title="Call 08047291107"
      >
        <Phone size={20} strokeWidth={2.2} aria-hidden="true" />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919071535535"
        target="_blank"
        rel="noopener noreferrer"
        className="icon whatsapp-icon"
        aria-label="Chat with PackYatra on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.13c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.73-.17 1.43z" />
        </svg>
      </a>
    </div>
  );
};

export default React.memo(FloatingContactIcons);
