import Image from "next/image";

interface BakeWithLeoLogoProps {
  className?: string;
}

export default function BakeWithLeoLogo({
  className = "w-10 h-10",
}: BakeWithLeoLogoProps) {
  return (
    <Image
      src="/images/bake-with-leo-logo.svg"
      alt="Bake with Leo Logo"
      width={64}
      height={64}
      className={`object-contain ${className}`}
      priority
    />
  );
}
