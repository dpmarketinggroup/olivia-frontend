import Image from "next/image";
import { useState } from "react";

interface FloorPlanImageProps {
  src: string;
  alt: string;
}

interface Crop {
  src: string;
  width: number;
  height: number;
  viewBox: string;
}

const CANVAS_WIDTH = 300;
const PADDING = 2;

/** Nájde samotnú kresbu bez prázdnych okrajov, ktoré má každý pôdorys iné. */
function getCrop(img: HTMLImageElement): Crop | null {
  const width = CANVAS_WIDTH;
  const height = Math.round((width * img.naturalHeight) / img.naturalWidth);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) return null;

  try {
    // obrázok ide cez /_next/image (rovnaká doména), preto sa dá prečítať
    context.drawImage(img, 0, 0, width, height);
    const { data } = context.getImageData(0, 0, width, height);
    let [left, top, right, bottom] = [width, height, -1, -1];

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const isDrawing = data[i + 3] > 40 && Math.min(data[i], data[i + 1], data[i + 2]) < 225;
        if (!isDrawing) continue;

        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
    if (right < 0) return null;

    const viewBox = [
      left - PADDING,
      top - PADDING,
      right - left + 1 + 2 * PADDING,
      bottom - top + 1 + 2 * PADDING,
    ].join(" ");

    return { src: img.currentSrc, width, height, viewBox };
  } catch {
    return null;
  }
}

const FloorPlanImage = ({ src, alt }: FloorPlanImageProps) => {
  const [crop, setCrop] = useState<Crop | null>(null);

  if (crop) {
    return (
      <svg role="img" aria-label={alt} viewBox={crop.viewBox} className={"absolute inset-0 w-full h-full"}>
        <image href={crop.src} width={crop.width} height={crop.height} />
      </svg>
    );
  }

  return (
    <Image
      fill
      src={src}
      alt={alt}
      sizes="(min-width: 640px) 800px, 100vw"
      className={"object-contain"}
      onLoad={(event) => setCrop(getCrop(event.currentTarget))}
    />
  );
};

export default FloorPlanImage;
