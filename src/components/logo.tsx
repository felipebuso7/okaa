import Image from "next/image";
import Link from "next/link";
export function Logo() {
  return <Link href="/" aria-label="OKA Engenharia — início">
    <Image src="/logo-oka-brand.png" alt="OKA Engenharia" width={1916} height={821} className="header-logo" sizes="(max-width: 767px) 113px, 134px" priority/>
  </Link>;
}
