import { NavLink } from '@/app/components/ui/navLink';
import { NAVIGATION_LINKS } from '@/constants';
import { AddPostModal } from '@/app/components/components/addPostModal/addPostModal';

export function NavBar() {
  return (
    <div className="flex gap-4">
      {NAVIGATION_LINKS.map((link) => (
        <NavLink
          key={link.src}
          href={link.href}
          src={link.src}
          alt={link.alt}
          width={link.width}
          height={link.height}
        />
      ))}
      <AddPostModal />
    </div>
  );
}
