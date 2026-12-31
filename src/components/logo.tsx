import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" aria-label="OKA Engenharia — início">
      <Image
        src="/logo-oka-brand.png"
        alt="OKA Engenharia"
        width={1916}
        height={821}
        className="h-9 w-auto object-contain sm:h-11 md:h-14"
        priority
      />
    </Link>
  );
}
