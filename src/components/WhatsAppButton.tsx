import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919623244458";
const WHATSAPP_MESSAGE = encodeURIComponent("Hi! I'm interested in solar solutions. Can you help me?");

const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30 hover:scale-110 transition-transform duration-200 animate-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
};

export default WhatsAppButton;
