import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface ArticleImageProps {
  src?: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export function ArticleImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: ArticleImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <figure className={className}>
        <div
          className={`${aspectClass} w-full bg-[#EBE6DF] dark:bg-[#1E1C1A] border border-stone-200 dark:border-stone-800 flex flex-col items-center justify-center p-6 text-center`}
        >
          <Newspaper className="w-8 h-8 text-stone-400 dark:text-stone-500 mb-2" strokeWidth={1.5} />
          <p className="font-serif text-sm text-stone-600 dark:text-stone-400 line-clamp-2 max-w-xs">
            {alt}
          </p>
        </div>
        {caption && (
          <figcaption className="mt-2 text-xs font-serif italic text-stone-500 dark:text-stone-400">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={className}>
      <div className={`${aspectClass} w-full overflow-hidden bg-stone-200 dark:bg-stone-800`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs font-serif italic text-stone-500 dark:text-stone-400 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
