import Image from "next/image";

export default function Logo({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/images/logo.png"
      alt="SetlesStudio"
      width={size}
      height={size}
      className={className}
      style={{ filter: "brightness(0) saturate(100%) invert(47%) sepia(88%) saturate(1800%) hue-rotate(347deg) brightness(98%) contrast(96%)" }}
      priority
    />
  );
}
