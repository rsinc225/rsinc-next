import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: number; // px, default 32
  priority?: boolean; // true only when Logo is LCP (above the fold, e.g. Navbar on home)
}

export function Logo({ className = "", size = 32, priority = false }: LogoProps) {
  return (
    <>
      <Image
        src="/logos/rsinc-light.jpg"
        alt="RSINC"
        width={size}
        height={size}
        className={`rounded-xl ${className} dark:hidden`}
        priority={priority}
      />
      <Image
        src="/logos/rsinc-dark.jpg"
        alt="RSINC"
        width={size}
        height={size}
        className={`rounded-xl ${className} hidden dark:block`}
        priority={priority}
      />
    </>
  );
}
