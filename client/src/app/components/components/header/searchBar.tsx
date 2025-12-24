import Image from 'next/image';

export function SearchBar() {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search"
        className="bg-gray-100 text-gray-600 px-4 py-1 pl-10 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-gray-300"
      />
      <Image
        src="/icons/search.svg"
        className="absolute left-3 top-1.5 size-5"
        width={20}
        height={20}
        alt="Search icon"
      />
    </div>
  );
}
