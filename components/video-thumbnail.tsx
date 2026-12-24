'use client';

import React from 'react';

type Props = {
  src: string;
  poster?: string;
};

export function VideoThumbnail({ src, poster }: Props) {
  return (
    <div className="overflow-hidden rounded-lg border shadow-sm">
      <video
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls
        className="h-full w-full object-cover"
      >
        Tu navegador no soporta la etiqueta de vídeo.
      </video>
    </div>
  );
}
