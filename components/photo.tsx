import Image from "next/image";

/* A photo that fills its box (the box sets the size and shape in CSS). */
export function Photo({ src, alt, className, sizes, priority }: { src?: string; alt?: string; className: string; sizes: string; priority?: boolean }) {
  if (!src) return null;
  return (
    <div className={`photo ${className}`}>
      <Image src={src} alt={alt ?? ""} fill sizes={sizes} priority={priority} />
    </div>
  );
}
