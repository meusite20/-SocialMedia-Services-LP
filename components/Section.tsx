import React from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  alternate?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, className = "", children, alternate = false }) => {
  return (
    <section 
      id={id} 
      className={`py-16 md:py-24 px-4 md:px-8 ${alternate ? 'bg-brand-light' : 'bg-white'} ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
};