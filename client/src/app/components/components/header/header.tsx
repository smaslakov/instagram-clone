import Image from 'next/image';
import { SearchBar } from '@/app/components/components/header/searchBar';
import { NavBar } from '@/app/components/components/header/navBar';

export function Header() {
  return (
    <header className="flex bg-white border-b border-gray-300 py-2 justify-between">
      <div className="flex w-full justify-around">
        <Image src="/icons/logo.svg" alt="Logo" width={100} height={20} />
      </div>
      <div className="flex w-full justify-center pl-4">
        <SearchBar />
      </div>
      <div className="flex w-full justify-start">
        <NavBar />
      </div>
    </header>
  );
}
