import Link from 'next/link';
import Image from 'next/image';
import { NavLinkProps } from '@/types/navLinkProps';

export function NavLink({ href, src, alt, width, height }: NavLinkProps) {
  return (
    <Link href={href} className="hover:bg-gray-300 rounded-lg p-2">
      <Image src={src} alt={alt} width={width} height={height} />
    </Link>
  );
}
