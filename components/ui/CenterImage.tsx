
import Image from "next/image";

interface CenterImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

export default function CenterImage({
  src,
  alt,
  width,
  height,
  className = "h-auto w-full rounded-2xl object-cover",
}: CenterImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
