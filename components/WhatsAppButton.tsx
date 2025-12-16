import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
  fullWidth?: boolean;
  size?: 'md' | 'lg';
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  text = "Clique e peça já o seu orçamento", 
  className = "",
  fullWidth = false,
  size = 'md'
}) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 font-bold text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg rounded-full bg-brand-accent hover:bg-brand-accentHover";
  const sizeClasses = size === 'lg' ? "px-8 py-4 text-lg md:text-xl" : "px-6 py-3 text-base";
  const widthClasses = fullWidth ? "w-full" : "w-auto";

  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${sizeClasses} ${widthClasses} ${className}`}
      aria-label="Solicitar orçamento via WhatsApp"
    >
      <MessageCircle className={size === 'lg' ? "w-6 h-6 md:w-8 md:h-8" : "w-5 h-5"} />
      <span>{text}</span>
    </a>
  );
};