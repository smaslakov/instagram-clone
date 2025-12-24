import { NavLinkProps } from '@/types/navLinkProps';
import { SuggestionLink } from '@/types/suggestionLinkProps';

export const SECONDS_IN_MINUTES = 60;
export const SECONDS_IN_HOURS = SECONDS_IN_MINUTES * 60;
export const SECONDS_IN_DAYS = SECONDS_IN_HOURS * 24;

export const SECONDS_IN_WEEKS = SECONDS_IN_DAYS * 7;
export const SECONDS_IN_MONTHS = SECONDS_IN_DAYS * 30;
export const SECONDS_IN_YEARS = SECONDS_IN_MONTHS * 12;
export const NAVIGATION_LINKS: NavLinkProps[] = [
  {
    href: '/',
    src: '/icons/home.svg',
    alt: 'Home',
    width: 20,
    height: 20,
  },
  {
    href: '/',
    src: '/icons/messenger.svg',
    alt: 'Messenger',
    width: 20,
    height: 20,
  },
  {
    href: '/',
    src: '/icons/findPeople.svg',
    alt: 'Find People',
    width: 20,
    height: 20,
  },
  {
    href: '/',
    src: '/icons/menuLike.svg',
    alt: 'Likes',
    width: 20,
    height: 20,
  },
];
export const SUGGESTION_LINKS: SuggestionLink[] = [
  { href: '/about', text: 'About' },
  { href: '/press', text: 'Press' },
  { href: '/api', text: 'API' },
  { href: '/jobs', text: 'Jobs' },
  { href: '/privacy', text: 'Privacy' },
  { href: '/terms', text: 'Terms' },
  { href: '/locations', text: 'Locations' },
  { href: '/top-accounts', text: 'Top Accounts' },
  { href: '/hashtags', text: 'Hashtags' },
  { href: '/language', text: 'Language' },
];
export const API_URL = `${process.env.NEXT_PUBLIC_API_PROTOCOL}://${process.env.NEXT_PUBLIC_API_HOST}:${process.env.NEXT_PUBLIC_API_PORT}/api`;
