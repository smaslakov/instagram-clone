import Image from 'next/image';
import { NavBtnProps } from '@/types/navBtnProps';

export function NavBtn({ onClick, src, alt, width, height }: NavBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="hover:bg-gray-300 rounded-lg p-2"
    >
      <Image src={src} alt={alt} width={width} height={height} />
    </button>
  );
}
