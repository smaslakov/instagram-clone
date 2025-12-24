import Image from 'next/image';

type IconButtonProps = {
  src: string;
  alt: string;
  ariaLabel: string;
  width?: number;
  height?: number;
  onClick?: () => void;
};

export function IconButton({
  src,
  alt,
  ariaLabel,
  width = 20,
  height = 20,
  onClick,
}: IconButtonProps) {
  return (
    <button type="button" aria-label={ariaLabel} onClick={onClick}>
      <Image src={src} alt={alt} width={width} height={height} />
    </button>
  );
}
