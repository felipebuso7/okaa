import Image from "next/image"; import Link from "next/link";
export function Logo(){return <Link href="/" aria-label="OKAA — início"><Image src="/logo-okaa-brand.png" alt="OKAA Engenharia" width={2104} height={748} className="h-9 w-auto object-contain sm:h-11 md:h-14" priority/></Link>}
