import React, { useState } from 'react';
import { BookOpen, Laptop, Package, Shirt, Wrench } from 'lucide-react';

interface ListingImageProps {
  src?: string | null;
  alt: string;
  category?: string;
  className?: string;
}

export const ListingImage: React.FC<ListingImageProps> = ({
  src,
  alt,
  category = '',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  const getCategoryVisual = () => {
    if (category.includes('전공') || category.includes('서적') || category.includes('교재')) {
      return {
        bg: 'from-indigo-50 to-blue-100/80',
        icon: <BookOpen className="w-8 h-8 text-indigo-500" />,
      };
    }
    if (category.includes('실습') || category.includes('공구')) {
      return {
        bg: 'from-slate-100 to-indigo-50',
        icon: <Wrench className="w-8 h-8 text-slate-600" />,
      };
    }
    if (category.includes('과잠') || category.includes('유니폼') || category.includes('실습복')) {
      return {
        bg: 'from-sky-50 to-slate-100',
        icon: <Shirt className="w-8 h-8 text-sky-600" />,
      };
    }
    if (category.includes('노트북') || category.includes('태블릿')) {
      return {
        bg: 'from-violet-50 to-indigo-100',
        icon: <Laptop className="w-8 h-8 text-violet-600" />,
      };
    }
    return {
      bg: 'from-slate-100 to-slate-200/70',
      icon: <Package className="w-8 h-8 text-slate-500" />,
    };
  };

  const visual = getCategoryVisual();

  return (
    <div
      className={`bg-gradient-to-br ${visual.bg} flex flex-col items-center justify-center p-4 text-center select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="w-12 h-12 rounded-2xl bg-white/80 shadow-xs flex items-center justify-center mb-2">
        {visual.icon}
      </div>
      <span className="text-[11px] font-medium text-slate-500 line-clamp-2 max-w-[130px]">
        {alt}
      </span>
    </div>
  );
};
