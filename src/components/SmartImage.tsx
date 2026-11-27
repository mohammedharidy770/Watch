import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#111315] ${aspectClass}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#181B1F] to-[#08090A] p-6 text-center">
          <div className="h-12 w-12 rounded-full border border-[#C6A66B]/30 mb-3" />
          <p className="font-editorial text-lg text-[#E9E4D9]">Maison Valcour</p>
          <p className="mt-1 max-w-xs text-xs text-[#BFC3C5]/70">{alt}</p>
        </div>
      )}
    </div>
  );
};
