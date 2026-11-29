import Image from "next/image";

interface CenterImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export default function CenterImage({
  src,
  alt,
  width,
  height,
}: CenterImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="h-auto w-full rounded-2xl object-cover"
    />
  );
}