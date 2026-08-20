import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <div
        className={`divider-gold mb-5 ${align === 'center' ? 'mx-auto' : ''}`}
      />
      <h2
        className={`font-heading text-h2 md:text-display font-semibold tracking-tight text-balance ${
          light ? 'text-white' : 'text-rich-black'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-body-lg max-w-2xl font-body ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-white/70' : 'text-rich-black/60'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
